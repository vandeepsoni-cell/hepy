/* ==========================================================================
   HEPY ALGAE — main.js
   Boot sequence, chrome (nav / menu / cursor / back-to-top) and scroll spy.
   ========================================================================== */

(function () {
  'use strict';

  var HEPY = window.HEPY || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------- loader */

  function loader(done) {
    var el = document.getElementById('loader');
    if (!el) { done(); return; }

    if (reduce || typeof window.gsap === 'undefined') {
      el.remove();
      done();
      return;
    }

    var tl = gsap.timeline({
      onComplete: function () { el.remove(); done(); }
    });

    tl.fromTo('.loader__mark',
        { opacity: 0, scale: .84 },
        { opacity: 1, scale: 1, duration: .55, ease: 'power2.out' }, 0)
      .to('.loader__name', { opacity: 1, duration: .4 }, .12)
      .to('.loader__sub', { opacity: 1, duration: .4 }, .2)
      .to('.loader__bar', { scaleX: 1, duration: .75, ease: 'power2.inOut' }, .1)
      .to(el, { opacity: 0, duration: .55, ease: 'power2.inOut' }, '+=0.08')
      .set(el, { pointerEvents: 'none' });
  }

  /* ------------------------------------------------------------------ nav */

  function nav() {
    var bar = document.getElementById('nav');
    var totop = document.getElementById('totop');
    var last = -1;

    function onScroll() {
      var y = window.scrollY;
      if ((y > 40) !== (last > 40)) bar.classList.toggle('is-stuck', y > 40);
      if (totop) totop.classList.toggle('is-on', y > window.innerHeight * .9);
      last = y;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (totop) {
      totop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
  }

  /* ----------------------------------------------------------- mobile menu */

  function menu() {
    var burger = document.getElementById('burger');
    var panel = document.getElementById('menu');
    if (!burger || !panel) return;

    var open = false;
    var bg = panel.querySelector('.menu__bg');
    var links = panel.querySelectorAll('.menu__list a, .menu__foot');

    function set(state) {
      open = state;
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('is-locked', open);

      if (open) panel.hidden = false;

      if (typeof window.gsap === 'undefined' || reduce) {
        panel.hidden = !open;
        if (bg) bg.style.clipPath = open ? 'circle(150% at 92% 4%)' : 'circle(0% at 92% 4%)';
        return;
      }

      if (open) {
        gsap.timeline()
          .to(bg, { clipPath: 'circle(150% at 92% 4%)', duration: .85, ease: 'expo.inOut' })
          .from(links, { opacity: 0, y: 26, duration: .6, stagger: .06, ease: 'power3.out' }, .28);
      } else {
        gsap.timeline({ onComplete: function () { panel.hidden = true; } })
          .to(links, { opacity: 0, y: 12, duration: .25, stagger: .03 })
          .to(bg, { clipPath: 'circle(0% at 92% 4%)', duration: .6, ease: 'expo.inOut' }, .1);
      }
    }

    burger.addEventListener('click', function () { set(!open); });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { set(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && open) set(false);
    });
  }

  /* ----------------------------------------------------------- scroll spy */

  function spy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section) map[id] = a;
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-active'); });
        if (map[e.target.id]) map[e.target.id].classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* --------------------------------------------------------------- cursor */

  function cursor() {
    var el = document.getElementById('cursor');
    if (!el || reduce) return;
    if (!window.matchMedia('(min-width: 1081px) and (hover: hover) and (pointer: fine)').matches) return;

    var dot = el.querySelector('.cursor__dot');
    var ring = el.querySelector('.cursor__ring');
    var x = window.innerWidth / 2, y = window.innerHeight / 2;
    var rx = x, ry = y;

    document.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      dot.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }, { passive: true });

    (function loop() {
      rx += (x - rx) * .16;
      ry += (y - ry) * .16;
      ring.style.transform = 'translate(' + rx.toFixed(2) + 'px,' + ry.toFixed(2) + 'px)';
      requestAnimationFrame(loop);
    })();

    var hot = 'a, button, .node, [data-tilt], .ben, .step, .fact';
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest(hot)) el.classList.add('is-hot');
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest(hot)) el.classList.remove('is-hot');
    });
  }

  /* --------------------------------------------------- smooth anchor jumps */

  function anchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id === '#' || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  /* ------------------------------------------------------------------ boot */

  function boot() {
    if (!reduce && typeof window.gsap !== 'undefined') {
      document.documentElement.classList.add('js-anim');
    }

    if (HEPY.i18n) HEPY.i18n.init();
    if (HEPY.interactions) HEPY.interactions.init();

    nav();
    menu();
    spy();
    cursor();
    anchors();

    loader(function () {
      if (HEPY.animations) {
        HEPY.animations.hero();
        HEPY.animations.init();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
