(function () {
  if (window.__mpPatch107Loaded) return;
  window.__mpPatch107Loaded = true;

  var oldStyle = document.getElementById("mp-patch-style");
  if (oldStyle) oldStyle.remove();

  var style = document.createElement("style");
  style.id = "mp-patch-style";
  style.textContent = `
    #patchTipCard { display: none !important; }
    #patchSettingsVer {
      margin: 18px auto 92px;
      padding: 10px 16px;
      text-align: center;
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      cursor: pointer;
      user-select: none;
    }
    #patchSettingsVer span { color: #0284c7; font-weight: 700; }

    /* 3D Ob-havo ikonkalari */
    .w3d-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      line-height: 1;
      filter: drop-shadow(0 6px 12px rgba(15, 23, 42, 0.18));
    }
    .w3d-hero { animation: w3dFloat 4.2s ease-in-out infinite; }
    .w3d-inline { margin-right: 4px; filter: drop-shadow(0 2px 4px rgba(15, 23, 42, 0.15)); }
    @keyframes w3dFloat {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-4px) scale(1.03); }
    }

    /* Ixcham Xabarlar & Sinoptik Tahlil dizayni */
    #mpNewsHub {
      padding: 8px 12px 92px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .mp-nh-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .mp-nh-title { font-size: 15px; font-weight: 800; letter-spacing: -0.2px; }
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

    /* Segment Tablar */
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
      transition: all 0.2s ease;
    }
    .mp-tab-btn.active {
      background: #0284c7;
      color: #ffffff;
      opacity: 1;
      box-shadow: 0 3px 10px rgba(2, 132, 199, 0.3);
    }

    /* Kartochkalar */
    .mp-card {
      border-radius: 15px;
      padding: 10px 12px;
      margin-bottom: 8px;
      border: 1px solid rgba(148, 163, 184, 0.2);
      backdrop-filter: blur(10px);
    }
    .mp-card.light {
      background: rgba(255, 255, 255, 0.94);
      color: #0f172a;
      box-shadow: 0 3px 12px rgba(15, 23, 42, 0.05);
    }
    .mp-card.dark {
      background: rgba(30, 41, 59, 0.78);
      color: #f8fafc;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
    }

    /* 2 ustunli tezkor grid */
    .mp-grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 8px;
    }
    .mp-mini {
      border-radius: 14px;
      padding: 9px 10px;
      border: 1px solid rgba(148, 163, 184, 0.2);
    }
    .mp-mini.light { background: rgba(255, 255, 255, 0.94); color: #0f172a; }
    .mp-mini.dark { background: rgba(30, 41, 59, 0.78); color: #f8fafc; }
    .mp-mini-lbl { font-size: 10px; font-weight: 700; opacity: 0.7; margin-bottom: 3px; }
    .mp-mini-val { font-size: 14px; font-weight: 800; margin-bottom: 3px; }
    .mp-mini-sub { font-size: 10.5px; line-height: 1.3; opacity: 0.85; }

    /* 3 ustunli sirkulyatsiya strip */
    .mp-grid3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      margin-bottom: 8px;
    }
    .mp-idx-box {
      border-radius: 13px;
      padding: 8px 6px;
      text-align: center;
      border: 1px solid rgba(148, 163, 184, 0.2);
    }
    .mp-idx-box.light { background: rgba(255, 255, 255, 0.94); color: #0f172a; }
    .mp-idx-box.dark { background: rgba(30, 41, 59, 0.78); color: #f8fafc; }
    .mp-idx-name { font-size: 10px; font-weight: 800; opacity: 0.68; }
    .mp-idx-num { font-size: 13px; font-weight: 800; margin: 2px 0; color: #0284c7; }
    .mp-idx-tag { font-size: 9.5px; font-weight: 700; opacity: 0.85; }

    /* Status badge & matnlar */
    .mp-row-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .mp-title-sm { font-size: 12.5px; font-weight: 700; }
    .mp-pill {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 99px;
      white-space: nowrap;
    }
    .mp-pill.blue { background: rgba(14, 165, 233, 0.16); color: #0284c7; }
    .mp-pill.warn { background: rgba(245, 158, 11, 0.18); color: #d97706; }
    .mp-pill.cold { background: rgba(99, 102, 241, 0.18); color: #6366f1; }
    .mp-pill.green { background: rgba(16, 185, 129, 0.16); color: #059669; }

    .mp-text-sm {
      font-size: 11.5px;
      line-height: 1.38;
      opacity: 0.88;
      margin-top: 5px;
    }
    .mp-uz-chip {
      font-size: 11.2px;
      line-height: 1.36;
      margin-top: 6px;
      padding: 6px 8px;
      border-radius: 9px;
      background: rgba(2, 132, 199, 0.1);
      border-left: 3px solid #0284c7;
    }

    /* Akkordeon sirkulyatsiya kartalari */
    .mp-acc-card {
      border-radius: 14px;
      padding: 9px 11px;
      margin-bottom: 7px;
      border: 1px solid rgba(148, 163, 184, 0.2);
      cursor: pointer;
    }
    .mp-acc-card.light { background: rgba(255, 255, 255, 0.94); color: #0f172a; }
    .mp-acc-card.dark { background: rgba(30, 41, 59, 0.78); color: #f8fafc; }
    .mp-acc-sub { font-size: 11px; opacity: 0.75; margin-top: 2px; }
    .mp-acc-body { display: none; margin-top: 6px; }
    .mp-acc-card.open .mp-acc-body { display: block; }

    /* Ixcham bildirishnomalar */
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
    #mpOrigInner {
      margin-top: 8px;
      max-height: 140px;
      overflow-y: auto;
      font-size: 11.5px;
    }
  `;
  document.head.appendChild(style);

  // 3D Realistik ob-havo ikonkalari
  var uid = 0;
  function svg3d(type, sz) {
    uid++;
    var p = "w3_" + uid + "_";
    var sun = `<defs><radialGradient id="${p}sg" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFFBEB"/><stop offset="45%" stop-color="#FDE047"/><stop offset="85%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#D97706"/></radialGradient><radialGradient id="${p}gl" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="rgba(253,224,71,0.65)"/><stop offset="70%" stop-color="rgba(251,146,60,0.15)"/><stop offset="100%" stop-color="rgba(251,146,60,0)"/></radialGradient></defs><circle cx="32" cy="32" r="30" fill="url(#${p}gl)"/><circle cx="32" cy="32" r="17" fill="url(#${p}sg)"/><ellipse cx="26" cy="25" rx="6" ry="3.5" transform="rotate(-25 26 25)" fill="rgba(255,255,255,0.65)"/>`;
    var cloudDefs = `<linearGradient id="${p}c1" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="60%" stop-color="#F1F5F9"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient><linearGradient id="${p}c2" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient>`;
    var cloudBody = `<path d="M18 46h28a11 11 0 0 0 1.5-21.9A15 15 0 0 0 18.8 20 12.5 12.5 0 0 0 18 46z" fill="url(#${p}c1)"/><ellipse cx="27" cy="22" rx="8" ry="4.5" fill="rgba(255,255,255,0.85)"/>`;
    var darkCloud = `<linearGradient id="${p}dc" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#CBD5E1"/><stop offset="50%" stop-color="#64748B"/><stop offset="100%" stop-color="#334155"/></linearGradient><path d="M17 42h30a10.5 10.5 0 0 0 1.4-20.9A14.5 14.5 0 0 0 20.2 17 12 12 0 0 0 17 42z" fill="url(#${p}dc)"/><ellipse cx="27" cy="19" rx="8" ry="4" fill="rgba(255,255,255,0.45)"/>`;
    var drops = `<linearGradient id="${p}dr" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#BAE6FD"/><stop offset="50%" stop-color="#0EA5E9"/><stop offset="100%" stop-color="#0369A1"/></linearGradient><path d="M22 46c0 3.5-2.5 5.5-2.5 5.5S17 49.5 17 46a2.5 2.5 0 0 1 5 0z" fill="url(#${p}dr)"/><path d="M34 48c0 3.5-2.5 5.5-2.5 5.5S29 51.5 29 48a2.5 2.5 0 0 1 5 0z" fill="url(#${p}dr)"/><path d="M45 45c0 3.5-2.5 5.5-2.5 5.5S40 48.5 40 45a2.5 2.5 0 0 1 5 0z" fill="url(#${p}dr)"/>`;
    var inner = "";
    if (type === "sun") inner = sun;
    else if (type === "moon") inner = `<defs><radialGradient id="${p}mn" cx="30%" cy="25%" r="75%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="55%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#64748B"/></radialGradient></defs><circle cx="32" cy="32" r="26" fill="rgba(186,230,253,0.18)"/><path d="M39 14a18 18 0 1 0 13 30.5A15.5 15.5 0 0 1 39 14z" fill="url(#${p}mn)"/><circle cx="49" cy="18" r="1.8" fill="#FEF08A"/><circle cx="53" cy="27" r="1.2" fill="#E0F2FE"/>`;
    else if (type === "partly") inner = `<defs>${cloudDefs}<radialGradient id="${p}ps" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FEF9C3"/><stop offset="50%" stop-color="#FACC15"/><stop offset="100%" stop-color="#EA580C"/></radialGradient></defs><circle cx="43" cy="22" r="17" fill="rgba(253,224,71,0.35)"/><circle cx="43" cy="22" r="11.5" fill="url(#${p}ps)"/>${cloudBody}`;
    else if (type === "cloud") inner = `<defs>${cloudDefs}</defs><path d="M25 36h23a8.5 8.5 0 0 0 1-16.9A11.5 11.5 0 0 0 27 16a9.5 9.5 0 0 0-2 20z" fill="url(#${p}c2)"/>${cloudBody}`;
    else if (type === "sunrain") inner = `<defs>${cloudDefs}<radialGradient id="${p}sr" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FEF9C3"/><stop offset="55%" stop-color="#FACC15"/><stop offset="100%" stop-color="#EA580C"/></radialGradient></defs><circle cx="44" cy="20" r="11" fill="url(#${p}sr)"/><path d="M17 42h30a10.5 10.5 0 0 0 1.4-20.9A14.5 14.5 0 0 0 20.2 17 12 12 0 0 0 17 42z" fill="url(#${p}c1)"/>${drops}`;
    else if (type === "rain") inner = `<defs>${darkCloud}</defs>${drops}`;
    else if (type === "storm") inner = `<defs>${darkCloud}<linearGradient id="${p}lt" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FEF08A"/><stop offset="50%" stop-color="#FACC15"/><stop offset="100%" stop-color="#EA580C"/></linearGradient></defs><polygon points="33,34 25,47 32,47 28,59 42,43 34,43 38,34" fill="url(#${p}lt)"/>`;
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
      var oldTip = document.getElementById("patchTipCard");
      if (oldTip) oldTip.remove();
      var all = document.querySelectorAll("div,span,p,i,b,strong");
      for (var i = 0; i < all.length; i++) {
        var el = all[i];
        if (el.closest("nav,.nav,.bottom-nav,#patchModal,#patchSettingsVer,#proRadarWrap,#mpNewsHub")) continue;
        if (el.children.length > 0 && !el.dataset.w3d) continue;
        var raw = (el.dataset.w3dRaw || el.textContent || "").trim();
        if (!raw || !RX.test(raw)) continue;
        RX.lastIndex = 0;
        if (el.dataset.w3dDone === raw && el.querySelector(".w3d-wrap")) continue;
        var fs = parseFloat(window.getComputedStyle(el).fontSize) || 16;
        var pure = raw.replace(RX, "").trim() === "";
        if (pure) {
          var m = raw.match(RX);
          var tp = MAP[m[0]] || "partly";
          var sz = fs >= 38 ? 82 : (fs >= 20 ? 32 : 22);
          var cls = fs >= 38 ? "w3d-wrap w3d-hero" : "w3d-wrap";
          el.dataset.w3dRaw = raw;
          el.dataset.w3dDone = raw;
          el.innerHTML = `<span class="${cls}">${svg3d(tp, sz)}</span>`;
        } else if (raw.length < 45) {
          el.dataset.w3dRaw = raw;
          el.dataset.w3dDone = raw;
          el.innerHTML = raw.replace(RX, function (ch) {
            return `<span class="w3d-wrap w3d-inline">${svg3d(MAP[ch] || "partly", 20)}</span>`;
          });
        }
      }
    } finally {
      busy = false;
    }
  }

  function ensureSettingsVer() {
    var existing = document.getElementById("patchSettingsVer");
    var ver = localStorage.getItem("meteopro_patch_ver") || "1.0.7";
    if (existing) {
      existing.innerHTML = `MeteoPro • <span>Versiya v${ver}</span> (tekshirish)`;
      return;
    }
    var screens = document.querySelectorAll(".screen");
    var target = document.getElementById("scr-settings") || screens[screens.length - 1];
    if (!target) return;
    var box = document.createElement("div");
    box.id = "patchSettingsVer";
    box.innerHTML = `MeteoPro • <span>Versiya v${ver}</span> (tekshirish)`;
    box.onclick = function () {
      if (window.checkForPatch) window.checkForPatch(true);
    };
    target.appendChild(box);
  }

  function isDark() {
    var bg = window.getComputedStyle(document.body).backgroundColor || "";
    var m = bg.match(/\d+/g);
    if (!m || m.length < 3) return true;
    return (0.299 * Number(m[0]) + 0.587 * Number(m[1]) + 0.114 * Number(m[2])) < 128;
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
      t1.classList.add("active");
      t2.classList.remove("active");
      p1.style.display = "block";
      p2.style.display = "none";
    } else {
      t2.classList.add("active");
      t1.classList.remove("active");
      p2.style.display = "block";
      p1.style.display = "none";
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

      var fd = results[0];
      var md = results[1];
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

      // 3 ta Global Sirkulyatsiya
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
          <div class="mp-idx-box ${cls}">
            <div class="mp-idx-name">EL-NINYO</div>
            <div class="mp-idx-num">${ninoAnom >= 0 ? "+" : ""}${ninoAnom}°C</div>
            <div class="mp-idx-tag">${ninoShort}</div>
          </div>
          <div class="mp-idx-box ${cls}">
            <div class="mp-idx-name">HIND DIPOLI</div>
            <div class="mp-idx-num">${dmi >= 0 ? "+" : ""}${dmi}°C</div>
            <div class="mp-idx-tag">${iodShort}</div>
          </div>
          <div class="mp-idx-box ${cls}">
            <div class="mp-idx-name">ATLANTIKA</div>
            <div class="mp-idx-num">${pDiff} gPa</div>
            <div class="mp-idx-tag">${naoShort}</div>
          </div>
        </div>

        <div class="mp-acc-card ${cls} open" onclick="this.classList.toggle('open')">
          <div class="mp-row-head">
            <span class="mp-title-sm">1. El-Ninyo / La-Ninya (ENSO)</span>
            <span class="mp-pill ${ninoPill}">${ninoShort} ▾</span>
          </div>
          <div class="mp-acc-body">
            <div class="mp-uz-chip">🇺🇿 ${ninoUz}</div>
          </div>
        </div>

        <div class="mp-acc-card ${cls}" onclick="this.classList.toggle('open')">
          <div class="mp-row-head">
            <span class="mp-title-sm">2. Hind okeani dipoli (IOD)</span>
            <span class="mp-pill ${iodPill}">${iodShort} ▾</span>
          </div>
          <div class="mp-acc-body">
            <div class="mp-uz-chip">🇺🇿 ${iodUz}</div>
          </div>
        </div>

        <div class="mp-acc-card ${cls}" onclick="this.classList.toggle('open')">
          <div class="mp-row-head">
            <span class="mp-title-sm">3. Atlantika sirkulyatsiyasi (NAO)</span>
            <span class="mp-pill ${naoPill}">${naoShort} ▾</span>
          </div>
          <div class="mp-acc-body">
            <div class="mp-uz-chip">🇺🇿 ${naoUz}</div>
          </div>
        </div>
      `;

      pFlows.innerHTML = flowsHtml;
      pCirc.innerHTML = circHtml;
      try {
        localStorage.setItem(key, JSON.stringify({ flows: flowsHtml, circ: circHtml }));
      } catch (e) {}
    } catch (err) {
      pFlows.innerHTML = `<div class="mp-card ${cls}"><div class="mp-text-sm">⚠️ Ma’lumot yuklanmadi. <b>Yangilash</b> tugmasini bosing.</div></div>`;
    }
  }

  window.refreshMpSynoptic = function () {
    loadSynopticData(true);
  };

  function initCompactNews() {
    var screens = document.querySelectorAll(".screen");
    var newsScr = document.getElementById("scr-alerts") || document.getElementById("scr-news") || screens[2];
    if (!newsScr) return;

    var oldHub = document.getElementById("mpNewsHub");
    if (oldHub && oldHub.dataset.ver === "1.0.7") return;

    var cls = isDark() ? "dark" : "light";
    var savedOrigNodes = [];
    if (oldHub) {
      var prevOrig = oldHub.querySelector("#mpOrigInner");
      if (prevOrig) {
        while (prevOrig.firstChild) savedOrigNodes.push(prevOrig.firstChild);
      }
      oldHub.remove();
    } else {
      while (newsScr.firstChild) savedOrigNodes.push(newsScr.firstChild);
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
    toggleBtn.onclick = function () {
      inner.style.display = inner.style.display === "none" ? "block" : "none";
    };

    origWrap.appendChild(toggleBtn);
    origWrap.appendChild(inner);
    savedOrigNodes.forEach(function (n) { inner.appendChild(n); });
    if (!inner.textContent.trim()) origWrap.style.display = "none";

    var hub = document.createElement("div");
    hub.id = "mpNewsHub";
    hub.dataset.ver = "1.0.7";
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

  setTimeout(function () {
    upgradeIcons();
    ensureSettingsVer();
    initCompactNews();
  }, 400);

  var obs = new MutationObserver(function () {
    upgradeIcons();
    initCompactNews();
  });
  obs.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["class", "style"]
  });
})();
