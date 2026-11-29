/**
 * Shared Halt phishing toast DOM builder — used by content.js and the unit fixture.
 * Vanilla JS; attaches to globalThis.__buusdoPhishingToastMount for content scripts.
 * COPY block is refreshed by scripts/sync-toast-i18n.mjs.
 */
(function phishingToastMountFactory(global) {
  function resolveToastLang(raw) {
    const id = String(raw || "en");
    if (COPY[id]) return id;
    if (id.startsWith("zh-Hant") || id === "zh-TW" || id === "zh-HK") return COPY["zh-Hant"] ? "zh-Hant" : "en";
    if (id.startsWith("zh")) return COPY["zh-Hans"] ? "zh-Hans" : "en";
    if (id.startsWith("pt")) return COPY["pt-PT"] ? "pt-PT" : "en";
    if (id === "jp") return COPY.ja ? "ja" : "en";
    return "en";
  }

  /* TOAST_COPY_START */
  const COPY = {
  "en": {
    "phishing": "Phishing pattern blocked",
    "dismiss": "Dismiss hint",
    "dangerLevel": "Danger level: Halt",
    "ignoreRisk": "You may hand over passwords, payment details, or other personal data to whoever controls this address. Close the tab before typing or paying anything.",
    "nextStepsTitle": "What to do next — step by step",
    "nextLeave": "Leave this page now — do not continue on the address you checked.",
    "nextNoCreds": "Do not enter passwords, card numbers, codes from SMS/email, or other personal data on this site.",
    "nextVerify": "Verify independently: open the organisation’s official domain or app you already trust (bookmark, bank card, known app store). Do not use phone numbers or emails shown on the suspect page."
  },
  "pt-PT": {
    "phishing": "Padrão de phishing bloqueado",
    "dismiss": "Dispensar aviso",
    "dangerLevel": "Nível de perigo: Parar",
    "ignoreRisk": "Pode entregar palavras-passe, dados de pagamento ou outra informação pessoal a quem controla este endereço. Feche o separador antes de escrever ou pagar o que quer que seja.",
    "nextStepsTitle": "O que fazer a seguir — passo a passo",
    "nextLeave": "Saia já desta página — não continue no endereço que verificou.",
    "nextNoCreds": "Não introduza palavras-passe, números de cartão, códigos de SMS/email ou outros dados pessoais neste site.",
    "nextVerify": "Verifique de forma independente: abra o domínio ou a app oficial da organização em que já confia (marcador, cartão do banco, loja de apps conhecida). Não use telefones nem emails mostrados na página suspeita."
  },
  "zh-Hans": {
    "phishing": "已拦截钓鱼模式",
    "dismiss": "关闭提示",
    "dangerLevel": "危险等级: 停止",
    "ignoreRisk": "您可能把密码、付款信息或其他个人数据交给控制此地址的人。在输入或支付任何内容之前请关闭标签页。",
    "nextStepsTitle": "接下来做什么——逐步说明",
    "nextLeave": "立即离开此页面——不要继续使用您检查过的地址。",
    "nextNoCreds": "不要在此网站输入密码、卡号、短信/邮件验证码或其他个人数据。",
    "nextVerify": "独立核实：打开您已信任的该组织官方域名或应用（书签、银行卡、已知应用商店）。不要使用可疑页面上显示的电话或邮箱。"
  },
  "zh-Hant": {
    "phishing": "已攔截釣魚模式",
    "dismiss": "關閉提示",
    "dangerLevel": "危險等級: 停止",
    "ignoreRisk": "您可能把密碼、付款資料或其他個人資料交給控制此地址的人。在輸入或支付任何內容之前請關閉分頁。",
    "nextStepsTitle": "接下來做什麼——逐步說明",
    "nextLeave": "立即離開此頁面——不要繼續使用您檢查過的地址。",
    "nextNoCreds": "不要在此網站輸入密碼、卡號、簡訊/電子郵件驗證碼或其他個人資料。",
    "nextVerify": "獨立核實：開啟您已信任的該組織官方網域或應用程式（書籤、金融卡、已知應用程式商店）。不要使用可疑頁面上顯示的電話或電子郵件。"
  },
  "ja": {
    "phishing": "フィッシングパターンをブロックしました",
    "dismiss": "ヒントを閉じる",
    "dangerLevel": "危険度: 停止",
    "ignoreRisk": "パスワード、支払い情報、その他の個人データを、このアドレスを支配する相手に渡すおそれがあります。入力や支払いの前にタブを閉じてください。",
    "nextStepsTitle": "次にすること — 手順どおり",
    "nextLeave": "今すぐこのページを離れてください — 確認したアドレスで続けないでください。",
    "nextNoCreds": "このサイトにパスワード、カード番号、SMS/メールのコード、その他の個人データを入力しないでください。",
    "nextVerify": "独立して確認してください：すでに信頼している公式ドメインやアプリを開く（ブックマーク、キャッシュカード、既知のアプリストア）。不審なページに表示された電話番号やメールは使わないでください。"
  },
  "mi": {
    "phishing": "Kua ārai te tauira tinihanga",
    "dismiss": "Whakakorea te tohu",
    "dangerLevel": "Taumata mōrearea: Tū",
    "ignoreRisk": "Tērā pea ka hoatu e koe ngā kupu huna, ngā taipitopito utu, ētahi raraunga whaiaro rānei ki te hunga e whakahaere ana i tēnei wāhitau. Katia te ripa i mua i te patopato, i te utu rānei.",
    "nextStepsTitle": "Me aha ināianei — hikoi ā-hikoi",
    "nextLeave": "Wehe ināianei i tēnei whārangi — kaua e haere tonu i te wāhitau i tirohia e koe.",
    "nextNoCreds": "Kaua e tāuru kupu huna, nama kāri, waehere nō SMS/īmēra, ētahi raraunga whaiaro rānei ki tēnei pae.",
    "nextVerify": "Whakamana motuhake: whakatuwheratia te rohe, te taupānga rānei ōkawa o te whakahaere kua whakapono kē koe (tohuwhārangi, kāri pēke, toa taupānga e mōhiotia ana). Kaua e whakamahi waea, īmēra rānei i te whārangi whakapātaritari."
  },
  "th": {
    "phishing": "บล็อกรูปแบบฟิชชิงแล้ว",
    "dismiss": "ปิดคำใบ้",
    "dangerLevel": "ระดับอันตราย: หยุด",
    "ignoreRisk": "คุณอาจมอบรหัสผ่าน ข้อมูลชำระเงิน หรือข้อมูลส่วนตัวอื่นให้ผู้ควบคุมที่อยู่นี้ ปิดแท็บก่อนพิมพ์หรือจ่ายอะไร",
    "nextStepsTitle": "สิ่งที่ควรทำต่อ — ทีละขั้น",
    "nextLeave": "ออกจากหน้านี้ทันที — อย่าไปต่อที่อยู่ที่คุณเพิ่งตรวจ",
    "nextNoCreds": "อย่าใส่รหัสผ่าน เลขบัตร รหัสจาก SMS/อีเมล หรือข้อมูลส่วนตัวอื่นบนเว็บนี้",
    "nextVerify": "ตรวจอิสระ: เปิดโดเมนหรือแอปทางการขององค์กรที่คุณไว้ใจอยู่แล้ว (บุ๊กมาร์ก บัตรธนาคาร ร้านแอปที่รู้จัก) อย่าใช้โทรศัพท์หรืออีเมลบนหน้าต้องสงสัย"
  },
  "vi": {
    "phishing": "Đã chặn mẫu lừa đảo",
    "dismiss": "Đóng gợi ý",
    "dangerLevel": "Mức nguy hiểm: Dừng",
    "ignoreRisk": "Bạn có thể đưa mật khẩu, chi tiết thanh toán hoặc dữ liệu cá nhân khác cho người kiểm soát địa chỉ này. Đóng thẻ trước khi gõ hoặc thanh toán bất kỳ thứ gì.",
    "nextStepsTitle": "Việc cần làm tiếp — từng bước",
    "nextLeave": "Rời trang này ngay — đừng tiếp tục trên địa chỉ bạn vừa kiểm tra.",
    "nextNoCreds": "Đừng nhập mật khẩu, số thẻ, mã từ SMS/email hay dữ liệu cá nhân khác trên trang này.",
    "nextVerify": "Xác minh độc lập: mở tên miền hoặc ứng dụng chính thức của tổ chức bạn đã tin (dấu trang, thẻ ngân hàng, cửa hàng ứng dụng quen). Đừng dùng số điện thoại hay email hiện trên trang đáng ngờ."
  },
  "de": {
    "phishing": "Phishing-Muster blockiert",
    "dismiss": "Hinweis schließen",
    "dangerLevel": "Gefahrenstufe: Halt",
    "ignoreRisk": "Sie könnten Passwörter, Zahlungsdaten oder andere personenbezogene Daten an die Person übergeben, die diese Adresse kontrolliert. Schließen Sie den Tab, bevor Sie etwas eingeben oder bezahlen.",
    "nextStepsTitle": "Was als Nächstes zu tun ist — Schritt für Schritt",
    "nextLeave": "Verlassen Sie diese Seite jetzt — fahren Sie nicht mit der geprüften Adresse fort.",
    "nextNoCreds": "Geben Sie auf dieser Seite keine Passwörter, Kartennummern, Codes aus SMS/E-Mail oder andere personenbezogene Daten ein.",
    "nextVerify": "Unabhängig prüfen: öffnen Sie die offizielle Domain oder App der Organisation, der Sie bereits vertrauen (Lesezeichen, Bankkarte, bekannter App-Store). Nutzen Sie keine Telefonnummern oder E-Mails von der verdächtigen Seite."
  },
  "fr": {
    "phishing": "Modèle de phishing bloqué",
    "dismiss": "Fermer l’indication",
    "dangerLevel": "Niveau de danger: Stop",
    "ignoreRisk": "Vous pourriez transmettre des mots de passe, des données de paiement ou d’autres données personnelles à qui contrôle cette adresse. Fermez l’onglet avant de saisir ou de payer quoi que ce soit.",
    "nextStepsTitle": "Que faire ensuite — étape par étape",
    "nextLeave": "Quittez cette page maintenant — ne continuez pas sur l’adresse que vous avez vérifiée.",
    "nextNoCreds": "N’entrez pas de mots de passe, numéros de carte, codes SMS/e-mail ni d’autres données personnelles sur ce site.",
    "nextVerify": "Vérifiez de façon indépendante : ouvrez le domaine ou l’application officielle de l’organisation en laquelle vous avez déjà confiance (favori, carte bancaire, boutique d’apps connue). N’utilisez pas les numéros ou e-mails affichés sur la page suspecte."
  },
  "es": {
    "phishing": "Patrón de phishing bloqueado",
    "dismiss": "Descartar aviso",
    "dangerLevel": "Nivel de peligro: Alto",
    "ignoreRisk": "Podría entregar contraseñas, datos de pago u otros datos personales a quien controle esta dirección. Cierre la pestaña antes de escribir o pagar nada.",
    "nextStepsTitle": "Qué hacer a continuación — paso a paso",
    "nextLeave": "Salga ya de esta página — no continúe en la dirección que comprobó.",
    "nextNoCreds": "No introduzca contraseñas, números de tarjeta, códigos de SMS/correo ni otros datos personales en este sitio.",
    "nextVerify": "Verifique de forma independiente: abra el dominio o la app oficial de la organización en la que ya confía (marcador, tarjeta bancaria, tienda de apps conocida). No use teléfonos ni correos mostrados en la página sospechosa."
  },
  "it": {
    "phishing": "Modello di phishing bloccato",
    "dismiss": "Chiudi avviso",
    "dangerLevel": "Livello di pericolo: Stop",
    "ignoreRisk": "Potresti consegnare password, dati di pagamento o altri dati personali a chi controlla questo indirizzo. Chiudi la scheda prima di digitare o pagare qualsiasi cosa.",
    "nextStepsTitle": "Cosa fare dopo — passo dopo passo",
    "nextLeave": "Lascia subito questa pagina — non continuare sull’indirizzo che hai controllato.",
    "nextNoCreds": "Non inserire password, numeri di carta, codici da SMS/e-mail o altri dati personali su questo sito.",
    "nextVerify": "Verifica in modo indipendente: apri il dominio o l’app ufficiale dell’organizzazione di cui ti fidi già (segnalibro, carta bancaria, store di app noto). Non usare telefoni o e-mail mostrati sulla pagina sospetta."
  },
  "nl": {
    "phishing": "Phishingpatroon geblokkeerd",
    "dismiss": "Hint sluiten",
    "dangerLevel": "Gevaarsniveau: Stop",
    "ignoreRisk": "U kunt wachtwoorden, betaalgegevens of andere persoonsgegevens overhandigen aan wie dit adres beheert. Sluit het tabblad voordat u iets typt of betaalt.",
    "nextStepsTitle": "Wat nu te doen — stap voor stap",
    "nextLeave": "Verlaat deze pagina nu — ga niet verder op het adres dat u controleerde.",
    "nextNoCreds": "Voer op deze site geen wachtwoorden, kaartnummers, codes uit sms/e-mail of andere persoonsgegevens in.",
    "nextVerify": "Verifieer onafhankelijk: open het officiële domein of de app van de organisatie die u al vertrouwt (bladwijzer, bankpas, bekende app store). Gebruik geen telefoonnummers of e-mails op de verdachte pagina."
  },
  "af": {
    "phishing": "Phishing-patroon geblokkeer",
    "dismiss": "Maak wenk toe",
    "dangerLevel": "Gevaarsvlak: Stop",
    "ignoreRisk": "Jy kan wagwoorde, betalingbesonderhede of ander persoonlike data oorhandig aan wie hierdie adres beheer. Maak die oortjie toe voordat jy enigiets tik of betaal.",
    "nextStepsTitle": "Wat om volgende te doen — stap vir stap",
    "nextLeave": "Verlaat hierdie bladsy nou — moenie voortgaan op die adres wat jy gekontroleer het nie.",
    "nextNoCreds": "Moenie wagwoorde, kaartnommers, kodes uit SMS/e-pos of ander persoonlike data op hierdie werf invoer nie.",
    "nextVerify": "Verifieer onafhanklik: open die organisasie se amptelike domein of app wat jy reeds vertrou (boekmerk, bankkaart, bekende appwinkel). Moenie fone of e-posse op die verdagte bladsy gebruik nie."
  },
  "zu": {
    "phishing": "Iphethini yokukhwabanisa livinjwe",
    "dismiss": "Susa iseluleko",
    "dangerLevel": "Izinga lobungozi: Misa",
    "ignoreRisk": "Unganikeza amaphasiwedi, imininingwane yokukhokha, noma enye idatha yomuntu siqu kulowo olawula leli kheli. Vala ithebhu ngaphambi kokuthayipha noma ukukhokha noma yini.",
    "nextStepsTitle": "Okufanele ukwenze ngokulandelayo — isinyathelo ngesinyathelo",
    "nextLeave": "Phuma kuleli khasi manje — ungakuqhubeki ekhelini olihlolile.",
    "nextNoCreds": "Ungafaki amaphasiwedi, izinombolo zamakhadi, amakhodi e-SMS/imeyili, noma enye idatha yomuntu siqu kule sayithi.",
    "nextVerify": "Qinisekisa ngokuzimela: vula isizinda noma uhlelo lwesikhathi esisemthethweni senhlangano osesethemba kakade (ibhukhimakhi, ikhadi lebhanga, isitolo sohlelo olwaziwayo). Ungasebenzisi izingcingo noma ama-imeyili akhona ekhasini elisolisayo."
  },
  "xh": {
    "phishing": "Iphethini yokukhwabanisa ithintelwe",
    "dismiss": "Gxotha icebiso",
    "dangerLevel": "Inqanaba lengozi: Nqumama",
    "ignoreRisk": "Unokunikezela amagama okugqithisa, iinkcukacha zentlawulo, okanye enye idatha yobuqu kulowo ulawula le dilesi. Vala ithebhu phambi kokuchwetheza okanye ukuhlawula nantoni na.",
    "nextStepsTitle": "Into onokuyenza elandelayo — inyathelo ngenyathelo",
    "nextLeave": "Phuma kweli phepha ngoku — ungakuqhubeki kwidilesi oyikhangelileyo.",
    "nextNoCreds": "Ungafaki amagama okugqithisa, iinombolo zamakhadi, iikhowudi ze-SMS/imeyile, okanye enye idatha yobuqu kule sayithi.",
    "nextVerify": "Qinisekisa ngokuzimeleyo: vula idomeyini okanye i-app esemthethweni yombutho osele uwuthembile (ibhukhimakhi, ikhadi lebhanki, ivenkile ye-app eyaziwayo). Ungasebenzisi iifowuni okanye ii-imeyile ezikwiphepha elikrokrisayo."
  },
  "st": {
    "phishing": "Mokhoa oa phishing o thibetsoe",
    "dismiss": "Lahla keletso",
    "dangerLevel": "Boemo ba kotsi: Ema",
    "ignoreRisk": "U ka fana ka liphasewete, lintlha tsa tefo kapa datha e ’ngoe ea motho ho ea laolang aterese ena. Koala thebe pele u ngola kapa u lefa letho.",
    "nextStepsTitle": "Seo u lokelang ho se etsa hamorao — mohato ka mohato",
    "nextLeave": "Tloha leqepheng lena hona joale — se ke oa tsoela pele atereseng eo u e hlahlobileng.",
    "nextNoCreds": "Se ke oa kenya liphasewete, linomoro tsa likarete, likhoutu tsa SMS/imeile kapa datha e ’ngoe ea motho sebakeng sena.",
    "nextVerify": "Netefatsa ka boikemelo: bula domain kapa app ea semmuso ea mokhatlo oo u seng u o tšepile (bokemaka, karete ea banka, lebenkele la li-app le tsebahalang). Se ke oa sebelisa mehala kapa li-imeile tse bontšitsoeng leqepheng le belaetsang."
  },
  "nr": {
    "phishing": "Iphethini ye-phishing ivinjwe",
    "dismiss": "Susa iseluleko",
    "dangerLevel": "Izinga lobungozi: Misa",
    "ignoreRisk": "Unganikeza amaphasiwedi, imininingwane yokukhokha, nanyana enye idatha yomuntu siqu kulowo olawula leli kheli. Vala ithebhu ngaphambi kokuthayipha nanyana ukukhokha nanyana yini.",
    "nextStepsTitle": "Okufanele ukwenze ngokulandelako — isinyathelo ngesinyathelo",
    "nextLeave": "Phuma kuleli khasi nje — ungakuqhubeki ekhelini olihlolileko.",
    "nextNoCreds": "Ungafaki amaphasiwedi, iinombolo zamakhadi, amakhodi we-SMS/imeyili, nanyana enye idatha yomuntu siqu kule sayithi.",
    "nextVerify": "Qinisekisa ngokuzimela: vula isizinda nanyana i-app esemthethweni senhlangano osesithembako (ibhukhimakhi, ikhadi lebhanga, isitolo se-app esaziwa). Ungasebenzisi iingcingo nanyana ama-imeyili akhona ekhasini elisolisako."
  },
  "nso": {
    "phishing": "Mokgwa wa phishing o thibetšwe",
    "dismiss": "Tlogela keletšo",
    "dangerLevel": "Tekanyo ya kotsi: Ema",
    "ignoreRisk": "O ka fana ka diphasewete, tshedimošo ya tefo, goba datha ye nngwe ya motho go yo a laolago aterese ye. Tswalela thepe pele o ngwala goba o lefa selo.",
    "nextStepsTitle": "Seo o swanetšego go se dira ka morago — kgato ka kgato",
    "nextLeave": "Tloga letlakaleng le gona bjale — o se ke wa tšwela pele atereseng ye o e lekileng.",
    "nextNoCreds": "O se ke wa tsenya diphasewete, dinomoro tša dikarata, dikhoutu tša SMS/imeile, goba datha ye nngwe ya motho saeteng ye.",
    "nextVerify": "Netefatša ka go ikemela: bula tomeine goba app ya semmušo ya mokgatlo wo o šetšego o o tshepile (bukemaka, karata ya panka, lebenkele la di-app leo le tsebjago). O se ke wa šomiša megala goba di-imeile tše di bontšhitšwego letlakaleng le le belaelwago."
  },
  "pt-BR": {
    "phishing": "Padrão de phishing bloqueado",
    "dismiss": "Dispensar aviso",
    "dangerLevel": "Nível de perigo: Parar",
    "ignoreRisk": "Você pode entregar senhas, dados de pagamento ou outros dados pessoais a quem controla este endereço. Feche a aba antes de digitar ou pagar qualquer coisa.",
    "nextStepsTitle": "O que fazer a seguir — passo a passo",
    "nextLeave": "Saia já desta página — não continue no endereço que você verificou.",
    "nextNoCreds": "Não digite senhas, números de cartão, códigos de SMS/e-mail ou outros dados pessoais neste site.",
    "nextVerify": "Verifique de forma independente: abra o domínio ou o app oficial da organização em que você já confia (favorito, cartão do banco, loja de apps conhecida). Não use telefones nem e-mails mostrados na página suspeita."
  }
};
  /* TOAST_COPY_END */

  /**
   * @param {Document} doc
   * @param {{ lang?: string }} [opts]
   * @returns {HTMLElement} toast root (data-testid=result-action-row)
   */
  function buildPhishingToast(doc, opts) {
    const lang = resolveToastLang(opts?.lang);
    const table = COPY[lang] || COPY.en;
    const el = doc.createElement("div");
    el.className = "portugal-cp-shield-toast portugal-cp-shield-toast--danger";
    el.setAttribute("data-testid", "result-action-row");

    const label = doc.createElement("span");
    label.className = "portugal-cp-shield-toast__label";
    label.textContent = table.phishing;
    el.appendChild(label);

    const danger = doc.createElement("p");
    danger.className = "portugal-cp-shield-toast__danger-level";
    danger.setAttribute("data-testid", "result-danger-level");
    danger.textContent = table.dangerLevel;
    el.appendChild(danger);

    const ignore = doc.createElement("p");
    ignore.className = "portugal-cp-shield-toast__ignore-risk";
    ignore.setAttribute("data-testid", "result-ignore-risk");
    ignore.textContent = table.ignoreRisk;
    el.appendChild(ignore);

    const steps = doc.createElement("ol");
    steps.className = "portugal-cp-shield-toast__next-steps";
    steps.setAttribute("data-testid", "result-next-steps");
    steps.setAttribute("aria-label", table.nextStepsTitle);
    for (const line of [table.nextLeave, table.nextNoCreds, table.nextVerify]) {
      const li = doc.createElement("li");
      li.textContent = line;
      steps.appendChild(li);
    }
    el.appendChild(steps);

    const ms = Number(opts?.totalMs);
    if (Number.isFinite(ms) && ms >= 0) {
      const timing = doc.createElement("p");
      timing.className = "portugal-cp-shield-toast__timing";
      timing.setAttribute("data-testid", "halt-timing-chip");
      timing.textContent = `check ${Math.round(ms)}ms`;
      el.appendChild(timing);
    }

    return el;
  }

  const api = {
    COPY,
    resolveToastLang,
    buildPhishingToast,
    dismissLabel(lang) {
      const id = resolveToastLang(lang);
      return (COPY[id] || COPY.en).dismiss;
    }
  };

  global.__buusdoPhishingToastMount = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
