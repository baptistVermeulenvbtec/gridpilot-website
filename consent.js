/* Gridpilot · cookie-toestemming met Google Consent Mode v2
   ---------------------------------------------------------------
   Vul hieronder je ID's in en push. Niets anders aanpassen.
   Aanrader: werk met Google Tag Manager (gtm) en zet GA4, Google Ads,
   Meta Pixel, LinkedIn, TikTok … daarin. De banner geeft de toestemming
   door aan Tag Manager (Consent Mode v2 + event 'gp_consent').
   Zonder Tag Manager kan je ga4 / gads / metaPixel rechtstreeks invullen. */
(function () {
  'use strict';
  var CFG = {
    gtm: 'GTM-MTVMJZLG', // Google Tag Manager-container gridpilot.be
    ga4: '',        // bv. 'G-ABC123XYZ'   (enkel zonder Tag Manager)
    gads: '',       // bv. 'AW-123456789'  (enkel zonder Tag Manager)
    metaPixel: '',  // bv. '123456789012345' (enkel zonder Tag Manager)
    mode: 'advanced', // 'advanced' = Google-tags laden zonder cookies tot toestemming (modellering van conversies)
                      // 'basic'    = Google-tags laden pas na toestemming
    version: 1,       // verhoog dit als je nieuwe soorten cookies toevoegt: iedereen krijgt de vraag opnieuw
    maxAgeDays: 182   // keuze na 6 maanden opnieuw vragen
  };

  var KEY = 'gp_consent';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // 1. Standaard: alles wat niet noodzakelijk is staat UIT (vóór er ook maar één tag laadt)
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', functionality_storage: 'granted',
    personalization_storage: 'denied', security_storage: 'granted',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || c.v !== CFG.version) return null;
      if (Date.now() - c.t > CFG.maxAgeDays * 864e5) return null;
      return c;
    } catch (e) { return null; }
  }
  function g(b) { return b ? 'granted' : 'denied'; }

  var loaded = {};
  function addScript(src) {
    var s = document.createElement('script'); s.async = true; s.src = src;
    document.head.appendChild(s);
  }
  function loadGoogle() {
    if (loaded.google) return; loaded.google = true;
    if (CFG.gtm) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      addScript('https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CFG.gtm));
    } else if (CFG.ga4 || CFG.gads) {
      addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CFG.ga4 || CFG.gads));
      gtag('js', new Date());
      if (CFG.ga4) gtag('config', CFG.ga4);
      if (CFG.gads) gtag('config', CFG.gads);
    }
  }
  function loadMeta() {
    if (loaded.meta || !CFG.metaPixel || CFG.gtm) return; loaded.meta = true;
    /* Meta Pixel: laadt enkel na toestemming voor marketing */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CFG.metaPixel); window.fbq('track', 'PageView');
  }

  function apply(c, isNew) {
    gtag('consent', 'update', {
      analytics_storage: g(c.stat),
      ad_storage: g(c.mkt), ad_user_data: g(c.mkt), ad_personalization: g(c.mkt),
      personalization_storage: g(c.mkt)
    });
    window.dataLayer.push({ event: 'gp_consent', gp_statistiek: !!c.stat, gp_marketing: !!c.mkt, gp_nieuw: !!isNew });
    if (c.stat || c.mkt || CFG.mode === 'advanced') loadGoogle();
    if (c.mkt) loadMeta();
    else if (window.fbq && loaded.meta) window.fbq('consent', 'revoke');
  }
  function save(stat, mkt) {
    var old = read();
    var c = { v: CFG.version, t: Date.now(), stat: !!stat, mkt: !!mkt };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    apply(c, true);
    // Toestemming ingetrokken nadat tags al liepen: herladen zodat ze echt stoppen
    if (old && ((old.stat && !c.stat) || (old.mkt && !c.mkt))) location.reload();
  }

  var stored = read();
  if (stored) apply(stored, false);
  else if (CFG.mode === 'advanced') loadGoogle();

  // 2. Banner
  var CSS = '#gpc{position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;max-width:560px;margin-left:auto;' +
    'background:var(--raised,#fff);color:var(--text,#0C1F24);border:1px solid var(--line,#D9E0DC);border-radius:16px;' +
    'box-shadow:0 12px 40px rgba(12,31,36,.22);padding:22px 22px 18px;font:15px/1.5 Inter,system-ui,sans-serif}' +
    '#gpc[hidden]{display:none}#gpc h2{font:600 19px/1.25 "Space Grotesk",system-ui,sans-serif;margin:0 0 8px;letter-spacing:-.01em}' +
    '#gpc p{margin:0 0 14px;color:var(--muted,#56686B)}#gpc a{color:var(--teal,#0B7A68);text-decoration:underline}' +
    '#gpc .gpc-b{display:flex;flex-wrap:wrap;gap:8px}#gpc button{font:600 14.5px/1 Inter,system-ui,sans-serif;border-radius:8px;' +
    'padding:12px 16px;cursor:pointer;border:1.5px solid var(--teal,#0B7A68);flex:1 1 140px}' +
    '#gpc .gpc-s{background:var(--teal,#0B7A68);color:var(--on-teal,#fff)}#gpc .gpc-g{background:transparent;color:var(--teal,#0B7A68)}' +
    '#gpc button:focus-visible,#gpc input:focus-visible{outline:3px solid #FFB81C;outline-offset:2px}' +
    '#gpc .gpc-set{border-top:1px solid var(--line,#D9E0DC);margin:4px 0 14px;padding-top:6px}#gpc .gpc-set[hidden]{display:none}' +
    '#gpc label{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--line,#D9E0DC);cursor:pointer}' +
    '#gpc label:last-child{border-bottom:0}#gpc label b{display:block;font-weight:600;color:var(--text,#0C1F24)}' +
    '#gpc label span{color:var(--muted,#56686B);font-size:13.5px}#gpc input{margin-top:4px;width:18px;height:18px;accent-color:#0B7A68;flex:none}' +
    '@media(max-width:520px){#gpc{left:8px;right:8px;bottom:8px;padding:18px 16px 14px}#gpc button{flex-basis:100%}}';

  function build() {
    if (document.getElementById('gpc')) return document.getElementById('gpc');
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'gpc'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-labelledby', 'gpc-t'); d.setAttribute('aria-describedby', 'gpc-d');
    d.innerHTML =
      '<h2 id="gpc-t">Cookies op gridpilot.be</h2>' +
      '<p id="gpc-d">Noodzakelijke cookies houden de site werkend. Met jouw toestemming meten we ook bezoeken (statistiek) en stemmen we onze advertenties op Google, Facebook en Instagram af (marketing). Je kiest zelf en kan je keuze altijd wijzigen via ‘Cookie-instellingen’ onderaan. Meer in ons <a href="/cookies">cookiebeleid</a>.</p>' +
      '<div class="gpc-set" id="gpc-set" hidden>' +
        '<label><input type="checkbox" checked disabled><div><b>Noodzakelijk</b><span>Onthoudt je cookiekeuze en houdt de site veilig. Altijd aan.</span></div></label>' +
        '<label><input type="checkbox" id="gpc-stat"><div><b>Statistiek</b><span>Anoniem meten hoe de site gebruikt wordt (Google Analytics).</span></div></label>' +
        '<label><input type="checkbox" id="gpc-mkt"><div><b>Marketing</b><span>Advertenties meten en afstemmen (Google Ads, Meta/Facebook, Instagram).</span></div></label>' +
      '</div>' +
      '<div class="gpc-b">' +
        '<button type="button" class="gpc-s" data-a="none">Weigeren</button>' +
        '<button type="button" class="gpc-g" data-a="set">Instellingen</button>' +
        '<button type="button" class="gpc-s" data-a="all">Alles accepteren</button>' +
      '</div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('button') && e.target.closest('button').getAttribute('data-a');
      if (!a) return;
      if (a === 'all') { save(true, true); close(); }
      else if (a === 'none') { save(false, false); close(); }
      else if (a === 'set') { openSettings(); }
      else if (a === 'save') { save(document.getElementById('gpc-stat').checked, document.getElementById('gpc-mkt').checked); close(); }
    });
    return d;
  }
  function openSettings() {
    var set = document.getElementById('gpc-set'); set.hidden = false;
    var c = read() || {};
    document.getElementById('gpc-stat').checked = !!c.stat;
    document.getElementById('gpc-mkt').checked = !!c.mkt;
    var mid = document.querySelector('#gpc [data-a="set"]');
    mid.setAttribute('data-a', 'save'); mid.textContent = 'Keuze opslaan';
    document.getElementById('gpc-stat').focus();
  }
  function open(withSettings) {
    var d = build(); d.hidden = false;
    if (withSettings) openSettings();
  }
  function close() { var d = document.getElementById('gpc'); if (d) d.remove(); }

  window.gpCookieSettings = function () { close(); open(true); };
  function init() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); window.gpCookieSettings(); }
    });
    if (!read()) open(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
