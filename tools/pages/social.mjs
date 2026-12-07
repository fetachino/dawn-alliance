import { CHANNELS } from "../data.mjs";
import { pagehead } from "./_lib.mjs";

export default {
  out: "social/index.html",
  nav: "take-part",
  title: "Social media | Dawn Alliance",
  description: "Where the Dawn Alliance posts, what it posts there, and how corrections are handled.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Our story", href: "{{B}}about/" }, { label: "Social media" }],
      label: "Follow",
      title: "Five channels, one record.",
      lede: "The Alliance posts the same figures on every channel, at the same hour, with the audit document attached. Where a post is wrong, the correction is posted above it rather than deleted.",
      meta: "319,900 followers across five channels",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="channels">',
    CHANNELS.map(
      (c) =>
        '      <article class="channel channel--' +
        c.id +
        '" data-reveal>\n        <div class="channel__head">\n          <h2 class="channel__name">' +
        c.name +
        '</h2>\n          <span class="channel__followers">' +
        c.followers +
        ' followers</span>\n        </div>\n        <p class="channel__handle">' +
        c.handle +
        '</p>\n        <p class="channel__note">' +
        c.note +
        '</p>\n        <div class="channel__actions">\n          <a class="btn btn--ghost" href="' +
        c.url +
        '" target="_blank" rel="noopener noreferrer">Open ' +
        c.name +
        '</a>\n          <button class="btn btn--ghost" type="button" data-copy="' +
        c.handle +
        '">Copy handle</button>\n        </div>\n      </article>'
    ).join("\n"),
    "    </div>",
    '    <p class="source">Follower counts are illustrative. This is a demonstration site: the accounts above do not exist, and no post is generated from it.</p>',
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>What goes where</p>',
    '      <h2 class="section__title">A short house style.</h2>',
    "    </div>",
    '    <div class="table-wrap" data-reveal>',
    '      <table class="table">',
    '        <thead><tr><th scope="col">Channel</th><th scope="col">What we post</th><th scope="col">What we do not</th></tr></thead>',
    "        <tbody>",
    "          <tr><th scope=\"row\">Facebook</th><td>Statements, the congress, regional pages, casework notices</td><td>Closed groups posing as party pages</td></tr>",
    "          <tr><th scope=\"row\">X</th><td>The audit thread, corrections, press lines</td><td>Anything we would not put in a press release</td></tr>",
    "          <tr><th scope=\"row\">Instagram</th><td>Project photographs with the village named</td><td>Stock photographs, or pictures without a location</td></tr>",
    "          <tr><th scope=\"row\">TikTok</th><td>Two-minute explainers on the budget and the water programme</td><td>Edited clips of opponents</td></tr>",
    "          <tr><th scope=\"row\">YouTube</th><td>Full speeches and the audit briefing, uncut</td><td>Clips without the rest of the answer</td></tr>",
    "        </tbody>",
    "      </table>",
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell split">',
    '    <div class="split__text">',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Corrections</p>',
    '      <h2 class="section__title">Wrong in public, fixed in public.</h2>',
    "      <p>A post that gets a figure wrong is corrected within the hour, with the original figure quoted in the correction. The post is not deleted: the record of the mistake is part of the record of the government.</p>",
    "      <p>If you think a figure is wrong, reply to the post or write to the press office. The audit's methodology is published with it, including the fourteen commitments it lists as unfinished.</p>",
    '      <p><a class="link" href="{{B}}news/2026-audit-published/">Read the 2026 audit</a></p>',
    "    </div>",
    '    <aside class="split__aside split__aside--box">',
    '      <p class="split__label">Latest statements</p>',
    '      <ul class="aside__list">',
    '        <li><span>Record</span><a href="{{B}}news/2026-audit-published/">The 2026 audit is published in full</a></li>',
    '        <li><span>Statement</span><a href="{{B}}news/fouta-water-statement/">Statement on the water dispute in Fouta</a></li>',
    '        <li><span>Record</span><a href="{{B}}news/nine-clinics-open/">Nine clinics opened before the rains</a></li>',
    "      </ul>",
    "    </aside>",
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell story__grid">',
    '    <div class="story__copy">',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>Run a page?</p>',
    '      <h2 class="story__title">Become a digital ambassador.</h2>',
    '      <p class="story__text">Regional pages are run by volunteers, not by a agency. If you already run a community page, a market group or a fishing association or a school alumni group, the party will train you and give you the figures, not a script.</p>',
    '      <a class="link link--light" href="{{B}}ambassador/">The ambassador programme</a>',
    "    </div>",
    '    <div class="story__panel">',
    '      <dl class="facts facts--light">',
    "        <div><dt>Ambassadors</dt><dd>412, in 7 regions</dd></div>",
    "        <div><dt>Briefing</dt><dd>Every Monday, 08:00</dd></div>",
    "        <div><dt>Training</dt><dd>Two evenings, in person or online</dd></div>",
    "      </dl>",
    "    </div>",
    "  </div>",
    "</section>",
  ].join("\n"),
};