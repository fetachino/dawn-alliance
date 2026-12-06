import { pagehead } from "./_lib.mjs";

const WINGS = [
  {
    n: "01",
    id: "women",
    name: "Women's wing",
    founded: "2016",
    chair: "Neneh Waly",
    members: "9,800",
    lead: "Founded at the first congress by the market women's associations that helped build the party, the women's wing is the oldest part of the Alliance and the largest.",
    points: [
      "A branch committee in all 214 branches, each with its own budget.",
      "The clinic companionship scheme: 4,100 volunteers who accompany mothers to antenatal appointments.",
      "The market credit circle, which has lent 1.2 billion sana to 6,800 traders at no interest.",
      "A reserved seat on every branch committee and half of every delegation to congress.",
    ],
  },
  {
    n: "02",
    id: "youth",
    name: "Youth wing",
    founded: "2019",
    chair: "Yaya Sané",
    members: "11,200",
    lead: "The youth wing runs the apprenticeship register, the district sports league and the campus chapters. It wrote the resolution on the apprenticeship levy that became party policy.",
    points: [
      "The apprenticeship register: 8,600 young people placed with 1,900 employers.",
      "A district football and athletics league in all seven regions, 22 pitches resurfaced.",
      "Campus chapters at both universities and all fourteen colleges.",
      "A youth delegate on the national council with a guaranteed speaking slot at congress.",
    ],
  },
  {
    n: "03",
    id: "students",
    name: "Students' wing",
    founded: "2019",
    chair: "Oumie Ceesay",
    members: "3,400",
    lead: "The students' wing is the youngest and the smallest, and the one that asks the most difficult questions at congress. It is organised by campus, not by constituency.",
    points: [
      "A night bus between the Kélimane campuses and the city, run with the student union.",
      "A laptop loan scheme with 1,400 machines, insured and repairable on campus.",
      "An exam fund that pays the fees of 600 students a year, awarded by lottery among applicants who qualify.",
      "The annual audit teach-in, where students check the party's own figures.",
    ],
  },
];

export default {
  out: "wings/index.html",
  nav: "party",
  title: "The wings — Dawn Alliance",
  description: "The women's, youth and students' wings of the Dawn Alliance: 24,400 members, branch committees in all 214 branches, and the programmes they run.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "The party", href: "{{B}}about/" }, { label: "The wings" }],
      label: "The party",
      title: "Three wings, one party.",
      lede: "The wings are not auxiliaries. They elect their own officers, hold their own budgets, and send delegates to congress with the same rights as any branch.",
      meta: "24,400 members across the three wings",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="wings">',
    WINGS.map(
      (w) =>
        '      <article class="wing" id="' +
        w.id +
        '" data-reveal>\n        <div class="wing__aside">\n          <span class="wing__n">' +
        w.n +
        '</span>\n          <h2 class="wing__name">' +
        w.name +
        '</h2>\n          <dl class="wing__facts">\n            <div><dt>Founded</dt><dd>' +
        w.founded +
        '</dd></div>\n            <div><dt>Chair</dt><dd>' +
        w.chair +
        '</dd></div>\n            <div><dt>Members</dt><dd>' +
        w.members +
        "</dd></div>\n          </dl>\n        </div>\n        <div class=\"wing__body\">\n          <p class=\"wing__lead\">" +
        w.lead +
        '</p>\n          <ul class="wing__list">' +
        w.points.map((p) => "<li>" + p + "</li>").join("") +
        "</ul>\n        </div>\n      </article>"
    ).join("\n"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Joining a wing</p>',
    '      <h2 class="section__title">You join a branch. The wing is where you work.</h2>',
    '      <p class="section__lede">Membership is held at branch level. Any member may join a wing at no extra cost, and may belong to more than one if their work crosses them — a student who trades, a trader who teaches.</p>',
    "    </div>",
    '    <div class="split">',
    '      <div class="split__text">',
    '        <h3>What the wings decide</h3>',
    "        <p>Each wing elects its own national committee every three years, sets its own programme, and receives a share of the party's subscription income fixed by congress: twelve per cent to the women's wing, ten to youth, four to students.</p>",
    '        <h3 style="margin-top:2rem">What they do not decide</h3>',
    "        <p>The wings do not nominate candidates. Constituency branches do that, and the national list is drawn from their nominations. The wings can veto a list that fails the party's 40 per cent rule for women.</p>",
    "      </div>",
    '      <aside class="split__aside">',
    '        <p class="split__label">Wing chairs</p>',
    "        <ul class=\"split__people\">",
    WINGS.map((w) => "          <li><span>" + w.name + "</span><strong>" + w.chair + "</strong></li>").join("\n"),
    "        </ul>",
    '        <a class="link" href="{{B}}#join">Join the Alliance</a>',
    "      </aside>",
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell cta-band" data-reveal>',
    '    <div><p class="eyebrow"><span class="eyebrow__mark"></span>Next</p><h2 class="cta-band__title">The Assembly has 61 of them.</h2></div>',
    '    <div class="cta-band__actions"><a class="btn btn--solid" href="{{B}}assembly/">Meet the Assembly</a><a class="btn btn--ghost" href="{{B}}leadership/">The leadership</a></div>',
    "  </div>",
    "</section>",
  ].join("\n"),
};
