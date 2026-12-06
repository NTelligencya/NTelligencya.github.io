(function () {
  'use strict';

  var chapters = Array.prototype.slice.call(document.querySelectorAll('.hp-chapter'));
  var header = document.querySelector('header.site');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var homeStage = document.querySelector('[data-scene="home"] .hp-stage');
  var carousel = homeStage ? homeStage.querySelector('.hp-home-carousel') : null;
  var scheduled = false;
  var parallaxFrame = 0;
  var parallaxStates = [];
  var parallaxStateByLayer = new WeakMap();
  var pointerStateByChapter = new WeakMap();
  var carouselFrame = 0;
  var carouselPointer = { x: 0, y: 0, rotation: 0, scale: 1 };
  var carouselCurrent = { x: 0, y: 0, rotation: 0, scale: 1 };

  if (!chapters.length) return;

  function clamp(value, min, max) {
    return Math.min(max === undefined ? 1 : max, Math.max(min === undefined ? 0 : min, value));
  }

  function measureHeader() {
    var height = header ? Math.ceil(header.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--hp-header-height', height + 'px');
    return height;
  }

  function setParallaxTarget(layer, x, y, brightness, halo, haloAlpha) {
    var state = parallaxStateByLayer.get(layer);

    if (!state) {
      state = {
        layer: layer,
        currentX: x,
        currentY: y,
        currentBrightness: brightness,
        currentHalo: halo,
        currentHaloAlpha: haloAlpha,
        targetX: x,
        targetY: y,
        targetBrightness: brightness,
        targetHalo: halo,
        targetHaloAlpha: haloAlpha
      };
      parallaxStateByLayer.set(layer, state);
      parallaxStates.push(state);
    }

    state.targetX = x;
    state.targetY = y;
    state.targetBrightness = brightness;
    state.targetHalo = halo;
    state.targetHaloAlpha = haloAlpha;
  }

  function applyParallaxMotion() {
    parallaxFrame = 0;
    var easing = 0.14;
    var largestDelta = 0;

    parallaxStates.forEach(function (state) {
      ['X', 'Y', 'Brightness', 'Halo', 'HaloAlpha'].forEach(function (key) {
        var currentKey = 'current' + key;
        var targetKey = 'target' + key;
        var delta = state[targetKey] - state[currentKey];
        state[currentKey] += delta * easing;
        largestDelta = Math.max(largestDelta, Math.abs(delta));
      });

      state.layer.style.setProperty('--hp-x', state.currentX.toFixed(2) + 'px');
      state.layer.style.setProperty('--hp-y', state.currentY.toFixed(2) + 'px');

      if (state.layer.classList.contains('hp-glow')) {
        state.layer.style.setProperty('--hp-bright', state.currentBrightness.toFixed(3));
        state.layer.style.setProperty('--hp-halo', state.currentHalo.toFixed(1) + 'px');
        state.layer.style.setProperty('--hp-halo-alpha', state.currentHaloAlpha.toFixed(3));
      }
    });

    if (largestDelta > 0.002) {
      parallaxFrame = window.requestAnimationFrame(applyParallaxMotion);
    }
  }

  function requestParallaxMotion() {
    if (parallaxFrame) return;
    parallaxFrame = window.requestAnimationFrame(applyParallaxMotion);
  }

  function update() {
    scheduled = false;
    var viewportHeight = window.innerHeight;
    var headerHeight = measureHeader();

    chapters.forEach(function (chapter) {
      var rect = chapter.getBoundingClientRect();
      if (rect.bottom < -viewportHeight || rect.top > viewportHeight * 2) return;

      /* Full-width page heroes are usually shorter than the viewport. Using
         the sticky-chapter travel formula made their entire motion range
         collapse into a single scroll pixel. Let them travel across their
         own visible height instead. */
      var isPageHero = chapter.classList.contains('hp-page-hero');
      var travel = isPageHero
        ? Math.max(1, rect.height)
        : Math.max(1, rect.height - viewportHeight + headerHeight);
      var progress = clamp((headerHeight - rect.top) / travel);
      var centred = (progress - 0.5) * 2;
      var motion = Number(chapter.getAttribute('data-motion') || 1);
      var scene = chapter.getAttribute('data-scene');
      var pointer = pointerStateByChapter.get(chapter) || { x: 0, y: 0 };

      chapter.querySelectorAll('[data-depth]').forEach(function (layer) {
        var depth = Number(layer.getAttribute('data-depth') || 0);
        var pointerX = isPageHero ? pointer.x * depth * 42 * motion : 0;
        var pointerY = isPageHero ? pointer.y * depth * 28 * motion : 0;
        var x = centred * depth * -28 * motion + pointerX;
        var y = centred * depth * 115 * motion + pointerY;
        var brightness = 1;
        var halo = 0;
        var haloAlpha = 0;

        if (layer.classList.contains('hp-glow')) {
          var lift = clamp((progress - 0.12) / 0.62);
          var brightnessGain = scene === 'tools' ? 0.18 : 0.14;
          var haloSize = scene === 'tools' ? 22 : 18;
          var haloAlphaMax = scene === 'tools' ? 0.26 : 0.22;
          brightness = 1 + lift * brightnessGain;
          halo = lift * haloSize;
          haloAlpha = lift * haloAlphaMax;
        }

        setParallaxTarget(layer, x, y, brightness, halo, haloAlpha);
      });
    });

    requestParallaxMotion();

    var pageTravel = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
    document.documentElement.style.setProperty('--hp-site-progress', clamp(window.scrollY / pageTravel).toFixed(4));
  }

  function requestUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }

  function updateChapterPointer(event) {
    var stage = event.currentTarget;
    var chapter = stage.closest('[data-pointer-motion]');
    if (!chapter) return;

    var rect = stage.getBoundingClientRect();
    pointerStateByChapter.set(chapter, {
      x: clamp((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
      y: clamp((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1
    });
    requestUpdate();
  }

  function resetChapterPointer(event) {
    var chapter = event.currentTarget.closest('[data-pointer-motion]');
    if (!chapter) return;
    pointerStateByChapter.set(chapter, { x: 0, y: 0 });
    requestUpdate();
  }

  function applyCarouselMotion(timestamp) {
    carouselFrame = 0;
    var t = (timestamp || window.performance.now()) * 0.001;
    var easing = 0.09;

    /* Subtle autonomous mechanical creep: a barely-perceptible slow sway and
       periodic stepper-motor nudge, summed cleanly with pointer parallax. */
    var idleSwayX = Math.sin(t * 0.46) * 1.35 + Math.sin(t * 1.18) * 0.35;
    var idleBobY = Math.cos(t * 0.62) * -1.45;
    var idleRock = Math.sin(t * 0.46 + 0.5) * 0.085;

    var targetX = carouselPointer.x + idleSwayX;
    var targetY = carouselPointer.y + idleBobY;
    var targetR = carouselPointer.rotation + idleRock;
    var targetS = carouselPointer.scale;

    carouselCurrent.x += (targetX - carouselCurrent.x) * easing;
    carouselCurrent.y += (targetY - carouselCurrent.y) * easing;
    carouselCurrent.rotation += (targetR - carouselCurrent.rotation) * easing;
    carouselCurrent.scale += (targetS - carouselCurrent.scale) * easing;

    var lift = clamp(-carouselCurrent.y / 8);
    homeStage.style.setProperty('--carousel-x', carouselCurrent.x.toFixed(2) + 'px');
    homeStage.style.setProperty('--carousel-y', carouselCurrent.y.toFixed(2) + 'px');
    homeStage.style.setProperty('--carousel-r', carouselCurrent.rotation.toFixed(3) + 'deg');
    homeStage.style.setProperty('--carousel-scale', carouselCurrent.scale.toFixed(4));
    homeStage.style.setProperty('--carousel-shadow-y', (10 + lift * 5).toFixed(2) + 'px');
    homeStage.style.setProperty('--carousel-shadow-blur', (16 + lift * 6).toFixed(2) + 'px');
    homeStage.style.setProperty('--carousel-shadow-alpha', (0.34 + lift * 0.06).toFixed(3));

    if (!document.hidden && !reducedMotion && finePointer) {
      carouselFrame = window.requestAnimationFrame(applyCarouselMotion);
    }
  }

  function requestCarouselMotion() {
    if (carouselFrame || reducedMotion || !finePointer) return;
    carouselFrame = window.requestAnimationFrame(applyCarouselMotion);
  }

  function updateCarouselTarget(event) {
    var rect = homeStage.getBoundingClientRect();
    var pointerX = clamp((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    var pointerY = clamp((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    var lift = clamp((1 - pointerY) / 2);

    carouselPointer.x = pointerX * 4;
    carouselPointer.y = lift * -8;
    carouselPointer.rotation = pointerX * 0.16;
    carouselPointer.scale = 1 + lift * 0.003;
    requestCarouselMotion();
  }

  function resetCarouselTarget() {
    carouselPointer.x = 0;
    carouselPointer.y = 0;
    carouselPointer.rotation = 0;
    carouselPointer.scale = 1;
    requestCarouselMotion();
  }

  measureHeader();
  if (!reducedMotion) {
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
  }
  if (carousel && finePointer && !reducedMotion) {
    homeStage.addEventListener('pointermove', updateCarouselTarget, { passive: true });
    homeStage.addEventListener('pointerleave', resetCarouselTarget);
    homeStage.addEventListener('pointercancel', resetCarouselTarget);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) requestCarouselMotion();
    });
    requestCarouselMotion();
  }
  if (finePointer && !reducedMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-pointer-motion] .hp-stage'), function (stage) {
      stage.addEventListener('pointermove', updateChapterPointer, { passive: true });
      stage.addEventListener('pointerleave', resetChapterPointer);
      stage.addEventListener('pointercancel', resetChapterPointer);
    });
  }
  update();
}());
