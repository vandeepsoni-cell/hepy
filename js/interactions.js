/* ==========================================================================
   HEPY ALGAE — interactions.js
   Everything the visitor can touch: the two orbit explorers, the hero
   particle field, the 3D product tilt, and the story stage indicators.
   Pure DOM + SVG; GSAP only drives the entrances (see animations.js).
   ========================================================================== */

window.HEPY = window.HEPY || {};

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- data */

  /* Nutrient copy is drawn from the HEPY ALGAE pack and brand artwork.
     `value` is only set where the packaging itself prints a figure. */
  var NUTRIENTS = [
    {
      id: 'protein', icon: 'ic-protein', value: 62, unit: '%',
      en: { t: 'Plant Protein', b: 'Spirulina is unusually protein-dense for a plant. Our pack is printed at 62% protein, and the nutrition panel lists 60.75 g per 100 g.' },
      gu: { t: 'પ્લાન્ટ પ્રોટીન', b: 'છોડ આધારિત સ્રોતોમાં સ્પિરુલિના પ્રોટીનથી ખૂબ ગાઢ છે. અમારા પેક પર ૬૨% પ્રોટીન છપાયેલું છે અને પેનલ પર ૧૦૦ ગ્રામ દીઠ ૬૦.૭૫ ગ્રામ.' }
    },
    {
      id: 'vitamins', icon: 'ic-vitamin',
      en: { t: 'Vitamins A, B, E, K', b: 'Spirulina carries essential vitamins — our brand material highlights A, B, E and K among them.' },
      gu: { t: 'વિટામિન A, B, E, K', b: 'સ્પિરુલિનામાં જરૂરી વિટામિન હોય છે — અમારી બ્રાન્ડ સામગ્રીમાં A, B, E અને K દર્શાવાયા છે.' }
    },
    {
      id: 'iron', icon: 'ic-iron',
      en: { t: 'Iron', b: 'One of the minerals spirulina is best known for, and part of why it is a favourite in vegetarian diets.' },
      gu: { t: 'આયર્ન', b: 'સ્પિરુલિના જે ખનિજ માટે જાણીતી છે તેમાંનું એક, અને શાકાહારી આહારમાં તેની લોકપ્રિયતાનું કારણ.' }
    },
    {
      id: 'calcium', icon: 'ic-calcium',
      en: { t: 'Calcium', b: 'Present among spirulina’s essential minerals, alongside iron.' },
      gu: { t: 'કેલ્શિયમ', b: 'આયર્નની સાથે સ્પિરુલિનાના જરૂરી ખનિજોમાં સામેલ.' }
    },
    {
      id: 'antioxidants', icon: 'ic-antioxidant',
      en: { t: 'Antioxidants', b: 'Antioxidants are a large part of why spirulina is described as a nutrient-rich superfood.' },
      gu: { t: 'એન્ટીઓક્સીડન્ટ', b: 'સ્પિરુલિનાને પોષણથી ભરપૂર સુપરફૂડ કહેવાય છે તેનું મોટું કારણ એન્ટીઓક્સીડન્ટ છે.' }
    },
    {
      id: 'chlorophyll', icon: 'ic-chlorophyll',
      en: { t: 'Chlorophyll', b: 'The pigment behind the deep green of the powder — and one of spirulina’s signature phytonutrients.' },
      gu: { t: 'ક્લોરોફિલ', b: 'પાવડરના ઘેરા લીલા રંગ પાછળનું રંજકદ્રવ્ય — સ્પિરુલિનાના ખાસ ફાયટોન્યુટ્રિઅન્ટ્સમાંનું એક.' }
    },
    {
      id: 'omega', icon: 'ic-omega',
      en: { t: 'Omega-3', b: 'Listed on our brand material among the nutritional components spirulina contributes.' },
      gu: { t: 'ઓમેગા-૩', b: 'સ્પિરુલિના જે પોષક ઘટકો આપે છે તેમાં અમારી બ્રાન્ડ સામગ્રીમાં દર્શાવાયેલું.' }
    },
    {
      id: 'amino', icon: 'ic-amino',
      en: { t: 'Essential Amino Acids', b: 'The building blocks that make spirulina’s protein genuinely useful to the body.' },
      gu: { t: 'જરૂરી એમિનો એસિડ', b: 'એ ઘટકો જે સ્પિરુલિનાના પ્રોટીનને શરીર માટે ખરેખર ઉપયોગી બનાવે છે.' }
    }
  ];

  var BENEFITS = [
    { id: 'immunity', icon: 'ic-immunity', en: { n: 'Immunity', t: 'Immunity', b: 'Antioxidants, vitamins and minerals that support normal immune function.' }, gu: { n: 'રોગપ્રતિકારક', t: 'રોગપ્રતિકારક શક્તિ', b: 'એન્ટીઓક્સીડન્ટ, વિટામિન અને ખનિજ સામાન્ય રોગપ્રતિકારક કાર્યને ટેકો આપે છે.' } },
    { id: 'energy', icon: 'ic-energy', en: { n: 'Energy', t: 'Energy', b: 'Plant-based protein and iron contributing to everyday vitality.' }, gu: { n: 'ઊર્જા', t: 'ઊર્જા', b: 'પ્લાન્ટ પ્રોટીન અને આયર્ન રોજિંદી સ્ફૂર્તિમાં ફાળો આપે છે.' } },
    { id: 'brain', icon: 'ic-brain', en: { n: 'Brain', t: 'Brain Support', b: 'Phycocyanin and antioxidants, presented in our source material as supporting brain health.' }, gu: { n: 'મગજ', t: 'માનસિક સ્વાસ્થ્ય', b: 'ફાયકોસાયનિન અને એન્ટીઓક્સીડન્ટ, જે અમારી સામગ્રીમાં મગજના સ્વાસ્થ્યને ટેકો આપતા દર્શાવાયા છે.' } },
    { id: 'skin', icon: 'ic-skin', en: { n: 'Skin', t: 'Skin', b: 'Vitamins, minerals and amino acids contributing to normal skin health.' }, gu: { n: 'ત્વચા', t: 'ત્વચા', b: 'વિટામિન, ખનિજ અને એમિનો એસિડ સામાન્ય ત્વચા સ્વાસ્થ્યમાં ફાળો આપે છે.' } },
    { id: 'hair', icon: 'ic-chlorophyll', en: { n: 'Hair', t: 'Hair', b: 'The same nutrient group our material connects to stronger, healthier hair.' }, gu: { n: 'વાળ', t: 'વાળ', b: 'એ જ પોષક જૂથ, જેને અમારી સામગ્રી મજબૂત અને સ્વસ્થ વાળ સાથે જોડે છે.' } },
    { id: 'muscle', icon: 'ic-muscle', en: { n: 'Muscle', t: 'Muscle Support', b: 'Protein and essential amino acids supporting normal muscle maintenance and recovery.' }, gu: { n: 'સ્નાયુ', t: 'સ્નાયુ શક્તિ', b: 'પ્રોટીન અને જરૂરી એમિનો એસિડ સ્નાયુની જાળવણી અને રિપેરને ટેકો આપે છે.' } },
    { id: 'digestion', icon: 'ic-digestion', en: { n: 'Digestion', t: 'Digestion', b: 'Easily folded into a balanced diet and a steady daily routine.' }, gu: { n: 'પાચન', t: 'પાચનતંત્ર', b: 'સંતુલિત આહાર અને સ્થિર દિનચર્યામાં સરળતાથી ભળી જાય છે.' } },
    { id: 'heart', icon: 'ic-heart', en: { n: 'Heart', t: 'Heart Health', b: 'Nutritional support for overall cardiovascular wellness, as part of a balanced lifestyle.' }, gu: { n: 'હૃદય', t: 'હૃદય', b: 'સંતુલિત જીવનશૈલીના ભાગરૂપે હૃદયના સ્વાસ્થ્ય માટે પોષણ.' } },
    { id: 'wellness', icon: 'ic-wellness', en: { n: 'Wellness', t: 'Daily Wellness', b: 'One spoon, one glass — a nutrient-rich habit that asks very little of your day.' }, gu: { n: 'સ્વાસ્થ્ય', t: 'રોજિંદું સ્વાસ્થ્ય', b: 'એક ચમચી, એક ગ્લાસ — પોષણથી ભરપૂર આદત જે તમારા દિવસમાંથી બહુ ઓછું માંગે છે.' } }
  ];

  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* -------------------------------------------------------------- helpers */

  function copy(item) {
    var lang = document.documentElement.getAttribute('data-lang') === 'gu' ? 'gu' : 'en';
    return item[lang] || item.en;
  }

  /* ---------------------------------------------------------- orbit build */

  /**
   * Lays `items` out on a circle inside `.orbit__stage`, wiring each node to
   * the side panel. Spokes are drawn into the 700x700 SVG so they stay in
   * register with the rings at any size.
   */
  function buildOrbit(cfg) {
    var root = document.getElementById(cfg.root);
    if (!root) return null;

    var nodesEl = root.querySelector('.orbit__nodes');
    var spokesEl = root.querySelector('.orbit__spokes');
    var panel = root.querySelector('.orbit__panel');
    var panelIco = panel.querySelector('.orbit__panel-ico');
    var panelTitle = panel.querySelector('.orbit__panel-title');
    var panelBody = panel.querySelector('.orbit__panel-body');
    var core = root.querySelector('.orbit__core');

    var items = cfg.items;
    var built = [];
    var activeIndex = 0;

    items.forEach(function (item, i) {
      var angle = (i / items.length) * Math.PI * 2 - Math.PI / 2;
      var pct = cfg.radius;
      var x = 50 + Math.cos(angle) * pct;
      var y = 50 + Math.sin(angle) * pct;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'node';
      btn.style.left = x + '%';
      btn.style.top = y + '%';
      btn.setAttribute('aria-pressed', 'false');

      var svg = document.createElementNS(SVG_NS, 'svg');
      var use = document.createElementNS(SVG_NS, 'use');
      use.setAttribute('href', '#' + item.icon);
      svg.appendChild(use);
      svg.setAttribute('aria-hidden', 'true');

      var label = document.createElement('span');

      btn.appendChild(svg);
      btn.appendChild(label);
      nodesEl.appendChild(btn);

      var line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('x1', 350);
      line.setAttribute('y1', 350);
      // stage is 100% wide === 700 SVG units, so 1% === 7 units
      line.setAttribute('x2', 350 + Math.cos(angle) * pct * 7);
      line.setAttribute('y2', 350 + Math.sin(angle) * pct * 7);
      spokesEl.appendChild(line);

      built.push({ item: item, btn: btn, label: label, line: line });

      btn.addEventListener('click', function () { select(i); });
      btn.addEventListener('mouseenter', function () { select(i); });
      btn.addEventListener('focus', function () { select(i); });
    });

    function select(i) {
      if (i === activeIndex && built[i].btn.classList.contains('is-on')) return;
      activeIndex = i;

      built.forEach(function (b, j) {
        var on = j === i;
        b.btn.classList.toggle('is-on', on);
        b.btn.setAttribute('aria-pressed', String(on));
        b.line.classList.toggle('is-on', on);
      });

      var c = copy(built[i].item);
      panelIco.firstElementChild.setAttribute('href', '#' + built[i].item.icon);
      panelTitle.textContent = c.t;
      panelBody.textContent = c.b;

      panel.classList.remove('lang-swap');
      void panel.offsetWidth;
      panel.classList.add('lang-swap');

      if (cfg.onSelect) cfg.onSelect(built[i].item, core);
    }

    function relabel() {
      built.forEach(function (b) {
        var c = copy(b.item);
        b.label.textContent = c.n || c.t;
      });
      var c = copy(built[activeIndex].item);
      panelTitle.textContent = c.t;
      panelBody.textContent = c.b;
    }

    relabel();
    select(0);
    document.addEventListener('hepy:lang', relabel);

    return { select: select, nodes: built.map(function (b) { return b.btn; }) };
  }

  /* ------------------------------------------------------- nutrition core */

  function nutritionCoreSwap(item, core) {
    if (!core) return;
    var value = core.querySelector('.core__value');
    var label = core.querySelector('.core__label');
    var note = core.querySelector('.core__note');
    var c = copy(item);

    /* Only protein has a figure printed on the pack. For everything else the
       core shows the nutrient's mark rather than inventing a number. */
    var icon = core.querySelector('.core__icon');
    if (!icon) {
      icon = document.createElementNS(SVG_NS, 'svg');
      icon.setAttribute('class', 'core__icon');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('aria-hidden', 'true');
      icon.appendChild(document.createElementNS(SVG_NS, 'use'));
      core.insertBefore(icon, value);
    }

    var hasFigure = item.value != null;
    value.hidden = !hasFigure;
    note.hidden = !hasFigure;
    icon.style.display = hasFigure ? 'none' : '';
    icon.firstElementChild.setAttribute('href', '#' + item.icon);
    label.textContent = c.t;
  }

  /* ------------------------------------------------------------ particles */

  function particles() {
    var canvas = document.getElementById('particles');
    if (!canvas || reduce) return;

    var ctx = canvas.getContext('2d');
    var dots = [];
    var raf = null;
    var running = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function size() {
      var r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed(r.width, r.height);
    }

    function seed(w, h) {
      var count = Math.round(Math.min(70, (w * h) / 22000));
      dots = [];
      for (var i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.9 + .5,
          vy: -(Math.random() * .16 + .04),
          vx: (Math.random() - .5) * .1,
          a: Math.random() * .4 + .12,
          p: Math.random() * Math.PI * 2
        });
      }
    }

    function frame() {
      if (!running) return;
      var w = canvas.width / dpr;
      var h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.p += .006;
        d.y += d.vy;
        d.x += d.vx + Math.sin(d.p) * .12;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(150,176,88,' + (d.a * (.7 + Math.sin(d.p) * .3)).toFixed(3) + ')';
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    size();
    frame();

    window.addEventListener('resize', size, { passive: true });

    /* Stop burning frames once the hero scrolls away. */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !running) { running = true; frame(); }
          else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
        });
      }, { threshold: 0 }).observe(canvas);
    }
  }

  /* ----------------------------------------------------------------- tilt */

  function tilt() {
    if (reduce) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var max = 9;
      var frame = null;

      function move(e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - .5;
        var py = (e.clientY - r.top) / r.height - .5;
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function () {
          el.style.transform =
            'perspective(1100px) rotateY(' + (px * max).toFixed(2) + 'deg) rotateX(' +
            (-py * max).toFixed(2) + 'deg) translateZ(24px)';
        });
      }

      function reset() {
        if (frame) cancelAnimationFrame(frame);
        el.style.transform = '';
      }

      /* Track from the section so the pack reacts before the pointer is on it. */
      var zone = el.closest('.product__stage') || el.closest('.hero') || el;
      zone.addEventListener('mousemove', move);
      zone.addEventListener('mouseleave', reset);
    });
  }

  /* ----------------------------------------------------------- story dots */

  function storyDots() {
    var wrapEl = document.getElementById('storyDots');
    if (!wrapEl) return;
    var count = document.querySelectorAll('.story__stage').length;
    for (var i = 0; i < count; i++) {
      var dot = document.createElement('i');
      if (i === 0) dot.className = 'is-on';
      wrapEl.appendChild(dot);
    }
  }

  /* ----------------------------------------------------------------- init */

  function init() {
    buildOrbit({
      root: 'nutriOrbit',
      items: NUTRIENTS,
      radius: 41,
      onSelect: nutritionCoreSwap
    });

    buildOrbit({
      root: 'benOrbit',
      items: BENEFITS,
      radius: 40
    });

    storyDots();
    particles();
    tilt();
  }

  window.HEPY.interactions = { init: init, NUTRIENTS: NUTRIENTS, BENEFITS: BENEFITS };
})();
