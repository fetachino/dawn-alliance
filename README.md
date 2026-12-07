# Dawn Alliance

The website of the **Dawn Alliance**, the governing party of the Republic of Solanga (a country that does not exist), under the slogan *Peace. Progress. Unity.* Everything here is invented: the party, the president, the regions, the statistics and the portrait. It was built as a demonstration of what a serious political-party site can look like: a record of government, region by region, rather than a campaign poster.

Live: <https://fetachino.github.io/dawn-alliance/>

![The front page](assets/og.png)

## The idea

Most party sites shout. This one is built like an audit. The front page opens on three words, *peace, progress, unity*, and then spends the next ten thousand pixels proving it with dated, sourced, regionally broken-down numbers. The governing party is the client, so the design has to do two jobs at once: look like a government and look like a party.

The visual language borrows from the West African party emblems that inspired it: a red disc, a rising sun, a river, three stars: flat, bold, printed rather than rendered. Blue and red are used as structural colours, not decoration. Type does most of the work: Archivo at a narrow width for the display sizes, Instrument Serif for the sentences that need a human voice.

## Pages

| Path | What it holds |
| --- | --- |
| `index.html` | The slogan, the record, the nine-point plan, the channels, the leader's speech, the newsroom, the join form |
| `about/` | Fourteen organisations, the 2016 founding, the 2021 agreement, a timeline |
| `leadership/` | The leader and the president, the speech to congress, the secretariat, the seven regional chairs |
| `assembly/` | All 61 members by constituency, searchable, and the 77-seat coalition that supports the government |
| `wings/` | The women's, youth and students' wings and their organising committees |
| `manifesto/` | Nine chapters: what was achieved 2022-2026 and what is committed for 2027-2031 |
| `news/` | The newsroom, filterable, and eight full statements, notices and reports |
| `events/` | The calendar, upcoming and past, and a page per event |
| `engage/` | All nineteen bureaus, filterable by region, with the map, addresses and hours |
| `contact/` | The form, the secretariat, the press office, the complaints line |
| `social/` | The five channels, what each one is for, without inventing any links |
| `app/` | The member app, a live member-card demo and the four things the app does |
| `ambassador/` | The digital ambassador tiers, the four steps and the application form |
| `404.html` | The page that does not exist, with a search box |

## Build

The site is plain HTML, compiled CSS and one small JavaScript file. The only tool is [Dart Sass](https://sass-lang.com/).

```bash
npm install
npm run build   # scss/main.scss -> css/main.css (compressed)
npm run watch   # expanded output while designing
node tools/build.mjs   # every page, search.json, sitemap.xml, events/dawn-alliance.ics
```

Then serve the folder with anything, for example `python -m http.server 4177`. There is no bundler, no framework and no runtime dependency.

`tools/build.mjs` composes the pages from `tools/pages/*.mjs` and one data module, `tools/data.mjs`. A page module exports `{ out, nav, title, description, body }`; the build wraps it in the shared masthead, footer, search dialog and the "ask the record" panel, so the chrome is written once. It also writes:

- `search.json` — every page, condensed to 1,400 characters, for the site search
- `sitemap.xml`
- `events/dawn-alliance.ics` — a standards-clean calendar of every published event, correctly folded at 75 octets

The compiled HTML and `css/main.css` are committed, because GitHub Pages serves the repository as it is.

## Structure

```
index.html                 built; do not edit by hand
about/ leadership/ ...     built; one folder per page, each with index.html
scss/
  abstracts/_core.scss     colours, type scale, breakpoints, mixins
  base/                    fonts, reset, typography and layout primitives
  layout/_chrome.scss      utility bar, masthead, dropdowns, footer
  components/_ui.scss      buttons, ticker, stat rail, figures, motion
  components/_sections.scss  every section of the front page
  components/_pages.scss     every layout used by the inner pages
  components/_overlays.scss  search dialog, ask panel, skip link
js/main.js                 chrome, counters, reveal, map, search, ask, filters, forms
tools/build.mjs            the page builder and the derived files
tools/data.mjs             every fact on the site, in one place
tools/pages/*.mjs          one module per page
assets/                    emblem, portrait, icons, social card, fonts
```

## Details worth knowing

- **The search** is real: `/` anywhere on the site opens it, it fetches `search.json`, needs two characters, scores title hits six times a body hit, and shows a trimmed snippet.
- **"Ask the record"** answers only from facts published elsewhere on the site — water, power, roads, clinics, jobs, the promises, membership, the coalition's arithmetic, the calendar. When it does not know, it says so and points at the search.
- **The map** is not an image. Seven Voronoi regions are clipped to a country polygon and drawn as SVG paths, so the labels are real text and the selected region is styled with CSS.
- **Numbers animate** with `requestAnimationFrame` when they scroll into view, and are formatted with thousands separators. They render as plain text if JavaScript never arrives, and reveals fail open: if anything goes wrong, everything is shown.
- **Motion is optional.** Reveals, counters and the ticker all stand down under `prefers-reduced-motion`.
- **The type is self-hosted** as two latin subsets: Archivo (variable, 100–900 weight, 62–125 width) and Instrument Serif, 108 KB in total. `tools/fetch-fonts.mjs` reproduces them.
- **Accessibility**: a skip link, visible focus rings, `aria-pressed` on the filter chips and region tabs, `aria-invalid` and inline errors on every form, labelled charts (`role="img"` with a full text alternative), a real `@media print` stylesheet, and no colour-only meaning.
- **The favicon** is the emblem itself, with a real multi-size `favicon.ico`, an Apple touch icon and a manifest.
- **Nothing is sent.** Every form validates and then says what it would have done. There are no tracking scripts and no invented outbound social links.

## The fiction

Republic of Solanga: 6.42 million people, capital Kélimane, independence 1965, general election on 14 February 2027. The Dawn Alliance was founded in March 2016 by fourteen civic organisations, won 54.3% of the vote in December 2021 and has held 61 of the 91 assembly seats since January 2022. It governs with three allied groups — Coastal Union (9), Rural Accord (5) and the Independent Group of Seven (2) — so the government bloc commands 77 seats, a majority of 31 and four short of the two-thirds a constitutional amendment needs. Its leader, Awa Sélane, was a water engineer and mayor of Kélimane before she was president.

Any resemblance to a real party, country or person is unintended. The footer says so in plain words, which is the honest thing to do.

## Credits

Design and code: this repository. Type: Archivo and Instrument Serif, both under the SIL Open Font License — see `assets/fonts/`. The emblem, the portrait and the map were drawn for this project as SVG.