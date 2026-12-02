/**
 * Round-2 survey copy. EN, pt-PT, zh-Hans — one language on screen at a time.
 * Part 2 checks Round-1 Halt chrome landed; Part 3 steers what to build next.
 */

export const PRODUCT_URL = "https://buusdocst.mtsu.workers.dev";

export const COPY = {
  en: {
    htmlLang: "en",
    pageTitle: "Round 2 survey · buusdo Cybersecurity Service Tool",
    kicker: "Round 2",
    title: "Community Project Survey — Round 2",
    lede:
      "For people already using the tool. We check whether Round-1 Halt goals landed, and what to build next. Anonymous.",
    privacy:
      "Anonymous. No name and no email. Do not write a name, email, password, or a link that identifies you in the optional box.",
    tickOne: "(Tick one per question)",
    langLabel: "Language",
    themeLabel: "Appearance",
    themeLight: "Light",
    themeDark: "Dark",
    part1: "Part 1: How you use it",
    part2: "Part 2: Did Round-1 Halt goals land?",
    part3: "Part 3: What should we build next?",
    roleLegend: "Role",
    role: { student: "Student", teacher: "Teacher", parent: "Parent", other: "Other" },
    surfaceLegend: "Which surface should we prioritise fixing first? (the one you open most)",
    surface: {
      website: "Website (address field in the browser tab)",
      extension: "Browser extension (popup or page toast)",
      desktop: "Desktop app window",
      several: "Two or more, about equally"
    },
    sitesLegend: "About how many different hosts have you checked for real?",
    sites: {
      none: "0 — opened the tool but never pasted a host",
      one: "Exactly 1",
      few: "2–5",
      many: "6 or more"
    },
    warningLegend: "On your last memorable warning, what did you see?",
    warning: {
      halt: "Orange Halt / leave-now",
      caution: "Caution only — no orange Halt",
      both: "Both kinds on different checks",
      none: "Neither yet"
    },
    achIntro:
      "Round-1 asked for clear Halt chrome. On that warning, did you see each piece? “Partly” = there but easy to miss.",
    achScale: { yes: "Yes, clearly", partly: "Partly / hard to notice", no: "No — I did not see it" },
    ach: {
      danger: "Clear Halt / danger level — not only a vague “unsafe”.",
      steps: "A short “what to do next” list (leave / don’t type secrets / verify on an official channel you already trust).",
      why: "A concrete reason or evidence line under Halt — not only the word Halt.",
      report: "A control labeled “Report this website” (or the same idea in your language).",
      timing: "A timing line like “check 123ms” on the Halt result (No if you only used the extension toast).",
      honest: "Honest limits: not antivirus, not a public vote count, cannot wipe data a site already took."
    },
    afterLegend: "Within about one minute after that warning, what did you do?",
    after: {
      left: "Left / closed the page or tab",
      reported: "Clicked “Report this website”",
      continued: "Stayed and kept using that address"
    },
    findLegend:
      "On the website home, alone: did you find the address field and “Check a website” within a minute?",
    find: {
      yes: "Yes — both, under a minute",
      mostly: "Yes, but it took hunting",
      no: "No — I could not start a check"
    },
    trustLegend: "Did the last result help you decide whether to leave or stay?",
    trust: {
      yes_left: "Yes — I left because of it",
      yes_stayed_safe: "Yes — I stayed, and felt the result was enough",
      no_unclear: "No — the result was unclear / not enough",
      no_warning: "I have not had a warning result yet"
    },
    painLegend: "Biggest friction when using the tool right now?",
    pain: {
      hard_start: "Hard to find where to start a check",
      halt_unclear: "Halt / caution wording is unclear",
      steps_long: "Next-steps list is too long / hard to use",
      no_timing: "I never see check timing (ms)",
      dont_trust: "I don’t trust the result enough to act",
      multi_surface: "Website / extension / desktop feel inconsistent",
      none: "No big friction"
    },
    nextLegend: "If we fix only one thing next, which should it be?",
    next: {
      home_check: "Make “start a check” obvious on the home screen",
      halt_copy: "Clarify Halt / danger wording",
      shorten_steps: "Shorten the next-steps list",
      show_timing: "Show check timing on every Halt surface",
      report: "Make Report easier to find / trust",
      desktop_parity: "Bring desktop in line with website Halt",
      other: "Something else (use the box below)"
    },
    usefulLegend: "Overall, how useful is the tool for deciding whether to trust an address?",
    useful: { extremely: "Extremely useful", somewhat: "Somewhat useful", not_really: "Not useful" },
    improveLabel: "Anything else we should change? (one concrete screen + missing piece)",
    improveOptional: "(Optional)",
    improvePlaceholder: 'e.g. “extension toast: no check 123ms” or “home: Check button hard to see”.',
    productCta: "Open the free tool:",
    submit: "Submit",
    submitting: "Sending…",
    requiredHint: "Please answer each required question below — tick one choice per question.",
    sendFail: "Could not send. Check your network and try again.",
    thanksTitle: "Thank you!",
    thanksBody: "Your answer is stored online. You can close this page.",
    again: "Submit another answer"
  },
  "pt-PT": {
    htmlLang: "pt-PT",
    pageTitle: "Inquérito da 2.ª ronda · buusdo Cybersecurity Service Tool",
    kicker: "2.ª ronda",
    title: "Inquérito do Projeto Comunitário — 2.ª ronda",
    lede:
      "Para quem já usa a ferramenta. Verificamos se os objectivos Halt da 1.ª ronda chegaram, e o que construir a seguir. Anónimo.",
    privacy:
      "Anónimo. Sem nome e sem email. Na caixa opcional, não escreva nome, email, palavra-passe nem uma ligação que o identifique.",
    tickOne: "(Assinale um por pergunta)",
    langLabel: "Língua",
    themeLabel: "Aspeto",
    themeLight: "Claro",
    themeDark: "Escuro",
    part1: "Parte 1: Como usa",
    part2: "Parte 2: Os objectivos Halt da 1.ª ronda chegaram?",
    part3: "Parte 3: O que devemos construir a seguir?",
    roleLegend: "Função",
    role: { student: "Aluno", teacher: "Professor", parent: "Encarregado de educação", other: "Outro" },
    surfaceLegend: "Qual superfície devemos priorizar? (a que abre mais)",
    surface: {
      website: "Sítio (campo de endereço no separador)",
      extension: "Extensão (popup ou aviso na página)",
      desktop: "Aplicação no computador",
      several: "Duas ou mais, mais ou menos à mesma"
    },
    sitesLegend: "Aproximadamente quantos hosts diferentes já verificou de verdade?",
    sites: {
      none: "0 — abri a ferramenta mas nunca colei um host",
      one: "Exactamente 1",
      few: "2–5",
      many: "6 ou mais"
    },
    warningLegend: "No último aviso de que se lembra, o que viu?",
    warning: {
      halt: "Halt / Parar laranja (sair agora)",
      caution: "Só cautela — sem Halt laranja",
      both: "Os dois tipos em verificações diferentes",
      none: "Ainda nenhum"
    },
    achIntro:
      "A 1.ª ronda pediu Halt claro. Nesse aviso, viu cada peça? “Em parte” = estava lá mas era fácil de falhar.",
    achScale: { yes: "Sim, com clareza", partly: "Em parte / difícil de notar", no: "Não — não vi" },
    ach: {
      danger: "Halt / nível de perigo claro — não só “inseguro”.",
      steps: "Uma lista curta do que fazer a seguir (sair / não escrever segredos / confirmar num canal oficial em que já confia).",
      why: "Uma razão ou evidência concreta sob o Halt — não só a palavra Halt.",
      report: "Um controlo “Denunciar este site” (ou o equivalente na sua língua).",
      timing: "Uma linha de tempo como “verificação 123ms” no Halt (Não se só usou o aviso da extensão).",
      honest: "Limites honestos: não é antivírus, não é votação pública, não apaga dados que um sítio já levou."
    },
    afterLegend: "Cerca de um minuto depois desse aviso, o que fez?",
    after: {
      left: "Saí / fechei a página ou o separador",
      reported: "Cliquei em “Denunciar este site”",
      continued: "Fiquei e continuei nesse endereço"
    },
    findLegend:
      "No início do sítio, sozinho: encontrou o campo de endereço e “Verificar um site” em menos de um minuto?",
    find: {
      yes: "Sim — os dois, em menos de um minuto",
      mostly: "Sim, mas custou a achar",
      no: "Não — não consegui começar uma verificação"
    },
    trustLegend: "O último resultado ajudou a decidir se saía ou ficava?",
    trust: {
      yes_left: "Sim — saí por causa disso",
      yes_stayed_safe: "Sim — fiquei, e o resultado bastou",
      no_unclear: "Não — o resultado foi pouco claro / insuficiente",
      no_warning: "Ainda não tive um resultado de aviso"
    },
    painLegend: "Maior atrito ao usar a ferramenta agora?",
    pain: {
      hard_start: "Difícil achar onde começar uma verificação",
      halt_unclear: "O texto Halt / cautela não é claro",
      steps_long: "A lista de passos é longa / difícil de usar",
      no_timing: "Nunca vejo o tempo da verificação (ms)",
      dont_trust: "Não confio o suficiente no resultado para agir",
      multi_surface: "Sítio / extensão / desktop parecem inconsistentes",
      none: "Sem atrito grande"
    },
    nextLegend: "Se corrigirmos só uma coisa a seguir, qual deve ser?",
    next: {
      home_check: "Tornar óbvio “começar uma verificação” no início",
      halt_copy: "Clarificar o texto Halt / perigo",
      shorten_steps: "Encurtar a lista de passos",
      show_timing: "Mostrar o tempo da verificação em todos os Halt",
      report: "Facilitar encontrar / confiar em Denunciar",
      desktop_parity: "Alinhar o desktop com o Halt do sítio",
      other: "Outra coisa (use a caixa abaixo)"
    },
    usefulLegend: "No geral, quão útil é a ferramenta para decidir se confia num endereço?",
    useful: { extremely: "Extremamente útil", somewhat: "Razoavelmente útil", not_really: "Pouco útil" },
    improveLabel: "Mais alguma mudança? (um ecrã concreto + o que faltava)",
    improveOptional: "(Opcional)",
    improvePlaceholder: 'p.ex. “aviso da extensão: sem verificação 123ms” ou “início: botão Verificar difícil de ver”.',
    productCta: "Abrir a ferramenta gratuita:",
    submit: "Enviar",
    submitting: "A enviar…",
    requiredHint: "Responda a cada pergunta obrigatória abaixo — assinale uma opção por pergunta.",
    sendFail: "Não foi possível enviar. Verifique a rede e tente outra vez.",
    thanksTitle: "Obrigado!",
    thanksBody: "A sua resposta ficou guardada online. Pode fechar esta página.",
    again: "Enviar outra resposta"
  },
  zh: {
    htmlLang: "zh-Hans",
    pageTitle: "第二轮问卷 · buusdo Cybersecurity Service Tool",
    kicker: "第二轮",
    title: "社区项目调查问卷 — 第二轮",
    lede: "面向已经在用工具的人。我们核对第一轮 Halt 目标是否落地，以及接下来该做什么。匿名。",
    privacy: "匿名。不收集姓名，也不收集邮箱。选填框里不要写姓名、邮箱、密码，或能认出你的链接。",
    tickOne: "（每题单选）",
    langLabel: "语言",
    themeLabel: "外观",
    themeLight: "浅色",
    themeDark: "深色",
    part1: "第 1 部分：你怎么用",
    part2: "第 2 部分：第一轮 Halt 目标落地了吗？",
    part3: "第 3 部分：下一步该先做什么？",
    roleLegend: "身份",
    role: { student: "学生", teacher: "老师/职员", parent: "家长", other: "其他" },
    surfaceLegend: "我们应优先修哪一端？（你打开最多的那一端）",
    surface: {
      website: "网站（浏览器里的地址框）",
      extension: "浏览器扩展（弹窗或页面提示）",
      desktop: "电脑应用窗口",
      several: "两个或以上，差不多一样多"
    },
    sitesLegend: "你认真检查过大约多少个不同的主机名？",
    sites: {
      none: "0——打开过工具，但从没粘贴过主机名",
      one: "正好 1 个",
      few: "2–5 个",
      many: "6 个或更多"
    },
    warningLegend: "你记得的上一次警告，看到的是？",
    warning: {
      halt: "橙色 Halt /「停止」（立刻离开）",
      caution: "只有谨慎——没有橙色 Halt",
      both: "不同检查里两种都见过",
      none: "都还没有"
    },
    achIntro: "第一轮要求 Halt 界面清楚。那次警告上，下面这些你看到了吗？「有一部分」= 有但很难注意到。",
    achScale: { yes: "清楚看到了", partly: "有一部分 / 不太容易注意到", no: "没有——我没看到" },
    ach: {
      danger: "清楚的 Halt / 危险等级——不只是笼统的「不安全」。",
      steps: "简短的「接下来做什么」列表（离开 / 不要输入机密 / 在已信任的官方渠道核实）。",
      why: "Halt 下面有具体原因或证据——不只是一个 Halt 字样。",
      report: "有「举报此网站」一类控件（或你语言里的对应文案）。",
      timing: "Halt 结果上有类似「检查 123ms」的时间（若只用过扩展提示，选没有）。",
      honest: "诚实限度：不是杀毒、不是公开投票计数、不能抹除网站已拿走的数据。"
    },
    afterLegend: "看到那次警告后大约一分钟内，你做了什么？",
    after: {
      left: "离开 / 关闭了页面或标签",
      reported: "点了「举报此网站」",
      continued: "留在那个地址上继续用"
    },
    findLegend: "在网站首页，自己找：一分钟内找得到地址框和「检查网站」吗？",
    find: {
      yes: "找得到——两者都在一分钟内",
      mostly: "找得到，但花了一会儿",
      no: "找不到——没法开始检查"
    },
    trustLegend: "上一次结果有没有帮你决定离开还是留下？",
    trust: {
      yes_left: "有——因为结果我离开了",
      yes_stayed_safe: "有——我留下了，结果够用",
      no_unclear: "没有——结果不清楚 / 不够用",
      no_warning: "我还没遇到过警告结果"
    },
    painLegend: "现在用工具时，最大的麻烦是？",
    pain: {
      hard_start: "很难找到从哪里开始检查",
      halt_unclear: "Halt / 谨慎文案不清楚",
      steps_long: "下一步列表太长 / 不好用",
      no_timing: "从没看到检查耗时（ms）",
      dont_trust: "不够信结果，不敢按它行动",
      multi_surface: "网站 / 扩展 / 桌面感觉不一致",
      none: "没什么大麻烦"
    },
    nextLegend: "如果接下来只改一件事，应先改哪件？",
    next: {
      home_check: "让首页「开始检查」更明显",
      halt_copy: "把 Halt / 危险文案说清楚",
      shorten_steps: "缩短下一步列表",
      show_timing: "每个 Halt 界面都露出检查时间",
      report: "让举报更好找 / 更可信",
      desktop_parity: "让桌面与网站 Halt 对齐",
      other: "别的（写在下面选填框）"
    },
    usefulLegend: "总体来说，这个工具对你判断能不能信一个地址有用吗？",
    useful: { extremely: "非常有用", somewhat: "有一些用", not_really: "没什么用" },
    improveLabel: "还有什么要改？（写清一个屏幕 + 缺了什么）",
    improveOptional: "（选填）",
    improvePlaceholder: "例如「扩展提示：没有检查 123ms」或「首页：检查按钮不好找」。",
    productCta: "打开免费工具：",
    submit: "提交",
    submitting: "提交中…",
    requiredHint: "请回到下面未答完的题目：每道必填题只选一个答案。",
    sendFail: "发送失败。请检查网络后重试。",
    thanksTitle: "感谢您的参与！",
    thanksBody: "你的答案已保存在线上。可以关闭这个页面。",
    again: "再填一份"
  }
};
