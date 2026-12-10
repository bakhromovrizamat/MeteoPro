(function () {
  // Faqat PIN-kod bilan tasdiqlangan qurilmada ishlaydi
  if (localStorage.getItem("mp_dev_verified") !== "1") return;

  window.__mpBetaActive = true;
  if (window.__mpBeta110Loaded) return;
  window.__mpBeta110Loaded = true;

  if (!document.getElementById("mpBetaBadge")) {
    var b = document.createElement("div");
    b.id = "mpBetaBadge";
    b.textContent = "BETA";
    b.style.cssText = "position:fixed;top:8px;right:10px;z-index:9998;background:rgba(245,158,11,0.92);color:#fff;font-size:9.5px;font-weight:800;padding:2px 7px;border-radius:99px;letter-spacing:0.5px;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,0.2)";
    document.body.appendChild(b);
  }

  if (window.__mpRunStableCore) {
    window.__mpRunStableCore();
  }
})();
