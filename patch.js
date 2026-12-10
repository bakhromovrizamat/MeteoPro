(function () {
  if (window.__mpPatch106Loaded) return;
  window.__mpPatch106Loaded = true;

  // 1. CSS stillarni qo'shish
  var style = document.createElement("style");
  style.id = "mp-patch-style";
  style.textContent = `
    #patchTipCard { display: none !important; }
    #patchSettingsVer {
      margin: 20px auto 95px;
      padding: 10px 16px;
      text-align: center;
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      cursor: pointer;
      user-select: none;
    }
    #patchSettingsVer span { color: #0284c7; font-weight: 700; }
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
    #mpNewsHub {
      padding: 10px 12px 96px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .mp-nh-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }
    .mp-nh-title { font-size: 16px; font-weight: 800; letter-spacing: -0.2px; }
    .mp-nh-sub { font-size: 11px; opacity: 0.72; margin-top: 2px; }
    .mp-nh-btn {
      border: none;
      border-radius: 12px;
      padding: 7px 11px;
      font-size: 11.5px;
      font-weight: 700;
      background: #0284c7;
      color: #fff;
      cursor: pointer;
      white-space: nowrap;
    }
    .mp-card {
      border-radius: 16px;
      padding: 12px 13px;
      margin-bottom: 10px;
      border: 1px solid rgba(148, 163, 184, 0.22);
      backdrop-filter: blur(10px);
    }
    .mp-card.light {
      background: rgba(255, 255, 255, 0.94);
      color: #0f172a;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
    }
    .mp-card.dark {
      background: rgba(30, 41, 59, 0.82);
      color: #f8fafc;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.22);
    }
    .mp-sec-label {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: #0284c7;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .mp-row {
      padding: 9px 0;
      border-top: 1px solid rgba(148, 163, 184, 0.18);
    }
    .mp-row:first-of-type { border-top: none; padding-top: 2px; }
    .mp-row:last-of-type { padding-bottom: 0; }
    .mp-row-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      margin-bottom: 4px;
    }
    .mp-name { font-size: 13px; font-weight: 700; }
    .mp-pill {
      font-size: 10.5px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 99px;
      white-space: nowrap;
    }
    .mp-pill.blue { background: rgba(14, 165, 233, 0.16); color: #0284c7; }
    .mp-pill.warn { background: rgba(245, 158, 11, 0.18); color: #d97706; }
    .mp-pill.cold { background: rgba(99, 102, 241, 0.18); color: #6366f1; }
    .mp-pill.green { background: rgba(16, 185, 129, 0.16); color: #059669; }
    .mp-desc { font-size: 12px; line-height: 1.45; opacity: 0.9; }
    .mp-uz {
      font-size: 11.8px;
      line-height: 1.42;
      margin-top: 5px;
      padding: 6px 9px;
      border-radius: 10px;
      background: rgba(2, 132, 199, 0.1);
    }
    .mp-orig-toggle {
      width: 100%;
      text-align: left;
      border: none;
      background: transparent;
      color: inherit;
      font-size: 12.5px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      padding: 0;
    }
    #mpOrigInner {
      margin-top: 8px;
      max-height: 170px;
      overflow-y: auto;
      font-size: 12px;
    }
  `;
  document.head.appendChild(style);

  // 2. 3D Realistik ob-havo ikonkalari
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

  // 3. Sozlamalar bo'limi pastiga versiya raqamini qo'yish
  function ensureSettingsVer() {
    if (document.getElementById("patchSettingsVer")) return;
    var screens = document.querySelectorAll(".screen");
    var target = document.getElementById("scr-settings") || screens[screens.length - 1];
    if (!target) return;
    var ver = localStorage.getItem("meteopro_patch_ver") || "1.0.6";
    var box = document.createElement("div");
    box.id = "patchSettingsVer";
    box.innerHTML = `MeteoPro • <span>Versiya v${ver}</span> (tekshirish)`;
    box.onclick = function () {
      if (window.checkForPatch) window.checkForPatch(true);
    };
    target.appendChild(box);
  }

  // 4. Xabarlar bo'limi: Sovuq havo oqimlari va 3 ta Global sirkulyatsiya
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

  async function loadSynopticData(force) {
    var body = document.getElementById("mpSynopticBody");
    if (!body) return;
    var key = "mp_synoptic_v2_" + todayStr();
    if (!force) {
      try {
        var cached = localStorage.getItem(key);
        if (cached) {
          body.innerHTML = cached;
          return;
        }
      } catch (e) {}
    }

    body.innerHTML = `<div style="text-align:center;padding:18px;font-size:12.5px;opacity:0.75">🛰️ Bugungi global sirkulyatsiya va havo oqimlari tahlil qilinmoqda...</div>`;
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
      var tMinArr = uz.daily.temperature_2m_min;
      var tMaxArr = uz.daily.temperature_2m_max;
      var min5 = Math.min.apply(null, tMinArr);
      var drop = Math.round(tMaxArr[0] - min5);
      var coldGateT = Math.round(Math.min(aral.daily.temperature_2m_min[1], north.daily.temperature_2m_min[1]));

      var coldStatus = "", coldPill = "", coldText = "", coldUz = "";
      if (drop >= 6 || coldGateT <= -4) {
        coldStatus = "Sovuq oqim yaqinlashmoqda";
        coldPill = "cold";
        coldText = `Shimoli-g‘arbiy (Orol/Ural) va Shimoliy (Qozog‘iston) yo‘laklarda harorat ${coldGateT}°C gacha pasayib, sovuq antitsiklon janubga siljimoqda.`;
        coldUz = `🇺🇿 <b>O‘zbekistonga ta’siri:</b> Yaqin 48–72 soat ichida havo harorati ${drop}°C gacha pasayishi, shimoliy va markaziy hududlarda shamol kuchayishi kutilmoqda.`;
      } else {
        coldStatus = "Kuchli sovuq xavfi past";
        coldPill = "green";
        coldText = `Ural va Qozog‘iston dashtlarida keskin Arktika yorib kirishi kuzatilmayapti (minimal fon ${coldGateT}°C).`;
        coldUz = `🇺🇿 <b>O‘zbekistonga ta’siri:</b> Havo massalari barqaror, keskin sovib ketish ehtimoli past; kechasi va kunduzi mavsumiy me’yor saqlanadi.`;
      }

      var wDir1 = windDir(uz.daily.wind_direction_10m_dominant[1]);
      var wSpd1 = Math.round(uz.daily.wind_speed_10m_max[1]);
      var rain3 = Math.round((uz.daily.precipitation_sum[1] + uz.daily.precipitation_sum[2] + sw.daily.precipitation_sum[1]) * 10) / 10;

      var flow1 = `<b>1. Asosiy oqim (${wDir1}):</b> Tezligi ${wSpd1} km/soat gacha; `;
      if (rain3 >= 1.5) {
        flow1 += `Janubi-g‘arbiy Kaspiy-Eron nam sikloni bilan qo‘shilib, respublika bo‘ylab ${rain3} mm gacha yog‘ingarchilik olib kelishi mumkin.`;
      } else {
        flow1 += `quruq kontinental havo massasi ustunlik qilib, asosan ochiq va o‘zgaruvchan bulutli ob-havo saqlanadi.`;
      }
      var flow2 = `<b>2. Qozog‘iston–Orol yo‘lagi:</b> Harorat diapazoni ${Math.round(aral.daily.temperature_2m_min[2])}°C .. +${Math.round(aral.daily.temperature_2m_max[2])}°C; ${windDir(aral.daily.wind_direction_10m_dominant[2])} esuvchi kuchsiz oqimlar kirib kelishi kutilmoqda.`;

      var ninoSst = (md && md[0] && md[0].hourly && md[0].hourly.sea_surface_temperature[0]) || 26.5;
      var ninoAnom = (ninoSst - 26.5).toFixed(1);
      var ninoPhase = ninoAnom >= 0.5 ? "El-Ninyo fazasi" : (ninoAnom <= -0.5 ? "La-Ninya fazasi" : "Neytral faza");
      var ninoPill = ninoAnom >= 0.5 ? "warn" : (ninoAnom <= -0.5 ? "cold" : "blue");
      var ninoUz = ninoAnom >= 0.5
        ? "Tinch okeani ekvatorial qismi isishi natijasida Markaziy Osiyoda namlik tashilishi faollashadi va yog‘ingarchilik ehtimoli oshadi."
        : (ninoAnom <= -0.5
          ? "La-Ninya ta’sirida O‘zbekistonda quruqroq antitsiklonik ob-havo va haroratning keskin tebranishlari tez-tez kuzatiladi."
          : `Tinch okeani harorati me’yorda (${ninoSst.toFixed(1)}°C); O‘zbekiston iqlimiga mahalliy sinoptik jarayonlar asosiy ta’sir ko‘rsatmoqda.`);

      var iodW = (md && md[1] && md[1].hourly && md[1].hourly.sea_surface_temperature[0]) || 28.2;
      var iodE = (md && md[2] && md[2].hourly && md[2].hourly.sea_surface_temperature[0]) || 28.0;
      var dmi = (iodW - iodE).toFixed(2);
      var iodPhase = dmi >= 0.35 ? "Musbat IOD" : (dmi <= -0.35 ? "Manfiy IOD" : "Muvozanatli IOD");
      var iodPill = dmi >= 0.35 ? "blue" : (dmi <= -0.35 ? "warn" : "green");
      var iodUz = dmi >= 0.35
        ? "G‘arbiy Hind okeani iliqroq; Arab dengizidan janubi-g‘arbiy nam oqimlar Qashqadaryo, Surxondaryo va Samarqand tomon yo‘nalishi kuchaygan."
        : (dmi <= -0.35
          ? "Sharqiy Hind okeani faol; O‘zbekiston janubiga kirib keluvchi tropik namlik oqimi sustlashgan."
          : `Hind okeani dipoli barqaror (farq ${dmi}°C); janubiy hududlarda namlik oqimi o‘rtacha darajada.`);

      var pDiff = Math.round(azores.current.surface_pressure - iceland.current.surface_pressure);
      var naoPhase = pDiff >= 22 ? "Musbat NAO" : (pDiff <= 10 ? "Manfiy NAO" : "O‘zgaruvchan NAO");
      var naoPill = pDiff <= 10 ? "cold" : (pDiff >= 22 ? "green" : "blue");
      var naoUz = pDiff <= 10
        ? "Atlantika g‘arbiy oqimlari susaygan (blokirovka); Shimoliy Yevropa va Sibir sovuq havo oqimlarining O‘zbekistonga tushish xavfi yuqori."
        : (pDiff >= 22
          ? "Atlantika siklonlari shimoldan o‘tmoqda; O‘zbekistonga nisbatan yumshoq g‘arbiy havo oqimlari kirib keladi."
          : `Azor–Islandiya bosim farqi ${pDiff} gPa; g‘arbiy va shimoli-g‘arbiy havo oqimlari navbatma-navbat almashib turibdi.`);

      var html = `
        <div class="mp-card ${cls}">
          <div class="mp-sec-label">
            <span>❄️ Sovuq va kiruvchi havo oqimlari</span>
            <span class="mp-pill ${coldPill}">${coldStatus}</span>
          </div>
          <div class="mp-desc">${coldText}</div>
          <div class="mp-uz">${coldUz}</div>
          <div class="mp-row" style="margin-top:8px">
            <div class="mp-row-top">
              <span class="mp-name">🌬️ O‘zbekistonga kirib keluvchi oqimlar (72 soat)</span>
              <span class="mp-pill blue">Hozir: ${tNow}°C</span>
            </div>
            <div class="mp-desc">${flow1}<br>${flow2}</div>
          </div>
        </div>

        <div class="mp-card ${cls}">
          <div class="mp-sec-label">
            <span>🌍 Global Iqlim Sirkulyatsiyalari</span>
            <span>Kunlik tahlil</span>
          </div>
          <div class="mp-row">
            <div class="mp-row-top">
              <span class="mp-name">1. El-Ninyo / La-Ninya (ENSO)</span>
              <span class="mp-pill ${ninoPill}">${ninoPhase} (${ninoAnom >= 0 ? "+" : ""}${ninoAnom}°C)</span>
            </div>
            <div class="mp-desc">Niño 3.4 okean yuzasi harorati: <b>${ninoSst.toFixed(1)}°C</b> (ECMWF/NOAA).</div>
            <div class="mp-uz">🇺🇿 ${ninoUz}</div>
          </div>
          <div class="mp-row">
            <div class="mp-row-top">
              <span class="mp-name">2. Hind okeani dipoli (IOD)</span>
              <span class="mp-pill ${iodPill}">${iodPhase} (${dmi >= 0 ? "+" : ""}${dmi}°C)</span>
            </div>
            <div class="mp-desc">G‘arbiy (${iodW.toFixed(1)}°C) va Sharqiy (${iodE.toFixed(1)}°C) Hind okeani harorat farqi.</div>
            <div class="mp-uz">🇺🇿 ${iodUz}</div>
          </div>
          <div class="mp-row">
            <div class="mp-row-top">
              <span class="mp-name">3. Atlantika sirkulyatsiyasi (NAO)</span>
              <span class="mp-pill ${naoPill}">${naoPhase} (${pDiff} gPa)</span>
            </div>
            <div class="mp-desc">Azor (${Math.round(azores.current.surface_pressure)} gPa) – Islandiya (${Math.round(iceland.current.surface_pressure)} gPa) bosim farqi.</div>
            <div class="mp-uz">🇺🇿 ${naoUz}</div>
          </div>
        </div>
      `;

      body.innerHTML = html;
      try { localStorage.setItem(key, html); } catch (e) {}
    } catch (err) {
      body.innerHTML = `<div class="mp-card ${cls}"><div class="mp-desc">⚠️ Jonli sinoptik ma’lumot yuklanmadi. <b>Yangilash</b> tugmasini qayta bosing.</div></div>`;
    }
  }

  window.refreshMpSynoptic = function () {
    loadSynopticData(true);
  };

  function initCompactNews() {
    var screens = document.querySelectorAll(".screen");
    var newsScr = document.getElementById("scr-alerts") || document.getElementById("scr-news") || screens[2];
    if (!newsScr || document.getElementById("mpNewsHub")) return;

    var cls = isDark() ? "dark" : "light";
    var origWrap = document.createElement("div");
    origWrap.className = "mp-card " + cls;

    var toggleBtn = document.createElement("button");
    toggleBtn.className = "mp-orig-toggle";
    toggleBtn.innerHTML = `<span>📩 Ilova bildirishnomalari (ixcham)</span><span>▾</span>`;

    var inner = document.createElement("div");
    inner.id = "mpOrigInner";
    inner.style.display = "none";
    toggleBtn.onclick = function () {
      inner.style.display = inner.style.display === "none" ? "block" : "none";
    };

    origWrap.appendChild(toggleBtn);
    origWrap.appendChild(inner);

    while (newsScr.firstChild) {
      inner.appendChild(newsScr.firstChild);
    }
    if (!inner.textContent.trim()) {
      origWrap.style.display = "none";
    }

    var hub = document.createElement("div");
    hub.id = "mpNewsHub";
    hub.innerHTML = `
      <div class="mp-nh-head">
        <div>
          <div class="mp-nh-title">📡 Sinoptik Tahlil & Xabarlar</div>
          <div class="mp-nh-sub">Har kunlik yangilanish • ${todayStr()}</div>
        </div>
        <button class="mp-nh-btn" onclick="window.refreshMpSynoptic()">🔄 Yangilash</button>
      </div>
    `;
    hub.appendChild(origWrap);

    var synBody = document.createElement("div");
    synBody.id = "mpSynopticBody";
    hub.appendChild(synBody);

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
