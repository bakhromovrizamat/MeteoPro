(function () {
  // Faqat PIN-kod bilan tasdiqlangan sening qurilmangda ishlaydi
  if (localStorage.getItem("mp_dev_verified") !== "1") return;

  window.__mpBetaActive = true;

  var oldStyle = document.getElementById("mp-beta-theme-style");
  if (oldStyle) oldStyle.remove();

  var oldBar = document.getElementById("mpThemeBar");
  if (oldBar) oldBar.remove();

  var oldRow = document.getElementById("mpBetaThemeRow");
  if (oldRow) oldRow.remove();

  var css = [
    "/* Gorizontal siljib ketishni butunlay bloklash */",
    "html, body, .screen {",
    "  max-width: 100vw !important;",
    "  overflow-x: hidden !important;",
    "}",

    "#mpBetaBadge {",
    "  position: fixed; top: 8px; right: 10px; z-index: 9998;",
    "  background: rgba(245, 158, 11, 0.92); color: #fff;",
    "  font-size: 9.5px; font-weight: 800; padding: 2px 7px;",
    "  border-radius: 99px; letter-spacing: 0.5px; pointer-events: none;",
    "  box-shadow: 0 2px 8px rgba(0,0,0,0.22);",
    "}",

    "/* Sozlamalar -> Dizayn uslubi ostidagi ixcham 3 ustunli panel */",
    "#mpBetaThemeRow {",
    "  display: grid;",
    "  grid-template-columns: repeat(3, minmax(0, 1fr));",
    "  gap: 6px;",
    "  width: 100%;",
    "  box-sizing: border-box;",
    "  padding: 6px 0 12px 0;",
    "  margin-top: -2px;",
    "  border-bottom: 1px solid rgba(148, 163, 184, 0.16);",
    "}",
    ".mp-ds-opt {",
    "  display: flex; align-items: center; justify-content: center; gap: 4px;",
    "  width: 100%; min-width: 0; box-sizing: border-box;",
    "  padding: 8px 4px; border-radius: 11px;",
    "  font-size: 11.5px; font-weight: 700; line-height: 1.2;",
    "  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;",
    "  border: 1px solid rgba(148, 163, 184, 0.25);",
    "  background: rgba(148, 163, 184, 0.12); color: inherit;",
    "  cursor: pointer; transition: all 0.18s ease;",
    "}",
    ".mp-ds-opt.mp-ds-active {",
    "  background: #0284c7 !important; color: #ffffff !important;",
    "  border-color: #38bdf8 !important;",
    "  box-shadow: 0 3px 10px rgba(2, 132, 199, 0.35) !important;",
    "}",
    ".mp-ds-dot {",
    "  width: 5px; height: 5px; border-radius: 50%; background: #f59e0b; flex-shrink: 0;",
    "}",
    ".mp-ds-opt.mp-ds-active .mp-ds-dot { background: #fde047; }",

    "/* ========================================================= */",
    "/* 3-DIZAYN: LIQUID GLASS PRO (Shaffof Oyna / iOS 26 uslubi) */",
    "/* ========================================================= */",
    "html[data-mp-theme='theme3'], html[data-mp-theme='theme3'] body {",
    "  background: radial-gradient(circle at 20% 0%, #1e40af 0%, #0f172a 48%, #060b16 100%) fixed !important;",
    "  color: #f8fafc !important;",
    "}",
    "html[data-mp-theme='theme3'] .screen {",
    "  background: transparent !important;",
    "}",
    "html[data-mp-theme='theme3'] [data-mp-surface='card'],",
    "html[data-mp-theme='theme3'] .mp-card,",
    "html[data-mp-theme='theme3'] .mp-mini,",
    "html[data-mp-theme='theme3'] .mp-idx-box,",
    "html[data-mp-theme='theme3'] .mp-acc-card,",
    "html[data-mp-theme='theme3'] #mpChannelBox {",
    "  background: rgba(255, 255, 255, 0.08) !important;",
    "  backdrop-filter: blur(18px) saturate(160%) !important;",
    "  -webkit-backdrop-filter: blur(18px) saturate(160%) !important;",
    "  border: 1px solid rgba(255, 255, 255, 0.22) !important;",
    "  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 8px 24px rgba(2, 6, 23, 0.28) !important;",
    "  border-radius: 20px !important;",
    "  color: #f8fafc !important;",
    "}",
    "html[data-mp-theme='theme3'] [data-mp-surface='nav'] {",
    "  background: rgba(255, 255, 255, 0.13) !important;",
    "  backdrop-filter: blur(22px) saturate(180%) !important;",
    "  -webkit-backdrop-filter: blur(22px) saturate(180%) !important;",
    "  border: 1px solid rgba(255, 255, 255, 0.28) !important;",
    "  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35) !important;",
    "}",

    "/* ========================================================= */",
    "/* 5-DIZAYN: AMOLED QORA (Sof Qora OLED + Neon Moviy)        */",
    "/* ========================================================= */",
    "html[data-mp-theme='theme5'], html[data-mp-theme='theme5'] body,",
    "html[data-mp-theme='theme5'] .screen {",
    "  background: #000000 !important;",
    "  color: #ffffff !important;",
    "}",
    "html[data-mp-theme='theme5'] [data-mp-surface='card'],",
    "html[data-mp-theme='theme5'] .mp-card,",
    "html[data-mp-theme='theme5'] .mp-mini,",
    "html[data-mp-theme='theme5'] .mp-idx-box,",
    "html[data-mp-theme='theme5'] .mp-acc-card,",
    "html[data-mp-theme='theme5'] #mpChannelBox {",
    "  background: #090b0f !important;",
    "  border: 1px solid rgba(56, 189, 248, 0.26) !important;",
    "  box-shadow: 0 0 18px rgba(14, 165, 233, 0.06) !important;",
    "  border-radius: 18px !important;",
    "  color: #f8fafc !important;",
    "}",
    "html[data-mp-theme='theme5'] [data-mp-surface='nav'] {",
    "  background: #07090c !important;",
    "  border: 1px solid rgba(56, 189, 248, 0.38) !important;",
    "  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.9) !important;",
    "}",

    "/* ========================================================= */",
    "/* 10-DIZAYN: AURORA ONE UI (Kosmik Binafsha-Moviy Kartalar) */",
    "/* ========================================================= */",
    "html[data-mp-theme='theme10'], html[data-mp-theme='theme10'] body {",
    "  background: linear-gradient(165deg, #0f0c29 0%, #1e1b4b 45%, #090d16 100%) fixed !important;",
    "  color: #f5f3ff !important;",
    "}",
    "html[data-mp-theme='theme10'] .screen {",
    "  background: transparent !important;",
    "}",
    "html[data-mp-theme='theme10'] [data-mp-surface='card'],",
    "html[data-mp-theme='theme10'] .mp-card,",
    "html[data-mp-theme='theme10'] .mp-mini,",
    "html[data-mp-theme='theme10'] .mp-idx-box,",
    "html[data-mp-theme='theme10'] .mp-acc-card,",
    "html[data-mp-theme='theme10'] #mpChannelBox {",
    "  background: rgba(30, 27, 75, 0.58) !important;",
    "  backdrop-filter: blur(14px) !important;",
    "  -webkit-backdrop-filter: blur(14px) !important;",
    "  border: 1px solid rgba(167, 139, 250, 0.26) !important;",
    "  box-shadow: 0 8px 22px rgba(9, 7, 28, 0.35) !important;",
    "  border-radius: 24px !important;",
    "  color: #f5f3ff !important;",
    "}",
    "html[data-mp-theme='theme10'] [data-mp-surface='nav'] {",
    "  background: rgba(24, 20, 62, 0.88) !important;",
    "  backdrop-filter: blur(18px) !important;",
    "  border: 1px solid rgba(167, 139, 250, 0.35) !important;",
    "  border-radius: 99px !important;",
    "}"
  ].join("\n");

  var style = document.createElement("style");
  style.id = "mp-beta-theme-style";
  style.textContent = css;
  document.head.appendChild(style);

  var BETA_THEMES = [
    { id: "theme3", label: "Glass Pro" },
    { id: "theme5", label: "AMOLED" },
    { id: "theme10", label: "Aurora UI" }
  ];

  function tagSurfaces() {
    var all = document.querySelectorAll("div, nav, section, article, button");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.id === "mpBetaBadge" || el.id === "mpBetaThemeRow" || el.dataset.mpBetaOpt || el.dataset.mpSurface) continue;

      var cs = window.getComputedStyle(el);
      var bg = cs.backgroundColor || "";
      var rad = parseFloat(cs.borderRadius) || 0;
      var pos = cs.position;
      var rect = el.getBoundingClientRect();

      if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") continue;

      if (pos === "fixed" && rect.bottom >= window.innerHeight - 40 && rect.height >= 42 && rect.height <= 90) {
        el.dataset.mpSurface = "nav";
      } else if (rad >= 10 && rect.height >= 34 && rect.width >= 55 && rect.width < window.innerWidth) {
        el.dataset.mpSurface = "card";
      }
    }
  }

  function syncSettingsButtons() {
    var cur = localStorage.getItem("mp_beta_theme") || "default";
    var opts = document.querySelectorAll("[data-mp-beta-opt]");
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].dataset.mpBetaOpt === cur) {
        opts[i].classList.add("mp-ds-active");
      } else {
        opts[i].classList.remove("mp-ds-active");
      }
    }
  }

  window.setMpBetaTheme = function (id) {
    localStorage.setItem("mp_beta_theme", id);
    if (!id || id === "default") {
      document.documentElement.removeAttribute("data-mp-theme");
    } else {
      document.documentElement.setAttribute("data-mp-theme", id);
    }
    tagSurfaces();
    syncSettingsButtons();
  };

  function injectIntoDesignStyleSection() {
    if (document.getElementById("mpBetaThemeRow")) {
      syncSettingsButtons();
      return;
    }

    var screens = document.querySelectorAll(".screen");
    var settingsRoot = document.getElementById("scr-settings") || screens[screens.length - 1] || document.body;
    if (!settingsRoot) return;

    // "Klassik" tugmasini topamiz
    var leaves = settingsRoot.querySelectorAll("button, div, span, label");
    var klassikLeaf = null;
    for (var i = 0; i < leaves.length; i++) {
      var el = leaves[i];
      if (el.children.length > 1) continue;
      var txt = (el.textContent || "").trim().toLowerCase();
      if (txt === "klassik") {
        klassikLeaf = el;
        break;
      }
    }
    if (!klassikLeaf) return;

    // "Klassik" va "Liquid Glass" ikkalasi turgan pill konteynerni topamiz
    var pillBox = klassikLeaf.parentElement;
    while (pillBox && pillBox !== settingsRoot) {
      var pTxt = (pillBox.textContent || "").toLowerCase();
      if (pTxt.indexOf("klassik") !== -1 && pTxt.indexOf("liquid") !== -1) {
        break;
      }
      pillBox = pillBox.parentElement;
    }
    if (!pillBox || pillBox === settingsRoot) return;

    // Asl Klassik / Liquid Glass bosilganda Beta dizayn o'chishi uchun ulaymiz
    var pillBtns = pillBox.querySelectorAll("button, div, span");
    for (var b = 0; b < pillBtns.length; b++) {
      var bTxt = (pillBtns[b].textContent || "").trim().toLowerCase();
      if ((bTxt === "klassik" || bTxt === "liquid glass") && !pillBtns[b].dataset.mpNativeHooked) {
        pillBtns[b].dataset.mpNativeHooked = "1";
        pillBtns[b].addEventListener("click", function () {
          window.setMpBetaTheme("default");
        }, true);
      }
    }

    // Asl qatorga (rowEl) tegmasdan, uning ostiga alohida 3 ustunli qator qo'shamiz
    var rowEl = pillBox.parentElement;
    if (!rowEl || !rowEl.parentNode) return;

    // Agar rowEl ichida "Dizayn uslubi" yozuvi bo'lmasa, bir pog'ona yuqoriga chiqamiz
    if ((rowEl.textContent || "").toLowerCase().indexOf("dizayn") === -1 && rowEl.parentElement && rowEl.parentElement !== settingsRoot) {
      rowEl = rowEl.parentElement;
    }

    // Asl qatorning pastki chizig'ini olib tashlaymiz, chiziq yangi panel ostida bo'ladi
    rowEl.style.borderBottom = "none";
    rowEl.style.paddingBottom = "6px";

    var betaRow = document.createElement("div");
    betaRow.id = "mpBetaThemeRow";

    var curTheme = localStorage.getItem("mp_beta_theme") || "default";
    BETA_THEMES.forEach(function (th) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mp-ds-opt" + (curTheme === th.id ? " mp-ds-active" : "");
      btn.dataset.mpBetaOpt = th.id;
      btn.innerHTML = '<span class="mp-ds-dot"></span><span>' + th.label + "</span>";
      btn.onclick = function (e) {
        e.stopPropagation();
        window.setMpBetaTheme(th.id);
      };
      betaRow.appendChild(btn);
    });

    rowEl.parentNode.insertBefore(betaRow, rowEl.nextSibling);
  }

  if (!document.getElementById("mpBetaBadge")) {
    var badge = document.createElement("div");
    badge.id = "mpBetaBadge";
    badge.textContent = "BETA";
    document.body.appendChild(badge);
  }

  var savedTheme = localStorage.getItem("mp_beta_theme") || "theme3";
  window.setMpBetaTheme(savedTheme);
  injectIntoDesignStyleSection();

  if (window.__mpRunStableCore) {
    window.__mpRunStableCore();
  }

  setTimeout(function () {
    tagSurfaces();
    injectIntoDesignStyleSection();
  }, 450);

  var obsTimer = null;
  var obs = new MutationObserver(function () {
    if (obsTimer) clearTimeout(obsTimer);
    obsTimer = setTimeout(function () {
      injectIntoDesignStyleSection();
    }, 250);
  });
  obs.observe(document.body, { childList: true, subtree: true });
})();
