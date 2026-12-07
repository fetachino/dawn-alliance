import { LEADER, SECRETARIAT, REGIONAL_CHAIRS } from "../data.mjs";
import { pagehead, prose, quote } from "./_lib.mjs";

export default {
  out: "leadership/index.html",
  nav: "party",
  title: "Leadership | Dawn Alliance",
  description: "Awa Sélane, leader of the Dawn Alliance and President of the Republic, the national secretariat, and the seven regional chairs.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "The party", href: "{{B}}about/" }, { label: "Leadership" }],
      label: "The party",
      title: "The people the members elected.",
      lede: "The Alliance elects its leader, its secretary-general and its treasurer. Nobody inherits an office here, and nobody holds one without a vote.",
      meta: "Secretariat elected 2024 · Congress 12 December 2026",
    }),
    '<section class="section">',
    '  <div class="shell profile">',
    '    <figure class="profile__figure" data-reveal>',
    '      <div class="profile__art"><img src="{{B}}assets/portrait.svg" alt="Awa Sélane" width="640" height="800"></div>',
    '      <figcaption class="profile__caption"><span class="profile__name">' + LEADER.name + '</span><span class="profile__role">' + LEADER.title + "</span></figcaption>",
    "    </figure>",
    '    <div class="profile__copy" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Leader of the Alliance</p>',
    '      <h2 class="profile__title">A water engineer who kept a notebook.</h2>',
    prose(LEADER.bio),
    '      <dl class="profile__facts">' +
      LEADER.facts.map((f) => "<div><dt>" + f.k + "</dt><dd>" + f.v + "</dd></div>").join("") +
      "</dl>",
    "      " + quote("I have never met a village that wanted a speech. They want the pipe.", "Awa Sélane"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>The secretariat</p>',
    '      <h2 class="section__title">Six officers, elected by congress.</h2>',
    '      <p class="section__lede">The secretariat meets fortnightly and publishes its minutes to every branch. It answers to the congress, not to the leader.</p>',
    "    </div>",
    '    <div class="people">',
    SECRETARIAT.map(
      (p, i) =>
        '      <article class="person" data-reveal>\n        <span class="person__n">' +
        String(i + 1).padStart(2, "0") +
        '</span>\n        <h3 class="person__name">' +
        p.name +
        '</h3>\n        <p class="person__role">' +
        p.role +
        '</p>\n        <p class="person__note">' +
        p.note +
        '</p>\n        <p class="person__since">Elected ' +
        p.since +
        "</p>\n      </article>"
    ).join("\n"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>The regions</p>',
    '      <h2 class="section__title">Seven chairs, nineteen bureaus.</h2>',
    '      <p class="section__lede">Regional chairs are elected by the regional assemblies and sit on the national council with the secretariat and the wings.</p>',
    "    </div>",
    '    <div class="chairs">',
    REGIONAL_CHAIRS.map(
      (r) =>
        '      <article class="chair" data-reveal>\n' +
        '        <p class="chair__region">' +
        r.region +
        "</p>\n" +
        '        <h3 class="chair__name">' +
        r.chair +
        "</h3>\n" +
        '        <p class="chair__role">Regional chair since ' +
        r.since +
        " · " +
        r.offices +
        (r.offices === 1 ? " bureau" : " bureaus") +
        "</p>\n" +
        '        <p class="chair__women"><span>Women\u2019s organiser</span>' +
        r.womenOrganiser +
        "</p>\n" +
        '        <a class="chair__link" href="{{B}}engage/">Find the ' +
        (r.offices === 1 ? "bureau" : "bureaus") +
        "</a>\n" +
        "      </article>"
    ).join("\n"),
    "    </div>",
    '    <p class="source">Bureaus include the regional office and its branches; the full list is on the <a href="{{B}}engage/">find a bureau</a> page.</p>',
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell story__grid">',
    '    <div class="story__copy">',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>Accountability</p>',
    '      <h2 class="story__title">How an officer can be removed.</h2>',
    '      <p class="story__text">Any ten branches may petition for a vote on a national officer. The petition goes to the congress, which must hear it within ninety days. A two-thirds vote removes the officer and opens a by-election at branch level.</p>',
    '      <p class="story__text">Since 2016 the procedure has been used twice: once in 2019, over a regional chair\'s expenses, and once in 2023, over the failure to open the Moriba bureau on time. Both officers resigned before the vote.</p>',
    '      <a class="link link--light" href="{{B}}about/">Read the party constitution in brief</a>',
    "    </div>",
    '    <div class="story__panel">',
    "      " + quote("The party is not the leader. The leader is the party’s employee, and the members are its shareholders.", "Fatou Ndiago, Secretary-General", { light: true }),
    "    </div>",
    "  </div>",
    "</section>",
  ].join("\n"),
};