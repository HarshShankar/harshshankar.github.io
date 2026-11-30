/* Shared by every page: clean URLs and Microsoft Clarity analytics.
   To turn analytics on, paste your Clarity project ID between the quotes below. */
var CLARITY_ID = 'zly4572xiv';

(function () {
  var live = location.hostname === 'harshshankar.github.io';

  // 1. Clean URLs: show /toast instead of /toast.html in the address bar (live site only,
  //    since GitHub Pages serves /toast but a local preview server usually doesn't).
  if (live && /\.html$/.test(location.pathname)) {
    var clean = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
    history.replaceState(null, '', clean + location.search + location.hash);
  }

  // 2. Analytics: only on the live site, and only once an ID is set.
  if (!live || !CLARITY_ID) return;
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);

  // say so in the footer
  document.addEventListener('DOMContentLoaded', function () {
    var f = document.querySelector('footer');
    if (!f) return;
    var p = document.createElement('p');
    p.textContent = 'This site uses Microsoft Clarity to see how pages are used. No names, just clicks and scrolls.';
    p.style.cssText = 'margin:12px auto 0;font-size:12px;opacity:.6;text-align:center;max-width:1040px;padding:0 24px';
    f.appendChild(p);
  });

  var once = {};
  function ev(name) { if (once[name]) return; once[name] = 1; clarity('event', name); }
  function tag(k, v) { clarity('set', k, String(v)); }

  var page = location.pathname.replace(/\.html$/, '').replace(/^\/$/, '/home') || '/home';
  tag('page', page);
  var q = new URLSearchParams(location.search);
  if (q.get('utm_source')) tag('utm_source', q.get('utm_source'));
  if (q.get('utm_campaign')) tag('utm_campaign', q.get('utm_campaign'));

  var CASES = ['toast', 'gpu-demand-model', 'gpu-instances', 'lb-vpc', 'field-tech-portal', 'tax-rag'];
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a, button, [data-mode]');
    if (!el) return;
    var mode = el.getAttribute('data-mode');
    if (mode) { tag('visitor_role', mode); ev('role_' + mode); return; }
    if (el.id === 'lights') { ev('lights_game'); return; }
    var href = el.getAttribute('href') || '';
    if (/resume\.pdf/.test(href)) ev('resume_open');
    else if (/^mailto:/.test(href)) ev('email_click');
    else if (/calendar\.app\.google/.test(href)) ev('call_click');
    else if (/linkedin\.com/.test(href)) ev('linkedin_click');
    else if (/github\.com/.test(href)) ev('github_click');
    else {
      var slug = href.replace(/^\//, '').replace(/\.html.*$/, '').replace(/#.*$/, '');
      if (CASES.indexOf(slug) >= 0) ev('open_' + slug.replace(/-/g, '_'));
    }
  }, true);

  // Teardown pages: how far people read
  var src = document.getElementById('sources');
  if (src) src.addEventListener('toggle', function () { if (src.open) ev('sources_open'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { ev('reached_' + en.target.id.replace(/-/g, '_')); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -45% 0px' });
    [].forEach.call(document.querySelectorAll('.story .ch[id], .chs .ch[id]'), function (c) { io.observe(c); });
  }
  // Phone swipe deck: which card people got to
  var num = document.getElementById('dnum'), deepest = 1;
  if (num && 'MutationObserver' in window) {
    new MutationObserver(function () {
      var n = parseInt(num.textContent, 10);
      if (n) { ev('card_' + (n < 10 ? '0' : '') + n); if (n > deepest) { deepest = n; tag('deepest_card', n); } }
    }).observe(num, { childList: true, characterData: true, subtree: true });
  }
})();
