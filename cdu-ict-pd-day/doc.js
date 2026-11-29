/* ICT, CS and Digital PD Day. Small enhancements; the page reads fully without them.
   1. "Show the whole file" on each skill block and email, and "Copy the email".
   2. The contents list marks the section currently in view and ticks the ones already passed.
   3. A progress bar in the header, with the current theme and section. No timings. */
(function () {
  'use strict';

  // 1. skill blocks
  document.querySelectorAll('[data-skillfile]').forEach(function (box) {
    var btn = box.querySelector('[data-expand]');
    var pre = box.querySelector('.skillfile__pre');
    if (!btn || !pre) return;
    if (pre.scrollHeight <= pre.clientHeight + 8) return;   // short file: nothing to expand
    btn.hidden = false;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = box.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Collapse the file' : 'Show the whole file';
      if (!open) box.scrollIntoView({ block: 'start' });
    });
  });

  // 1b. emails: copy the text to the clipboard
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.closest('[data-copyable]').querySelector('code');
      var done = function () {
        btn.classList.add('is-copied'); btn.textContent = 'Copied';
        setTimeout(function () { btn.classList.remove('is-copied'); btn.textContent = 'Copy the email'; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code.textContent).then(done, function () {});
      } else {
        // older browsers: select the text so it can be copied by hand
        var r = document.createRange(); r.selectNodeContents(code);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      }
    });
  });

  // 3. progress: a bar that fills as the page is scrolled, a mark where each theme starts,
  //    and the current theme, section and position (for example 7 / 23) in the header.
  var fill = document.getElementById('progress-fill');
  var bar = document.getElementById('progress');
  var themes = Array.prototype.slice.call(document.querySelectorAll('.theme'));
  function scrollable() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  function placeTicks() {
    if (!bar) return;
    bar.querySelectorAll('.progress__tick').forEach(function (t) { t.remove(); });
    themes.forEach(function (t, i) {
      if (i === 0) return;                                   // the first theme starts at the left edge
      var top = t.getBoundingClientRect().top + window.scrollY;
      var tick = document.createElement('span');
      tick.className = 'progress__tick';
      tick.style.left = Math.min(100, top / scrollable() * 100) + '%';
      bar.appendChild(tick);
    });
  }
  function paint() {
    if (!fill) return;
    var pct = Math.min(100, Math.max(0, window.scrollY / scrollable() * 100));
    fill.style.width = pct + '%';
    bar.setAttribute('aria-valuenow', String(Math.round(pct)));
  }
  placeTicks(); paint();
  window.addEventListener('scroll', paint, { passive: true });
  window.addEventListener('resize', function () { placeTicks(); paint(); });
  window.addEventListener('load', function () { placeTicks(); paint(); });   // images change the page height
  if ('ResizeObserver' in window) new ResizeObserver(function () { placeTicks(); paint(); }).observe(document.body);

  // 2. current section in the contents
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc__list a[href^="#"]'));
  var themeLinks = Array.prototype.slice.call(document.querySelectorAll('.toc__theme a'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
  if (!targets.length || !('IntersectionObserver' in window)) return;
  var current = null;
  function mark(id) {
    if (id === current) return;
    current = id;
    var idx = -1;
    links.forEach(function (a, i) { if (a.getAttribute('href') === '#' + id) idx = i; });
    links.forEach(function (a, i) {
      a.classList.toggle('is-current', i === idx);
      a.classList.toggle('is-done', idx > -1 && i < idx);     // sections above the current one
    });
    // header: which theme, which section, and how far through the list
    var el = document.getElementById(id), theme = null;
    themes.forEach(function (t) { if (t.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING || t === el) theme = t; });
    var wt = document.getElementById('where-theme'), ws = document.getElementById('where-sec'), wc = document.getElementById('where-count');
    if (wt) wt.textContent = theme ? theme.getAttribute('data-theme') : '';
    if (ws && idx > -1) ws.textContent = links[idx].textContent;
    if (wc && idx > -1) wc.textContent = (idx + 1) + ' / ' + links.length;
    themeLinks.forEach(function (a) { a.classList.toggle('is-current', !!theme && a.getAttribute('href') === '#' + theme.id); });
  }
  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    for (var i = 0; i < targets.length; i++) { if (visible[targets[i].id]) { mark(targets[i].id); return; } }
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  targets.forEach(function (t) { io.observe(t); });
  // fallback for the first paint: the section whose top is nearest above the reading line
  function nearest() {
    var line = window.innerHeight * 0.45, best = targets[0];
    targets.forEach(function (t) { if (t.getBoundingClientRect().top <= line) best = t; });
    mark(best.id);
  }
  nearest();
  window.addEventListener('scroll', function () { if (!Object.keys(visible).some(function (k) { return visible[k]; })) nearest(); }, { passive: true });
})();
