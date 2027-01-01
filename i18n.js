(() => {
  const I18N = {
    nl: {
      nav_scanner: "Scanner",
      nav_features: "Functies",
      nav_story: "Het verhaal",
      nav_forensics: "Forensiek",
      nav_privacy: "Privacy & Voorwaarden",
      nav_packages: "Pakketten",
      cta_webapp: "Open Web App",
      hero_title: "Multi-chain blockchain forensics & verifieerbare dossiers.",
      hero_sub: "Volg wallets en transacties over Bitcoin, Sui, Solana, Tron en EVM-netwerken zonder accountplicht. Exporteer overzichtelijke samenvattingen met SHA-256 verzegeling en QR-verificatie.",
      cta_play: "Download op Google Play",
      cta_start_web: "Start in Web App",
      cta_whitelabel: "White-label & Pakketten",
      scan_tag: "INTERAX MANTA · SNELLE WALLET- & NETWERKCHECK",
      scan_placeholder: "Plak wallet-adres of transactie-ID",
      net_auto: "Automatische opsporing",
      scan_btn: "Start analyse",
      f1_tag: "01 · KETENS",
      f1_title: "Automatische netwerkherkenning",
      f1_desc: "Herken direct het netwerk op basis van adres- of transactieformaat en volg routes met instelbare diepte.",
      f2_tag: "02 · INTEGRITEIT",
      f2_title: "SHA-256 & QR-verificatie",
      f2_desc: "Leg exports vast met een controleerbare hash en koppel gerelateerde wallet- en transactiedossiers.",
      f3_tag: "03 · LOKAAL",
      f3_title: "Privacy-first workflow",
      f3_desc: "Geen verplichte accountregistratie of centrale dossieropslag; rapportages blijven onder beheer van de gebruiker.",
      priv_title: "Privacy & Voorwaarden",
      priv_desc: "Interax Manta is een productlijn van Valuttaci. Scans en exports zijn gebaseerd op publieke blockchaindata en dienen uitsluitend ter informatie en analyse — niet als officieel juridisch document of financieel advies.",
      foot_pages: "Pagina's",
      foot_legal: "Juridisch",
      foot_risk: "<strong>AFM / MiCAR Risicowaarschuwing:</strong> Valuttaci en Interax Manta bieden uitsluitend informatieve en analytische softwarefuncties op basis van publieke blockchaindata — geen financieel advies, beleggingsadvies of vergunningplichtige cryptodienst."
    },
    en: {
      nav_scanner: "Scanner",
      nav_features: "Features",
      nav_story: "The story",
      nav_forensics: "Forensics",
      nav_privacy: "Privacy & Terms",
      nav_packages: "Packages",
      cta_webapp: "Open Web App",
      hero_title: "Multi-chain blockchain forensics & verifiable dossiers.",
      hero_sub: "Trace wallets and transactions across Bitcoin, Sui, Solana, Tron, and EVM networks with no account required. Export structured summaries with SHA-256 sealing and QR verification.",
      cta_play: "Get it on Google Play",
      cta_start_web: "Launch Web App",
      cta_whitelabel: "White-label & Pricing",
      scan_tag: "INTERAX MANTA · QUICK WALLET & NETWORK CHECK",
      scan_placeholder: "Paste wallet address or transaction ID",
      net_auto: "Auto-detect network",
      scan_btn: "Start analysis",
      f1_tag: "01 · CHAINS",
      f1_title: "Automatic network detection",
      f1_desc: "Instantly identify the network from address or transaction format and trace routes with adjustable depth.",
      f2_tag: "02 · INTEGRITY",
      f2_title: "SHA-256 & QR verification",
      f2_desc: "Lock exports with a verifiable hash and link related wallet and transaction dossiers.",
      f3_tag: "03 · LOCAL",
      f3_title: "Privacy-first workflow",
      f3_desc: "No mandatory account registration or central dossier storage; reports stay under user control.",
      priv_title: "Privacy & Terms",
      priv_desc: "Interax Manta is a product line of Valuttaci. Scans and exports rely on public blockchain data and are for informational and analytical purposes only — not an official legal document or financial advice.",
      foot_pages: "Pages",
      foot_legal: "Legal",
      foot_risk: "<strong>AFM / MiCAR Risk Warning:</strong> Valuttaci and Interax Manta provide informational and analytical software functions based on public blockchain data only — no financial advice, investment advice, or licensed crypto service."
    },
    sr: {
      nav_scanner: "Scanner",
      nav_features: "Sani di a e du",
      nav_story: "A tori",
      nav_forensics: "Forensiek",
      nav_privacy: "Privacy & Voorwaarden",
      nav_packages: "Pakketten",
      cta_webapp: "Opo Web App",
      hero_title: "Multi-chain blockchain forensics & dossier di yu kan luku bun.",
      hero_sub: "Folu wallet nanga transactie tapu Bitcoin, Sui, Solana, Tron nanga EVM-netwerk sondro account. Poti krin samenvatting nanga SHA-256 sroto nanga QR-kontrol.",
      cta_play: "Download tapu Google Play",
      cta_start_web: "Bigin ini Web App",
      cta_whitelabel: "White-label & Pakketten",
      scan_tag: "INTERAX MANTA · ESI WALLET- & NETWERK-KONTROL",
      scan_placeholder: "Poti wallet-adres of transactie-ID",
      net_auto: "Suku netwerk srefi",
      scan_btn: "Bigin luku",
      f1_tag: "01 · KETENS",
      f1_title: "A e sabi a netwerk srefi",
      f1_desc: "Sabi esi sortu netwerk a adres of transactie de tapu nanga folu a pasi te pe yu wani.",
      f2_tag: "02 · INTEGRITEIT",
      f2_title: "SHA-256 & QR-kontrol",
      f2_desc: "Sroto den export nanga wan hash di yu kan luku baka nanga fasi den dossier di abi wan banti.",
      f3_tag: "03 · LOKAAL",
      f3_title: "Privacy-first fasi fu wroko",
      f3_desc: "No abi fu meki wan account of kibri dossier na wan presi; den raport e tan na yu srefi.",
      priv_title: "Privacy & Voorwaarden",
      priv_desc: "Interax Manta na wan sani fu Valuttaci. Den scan nanga export e gebroiki publiku blockchain-data fu gi yu informatie nanga analyse nomo — no wan ofisiyeli lanti-papi of moni-rai.",
      foot_pages: "Pagina",
      foot_legal: "Lanti-wet",
      foot_risk: "<strong>AFM / MiCAR Warskow:</strong> Valuttaci nanga Interax Manta e gi nomo software-fasi fu luku publiku blockchain-data — no moni-rai, no belegging-rai, nanga no crypto-dienst di abi wan vergunning fanowdu."
    }
  };

  const GT_LANGUAGES = [
    { code: "nl", name: "Nederlands", cc: "nl" },
    { code: "en", name: "English", cc: "gb" },
    { code: "de", name: "Deutsch", cc: "de" },
    { code: "fr", name: "Français", cc: "fr" },
    { code: "es", name: "Español", cc: "es" },
    { code: "it", name: "Italiano", cc: "it" },
    { code: "pt", name: "Português", cc: "pt" },
    { code: "ar", name: "العربية", cc: "sa" },
    { code: "zh-CN", name: "中文 (简体)", cc: "cn" },
    { code: "ja", name: "日本語", cc: "jp" },
    { code: "ko", name: "한국어", cc: "kr" },
    { code: "pl", name: "Polski", cc: "pl" },
    { code: "tr", name: "Türkçe", cc: "tr" },
    { code: "uk", name: "Українська", cc: "ua" }
  ];

  function clearGoogTrans() {
    const host = location.hostname;
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    if (host) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${host}`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host}`;
    }
  }

  function applyGoogleLang(code) {
    const combo = document.querySelector("select.goog-te-combo");
    if (!combo) return false;
    combo.value = code;
    combo.dispatchEvent(new Event("change"));
    return true;
  }

  function updateTrigger(code, labelText) {
    const item = GT_LANGUAGES.find(l => l.code === code) || GT_LANGUAGES[0];
    const flag = document.getElementById("gt-trigger-flag");
    const label = document.getElementById("gt-trigger-label");
    if (flag) {
      flag.style.visibility = "";
      flag.src = `https://flagcdn.com/w40/${item.cc}.png`;
    }
    if (label) label.textContent = labelText || (code === "nl" ? "Talen" : item.name);
    document.querySelectorAll(".gt-option").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.code === code);
    });
  }

  window.setLanguage = function setLanguage(lang) {
    const dict = I18N[lang] || I18N.nl;
    document.documentElement.lang = lang;
    localStorage.setItem("interax_lang", lang);
    localStorage.removeItem("interax_gt_lang");

    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "foot_risk") el.innerHTML = dict[key];
      else el.textContent = dict[key];
    });
    const input = document.getElementById("ix-input");
    if (input && dict.scan_placeholder) input.placeholder = dict.scan_placeholder;

    clearGoogTrans();
    applyGoogleLang("");
    updateTrigger(lang === "en" ? "en" : "nl", lang === "sr" ? "SR" : lang === "en" ? "English" : "Talen");
  };

  window.selectGoogleLanguage = function selectGoogleLanguage(code) {
    localStorage.setItem("interax_gt_lang", code);
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    if (code === "nl") {
      clearGoogTrans();
      applyGoogleLang("");
      updateTrigger("nl", "Talen");
      return;
    }
    const ok = applyGoogleLang(code);
    if (!ok) {
      document.cookie = `googtrans=/nl/${code}; path=/`;
      location.reload();
      return;
    }
    updateTrigger(code);
  };

  window.googleTranslateElementInit = function googleTranslateElementInit() {
    if (!window.google || !google.translate) return;
    new google.translate.TranslateElement(
      {
        pageLanguage: "nl",
        includedLanguages: GT_LANGUAGES.map(l => l.code).join(","),
        autoDisplay: false
      },
      "google_translate_element"
    );
    const savedGt = localStorage.getItem("interax_gt_lang");
    if (savedGt && savedGt !== "nl") {
      setTimeout(() => applyGoogleLang(savedGt), 250);
    }
  };

  function initDropdown() {
    const trigger = document.getElementById("gt-trigger");
    const triggerFlag = document.getElementById("gt-trigger-flag");
    const menu = document.getElementById("gt-menu");
    const search = document.getElementById("gt-search");
    const list = document.getElementById("gt-list");
    if (!trigger || !menu || !list) return;

    if (triggerFlag) {
      triggerFlag.addEventListener("error", () => {
        triggerFlag.style.visibility = "hidden";
      });
    }

    function positionMenu() {
      if (window.innerWidth <= 760) {
        const rect = trigger.getBoundingClientRect();
        menu.style.top = `${Math.round(rect.bottom + 8)}px`;
      } else {
        menu.style.top = "";
      }
    }

    function renderList(filter = "") {
      const q = filter.trim().toLowerCase();
      const filtered = GT_LANGUAGES.filter(l =>
        l.name.toLowerCase().includes(q) || l.code.toLowerCase().includes(q)
      );
      list.innerHTML = filtered.map(l => `
        <button type="button" class="gt-option" role="option" data-code="${l.code}">
          <span class="gt-option-left">
            <img class="gt-flag" src="https://flagcdn.com/w40/${l.cc}.png" alt="" referrerpolicy="no-referrer" onerror="this.style.visibility='hidden'">
            <span>${l.name}</span>
          </span>
          <span class="gt-code">${l.code}</span>
        </button>
      `).join("");

      list.querySelectorAll(".gt-option").forEach(btn => {
        btn.addEventListener("click", () => {
          selectGoogleLanguage(btn.dataset.code);
          menu.classList.remove("open");
          menu.style.top = "";
          trigger.setAttribute("aria-expanded", "false");
        });
      });
    }

    renderList();

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(open));
      if (open) {
        positionMenu();
        if (search) {
          search.value = "";
          renderList("");
          setTimeout(() => search.focus(), 20);
        }
      } else {
        menu.style.top = "";
      }
    });

    window.addEventListener("resize", () => {
      if (menu.classList.contains("open")) positionMenu();
    }, { passive: true });

    search?.addEventListener("input", () => renderList(search.value));
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !trigger.contains(e.target)) {
        menu.classList.remove("open");
        menu.style.top = "";
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDropdown();
    const savedGt = localStorage.getItem("interax_gt_lang");
    if (savedGt && savedGt !== "nl") {
      updateTrigger(savedGt);
    } else {
      window.setLanguage(localStorage.getItem("interax_lang") || "nl");
    }
  });
})();
