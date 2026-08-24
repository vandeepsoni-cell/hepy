# HEPY ALGAE — Premium Spirulina

A static, framework-free marketing site for **HEPY ALGAE Premium Spirulina**
(EST. 2026) — *Honored by Your Trust. Dedicated to Your Health.*

Built as plain HTML + CSS + JavaScript with Bootstrap 5 and GSAP loaded from
CDN. There is no build step: open `index.html` (through a local server) and it
runs.

---

## Running it

Any static server works. A zero-dependency one ships with the project:

```bash
node tools/dev-server.js
```

Or use whatever you already have:

```bash
npx --yes serve .
```

Then open the printed URL. Opening `index.html` straight off the filesystem
mostly works too, but a server is preferable so relative asset paths and the
CDN scripts behave consistently.

---

## File structure

```text
hepy-algae/
├── index.html              # all 17 sections + inline SVG icon sprite
├── css/
│   ├── style.css           # design tokens, components, section layout
│   ├── animations.css      # keyframes, reveal resting states, reduced-motion
│   └── responsive.css      # breakpoints (1440 → 375) + print
├── js/
│   ├── language.js         # EN / ગુજરાતી dictionary and switcher
│   ├── interactions.js     # orbit explorers, particles, 3D tilt, story dots
│   ├── animations.js       # GSAP + ScrollTrigger motion system
│   └── main.js             # boot order, nav, menu, cursor, scroll spy
├── assets/
│   ├── logo/               # emblem + wordmark, transparent PNG, 2 colourways
│   ├── product/            # packaging front and back
│   └── source/             # original vector PDFs (reference only)
├── tools/
│   └── dev-server.js       # zero-dependency static server for local preview
└── README.md
```

Load order in `index.html` is `language → interactions → animations → main`.
`main.js` owns the boot sequence and calls the other modules — nothing
self-initialises on load.

---

## Where the content came from

Everything on the page is traceable to the supplied HEPY ALGAE brand
material. Nothing about certifications, lab testing, clinical studies,
reviews or awards has been invented, and no medical claims are made.

| Content | Source |
| --- | --- |
| Logo, wordmark | `Hepy Algaed copy.pdf`, pages 3–6 |
| Pack front and back | `Hepy Algaed copy.pdf`, pages 1–2 |
| Nutrition table, serving size, net weight | Pack back panel |
| Ingredient, usage, storage warnings | Pack back panel |
| Manufacturer, distributor, FSSAI licence | Pack back panel |
| Phone, WhatsApp, email, Instagram, website | `Visitng card copy.pdf` |
| "Honored by Your Trust. Dedicated to Your Health." | Visiting card + pack front |
| Thank-you paragraph in the Brand Story section | Visiting card, reverse |
| Benefit and Gujarati copy | Brand promotional artwork |

Two figures both appear in the source and are used as printed:

* **62% protein** — the headline figure on the pack front.
* **60.75 g protein per 100 g** — the nutrition panel on the pack back.

They are presented together rather than reconciled, because that is how the
packaging presents them.

### Brand assets

The supplied PDFs are pure vector with outlined type, so the logo and
packaging were rasterised out of them at high resolution and keyed to
transparency (flat art on a flat background projects cleanly onto a
background→foreground axis, which preserves the antialiased edges). The
originals are kept in `assets/source/` for reference — **exclude that folder
when deploying**, it is ~6 MB and nothing on the page links to it.

### Palette

Every colour token is sampled from the artwork rather than guessed:

| Token | Value | Sampled from |
| --- | --- | --- |
| `--forest-600` | `#297034` | visiting card background |
| `--green-500` | `#497F35` | visiting card wave |
| `--leaf-400` | `#96B058` | pack front blob |
| `--cream` | `#FFFBE7` | pack label |
| `--kraft` | `#C5B799` | pouch body |

Gold (`--gold: #C2A15C`) is the one addition — a muted metallic for rules,
rings and buttons, chosen to sit with the greens rather than compete.

---

## Sections

1. Cinematic hero — logo reveal, line-by-line headline, floating pack
2. Brand introduction — *Small Algae. Big Impact.*
3. What is Spirulina — six editorial fact tiles
4. Nutrition showcase — interactive circular nutrient explorer, 0→62 count-up
5. Benefits — seven benefit cards
6. Benefit orbit — nine nodes around the bowl
7. Why HEPY ALGAE — four numbered editorial rows
8. How to Enjoy — pinned horizontal scroll on desktop, snap carousel on mobile
9. Product experience — parallax pack with 3D tilt and badges
10. Pinned brand story — five stages against a fixed product
11. Daily routine — morning / midday / evening
12. Who can enjoy it — audiences plus the responsible-use note
13. Gujarati experience — a full bilingual section
14. Nutrition facts — the pack panel, transcribed exactly
15. Storage & usage — packaging guidance and licensing
16. Brand story — the promise, full bleed
17. Contact — real card details, plus the footer

---

## Motion

`animations.js` is the whole motion system. House rules:

* slow, weighted easing (`power3.out` / `expo.out`) — never bounce or elastic
* entrances translate no more than ~40 px
* transform and opacity only; no animated layout properties
* ambient loops (rotating rings, drifting botanicals, breathing glows) live in
  `animations.css` so they do not depend on GSAP

The hero particle canvas pauses itself via `IntersectionObserver` once the
hero leaves the viewport.

### Reduced motion

`prefers-reduced-motion: reduce` is a first-class path, not an afterthought:
the loader, particle canvas, custom cursor and grain are removed entirely,
every reveal resolves to its final state, the pinned sections fall back to
ordinary stacked layouts, and smooth scrolling becomes instant.

### No-JS / CDN failure

Reveal resting states are scoped to `.js-anim`, which `main.js` only adds when
GSAP is actually present. If the CDN fails or scripts are blocked, the page
renders fully formed and static rather than blank.

---

## Bilingual behaviour

`language.js` holds the Gujarati dictionary keyed by `data-i18n`. The switcher
swaps nav, headings, leads, benefit cards, usage steps, routine, audiences,
nutrition labels, care notes, contact and footer, and persists the choice to
`localStorage`. The orbit explorers carry their own bilingual copy in
`interactions.js` and re-render on the `hepy:lang` event.

The dedicated Gujarati section (13) stays in Gujarati in both modes — it is
part of the brand's own promotional voice, not a translation of the page.

---

## Accessibility

* semantic landmarks, one `h1`, ordered headings
* skip link, visible `:focus-visible` rings on every interactive element
* orbit nodes are real `<button>`s with `aria-pressed`; panels are `aria-live`
* decorative SVG and imagery is `aria-hidden`; meaningful images have alt text
* the nutrition table uses `<caption>`, `<th scope>` and real row headers
* the custom cursor never replaces the pointer on touch or coarse-pointer
  devices, and is disabled under reduced motion

---

## SEO

`<title>`, meta description, canonical, Open Graph and Twitter card tags are
set, plus JSON-LD for `Organization` and `Product` (including
`NutritionInformation` taken from the pack). None of the metadata makes a
medical claim.

Before going live, replace the `https://www.hepyalgae.com/` placeholders in
the canonical link, Open Graph URLs and JSON-LD if the site is hosted
elsewhere.

---

## Known limitations

* Product photography does not exist in the supplied material, so the bowl,
  spoon and botanicals are hand-built SVG. Swapping in real photography would
  lift sections 2 and 6 considerably.
* The Gujarati copy outside section 13 is translated from the English rather
  than taken verbatim from brand artwork; a native reviewer should sign it off
  before launch.
* `assets/source/` should not ship to production.
