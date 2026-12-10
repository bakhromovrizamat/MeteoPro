(function () {
  if (window.__mpPatch110Loaded) return;
  window.__mpPatch110Loaded = true;

  // O'zingizning maxfiy PIN-kodingiz (shu raqamni xohlaganingizga o'zgartirishingiz mumkin)
  var DEV_PIN = "5002";
  var BETA_JSON_URL = "https://raw.githubusercontent.com/bakhromovrizamat/MeteoPro/main/beta.json";

  var oldStyle = document.getElementById("mp-patch-style");
  if (oldStyle) oldStyle.remove();

  var style = document.createElement("style");
  style.id = "mp-patch-style";
  style.textContent = `
    #patchTipCard { display: none !important; }

    /* Oddiy foydalanuvchilar uchun ko'rinadigan versiya qatori */
    #mpSimpleVer {
      margin: 18px auto 92px;
      padding: 10px 16px;
      text-align: center;
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      user-select: none;
      cursor: pointer;
    }
    #mpSimpleVer span { color: #0284c7; font-weight: 700; }

    /* Faqat PIN kiritilgan qurilmada ochiladigan Beta panel */
    #mpChannelBox {
      margin: 16px 12px 94px;
      padding: 12px 14px;
      border-radius: 16px;
      border: 1px solid rgba(245, 158, 11, 0.35);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    #mpChannelBox.light { background: #ffffff; color: #0f172a; }
    #mpChannelBox.dark { background: #1e293b; color: #f8fafc; }
    .mp-ch-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .mp-ch-title { font-size: 13px; font-weight: 800; }
    .mp-ch-sub { font-size: 11px; opacity: 0.72; margin-top: 2px; }
    .mp-ch-actions { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-top: 10px; }
    .mp-ch-btn {
      border: none;
      border-radius: 10px;
      padding: 8px 6px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .mp-ch-btn.primary { background: #0284c7; color: #fff; }
    .mp-ch-btn.beta-on { background: rgba(245, 158, 11, 0.18); color: #d97706; }
    .mp-ch-btn.beta-off { background: rgba(16, 185, 129, 0.18); color: #059669; }
    .mp-ch-btn.lock { background: rgba(148, 163, 184, 0.2); color: inherit; }

    /* PIN va Beta yangilanish oynalari */
    .mp-overlay {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: rgba(15, 23, 42, 0.68);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .mp-bm-card {
      width: 100%;
      max-width: 330px;
      border-radius: 20px;
      padding: 18px;
      background: #1e293b;
      color: #f8fafc;
      border: 1px solid rgba(245, 158, 11, 0.35);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);
    }
    .mp-bm-badge {
      display: inline-block;
      font-size: 10px;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 99px;
      background: rgba(245, 158, 11, 0.2);
      color: #fbbf24;
      margin-bottom: 8px;
    }
    .mp-bm-title { font-size: 16px; font-weight: 800; margin-bottom: 4px; }
    .mp-bm-meta { font-size: 11.5px; opacity: 0.72; margin-bottom: 10px; }
    .mp-bm-notes {
      font-size: 12px;
      line-height: 1.45;
      white-space: pre-line;
      background: rgba(15, 23, 42, 0.45);
      padding: 10px;
      border-radius: 12px;
      margin-bottom: 14px;
    }
    .mp-pin-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid rgba(148, 163, 184, 0.35);
      background: #0f172a;
      color: #fff;
      font-size: 16px;
      font-weight: 700;
      text-align: center;
      letter-spacing: 4px;
      margin-bottom: 12px;
      outline: none;
    }
    .mp-bm-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .mp-bm-btns button {
      border: none;
      border-radius: 12px;
      padding: 10px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }

    /* 3D Ob-havo ikonkalari */
    .w3d-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      line-height: 1;
      filter: drop-shadow(0 5px 10px rgba(15, 23, 42, 0.16));
    }
    .w3d-hero { animation: w3dFloat 4.2s ease-in-out infinite; }
    .w3d-inline { margin-right: 4px; }
    @keyframes w3dFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }

    /* Ixcham Xabarlar & Sinoptik Tahlil */
    #mpNewsHub {
      padding: 8px 12px 92px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .mp-nh-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
    .mp-nh-title { font-size: 15px; font-weight: 800; }
    .mp-nh-date { font-size: 10.5px; opacity: 0.68; }
    .mp-nh-refresh {
      border: none;
      border-radius: 10px;
      padding: 6px 10px;
      font-size: 11px;
      font-weight: 700;
      background: rgba(2, 132, 199, 0.16);
      color: #0284c7;
      cursor: pointer;
    }
    .mp-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
      padding: 4px;
      border-radius: 13px;
      margin-bottom: 10px;
      background: rgba(148, 163, 184, 0.16);
    }
    .mp-tab-btn {
      border: none;
      border-radius: 10px;
      padding: 7px 8px;
      font-size: 11.5px;
      font-weight: 700;
      background: transparent;
      color: inherit;
      opacity: 0.72;
      cursor: pointer;
    }
    .mp-tab-btn.active { background: #0284c7; color: #ffffff; opacity: 1; }
    .mp-card { border-radius: 15px; padding: 10px 12px; margin-bottom: 8px; border: 1px solid rgba(148, 163, 184, 0.2); }
    .mp-card.light { background: #ffffff; color: #0f172a; }
    .mp-card.dark { background: #1e293b; color: #f8fafc; }
    .mp-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
    .mp-mini { border-radius: 14px; padding: 9px 10px; border: 1px solid rgba(148, 163, 184, 0.2); }
    .mp-mini.light { background: #ffffff; color: #0f172a; }
    .mp-mini.dark { background: #1e293b; color: #f8fafc; }
    .mp-mini-lbl { font-size: 10px; font-weight: 700; opacity: 0.7; margin-bottom: 3px; }
    .mp-mini-val { font-size: 14px; font-weight: 800; margin-bottom: 3px; }
    .mp-mini-sub { font-size: 10.5px; line-height: 1.3; opacity: 0.85; }
    .mp-grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 8px; }
    .mp-idx-box { border-radius: 13px; padding: 8px 6px; text-align: center; border: 1px solid rgba(148, 163, 184, 0.2); }
    .mp-idx-box.light { background: #ffffff; color: #0f172a; }
    .mp-idx-box.dark { background: #1e293b; color: #f8fafc; }
    .mp-idx-name { font-size: 10px; font-weight: 800; opacity: 0.68; }
    .mp-idx-num { font-size: 13px; font-weight: 800; margin: 2px 0; color: #0284c7; }
    .mp-idx-tag { font-size: 9.5px; font-weight: 700; opacity: 0.85; }
    .mp-row-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .mp-title-sm { font-size: 12.5px; font-weight: 700; }
    .mp-pill { font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 99px; white-space: nowrap; }
    .mp-pill.blue { background: rgba(14, 165, 233, 0.16); color: #0284c7; }
    .mp-pill.warn { background: rgba(245, 158, 11, 0.18); color: #d97706; }
    .mp-pill.cold { background: rgba(99, 102, 241, 0.18); color: #6366f1; }
    .mp-pill.green { background: rgba(16, 185, 129, 0.16); color: #059669; }
    .mp-text-sm { font-size: 11.5px; line-height: 1.38; opacity: 0.88; margin-top: 5px; }
    .mp-uz-chip {
      font-size: 11.2px;
      line-height: 1.36;
      margin-top: 6px;
      padding: 6px 8px;
      border-radius: 9px;
      background: rgba(2, 132, 199, 0.1);
      border-left: 3px solid #0284c7;
    }
    .mp-acc-card { border-radius: 14px; padding: 9px 11px; margin-bottom: 7px; border: 1px solid rgba(148, 163, 184, 0.2); cursor: pointer; }
    .mp-acc-card.light { background: #ffffff; color: #0f172a; }
    .mp-acc-card.dark { background: #1e293b; color: #f8fafc; }
    .mp-acc-body { display: none; margin-top: 6px; }
    .mp-acc-card.open .mp-acc-body { display: block; }
    .mp-orig-bar {
      width: 100%;
      border: none;
      background: transparent;
      color: inherit;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      padding: 0;
    }
    #mpOrigInner { margin-top: 8px; max-height: 140px; overflow-y: auto; font-size: 11.5px; }
  `;
  document.head.appendChild(style);

  function isDark() {
    var bg = window.getComputedStyle(document.body).backgroundColor || "";
    var m = bg.match(/\d+/g);
    if (!m || m.length < 3) return true;
    return (0.299 * Number(m[0]) + 0.587 * Number(m[1]) + 0.114 * Number(m[2])) < 128;
  }

  // --- YASHIRIN BETA KANAL TIZIMI ---
  function isDevVerified() {
    return localStorage.getItem("mp_dev_verified") === "1";
  }

  function isBetaEnabled() {
    return isDevVerified() && localStorage.getItem("mp_beta_enabled") === "1";
  }

  function openPinPrompt() {
    var old = document.getElementById("mpPinModal");
    if (old) old.remove();
    var m = document.createElement("div");
    m.id = "mpPinModal";
    m.className = "mp-overlay";
    m.innerHTML = `
      <div class="mp-bm-card">
        <div class="mp-bm-badge">🔐 DASTURCHI RUXSATI</div>
        <div class="mp-bm-title">Maxfiy PIN-kodni kiriting</div>
        <div class="mp-bm-meta">Beta sinov rejimi faqat muallif qurilmasi uchun</div>
        <input id="mpPinField" class="mp-pin-input" type="password" inputmode="numeric" maxlength="10" placeholder="••••" />
        <div class="mp-bm-btns">
          <button id="mpPinCancel" style="background:rgba(148,163,184,0.2);color:#e2e8f0">Bekor qilish</button>
          <button id="mpPinOk" style="background:#f59e0b;color:#fff">Tasdiqlash</button>
        </div>
      </div>
    `;
    document.body.appendChild(m);
    var inp = document.getElementById("mpPinField");
    setTimeout(function () { inp.focus(); }, 100);
    document.getElementById("mpPinCancel").onclick = function () { m.remove(); };
    document.getElementById("mpPinOk").onclick = function () {
      if ((inp.value || "").trim() === DEV_PIN) {
        m.remove();
        localStorage.setItem("mp_dev_verified", "1");
        localStorage.setItem("mp_beta_enabled", "1");
        renderSettingsFooter();
        window.checkBetaPatch(true);
      } else {
        inp.value = "";
        inp.style.borderColor = "#ef4444";
      }
    };
  }

  function showBetaModal(info, onInstall) {
    var old = document.getElementById("mpBetaModal");
    if (old) old.remove();
    var m = document.createElement("div");
    m.id = "mpBetaModal";
    m.className = "mp-overlay";
    m.innerHTML = `
      <div class="mp-bm-card">
        <div class="mp-bm-badge">🧪 BETA SINOV YANGILANISHI</div>
        <div class="mp-bm-title">${info.title || "Yangi Beta versiya"}</div>
        <div class="mp-bm-meta">Versiya: v${info.version} • Hajmi: ${info.size || "5 KB"}</div>
        <div class="mp-bm-notes">${info.notes || "Sinov funksiyalari tayyor."}</div>
        <div class="mp-bm-btns">
          <button id="mpBmLater" style="background:rgba(148,163,184,0.2);color:#e2e8f0">Keyinroq</button>
          <button id="mpBmInstall" style="background:#f59e0b;color:#fff">O‘rnatish</button>
        </div>
      </div>
    `;
    document.body.appendChild(m);
    document.getElementById("mpBmLater").onclick = function () { m.remove(); };
    document.getElementById("mpBmInstall").onclick = function () {
      m.remove();
      onInstall();
    };
  }

  window.checkBetaPatch = async function (manual) {
    if (!isBetaEnabled()) {
      if (window.checkForPatch) window.checkForPatch(manual);
      return;
    }
    try {
      var res = await fetch(BETA_JSON_URL + "?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) throw new Error("Beta topilmadi");
      var info = await res.json();
      var curBeta = localStorage.getItem("mp_beta_ver") || "";
      if (info.version && (info.version !== curBeta || manual)) {
        showBetaModal(info, function () {
          localStorage.setItem("mp_beta_ver", info.version);
          if (info.js) new Function(info.js)();
          renderSettingsFooter();
        });
      }
    } catch (e) {
      if (manual) alert("Beta serverga ulanib bo‘lmadi.");
    }
  };

  window.toggleBetaChannel = function () {
    if (!isDevVerified()) return;
    if (isBetaEnabled()) {
      localStorage.removeItem("mp_beta_enabled");
      localStorage.removeItem("mp_beta_ver");
      localStorage.removeItem("mp_beta_code");
      location.reload();
    } else {
      localStorage.setItem("mp_beta_enabled", "1");
      renderSettingsFooter();
      window.checkBetaPatch(true);
    }
  };

  window.lockDevBeta = function () {
    localStorage.removeItem("mp_dev_verified");
    localStorage.removeItem("mp_beta_enabled");
    localStorage.removeItem("mp_beta_ver");
    localStorage.removeItem("mp_beta_code");
    location.reload();
  };

  var tapCount = 0;
  var tapTimer = null;

  function renderSettingsFooter() {
    var oldVer = document.getElementById("patchSettingsVer");
    if (oldVer) oldVer.remove();
    var oldSimple = document.getElementById("mpSimpleVer");
    if (oldSimple) oldSimple.remove();
    var oldBox = document.getElementById("mpChannelBox");
    if (oldBox) oldBox.remove();

    var screens = document.querySelectorAll(".screen");
    var target = document.getElementById("scr-settings") || screens[screens.length - 1];
    if (!target) return;

    var stableVer = localStorage.getItem("meteopro_patch_ver") || "1.1.0";

    // Oddiy foydalanuvchilar uchun faqat oddiy versiya yozuvi (Beta tugmasi yo'q!)
    if (!isDevVerified()) {
      var simple = document.createElement("div");
      simple.id = "mpSimpleVer";
      simple.innerHTML = `MeteoPro • <span>Versiya v${stableVer}</span>`;
      simple.onclick = function () {
        tapCount++;
        if (tapTimer) clearTimeout(tapTimer);
        tapTimer = setTimeout(function () { tapCount = 0; }, 2000);
        if (tapCount >= 5) {
          tapCount = 0;
          openPinPrompt();
        }
      };
      target.appendChild(simple);
      return;
    }

    // Faqat PIN kiritilgan sizning qurilmangizda ko'rinadigan boshqaruv paneli
    var box = document.createElement("div");
    box.id = "mpChannelBox";
    box.className = isDark() ? "dark" : "light";

    var betaOn = isBetaEnabled();
    var betaVer = localStorage.getItem("mp_beta_ver");

    box.innerHTML = `
      <div class="mp-ch-row">
        <div>
          <div class="mp-ch-title">${betaOn ? "🧪 Beta sinov rejimi (Shaxsiy)" : "🛡️ Rasmiy rejim (Shaxsiy)"}</div>
          <div class="mp-ch-sub">Joriy versiya: <b>v${betaOn && betaVer ? betaVer : stableVer}</b></div>
        </div>
        <span class="mp-pill ${betaOn ? "warn" : "green"}">${betaOn ? "BETA" : "STABLE"}</span>
      </div>
      <div class="mp-ch-actions">
        <button class="mp-ch-btn ${betaOn ? "beta-off" : "beta-on"}" onclick="window.toggleBetaChannel()">
          ${betaOn ? "🛡️ Rasmiyga" : "🧪 Betaga"}
        </button>
        <button class="mp-ch-btn primary" onclick="window.checkBetaPatch(true)">
          🔄 Tekshirish
        </button>
        <button class="mp-ch-btn lock" onclick="window.lockDevBeta()">
          🔒 Yopish
        </button>
      </div>
    `;
    target.appendChild(box);
  }

  // --- ASOSIY (STABLE) YADRO FUNKSIYALAR ---
  var uid = 0;
  function svg3d(type, sz) {
    uid++;
    var p = "w3_" + uid + "_";
    var sun = `<defs><radialGradient id="${p}sg" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFFBEB"/><stop offset="45%" stop-color="#FDE047"/><stop offset="85%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#D97706"/></radialGradient></defs><circle cx="32" cy="32" r="18" fill="url(#${p}sg)"/><ellipse cx="26" cy="25" rx="6" ry="3.5" transform="rotate(-25 26 25)" fill="rgba(255,255,255,0.65)"/>`;
    var cloudDefs = `<linearGradient id="${p}c1" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="60%" stop-color="#F1F5F9"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient><linearGradient id="${p}c2" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient>`;
    var cloudBody = `<path d="M18 46h28a11 11 0 0 0 1.5-21.9A15 15 0 0 0 18.8 20 12.5 12.5 0 0 0 18 46z" fill="url(#${p}c1)"/><ellipse cx="27" cy="22" rx="8" ry="4.5" fill="rgba(255,255,255,0.85)"/>`;
    var darkCloud = `<linearGradient id="${p}dc" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#CBD5E1"/><stop offset="50%" stop-color="#64748B"/><stop offset="100%" stop-color="#334155"/></linearGradient><path d="M17 42h30a10.5 10.5 0 0 0 1.4-20.9A14.5 14.5 0 0 0 20.2 17 12 12 0 0 0 17 42z" fill="url(#${p}dc)"/>`;
    var drops = `<path d="M22 46c0 3.5-2.5 5.5-2.5 5.5S17 49.5 17 46a2.5 2.5 0 0 1 5 0z" fill="#0EA5E9"/><path d="M34 48c0 3.5-2.5 5.5-2.5 5.5S29 51.5 29 48a2.5 2.5 0 0 1 5 0z" fill="#0EA5E9"/><path d="M45 45c0 3.5-2.5 5.5-2.5 5.5S40 48.5 40 45a2.5 2.5 0 0 1 5 0z" fill="#0EA5E9"/>`;
    var inner = "";
    if (type === "sun") inner = sun;
    else if (type === "moon") inner = `<path d="M39 14a18 18 0 1 0 13 30.5A15.5 15.5 0 0 1 39 14z" fill="#E2E8F0"/><circle cx="49" cy="18" r="1.8" fill="#FEF08A"/>`;
    else if (type === "partly") inner = `<defs>${cloudDefs}</defs><circle cx="43" cy="22" r="12" fill="#FACC15"/>${cloudBody}`;
    else if (type === "cloud") inner = `<defs>${cloudDefs}</defs><path d="M25 36h23a8.5 8.5 0 0 0 1-16.9A11.5 11.5 0 0 0 27 16a9.5 9.5 0 0 0-2 20z" fill="url(#${p}c2)"/>${cloudBody}`;
    else if (type === "sunrain") inner = `<defs>${cloudDefs}</defs><circle cx="44" cy="20" r="11" fill="#FACC15"/><path d="M17 42h30a10.5 10.5 0 0 0 1.4-20.9A14.5 14.5 0 0 0 20.2 17 12 12 0 0 0 17 42z" fill="url(#${p}c1)"/>${drops}`;
    else if (type === "rain") inner = `<defs>${darkCloud}</defs>${drops}`;
    else if (type === "storm") inner = `<defs>${darkCloud}</defs><polygon points="33,34 25,47 32,47 28,59 42,43 34,43 38,34" fill="#FACC15"/>`;
    else if (type === "snow") inner = `<defs>${cloudDefs}</defs><path d="M17 42h30a10.5 10.5 0 0 0 1.4-20.9A14.5 14.5 0 0 0 20.2 17 12 12 0 0 0 17 42z" fill="url(#${p}c1)"/><g fill="#E0F2FE" stroke="#7DD3FC" stroke-width="1.4"><circle cx="21" cy="49" r="2.6"/><circle cx="32" cy="52" r="2.6"/><circle cx="43" cy="48" r="2.6"/></g>`;
    else inner = `<defs>${cloudDefs}</defs><rect x="10" y="20" width="44" height="5.5" rx="2.7" fill="url(#${p}c1)"/><rect x="15" y="30" width="38" height="5.5" rx="2.7" fill="url(#${p}c2)"/><rect x="11" y="40" width="42" height="5.5" rx="2.7" fill="url(#${p}c1)"/>`;
    return `<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" style="display:block">${inner}</svg>`;
  }

  var MAP = { "☀️":"sun","🌞":"sun","🌙":"moon","🌛":"moon","🌜":"moon","🌚":"moon","🌤️":"partly","🌤":"partly","⛅":"partly","🌥️":"partly","🌥":"partly","☁️":"cloud","☁":"cloud","🌦️":"sunrain","🌦":"sunrain","🌧️":"rain","🌧":"rain","⛈️":"storm","⛈":"storm","🌩️":"storm","🌩":"storm","❄️":"snow","❄":"snow","🌨️":"snow","🌨":"snow","🌫️":"fog","🌫":"fog","💨":"fog" };
  var RX = /(☀️|🌞|🌙|🌛|🌜|🌚|🌤️|🌤|⛅|🌥️|🌥|☁️|☁|🌦️|🌦|🌧️|🌧|⛈️|⛈|🌩️|🌩|❄️|❄|🌨️|🌨|🌫️|🌫|💨)/g;
  var busy = false;

  function upgradeIcons() {
    if (busy) return;
    busy = true;
    try {
      var homeRoot = document.querySelector(".screen") || document.body;
      var all = homeRoot.querySelectorAll("div,span,p,i,b,strong");
      for (var i = 0; i < all.length; i++) {
        var el = all[i];
        if (el.children.length > 0) continue;
        var raw = (el.textContent || "").trim();
        if (!raw || raw.length > 35 || !RX.test(raw)) continue;
        RX.lastIndex = 0;
        var fs = parseFloat(window.getComputedStyle(el).fontSize) || 16;
        var pure = raw.replace(RX, "").trim() === "";
        if (pure) {
          var m = raw.match(RX);
          var tp = MAP[m[0]] || "partly";
          var sz = fs >= 38 ? 80 : (fs >= 20 ? 30 : 22);
          var cls = fs >= 38 ? "w3d-wrap w3d-hero" : "w3d-wrap";
          el.innerHTML = `<span class="${cls}">${svg3d(tp, sz)}</span>`;
        } else {
          el.innerHTML = raw.replace(RX, function (ch) {
            return `<span class="w3d-wrap w3d-inline">${svg3d(MAP[ch] || "partly", 20)}</span>`;
          });
        }
      }
    } finally {
      busy = false;
    }
  }

  function windDir(d) {
    var a = ["Shimoldan", "Shimoli-sharqdan", "Sharqdan", "Janubi-sharqdan", "Janubdan", "Janubi-g‘arbdan", "G‘arbdan", "Shimoli-g‘arbdan"];
    return a[Math.round((((d % 360) + 360) % 360) / 45) % 8];
  }

  function todayStr() {
    var n = new Date();
    return String(n.getDate()).padStart(2, "0") + "." + String(n.getMonth() + 1).padStart(2, "0") + "." + n.getFullYear();
  }

  window.switchMpTab = function (tab) {
    var t1 = document.getElementById("mpTabBtn1");
    var t2 = document.getElementById("mpTabBtn2");
    var p1 = document.getElementById("mpPaneFlows");
    var p2 = document.getElementById("mpPaneCirc");
    if (!t1 || !t2 || !p1 || !p2) return;
    if (tab === "flows") {
      t1.classList.add("active"); t2.classList.remove("active");
      p1.style.display = "block"; p2.style.display = "none";
    } else {
      t2.classList.add("active"); t1.classList.remove("active");
      p2.style.display = "block"; p1.style.display = "none";
    }
  };

  async function loadSynopticData(force) {
    var pFlows = document.getElementById("mpPaneFlows");
    var pCirc = document.getElementById("mpPaneCirc");
    if (!pFlows || !pCirc) return;

    var key = "mp_syn_compact_" + todayStr();
    if (!force) {
      try {
        var cached = JSON.parse(localStorage.getItem(key) || "null");
        if (cached && cached.flows && cached.circ) {
          pFlows.innerHTML = cached.flows;
          pCirc.innerHTML = cached.circ;
          return;
        }
      } catch (e) {}
    }

    pFlows.innerHTML = `<div style="text-align:center;padding:16px;font-size:12px;opacity:0.75">🛰️ Havo oqimlari tahlil qilinmoqda...</div>`;
    var cls = isDark() ? "dark" : "light";

    try {
      var fUrl = "https://api.open-meteo.com/v1/forecast?latitude=43.1,42.5,39.2,39.9,37.7,64.1&longitude=58.8,68.8,64.5,67.2,-25.7,-21.9&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_direction_10m_dominant&current=temperature_2m,surface_pressure,wind_speed_10m,wind_direction_10m&forecast_days=5&timezone=Asia%2FTashkent";
      var mUrl = "https://marine-api.open-meteo.com/v1/marine?latitude=0.0,0.0,-5.0&longitude=-140.0,55.0,100.0&hourly=sea_surface_temperature&forecast_days=1&timezone=UTC";

      var results = await Promise.all([
        fetch(fUrl).then(function (r) { return r.json(); }),
        fetch(mUrl).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
      ]);

      var fd = results[0], md = results[1];
      var aral = fd[0], north = fd[1], sw = fd[2], uz = fd[3], azores = fd[4], iceland = fd[5];

      var tNow = Math.round(uz.current.temperature_2m);
      var min5 = Math.min.apply(null, uz.daily.temperature_2m_min);
      var drop = Math.round(uz.daily.temperature_2m_max[0] - min5);
      var coldGateT = Math.round(Math.min(aral.daily.temperature_2m_min[1], north.daily.temperature_2m_min[1]));

      var isCold = drop >= 6 || coldGateT <= -4;
      var coldBadge = isCold ? "Yaqinlashmoqda" : "Xavf past";
      var coldPill = isCold ? "cold" : "green";
      var coldUz = isCold
        ? `Yaqin 48–72 soatda Orol–Ural yo‘lagidan sovuq oqim kirib, harorat ${drop}°C ga pasayishi mumkin.`
        : `Ural va Qozog‘iston yo‘lagida keskin sovuq yorib kirishi yo‘q; harorat mavsumiy me’yorda saqlanadi.`;

      var wDir1 = windDir(uz.daily.wind_direction_10m_dominant[1]);
      var wSpd1 = Math.round(uz.daily.wind_speed_10m_max[1]);
      var rain3 = Math.round((uz.daily.precipitation_sum[1] + uz.daily.precipitation_sum[2] + sw.daily.precipitation_sum[1]) * 10) / 10;
      var flowNote = rain3 >= 1.5
        ? `Kaspiy–Eron nam oqimi bilan qo‘shilib, 72 soatda ${rain3} mm gacha yog‘in keltirishi mumkin.`
        : `Asosan quruq kontinental havo oqimi ustun; yog‘ingarchilik ehtimoli past.`;

      var flowsHtml = `
        <div class="mp-grid2">
          <div class="mp-mini ${cls}">
            <div class="mp-mini-lbl">❄️ SOVUQ OQIM FONI</div>
            <div class="mp-mini-val">${coldGateT}°C <span class="mp-pill ${coldPill}" style="font-size:9.5px">${coldBadge}</span></div>
            <div class="mp-mini-sub">Orol va Qozog‘iston shimoliy yo‘lagi</div>
          </div>
          <div class="mp-mini ${cls}">
            <div class="mp-mini-lbl">🌬️ KIRUVCHI OQIM</div>
            <div class="mp-mini-val">${wSpd1} km/s</div>
            <div class="mp-mini-sub">${wDir1} • Hozir ${tNow}°C</div>
          </div>
        </div>
        <div class="mp-card ${cls}">
          <div class="mp-row-head">
            <span class="mp-title-sm">🇺🇿 O‘zbekistonga ta’siri (72 soat)</span>
            <span class="mp-pill blue">Yog‘in: ${rain3} mm</span>
          </div>
          <div class="mp-uz-chip">${coldUz} ${flowNote}</div>
        </div>
      `;

      var ninoSst = (md && md[0] && md[0].hourly && md[0].hourly.sea_surface_temperature[0]) || 26.5;
      var ninoAnom = (ninoSst - 26.5).toFixed(1);
      var ninoShort = ninoAnom >= 0.5 ? "El-Ninyo" : (ninoAnom <= -0.5 ? "La-Ninya" : "Neytral");
      var ninoPill = ninoAnom >= 0.5 ? "warn" : (ninoAnom <= -0.5 ? "cold" : "blue");
      var ninoUz = ninoAnom >= 0.5
        ? "Tinch okeani isishi Markaziy Osiyoda namlik tashilishini va yog‘in ehtimolini oshiradi."
        : (ninoAnom <= -0.5
          ? "La-Ninya ta’sirida O‘zbekistonda quruqroq ob-havo va harorat tebranishlari kuchayadi."
          : `Niño 3.4 (${ninoSst.toFixed(1)}°C) me’yorda; O‘zbekiston ob-havosini mahalliy oqimlar belgilamoqda.`);

      var iodW = (md && md[1] && md[1].hourly && md[1].hourly.sea_surface_temperature[0]) || 28.2;
      var iodE = (md && md[2] && md[2].hourly && md[2].hourly.sea_surface_temperature[0]) || 28.0;
      var dmi = (iodW - iodE).toFixed(2);
      var iodShort = dmi >= 0.35 ? "Musbat" : (dmi <= -0.35 ? "Manfiy" : "Barqaror");
      var iodPill = dmi >= 0.35 ? "blue" : (dmi <= -0.35 ? "warn" : "green");
      var iodUz = dmi >= 0.35
        ? "Arab dengizidan janubi-g‘arbiy nam oqimlar O‘zbekiston janubi va markaziga faol kirib keladi."
        : (dmi <= -0.35
          ? "Sharqiy Hind okeani faollashgan; janubdan kiruvchi namlik oqimi susaygan."
          : `G‘arb (${iodW.toFixed(1)}°C) va Sharq (${iodE.toFixed(1)}°C) farqi barqaror; namlik oqimi o‘rtacha.`);

      var pDiff = Math.round(azores.current.surface_pressure - iceland.current.surface_pressure);
      var naoShort = pDiff >= 22 ? "Musbat" : (pDiff <= 10 ? "Manfiy" : "O‘zgaruvchan");
      var naoPill = pDiff <= 10 ? "cold" : (pDiff >= 22 ? "green" : "blue");
      var naoUz = pDiff <= 10
        ? "Atlantika oqimi bloklangan; Sibir va Shimoliy Yevropa sovuq havo massalari O‘zbekistonga tushishi mumkin."
        : (pDiff >= 22
          ? "Atlantika siklonlari shimoldan o‘tmoqda; O‘zbekistonga yumshoq g‘arbiy oqimlar kiradi."
          : `Azor–Islandiya bosim farqi ${pDiff} gPa; g‘arbiy va shimoli-g‘arbiy oqimlar almashib turibdi.`);

      var circHtml = `
        <div class="mp-grid3">
          <div class="mp-idx-box ${cls}"><div class="mp-idx-name">EL-NINYO</div><div class="mp-idx-num">${ninoAnom >= 0 ? "+" : ""}${ninoAnom}°C</div><div class="mp-idx-tag">${ninoShort}</div></div>
          <div class="mp-idx-box ${cls}"><div class="mp-idx-name">HIND DIPOLI</div><div class="mp-idx-num">${dmi >= 0 ? "+" : ""}${dmi}°C</div><div class="mp-idx-tag">${iodShort}</div></div>
          <div class="mp-idx-box ${cls}"><div class="mp-idx-name">ATLANTIKA</div><div class="mp-idx-num">${pDiff} gPa</div><div class="mp-idx-tag">${naoShort}</div></div>
        </div>
        <div class="mp-acc-card ${cls} open" onclick="this.classList.toggle('open')">
          <div class="mp-row-head"><span class="mp-title-sm">1. El-Ninyo / La-Ninya (ENSO)</span><span class="mp-pill ${ninoPill}">${ninoShort} ▾</span></div>
          <div class="mp-acc-body"><div class="mp-uz-chip">🇺🇿 ${ninoUz}</div></div>
        </div>
        <div class="mp-acc-card ${cls}" onclick="this.classList.toggle('open')">
          <div class="mp-row-head"><span class="mp-title-sm">2. Hind okeani dipoli (IOD)</span><span class="mp-pill ${iodPill}">${iodShort} ▾</span></div>
          <div class="mp-acc-body"><div class="mp-uz-chip">🇺🇿 ${iodUz}</div></div>
        </div>
        <div class="mp-acc-card ${cls}" onclick="this.classList.toggle('open')">
          <div class="mp-row-head"><span class="mp-title-sm">3. Atlantika sirkulyatsiyasi (NAO)</span><span class="mp-pill ${naoPill}">${naoShort} ▾</span></div>
          <div class="mp-acc-body"><div class="mp-uz-chip">🇺🇿 ${naoUz}</div></div>
        </div>
      `;

      pFlows.innerHTML = flowsHtml;
      pCirc.innerHTML = circHtml;
      try { localStorage.setItem(key, JSON.stringify({ flows: flowsHtml, circ: circHtml })); } catch (e) {}
    } catch (err) {
      pFlows.innerHTML = `<div class="mp-card ${cls}"><div class="mp-text-sm">⚠️ Ma’lumot yuklanmadi. <b>Yangilash</b> tugmasini bosing.</div></div>`;
    }
  }

  window.refreshMpSynoptic = function () { loadSynopticData(true); };

  function initCompactNews() {
    var screens = document.querySelectorAll(".screen");
    var newsScr = document.getElementById("scr-alerts") || document.getElementById("scr-news") || screens[2];
    if (!newsScr || document.getElementById("mpNewsHub")) return;

    var cls = isDark() ? "dark" : "light";
    var savedOrigNodes = [];
    var kids = Array.prototype.slice.call(newsScr.childNodes);
    for (var k = 0; k < kids.length; k++) {
      var node = kids[k];
      if (node.nodeType === 1 && (node.tagName === "SCRIPT" || node.tagName === "STYLE")) continue;
      savedOrigNodes.push(node);
    }

    var origWrap = document.createElement("div");
    origWrap.className = "mp-card " + cls;
    origWrap.style.marginTop = "8px";

    var toggleBtn = document.createElement("button");
    toggleBtn.className = "mp-orig-bar";
    toggleBtn.innerHTML = `<span>📩 Ilova xabarlari</span><span>▾</span>`;

    var inner = document.createElement("div");
    inner.id = "mpOrigInner";
    inner.style.display = "none";
    toggleBtn.onclick = function () { inner.style.display = inner.style.display === "none" ? "block" : "none"; };

    origWrap.appendChild(toggleBtn);
    origWrap.appendChild(inner);
    savedOrigNodes.forEach(function (n) { inner.appendChild(n); });
    if (!inner.textContent.trim()) origWrap.style.display = "none";

    var hub = document.createElement("div");
    hub.id = "mpNewsHub";
    hub.innerHTML = `
      <div class="mp-nh-top">
        <div>
          <div class="mp-nh-title">📡 Sinoptik Tahlil</div>
          <div class="mp-nh-date">Kunlik model tahlili • ${todayStr()}</div>
        </div>
        <button class="mp-nh-refresh" onclick="window.refreshMpSynoptic()">🔄 Yangilash</button>
      </div>
      <div class="mp-tabs">
        <button id="mpTabBtn1" class="mp-tab-btn active" onclick="window.switchMpTab('flows')">❄️ Havo oqimlari</button>
        <button id="mpTabBtn2" class="mp-tab-btn" onclick="window.switchMpTab('circ')">🌍 Sirkulyatsiyalar</button>
      </div>
      <div id="mpPaneFlows"></div>
      <div id="mpPaneCirc" style="display:none"></div>
    `;
    hub.appendChild(origWrap);
    newsScr.appendChild(hub);
    loadSynopticData(false);
  }

  window.__mpRunStableCore = function () {
    upgradeIcons();
    initCompactNews();
  };

  setTimeout(function () {
    renderSettingsFooter();
    if (isBetaEnabled()) {
      var cachedBeta = localStorage.getItem("mp_beta_code");
      if (cachedBeta) {
        try { new Function(cachedBeta)(); } catch (e) {}
      }
      window.checkBetaPatch(false);
    }
    if (!window.__mpBetaActive) {
      window.__mpRunStableCore();
    }
  }, 450);

  var debTimer = null;
  var obs = new MutationObserver(function () {
    if (debTimer) clearTimeout(debTimer);
    debTimer = setTimeout(upgradeIcons, 250);
  });
  obs.observe(document.body, { childList: true, subtree: true });
})();
