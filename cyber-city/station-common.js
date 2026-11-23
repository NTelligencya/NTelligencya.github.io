(function () {
  'use strict';

  /* 1. Interactive 3-mode topology switcher + clickable SVG node inspector */
  document.querySelectorAll('.topo-panel').forEach(function (panel) {
    var modeTitleEl = panel.querySelector('[data-role="mode-title"]');
    var modeBodyEl = panel.querySelector('[data-role="mode-body"]');
    var nodeTitleEl = panel.querySelector('[data-role="node-title"]');
    var nodeBodyEl = panel.querySelector('[data-role="node-body"]');

    var modeButtons = panel.querySelectorAll('[data-topomode]');
    modeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-topomode');
        modeButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });

        panel.querySelectorAll('[data-layer]').forEach(function (layer) {
          var allowed = (layer.getAttribute('data-layer') || '').split(/\s+/);
          var show = allowed.indexOf('all') !== -1 || allowed.indexOf(mode) !== -1;
          layer.setAttribute('opacity', show ? '1' : '0.12');
        });

        panel.querySelectorAll('[data-show-only]').forEach(function (layer) {
          var target = layer.getAttribute('data-show-only');
          layer.setAttribute('opacity', target === mode ? '1' : '0');
        });

        if (modeTitleEl && btn.getAttribute('data-title')) {
          modeTitleEl.textContent = btn.getAttribute('data-title');
        }
        if (modeBodyEl && btn.getAttribute('data-summary')) {
          modeBodyEl.textContent = btn.getAttribute('data-summary');
        }
      });
    });

    var nodes = panel.querySelectorAll('.topo-node[data-nodetitle]');
    nodes.forEach(function (node) {
      node.addEventListener('click', function () {
        nodes.forEach(function (n) {
          n.classList.toggle('is-selected', n === node);
        });
        if (nodeTitleEl) {
          nodeTitleEl.textContent = node.getAttribute('data-nodetitle');
        }
        if (nodeBodyEl) {
          nodeBodyEl.textContent = node.getAttribute('data-nodedesc');
        }
      });
    });
  });

  /* 2. Copy-to-clipboard buttons on code cards */
  document.querySelectorAll('.copy-code-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.code-card');
      var pre = card ? card.querySelector('pre') : null;
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent).then(function () {
        var prev = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = prev; }, 1400);
      }).catch(function () {});
    });
  });

  /* 3. Persistent per-station learning & build checklists */
  document.querySelectorAll('ul.checklist-interactive[data-storage-key]').forEach(function (listEl) {
    var key = listEl.getAttribute('data-storage-key');
    var statusId = listEl.getAttribute('data-status-id');
    var statusEl = statusId ? document.getElementById(statusId) : null;
    var saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(key) || '{}');
    } catch (e) {
      saved = {};
    }

    var items = listEl.querySelectorAll('li[data-idx]');
    function updateStatus() {
      if (!statusEl) return;
      var done = listEl.querySelectorAll('li.done').length;
      statusEl.textContent = '// station checklist: ' + done + ' of ' + items.length + ' verified';
    }

    items.forEach(function (li) {
      var idx = li.getAttribute('data-idx');
      if (saved[idx]) li.classList.add('done');
      li.addEventListener('click', function () {
        li.classList.toggle('done');
        saved[idx] = li.classList.contains('done');
        try {
          localStorage.setItem(key, JSON.stringify(saved));
        } catch (e) {}
        updateStatus();
      });
    });

    updateStatus();
  });

  /* 4. Auto-upgrade SVG workbench placeholders to real photos once saved in assets/trotec city models/ */
  var STEM_ALIASES = {
    'ev-part-headunit': ['ev-part-headunit', 'v-part-headunit'],
    'waterfront-carousel': ['waterfront-carousel', 'crocodile-carousel', 'image2']
  };
  document.querySelectorAll('img[data-photo-stem]').forEach(function (imgEl) {
    var stem = imgEl.getAttribute('data-photo-stem');
    if (!stem) return;
    var stems = STEM_ALIASES[stem] || [stem];
    var exts = ['.jpeg', '.jpg', '.png', '.webp'];
    var candidates = [];
    stems.forEach(function (st) {
      exts.forEach(function (ex) {
        candidates.push('../assets/trotec%20city%20models/' + encodeURIComponent(st) + ex);
      });
    });
    (function tryNext(i) {
      if (i >= candidates.length) return;
      var url = candidates[i];
      var probe = new Image();
      probe.onload = function () {
        imgEl.setAttribute('src', url);
        imgEl.classList.remove('svg-contain');
        imgEl.style.objectFit = 'cover';
        imgEl.style.padding = '0';
        var parentVisual = imgEl.closest('.part-card-visual');
        if (parentVisual) parentVisual.style.padding = '0';
      };
      probe.onerror = function () { tryNext(i + 1); };
      probe.src = url;
    })(0);
  });
})();
