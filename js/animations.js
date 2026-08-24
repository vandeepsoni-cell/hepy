/* ==========================================================================
   HEPY ALGAE — animations.js
   The motion system. GSAP + ScrollTrigger own everything scroll-driven;
   ambient loops live in animations.css.

   House rules for this build:
     · slow, weighted easing (power3 / expo out) — never bounce or elastic
     · nothing moves more than ~40px on entrance
     · every timeline is transform/opacity only
     · `prefers-reduced-motion` short-circuits the whole module
   ========================================================================== */

window.HEPY = window.HEPY || {};

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined';

  var EASE = 'power3.out';
  var EASE_SOFT = 'power2.out';

  /* ------------------------------------------------------------ hero load */

  function hero(onDone) {
    if (!hasGSAP || reduce) { if (onDone) onDone(); return; }

    var tl = gsap.timeline({ defaults: { ease: EASE }, onComplete: onDone });

    tl.fromTo('.hero__mark',
        { opacity: 0, scale: .78, filter: 'blur(6px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.5, ease: 'expo.out' }, 0.05)
      .fromTo('.hero__est', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .9 }, 0.5)
      .fromTo('.hero__title .line > span',
        { opacity: 0, yPercent: 118 },
        { opacity: 1, yPercent: 0, duration: 1.25, stagger: .12, ease: 'expo.out' }, 0.55)
      .fromTo('.hero__sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, 1.05)
      .fromTo('.hero__copy', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, 1.18)
      .fromTo('.hero__cta', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1 }, 1.32)
      .fromTo('.hero__promise', { opacity: 0 }, { opacity: .82, duration: 1.2 }, 1.5)
      .fromTo('.hero__pack',
        { opacity: 0, y: 90, rotate: 5 },
        { opacity: 1, y: 0, rotate: 0, duration: 1.8, ease: 'expo.out' }, 0.75)
      .fromTo('.botanical', { opacity: 0 }, { opacity: .12, duration: 2 }, 0.4);

    return tl;
  }

  /* --------------------------------------------------------- scroll reveal */

  function reveals() {
    if (!hasGSAP || reduce) return;

    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1.05, ease: EASE,
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });

    /* gold rules draw themselves */
    gsap.utils.toArray('.eyebrow i').forEach(function (el) {
      gsap.to(el, {
        scaleX: 1, duration: 1.1, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });

    /* staggered grids read better than one big fade */
    [['.facts .fact', .07], ['.ben-grid .ben', .07], ['.who__grid .who__c', .06],
     ['.guj__grid .guj__c', .05], ['.care__list li', .05], ['.chips .chip', .08]]
      .forEach(function (pair) {
        var items = gsap.utils.toArray(pair[0]);
        if (!items.length) return;
        gsap.to(items, {
          opacity: 1, y: 0, duration: 1, ease: EASE, stagger: pair[1],
          scrollTrigger: { trigger: items[0].parentNode, start: 'top 84%', once: true }
        });
      });
  }

  /* -------------------------------------------------------------- parallax */

  function parallax() {
    if (!hasGSAP || reduce) return;

    gsap.utils.toArray('[data-parallax]').forEach(function (el) {
      var depth = parseFloat(el.getAttribute('data-parallax')) || .1;
      gsap.to(el, {
        yPercent: -depth * 100,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    });

    /* hero botanicals drift at different rates as the hero exits */
    gsap.to('.botanical--a', {
      yPercent: -18, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
    });
    gsap.to('.botanical--b', {
      yPercent: 26, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
    });
    gsap.to('.hero__pack', {
      yPercent: -14, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 }
    });
  }

  /* --------------------------------------------------------- nutrition arc */

  function nutrition() {
    if (!hasGSAP) return;
    var section = document.getElementById('nutrition');
    if (!section) return;

    var arc = section.querySelector('.arc');
    var count = section.querySelector('.count');
    var nodes = section.querySelectorAll('.node');

    if (reduce) {
      if (arc) arc.style.strokeDashoffset = 0;
      if (count) count.textContent = count.getAttribute('data-count-to');
      return;
    }

    ScrollTrigger.create({
      trigger: section,
      start: 'top 62%',
      once: true,
      onEnter: function () {
        var tl = gsap.timeline({ defaults: { ease: EASE } });

        if (arc) tl.to(arc, { strokeDashoffset: 100 - 62, duration: 2, ease: 'expo.out' }, 0);

        if (count) {
          var target = { v: 0 };
          tl.to(target, {
            v: parseFloat(count.getAttribute('data-count-to')) || 0,
            duration: 2, ease: 'power2.out',
            onUpdate: function () { count.textContent = Math.round(target.v); }
          }, 0);
        }

        tl.from(nodes, {
          opacity: 0, y: 26, scale: .85, duration: 1, stagger: .06, ease: 'expo.out'
        }, .25);

        tl.from(section.querySelectorAll('.orbit__spokes line'), {
          opacity: 0, duration: 1, stagger: .04
        }, .35);
      }
    });
  }

  function benefitOrbit() {
    if (!hasGSAP || reduce) return;
    var section = document.getElementById('orbit');
    if (!section) return;

    ScrollTrigger.create({
      trigger: section, start: 'top 62%', once: true,
      onEnter: function () {
        gsap.from(section.querySelectorAll('.node'), {
          opacity: 0, scale: .82, duration: 1, stagger: .05, ease: 'expo.out'
        });
        gsap.from(section.querySelector('.orbit__core'), {
          opacity: 0, scale: .9, duration: 1.3, ease: 'expo.out'
        });
      }
    });
  }

  /* ------------------------------------------------------ horizontal steps */

  function howHorizontal() {
    if (!hasGSAP || reduce) return;
    if (window.innerWidth <= 768) return; // mobile scroll-snaps natively

    var track = document.getElementById('howTrack');
    var rail = document.getElementById('howRail');
    if (!track || !rail) return;

    var distance = rail.scrollWidth - window.innerWidth + 80;
    if (distance <= 40) return; // already fits — no pin needed

    gsap.to(rail, {
      x: -distance,
      ease: 'none',
      scrollTrigger: {
        trigger: track,
        start: 'top 18%',
        end: '+=' + distance,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    /* `fromTo` + immediateRender:false so a deep-link or reload part-way down
       the page never leaves the cards stuck at opacity 0. */
    gsap.fromTo(rail.querySelectorAll('.step'),
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1, stagger: .1, ease: EASE, immediateRender: false,
        scrollTrigger: { trigger: track, start: 'top 92%', once: true }
      });
  }

  /* ---------------------------------------------------- pinned brand story */

  function story() {
    var section = document.getElementById('story');
    if (!section) return;

    var stages = section.querySelectorAll('.story__stage');
    var dots = section.querySelectorAll('.story__dots i');
    var visual = section.querySelector('.story__visual img');

    if (!hasGSAP || reduce || window.innerWidth <= 1080) {
      /* Without pinning, reveal stages one after another as they scroll by. */
      stages.forEach(function (s) { s.classList.add('is-on'); s.style.position = 'relative'; });
      var stack = section.querySelector('.story__stages');
      if (stack) { stack.style.display = 'grid'; stack.style.gap = '2.5rem'; }
      return;
    }

    function activate(i) {
      stages.forEach(function (s, j) { s.classList.toggle('is-on', j === i); });
      dots.forEach(function (d, j) { d.classList.toggle('is-on', j === i); });
    }

    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: '+=' + (stages.length * 68) + '%',
      pin: '.story__pin',
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: function (self) {
        var i = Math.min(stages.length - 1, Math.floor(self.progress * stages.length));
        activate(i);
        if (visual) {
          gsap.set(visual, {
            scale: 1 + self.progress * .1,
            rotate: -3 + self.progress * 6
          });
        }
      }
    });
  }

  /* --------------------------------------------------------- image reveals */

  function imageReveals() {
    if (!hasGSAP || reduce) return;

    gsap.utils.toArray('.product__pack, .ntable, .card').forEach(function (el) {
      gsap.fromTo(el,
        { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
        {
          clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1.4, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true }
        });
    });
  }

  /* ------------------------------------------------------------------ init */

  function init() {
    if (!hasGSAP) return;
    gsap.registerPlugin(ScrollTrigger);

    reveals();
    parallax();
    nutrition();
    benefitOrbit();
    howHorizontal();
    story();
    imageReveals();

    /* Fonts land late and change measured heights — recalculate once ready. */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  window.HEPY.animations = { init: init, hero: hero };
})();
