import { pagehead, prose, quote, emblemCard } from "./_lib.mjs";

const TIMELINE = [
  {
    year: "2016",
    title: "Fourteen organisations, one table",
    text: "Water committees, teachers' unions, market women's associations, a fishermen's cooperative and nine other civic bodies met in Kélimane in March and signed the founding declaration. Twelve hundred delegates attended the first congress in June.",
  },
  {
    year: "2017",
    title: "The first hundred branches",
    text: "The Alliance opened 96 branches in its first year and founded the women's wing, which now has a committee in every region.",
  },
  {
    year: "2018",
    title: "Awa Sélane elected leader",
    text: "The mayor of Kélimane, a water engineer by training, was elected leader on the second ballot, becoming the first woman to lead a major party in Solanga.",
  },
  {
    year: "2019",
    title: "The listening tour",
    text: "Two hundred and fourteen constituency meetings, 41,000 written submissions, and a manifesto drafted from them. The tour is why the 2021 programme has a line for every district, not every ministry.",
  },
  {
    year: "2021",
    title: "Election",
    text: "The Alliance took 54.3 per cent of the vote and 61 of 91 seats on 4 December, and formed a government on 17 January 2022. Three allied groups brought the government bloc to 77 seats.",
  },
  {
    year: "2024",
    title: "The midterm review",
    text: "Halfway through the term, 118 of the 214 commitments were delivered. The review was published in full, including the four that had slipped.",
  },
  {
    year: "2026",
    title: "The audit, and a third congress",
    text: "The party published all 214 commitments with their contracts and costs, opened its 214th branch, and will hold its third ordinary congress in December.",
  },
];

const VALUES = [
  {
    n: "01",
    title: "The pipe before the plaque",
    text: "A project is finished when the water runs, not when the ribbon is cut. The audit uses the same test: it counts connections, not ceremonies.",
  },
  {
    n: "02",
    title: "Publish the number",
    text: "Every commitment carries a contract number, a cost and a status. If a figure is embarrassing, it is published earlier, not later.",
  },
  {
    n: "03",
    title: "A branch is a building, not a banner",
    text: "The party would not open an office it could not staff. That is why the 214th branch took ten years and why the network has survived three election cycles.",
  },
  {
    n: "04",
    title: "The member is the party",
    text: "Sixty-one per cent of the Alliance's income comes from subscriptions, and the accounts are published every March. Nobody owns this party but the people who pay for it.",
  },
];

export default {
  out: "about/index.html",
  nav: "party",
  title: "Our story | Dawn Alliance",
  description: "Founded in March 2016 by fourteen civic organisations, the Dawn Alliance took 54.3 per cent of the vote in 2021. The story, the values and the way the party is run.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "The party", href: "{{B}}about/" }, { label: "Our story" }],
      label: "The party",
      title: "Fourteen organisations, one alliance.",
      lede: "The Dawn Alliance was not built in a year, and it was not built by one person. It began in a hall in Kélimane with fourteen civic organisations and a single question: what would it take to make the state answer a letter?",
      meta: "Founded March 2016 · 214 branches",
    }),
    '<section class="section">',
    '  <div class="shell about__intro">',
    '    <div class="about__text" data-reveal>',
    prose([
      "In 2015 the water committees of Kélimane had been writing to the national utility for eleven years. They had the receipts, the petitions and the minutes. They had never had a reply. That winter, a group of them met the teachers' unions, the market women's associations and a fishermen's cooperative from the coast, and agreed that the problem was not the utility. It was that no party had ever made the utility answer.",
      "The Alliance was founded in March 2016 as a coalition of those fourteen organisations, not as a vehicle for a candidate. Its constitution gives the branches the right to nominate the leader and the congress the right to remove one. In ten years it has held three leadership elections and lost none of them to a walkout.",
      "The party won in 2021 on a manifesto written from 41,000 submissions collected in 214 constituency meetings. It has spent the years since trying to keep the promises in the order they were made: water, power, roads, clinics, schools, jobs. It has also published the ones it could not keep.",
    ]),
    '    </div>',
    '    <div class="about__side">',
    emblemCard({ label: "The party" }),
    '      <dl class="facts about__facts" data-reveal>',
    '        <div><dt>Founded</dt><dd>March 2016, Kélimane</dd></div>',
    '        <div><dt>Founding organisations</dt><dd>14</dd></div>',
    '        <div><dt>Branches</dt><dd>214</dd></div>',
    '        <div><dt>Members</dt><dd>28,400</dd></div>',
    '        <div><dt>Leader</dt><dd>Awa Sélane, since 2018</dd></div>',
    '        <div><dt>In government</dt><dd>Since 17 January 2022</dd></div>',
    "      </dl>",
    '      <p class="about__note">The Alliance does not use an abbreviation. It is the Dawn Alliance, in full, on every ballot paper.</p>',
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--sand" id="timeline">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Ten years</p>',
    '      <h2 class="section__title">The short history of a long argument.</h2>',
    "    </div>",
    '    <ol class="timeline">',
    TIMELINE.map(
      (t) =>
        '      <li class="timeline__item" data-reveal><span class="timeline__year">' +
        t.year +
        '</span><div class="timeline__body"><h3>' +
        t.title +
        "</h3><p>" +
        t.text +
        "</p></div></li>"
    ).join("\n"),
    "    </ol>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>What we believe</p>',
    '      <h2 class="section__title">Four rules we do not bend.</h2>',
    '      <p class="section__lede">They are not slogans. Each one is a test the party applies to its own record.</p>',
    "    </div>",
    '    <div class="values">',
    VALUES.map(
      (v) =>
        '      <article class="value" data-reveal><span class="value__n">' +
        v.n +
        '</span><h3 class="value__title">' +
        v.title +
        '</h3><p class="value__text">' +
        v.text +
        "</p></article>"
    ).join("\n"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell story__grid">',
    '    <div class="story__copy">',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>How it is run</p>',
    '      <h2 class="story__title">The congress decides. The secretariat answers.</h2>',
    "      <p class=\"story__text\">The congress meets every three years and is the party's final authority. It elects the secretary-general and the national secretariat, approves the accounts, and adopts the programme. Between congresses the secretariat meets fortnightly and publishes its minutes to the branches.",
    "      <p class=\"story__text\">Each of the 214 branches meets on the first Saturday of the month, elects its own committee, and sends two delegates to the regional assembly, one of whom must be a woman. Regional chairs sit on the national council with the secretariat and the wings.",
    '      <a class="link link--light" href="{{B}}leadership/">Meet the people who run it</a>',
    "    </div>",
    '    <div class="story__panel">',
    quote("A party that cannot explain its own accounts has no business explaining the country's.", "Khady Mbenga, Treasurer"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell cta-band" data-reveal>',
    '    <div><p class="eyebrow"><span class="eyebrow__mark"></span>Next</p><h2 class="cta-band__title">Read the record, then decide.</h2></div>',
    '    <div class="cta-band__actions"><a class="btn btn--solid" href="{{B}}#record">The record in numbers</a><a class="btn btn--ghost" href="{{B}}manifesto/">The 2027 programme</a></div>',
    "  </div>",
    "</section>",
  ].join("\n"),
};