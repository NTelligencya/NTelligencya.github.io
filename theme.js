/* ============================================================
   theme.js: light and dark view for pages with the shared header.

   Loaded in <head> without defer, so the stored choice is applied
   before the first paint. Dark is the default. The choice is kept
   in localStorage under "ntwi-theme"; if storage is unavailable the
   toggle still works for the current page.

   The toggle button is added to header.site .site-inner. The colours
   for the light view live in styles.css, section "LIGHT VIEW".
   Added to pages by tools/add-theme.js.
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'ntwi-theme';
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* choice lasts for this page only */ }
  }
  function isLight() { return root.getAttribute('data-theme') === 'light'; }
  function apply(light) {
    if (light) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
  }

  apply(stored() === 'light');

  function build() {
    var host = document.querySelector('header.site .site-inner');
    if (!host || host.querySelector('.theme-toggle')) return;

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';

    function paint() {
      button.textContent = isLight() ? 'Dark view' : 'Light view';
      button.setAttribute('aria-pressed', isLight() ? 'true' : 'false');
      button.title = isLight() ? 'Switch to the dark view' : 'Switch to the light view';
    }

    button.addEventListener('click', function () {
      var light = !isLight();
      apply(light);
      store(light ? 'light' : 'dark');
      paint();
    });

    paint();
    host.appendChild(button);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }

  /* Keep other open tabs in step with the choice. */
  window.addEventListener('storage', function (event) {
    if (event.key !== KEY) return;
    apply(event.newValue === 'light');
    var button = document.querySelector('.theme-toggle');
    if (button) {
      button.textContent = isLight() ? 'Dark view' : 'Light view';
      button.setAttribute('aria-pressed', isLight() ? 'true' : 'false');
    }
  });
})();
