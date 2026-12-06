import { POSTS } from "../data.mjs";
import { pagehead, shortDate } from "./_lib.mjs";

const sorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
const [lead, ...rest] = sorted;
const KINDS = ["Statement", "Record", "Notice", "Speech"];

const card = (p, extra = "") =>
  '      <article class="post' +
  extra +
  '" data-kind="' +
  p.kind +
  '" data-reveal>\n        <p class="post__kind">' +
  p.kind +
  '</p>\n        <h3 class="post__title"><a href="{{B}}news/' +
  p.slug +
  '/">' +
  p.title +
  '</a></h3>\n        <p class="post__lede">' +
  p.lede +
  '</p>\n        <p class="post__meta"><time datetime="' +
  p.date +
  '">' +
  shortDate(p.date) +
  "</time></p>\n      </article>";

export default {
  out: "news/index.html",
  nav: "news",
  title: "Newsroom — Dawn Alliance",
  description: "Statements, records, notices and speeches from the Dawn Alliance press office, and the 2026 audit.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "News" }],
      label: "Newsroom",
      title: "What the party said, when.",
      lede: "Every statement the press office has issued this year, every record we have published, and the notices members need. Nothing is removed, including the statements that turned out to be wrong.",
      meta: "Press office · press@dawnalliance.sl",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="feature" data-reveal>',
    '      <div class="feature__body">',
    '        <p class="post__kind">' + lead.kind + " · Latest</p>",
    '        <h2 class="feature__title"><a href="{{B}}news/' + lead.slug + '/">' + lead.title + "</a></h2>",
    '        <p class="feature__lede">' + lead.lede + "</p>",
    '        <p class="post__meta"><time datetime="' + lead.date + '">' + shortDate(lead.date) + '</time></p>',
    '        <a class="btn btn--solid" href="{{B}}news/' + lead.slug + '/">Read the statement</a>',
    "      </div>",
    '      <figure class="feature__figure">',
    '        <img src="{{B}}assets/emblem.svg" alt="" width="180" height="192">',
    '        <figcaption>The audit is published in full, including the fourteen commitments not yet finished.</figcaption>',
    "      </figure>",
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--flush" id="all">',
    '  <div class="shell">',
    '    <div class="section__head section__head--row" data-reveal>',
    '      <div><p class="eyebrow"><span class="eyebrow__mark"></span>The archive</p><h2 class="section__title">All updates</h2></div>',
    '      <div class="filters" role="group" aria-label="Filter by type">',
    '        <button class="chip is-on" type="button" data-post-filter="all">Everything</button>',
    KINDS.map((k) => '        <button class="chip" type="button" data-post-filter="' + k + '">' + k + "s</button>").join("\n"),
    "      </div>",
    "    </div>",
    '    <div class="posts" data-posts>',
    rest.map((p) => card(p)).join("\n"),
    "    </div>",
    '    <p class="posts__empty" data-posts-empty hidden>Nothing of that kind has been published this year.</p>',
    "  </div>",
    "</section>",
    '<section class="section" id="statements">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Statements and notices</p>',
    '      <h2 class="section__title">The short list.</h2>',
    '      <p class="section__lede">The statements the press office will be asked about, and the notices members need before the congress.</p>',
    "    </div>",
    '    <ul class="list" data-reveal>',
    sorted
      .filter((p) => p.kind === "Statement" || p.kind === "Notice")
      .map(
        (p) =>
          '      <li><span class="list__kind">' +
          p.kind +
          '</span><a href="{{B}}news/' +
          p.slug +
          '/">' +
          p.title +
          '</a><time datetime="' +
          p.date +
          '">' +
          shortDate(p.date) +
          "</time></li>"
      )
      .join("\n"),
    "    </ul>",
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell story__grid">',
    '    <div class="story__copy">',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>The press office</p>',
    '      <h2 class="story__title">Accreditation, interviews, corrections.</h2>',
    '      <p class="story__text">The press office answers within one working day, and publishes corrections at the top of the item rather than in a footnote. During the campaign it is open from 07:00 to 21:00.</p>',
    '      <p class="story__text">For the congress on 12 December, accreditation closes on 5 December. Bring a letter from your outlet and a photograph; the badges are issued at the desk from 07:30.</p>',
    '      <a class="link link--light" href="{{B}}contact/">Contact the press office</a>',
    "    </div>",
    '    <div class="story__panel">',
    '      <dl class="facts facts--light">',
    "        <div><dt>Email</dt><dd>press@dawnalliance.sl</dd></div>",
    "        <div><dt>Phone</dt><dd>+232 20 000 000</dd></div>",
    "        <div><dt>Out of hours</dt><dd>+232 20 000 009</dd></div>",
    "        <div><dt>Address</dt><dd>14 Riverside Avenue, Kélimane</dd></div>",
    "      </dl>",
    "    </div>",
    "  </div>",
    "</section>",
  ].join("\n"),
};
