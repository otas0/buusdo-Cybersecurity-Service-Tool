/**
 * Round-2 survey copy. EN, pt-PT, zh-Hans — one language on screen at a time.
 * Layout mirrors Round-1 paper form: Parts, tick-one, anonymous open, optional end box.
 * Achievement prompts still quote live product strings.
 */

export const PRODUCT_URL = "https://buusdocst.mtsu.workers.dev";

export const COPY = {
  en: {
    htmlLang: "en",
    pageTitle: "Round 2 survey · buusdo Cybersecurity Service Tool",
    kicker: "Round 2 · not the Round 1 paper form",
    title: "Community Project Survey — Round 2",
    lede:
      "This survey is for people already using buusdo Cybersecurity Service Tool. Your answers are anonymous.",
    privacy:
      "Anonymous. No name and no email. Do not write a name, email, password, or a link that identifies you in the optional box.",
    tickOne: "(Tick one per question)",
    langLabel: "Language",
    themeLabel: "Appearance",
    themeLight: "Light",
    themeDark: "Dark",
    part1: "Part 1: About You",
    part2: "Part 2: What You Saw",
    part3: "Part 3: Feedback",
    roleLegend: "Role",
    role: { student: "Student", teacher: "Teacher", parent: "Parent", other: "Other" },
    surfaceLegend: "In the last two weeks, which one did you open most often?",
    surface: {
      website: "Website (browser tab with the address field)",
      extension: "Browser extension (popup or page toast)",
      desktop: "Desktop app window",
      several: "Two or more, about equally"
    },
    sitesLegend: "How many different hosts did you paste into a check?",
    sites: {
      none: "0 — I opened the tool but did not paste a host",
      one: "Exactly 1 host",
      few: "2–5 different hosts",
      many: "6 or more different hosts"
    },
    warningLegend: "On your last memorable warning, what did the screen look like?",
    warning: {
      halt: "Orange Halt / leave-now (danger)",
      caution: "Caution only — no orange Halt",
      both: "I have seen both kinds on different checks",
      none: "I have not seen Halt or caution yet"
    },
    achIntro:
      "On that warning screen, did you see each of these exact pieces? Choose “Partly” if it was there but easy to miss.",
    achScale: { yes: "Yes, clearly", partly: "Partly / hard to notice", no: "No — I did not see it" },
    ach: {
      danger:
        "The line “Danger level: Halt” (or “Danger level” next to Halt) — not only a vague “unsafe”.",
      ignore:
        "The heading “If you ignore this warning”, then text about passwords / payment / personal data and closing the tab before typing.",
      steps:
        "A list titled “What to do next — step by step” with at least: leave this page now; do not enter passwords/card numbers/SMS codes; verify on an official domain or app you already trust.",
      why: "Under the Halt result, a concrete reason or evidence line (pattern / list / brand lookalike) — not only the word Halt.",
      report: "A control whose label is exactly “Report this website”.",
      timing:
        "A timing chip or line like “check 123ms” (any number) on the Halt result — say No if you only used the extension toast and never saw ms.",
      no_wipe:
        "Under “Honest limits of this tool”, the line that buusdo cannot erase personal information a website already collected.",
      no_crowd:
        "Under “Honest limits of this tool”, the line that results are not a public vote count of how many people flagged the site.",
      no_av:
        "Under “Honest limits of this tool”, the line that this is not an antivirus product and does not scan or clean the device.",
      official:
        "In that next-steps list, the item that says to open the organisation’s official domain or app you already trust (bookmark / bank card / known app store).",
      looks_real:
        "A line that scam pages can look polished and use HTTPS — visual quality is not proof the site is legitimate."
    },
    afterLegend: "Right after that last warning, what did you do within about one minute?",
    after: {
      left: "I left / closed the page or tab",
      reported: "I clicked “Report this website”",
      continued: "I stayed and kept using that address"
    },
    findLegend:
      "On the website home, without asking anyone: did you find the address field (placeholder “example.com”) and the button labeled “Check a website”?",
    find: {
      yes: "Yes — both, in under a minute",
      mostly: "I found them, but it took hunting",
      no: "No — I could not find where to start a check"
    },
    usefulLegend:
      "After at least one real host check, how useful was the result for deciding whether to trust that address?",
    useful: { extremely: "Extremely useful", somewhat: "Somewhat useful", not_really: "Not useful" },
    improveLabel: "What else can we improve?",
    improveOptional: "(Optional)",
    improvePlaceholder:
      "Name the screen and the missing piece — e.g. “extension toast: no check 123ms chip”.",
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
    kicker: "2.ª ronda · não é o formulário em papel da 1.ª ronda",
    title: "Inquérito do Projeto Comunitário — 2.ª ronda",
    lede:
      "Este inquérito é para quem já usa o buusdo Cybersecurity Service Tool. As suas respostas são anónimas.",
    privacy:
      "Anónimo. Sem nome e sem email. Na caixa opcional, não escreva um nome, email, palavra-passe, ou uma ligação que o identifique.",
    tickOne: "(Assinale um por pergunta)",
    langLabel: "Língua",
    themeLabel: "Aspeto",
    themeLight: "Claro",
    themeDark: "Escuro",
    part1: "Parte 1: Sobre Si",
    part2: "Parte 2: O Que Viu",
    part3: "Parte 3: Opinião",
    roleLegend: "Função",
    role: { student: "Aluno", teacher: "Professor", parent: "Encarregado de Educação", other: "Outro" },
    surfaceLegend: "Nas últimas duas semanas, qual abriu mais vezes?",
    surface: {
      website: "Sítio (separador com o campo de endereço)",
      extension: "Extensão do navegador (popup ou aviso na página)",
      desktop: "Janela da aplicação no computador",
      several: "Duas ou mais, mais ou menos à mesma"
    },
    sitesLegend: "Em quantos hosts diferentes colou um endereço para verificar?",
    sites: {
      none: "0 — abri a ferramenta mas não colei um host",
      one: "Exactamente 1 host",
      few: "2–5 hosts diferentes",
      many: "6 ou mais hosts diferentes"
    },
    warningLegend: "No último aviso de que se lembra, como era o ecrã?",
    warning: {
      halt: "Halt / Parar laranja (sair agora)",
      caution: "Só cautela — sem Halt laranja",
      both: "Já vi os dois tipos em verificações diferentes",
      none: "Ainda não vi Halt nem cautela"
    },
    achIntro:
      "Nesse aviso, viu cada uma destas peças exactas? Escolha “Em parte” se estava lá mas era fácil de falhar.",
    achScale: { yes: "Sim, com clareza", partly: "Em parte / difícil de notar", no: "Não — não vi" },
    ach: {
      danger:
        "A linha “Nível de perigo: Parar” (ou “Nível de perigo” junto de Parar/Halt) — não só “inseguro”.",
      ignore:
        "O título “Se ignorar este aviso”, depois texto sobre palavras-passe / pagamento / dados pessoais e fechar o separador antes de escrever.",
      steps:
        "Uma lista intitulada “O que fazer a seguir — passo a passo” com pelo menos: saia já desta página; não introduza palavras-passe/números de cartão/códigos SMS; confirme no domínio ou app oficial em que já confia.",
      why: "No resultado Halt, uma razão ou evidência concreta (padrão / lista / marca parecida) — não só a palavra Halt/Parar.",
      report: "Um controlo com o texto exacto “Denunciar este site”.",
      timing:
        "Um chip ou linha como “verificação 123ms” (qualquer número) no resultado Halt — diga Não se só usou o aviso da extensão e nunca viu ms.",
      no_wipe:
        "Em “Limites honestos desta ferramenta”, a linha a dizer que o buusdo não consegue apagar informação pessoal que um sítio já recolheu.",
      no_crowd:
        "Em “Limites honestos desta ferramenta”, a linha a dizer que o resultado não é uma contagem pública de quantas pessoas assinalaram o sítio.",
      no_av:
        "Em “Limites honestos desta ferramenta”, a linha a dizer que isto não é um antivírus e não limpa o dispositivo.",
      official:
        "Nessa lista de passos, o item que diz para abrir o domínio ou a app oficial da organização em que já confia (marcador / cartão do banco / loja de apps conhecida).",
      looks_real:
        "Uma linha a dizer que páginas de burla podem parecer cuidadas e usar HTTPS — a qualidade visual não prova que o sítio é legítimo."
    },
    afterLegend: "Logo a seguir a esse aviso (cerca de um minuto), o que fez?",
    after: {
      left: "Saí / fechei a página ou o separador",
      reported: "Cliquei em “Denunciar este site”",
      continued: "Fiquei e continuei nesse endereço"
    },
    findLegend:
      "No início do sítio, sem pedir ajuda: encontrou o campo de endereço (placeholder “exemplo.pt”) e o botão “Verificar um site”?",
    find: {
      yes: "Sim — os dois, em menos de um minuto",
      mostly: "Encontrei, mas custou a achar",
      no: "Não — não soube onde começar uma verificação"
    },
    usefulLegend:
      "Depois de pelo menos uma verificação a um host real, quão útil foi o resultado para decidir se confia nesse endereço?",
    useful: { extremely: "Extremamente útil", somewhat: "Razoavelmente útil", not_really: "Pouco útil" },
    improveLabel: "Que mais podemos melhorar?",
    improveOptional: "(Opcional)",
    improvePlaceholder:
      "Nomeie o ecrã e o que faltava — p.ex. “aviso da extensão: sem chip verificação 123ms”.",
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
    kicker: "第二轮 · 不是第一轮纸质 PDF",
    title: "社区项目调查问卷 — 第二轮",
    lede: "本问卷面向已经在使用 buusdo Cybersecurity Service Tool 的用户。您的回答将完全匿名。",
    privacy: "匿名。不收集姓名，也不收集邮箱。选填框里不要写姓名、邮箱、密码，或能认出你的链接。",
    tickOne: "（每题单选）",
    langLabel: "语言",
    themeLabel: "外观",
    themeLight: "浅色",
    themeDark: "深色",
    part1: "第 1 部分：关于您",
    part2: "第 2 部分：您看到了什么",
    part3: "第 3 部分：反馈",
    roleLegend: "身份",
    role: { student: "学生", teacher: "老师/职员", parent: "家长", other: "其他" },
    surfaceLegend: "最近两周，你打开最多的是哪一端？",
    surface: {
      website: "网站（有地址输入框的那个页面）",
      extension: "浏览器扩展（弹窗或页面上的提示）",
      desktop: "电脑应用窗口",
      several: "两个或以上，差不多一样多"
    },
    sitesLegend: "你往检查框里粘贴过多少个不同的主机名？",
    sites: {
      none: "0——打开过工具，但没有粘贴过主机名",
      one: "正好 1 个",
      few: "2–5 个不同主机名",
      many: "6 个或更多不同主机名"
    },
    warningLegend: "你记得的上一次警告，屏幕上是哪一种？",
    warning: {
      halt: "橙色 Halt /「停止」（立刻离开）",
      caution: "只有谨慎提示——没有橙色 Halt",
      both: "不同检查里两种都见过",
      none: "还没有见过 Halt 或谨慎"
    },
    achIntro: "在那次警告屏幕上，下面这些原文你看到了吗？有但很难注意到，选「有一部分」。",
    achScale: { yes: "清楚看到了", partly: "有一部分 / 不太容易注意到", no: "没有——我没看到" },
    ach: {
      danger: "出现「危险等级: 停止」或「危险等级」旁边是 Halt/停止——不只是笼统的「不安全」。",
      ignore:
        "有标题「若忽略此警告」，后面写到密码 / 付款 / 个人数据，并写在输入之前请关闭标签页。",
      steps:
        "有标题「接下来做什么——逐步说明」的列表，至少包括：立即离开此页面；不要输入密码/卡号/短信验证码；在您已信任的官方域名或应用里独立核实。",
      why: "在 Halt 结果里，有具体的原因或证据（模式 / 列表 / 品牌仿冒）——不只是一个 Halt/停止字样。",
      report: "有一个控件，标签原文是「举报此网站」。",
      timing:
        "Halt 结果上有类似「检查 123ms」的时间芯片或一行字（数字可变）——如果只用过扩展提示、从没见过 ms，选「没有」。",
      no_wipe:
        "在「本工具的诚实限度」下，写明 buusdo 无法抹除网站已经收集的个人信息。",
      no_crowd:
        "在「本工具的诚实限度」下，写明结果不是有多少人举报该网站的公开投票计数。",
      no_av: "在「本工具的诚实限度」下，写明这不是杀毒产品，不会扫描或清理设备。",
      official:
        "在那份下一步列表里，有一条写：打开您已信任的该组织官方域名或应用（书签、银行卡、已知应用商店）。",
      looks_real: "有一句写：诈骗页面也可以看起来很精致并使用 HTTPS——视觉质量不能证明网站合法。"
    },
    afterLegend: "看到那次警告后大约一分钟内，你做了什么？",
    after: {
      left: "我离开 / 关闭了页面或标签",
      reported: "我点了「举报此网站」",
      continued: "我留在那个地址上继续用了"
    },
    findLegend:
      "在网站首页，不靠别人帮忙：你找得到地址框（占位符 example.com）和按钮「检查网站」吗？",
    find: {
      yes: "找得到——两者都在一分钟内找到",
      mostly: "找得到，但花了一会儿翻",
      no: "找不到——不知道从哪里开始检查"
    },
    usefulLegend: "至少查过一个真实主机名之后，结果对你判断能不能信这个地址有用吗？",
    useful: { extremely: "非常有用", somewhat: "有一些用", not_really: "没什么用" },
    improveLabel: "还有什么我们可以改进的？",
    improveOptional: "（选填）",
    improvePlaceholder: "写明哪个屏幕缺了什么——例如「扩展提示：没有检查 123ms」。",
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
