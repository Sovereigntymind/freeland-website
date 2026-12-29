/* GA4 loader and FL.track for pages in the /space/ look. Same rules as js/site.js. */
(function () {
  "use strict";
  var FL = window.FL = window.FL || {};
  /* GA4: loads on first interaction or after 3 s; preview builds mark every hit internal (PLAN R1-15). */
  var gaLoaded = false;
  function analyticsContext() {
    return FL.analyticsContext ? FL.analyticsContext() : { page_location: 'https://freelandme.com/', page_referrer: '' };
  }
  function loadGA() {
    if (gaLoaded || !FL.ga) return; gaLoaded = true;
    var cfg = analyticsContext();
    if (FL.env === "preview" || FL.internal) cfg.traffic_type = "internal";
    // Set safe defaults before loading GA or queuing its automatic page view.
    gtag("set", analyticsContext());
    gtag("js", new Date());
    gtag("config", FL.ga, cfg);
    var s = document.createElement("script");
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + FL.ga; s.async = true;
    document.head.appendChild(s);
  }
  setTimeout(loadGA, 3000);
  ["pointerdown", "keydown", "touchstart"].forEach(function (e) { window.addEventListener(e, loadGA, { once: true, passive: true }); });
  FL.track = function (name, params) {
    var safe = {}, context = analyticsContext();
    Object.keys(params || {}).forEach(function (key) {
      safe[key] = /(?:_path|_page)$/.test(key) ? (FL.analyticsPath ? FL.analyticsPath(params[key]) : '/') : params[key];
    });
    safe.page_location = context.page_location;
    safe.page_referrer = context.page_referrer;
    if (FL.env === "preview" || FL.internal) safe.traffic_type = "internal";
    loadGA();
    gtag("set", context);
    gtag("event", name, safe);
  };
})();
