import { CHAPTERS } from "../data.mjs";
import { pagehead } from "./_lib.mjs";

const toc = CHAPTERS.map(
  (c) =>
    '        <li><a href="#chapter-' +
    c.slug +
    '"><span class="toc__n">' +
    c.n +
    "</span>" +
    c.title +
    "</a></li>"
).join("\n");

const chapter = (c) =>
  '      <article class="chapter" id="chapter-' +
  c.slug +
  '">\n        <p class="chapter__n">Chapter ' +
  c.n +
  '</p>\n        <h2 class="chapter__title">' +
  c.title +
  '</h2>\n        <p class="chapter__lead">' +
  c.lead +
  '</p>\n        <div class="chapter__grid">\n          <div class="chapter__col">\n            <h3 class="chapter__label">Achieved 2022–2026</h3>\n            <ul class="chapter__list">\n' +
  c.achievements.map((a) => "              <li>" + a + "</li>").join("\n") +
  '\n            </ul>\n          </div>\n          <div class="chapter__col chapter__col--next">\n            <h3 class="chapter__label">The way forward 2027–2031</h3>\n            <ul class="chapter__list">\n' +
  c.commitments.map((a) => "              <li>" + a + "</li>").join("\n") +
  "\n            </ul>\n          </div>\n        </div>\n      </article>";

export default {
  out: "manifesto/index.html",
  nav: "manifesto",
  title: "Manifesto 2027–2031 — Dawn Alliance",
  description: "Nine chapters: what the Dawn Alliance achieved in government, and what it commits to in the next term. The full programme, published in one document.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Manifesto" }],
      label: "The programme",
      title: "Nine chapters. Nine records. Nine sets of promises.",
      lede: "Each chapter opens with what was achieved between 2022 and 2026, with the figures the audit publishes, and closes with what the party commits to between 2027 and 2031.",
      meta: "Adopted by congress, 12 December 2026",
    }),
    '<section class="section section--tight">',
    '  <div class="shell">',
    '    <div class="download" data-reveal>',
    '      <div>',
    '        <p class="download__title">The whole document, on one page.</p>',
    '        <p class="download__text">859 commitments and records in nine chapters. Print it or save it as a PDF; the page is set up for both.</p>',
    "      </div>",
    '      <div class="download__actions">',
    '        <button class="btn btn--solid" type="button" data-print>Save as PDF</button>',
    '        <a class="btn btn--ghost" href="#chapters">Read the chapters</a>',
    "      </div>",
    "    </div>",
    '    <dl class="statline" data-reveal>',
    "      <div><dt>Commitments in 2021</dt><dd>214</dd></div>",
    "      <div><dt>Delivered</dt><dd>187</dd></div>",
    "      <div><dt>In progress</dt><dd>27</dd></div>",
    "      <div><dt>Abandoned</dt><dd>0</dd></div>",
    "      <div><dt>New commitments</dt><dd>81</dd></div>",
    "    </dl>",
    "  </div>",
    "</section>",
    '<section class="section section--flush" id="chapters">',
    '  <div class="shell program">',
    '    <nav class="program__nav" aria-label="Chapters" data-reveal>',
    '      <p class="program__label">Contents</p>',
    '      <ol class="toc">',
    toc,
    "      </ol>",
    '      <button class="btn btn--ghost program__print" type="button" data-print>Print</button>',
    "    </nav>",
    '    <div class="program__body">',
    CHAPTERS.map(chapter).join("\n"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell story__grid">',
    '    <div class="story__copy">',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>How to read this</p>',
    '      <h2 class="story__title">A promise should have a date and a number.</h2>',
    '      <p class="story__text">Every commitment in this document names what will be built, how many, and by when. Where a promise needs money the government does not yet have, it says so, and says where the money is expected to come from.</p>',
    '      <p class="story__text">The 81 new commitments join the 27 still in progress from the last term, which are carried forward with their original dates. Nothing has been quietly dropped to make the arithmetic easier.</p>',
    '      <a class="link link--light" href="{{B}}#record">Check the record first</a>',
    "    </div>",
    '    <div class="story__panel">',
    '      <dl class="facts facts--light">',
    "        <div><dt>Published</dt><dd>9 January 2027, 17:00</dd></div>",
    "        <div><dt>Chapters</dt><dd>9</dd></div>",
    "        <div><dt>New commitments</dt><dd>81</dd></div>",
    "        <div><dt>Costed</dt><dd>78 of 81</dd></div>",
    "        <div><dt>Audit</dt><dd>214 pages, December 2026</dd></div>",
    "      </dl>",
    "    </div>",
    "  </div>",
    "</section>",
  ].join("\n"),
};