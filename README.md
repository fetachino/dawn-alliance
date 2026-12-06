# Dawn Alliance

The website of the **Dawn Alliance**, the governing party of the Republic of Solanga — a country that does not exist. Everything here is invented: the party, the president, the regions, the statistics and the portrait. It was built as a demonstration of what a serious political-party site can look like: a record of government, region by region, rather than a campaign poster.

Live: <https://fetachino.github.io/dawn-alliance/>

![The front page](assets/og.png)

## The idea

Most party sites shout. This one is built like an audit. The page opens on a claim — *the work continues* — and then spends the next ten thousand pixels proving it with dated, sourced, regionally broken-down numbers. The governing party is the client, so the design has to do two jobs at once: look like a government and look like a party.

The visual language borrows from the West African party emblems that inspired it: a red disc, a rising sun, a river, three stars — flat, bold, printed rather than rendered. Blue and red are used as structural colours, not decoration. Type does most of the work: Archivo at a narrow width for the display sizes, Instrument Serif for the sentences that need a human voice.

## What is on the page

| Section | What it does |
| --- | --- |
| Hero | The claim, the leader, and a four-figure rail |
| The record | 214 manifesto commitments, 187 delivered, 27 in progress, 0 abandoned |
| What we built | Six project cards, from water to jobs |
| The ledger | Budget by sector and jobs added by year, as charts |
| By region | An interactive map of the seven regions with per-region figures |
| The party | Why fourteen organisations formed an alliance in 2016 |
| Leadership | Awa Sélane, the national secretariat |
| 2027—2031 | Six dated commitments, each with a ministry |
| Newsroom | Three statements with dates |
| Join | Membership form with validation, and what happens next |

## Build

The site is plain HTML, compiled CSS and one small JavaScript file. The only tool is [Dart Sass](https://sass-lang.com/).

```bash
npm install
npm run build   # scss/main.scss -> css/main.css (compressed)
npm run watch   # expanded output while designing
```

Then serve the folder with anything, for example `python -m http.server 4174`. There is no bundler, no framework and no runtime dependency.

The compiled `css/main.css` is committed, because GitHub Pages serves the repository as it is.

## Structure

```
index.html                 the whole page, in document order
scss/
  abstracts/_core.scss     colours, type scale, breakpoints, mixins
  base/                    fonts, reset, typography and layout primitives
  layout/_chrome.scss      utility bar, masthead, menu, footer
  components/_ui.scss      buttons, ticker, stat rail, figures, motion
  components/_sections.scss  every section of the page
js/main.js                 menu, counters, reveal, region explorer, form
assets/                    emblem, portrait, icons, social card, fonts
tools/fetch-fonts.mjs      re-downloads the two Google fonts as latin subsets
```

## Details worth knowing

- **The map** is not an image. Seven Voronoi regions are clipped to a country polygon and drawn as SVG paths, so the labels are real text and the selected region is styled with CSS. The panel, the tabs and the arrow keys all drive the same state.
- **Numbers animate** with `requestAnimationFrame` when they scroll into view, and are formatted with thousands separators. They render as plain text if JavaScript never arrives.
- **Motion is optional.** Reveals, counters and the ticker all stand down under `prefers-reduced-motion`.
- **The type is self-hosted** as two latin subsets: Archivo (variable, 100–900 weight, 62–125 width) and Instrument Serif, 108 KB in total. `tools/fetch-fonts.mjs` reproduces them.
- **Accessibility**: a skip link, visible focus rings, `aria-pressed` on the region tabs, `aria-invalid` and inline errors on the form, labelled charts (`role="img"` with a full text alternative), and no colour-only meaning.
- **The favicon** is the emblem itself, with a real multi-size `favicon.ico`, an Apple touch icon and a manifest.

## The fiction

Republic of Solanga: 6.42 million people, capital Kélimane, independence 1965, general election on 14 February 2027. The Dawn Alliance was founded in March 2016 by fourteen civic organisations, won 54.3% of the vote in December 2021 and has held 61 of 91 assembly seats since January 2022. Its leader, Awa Sélane, was a water engineer and mayor of Kélimane before she was president.

Any resemblance to a real party, country or person is unintended. The footer says so in plain words, which is the honest thing to do.

## Credits

Design and code: this repository. Type: Archivo and Instrument Serif, both under the SIL Open Font License — see `assets/fonts/`. The emblem, the portrait and the map were drawn for this project as SVG.
