/**
 * Round-2 survey ingest — POST from GitHub Pages, store in KV.
 * Export: GET /export with header x-survey-export-key = SURVEY_EXPORT_KEY secret.
 * Simple rate limit: max N POSTs per IP per window (KV).
 */

import { buildRecord, missingFields, toCsv } from "../survey-cloudflare/survey-model.mjs";

const ALLOWED_ORIGINS = new Set([
  "https://otas0.github.io",
  "https://buusdo-survey-round2.mtsu.workers.dev",
  "http://127.0.0.1:8765",
  "http://localhost:8765"
]);

const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : "https://otas0.github.io";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-survey-export-key",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}

function json(body, status, request, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...corsHeaders(request),
      ...extraHeaders
    }
  });
}

function clientIp(request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

async function allowSubmit(env, ip) {
  const key = `rate:${ip}`;
  const now = Date.now();
  let state = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
  try {
    const raw = await env.SURVEY_ROUND2.get(key);
    if (raw) state = JSON.parse(raw);
  } catch {
    /* fresh */
  }
  if (!state.resetAt || now >= state.resetAt) {
    state = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
  }
  if (state.count >= RATE_LIMIT_MAX) {
    const retryAfter = Math.max(1, Math.ceil((state.resetAt - now) / 1000));
    return { ok: false, retryAfter };
  }
  state.count += 1;
  const ttl = Math.max(60, Math.ceil((state.resetAt - now) / 1000));
  await env.SURVEY_ROUND2.put(key, JSON.stringify(state), { expirationTtl: ttl });
  return { ok: true };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return json({ ok: true, service: "buusdocst-survey-r2", round: "2" }, 200, request);
    }

    if (request.method === "GET" && url.pathname === "/export") {
      const key = request.headers.get("x-survey-export-key") || url.searchParams.get("key") || "";
      const expected = (env.SURVEY_EXPORT_KEY || "").trim();
      if (!expected || key !== expected) {
        return json({ ok: false, error: "unauthorized" }, 401, request);
      }
      const listed = await env.SURVEY_ROUND2.list({ prefix: "r2:" });
      const rows = [];
      for (const item of listed.keys) {
        const raw = await env.SURVEY_ROUND2.get(item.name);
        if (!raw) continue;
        try {
          rows.push(JSON.parse(raw));
        } catch {
          /* skip */
        }
      }
      rows.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
      const csv = toCsv(rows);
      return new Response(csv, {
        status: 200,
        headers: {
          "content-type": "text/csv; charset=utf-8",
          "content-disposition": 'attachment; filename="survey-round2.csv"',
          ...corsHeaders(request)
        }
      });
    }

    if (request.method === "POST" && (url.pathname === "/" || url.pathname === "/submit")) {
      const gate = await allowSubmit(env, clientIp(request));
      if (!gate.ok) {
        return json(
          { ok: false, error: "rate_limited" },
          429,
          request,
          { "Retry-After": String(gate.retryAfter) }
        );
      }
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: "invalid_json" }, 400, request);
      }
      if (!body || typeof body !== "object") {
        return json({ ok: false, error: "invalid_body" }, 400, request);
      }
      const record = buildRecord(body);
      const missing = missingFields(record);
      if (missing.length) {
        return json({ ok: false, error: "missing_fields", missing }, 400, request);
      }
      record.endpoint_source = "cloudflare";
      record.user_agent = (request.headers.get("user-agent") || "").slice(0, 240);
      await env.SURVEY_ROUND2.put(`r2:${record.id}`, JSON.stringify(record));
      return json({ ok: true, id: record.id }, 201, request);
    }

    return json({ ok: false, error: "not_found" }, 404, request);
  }
};
