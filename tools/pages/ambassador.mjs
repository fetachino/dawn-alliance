import { pagehead } from "./_lib.mjs";

const TIERS = [
  {
    n: "01",
    name: "Local ambassador",
    reach: "A community page, a market group or a branch",
    gives: "The weekly figures sheet, a press card, and training in two evening sessions.",
    asks: "Post the record at least once a week, and correct anything you get wrong.",
  },
  {
    n: "02",
    name: "Regional ambassador",
    reach: "A regional page with more than 5,000 followers",
    gives: "A named contact in the press office, early access to the audit, and travel to the congress.",
    asks: "Run the regional page with the house style, and answer questions from members within a day.",
  },
  {
    n: "03",
    name: "National ambassador",
    reach: "Elected by the regional ambassadors each year",
    gives: "A seat at the monthly press briefing and a budget for translation into the seven languages.",
    asks: "Chair the ambassadors' council and publish its minutes to every branch.",
  },
];

export default {
  out: "ambassador/index.html",
  nav: "take-part",
  title: "Digital ambassadors | Dawn Alliance",
  description: "The Dawn Alliance digital ambassador programme: three levels, what they are given, what they are asked, and how to apply.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Our story", href: "{{B}}about/" }, { label: "Digital ambassador" }],
      label: "Take part",
      title: "Carry the record, not a script.",
      lede: "Four hundred and twelve volunteers run the Alliance's regional pages. They are given the figures, the audit and a press card, not a caption to copy.",
      meta: "412 ambassadors · 7 regions",
    }),
    '<section class="section">',
    '  <div class="shell ambassador">',
    '    <div class="ambassador__copy" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>The programme</p>',
    '      <h2 class="section__title">A page is a public service, not a fan club.</h2>',
    "      <p>Most of what people believe about this government is learned from a phone. The ambassador programme exists so that the people doing the teaching have the numbers in front of them, and a way to check them.</p>",
    "      <p>Ambassadors are volunteers. They are not paid, they do not canvass, and they are free to disagree in public with a decision of the party; several do. The only condition is that a figure posted in the party's name is a figure the audit can support.</p>",
    '      <p><a class="link" href="{{B}}news/2026-audit-published/">Read what they are given</a></p>',
    "    </div>",
    '    <div class="ambassador__card" data-reveal>',
    '      <div class="mcard mcard--amb">',
    '        <div class="mcard__top"><img src="{{B}}assets/emblem.svg" alt="" width="34" height="36"><span>Dawn Alliance</span><span class="mcard__chip">Ambassador</span></div>',
    '        <p class="mcard__label">Digital ambassador</p>',
    '        <p class="mcard__name">Neneh Waly</p>',
    '        <dl class="mcard__facts">',
    "          <div><dt>Region</dt><dd>Ndamba</dd></div>",
    "          <div><dt>Since</dt><dd>2023</dd></div>",
    "          <div><dt>Level</dt><dd>Regional</dd></div>",
    "        </dl>",
    '        <div class="mcard__strip" aria-hidden="true"></div>',
    '        <p class="mcard__foot">The card is a symbol; the register is the record</p>',
    "      </div>",
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Three levels</p>',
    '      <h2 class="section__title">Start where you already are.</h2>',
    "    </div>",
    '    <div class="tiers">',
    TIERS.map(
      (t) =>
        '      <article class="tier" data-reveal>\n        <span class="tier__n">' +
        t.n +
        '</span>\n        <h3 class="tier__name">' +
        t.name +
        '</h3>\n        <p class="tier__reach">' +
        t.reach +
        '</p>\n        <dl class="tier__facts">\n          <div><dt>You are given</dt><dd>' +
        t.gives +
        '</dd></div>\n          <div><dt>You are asked</dt><dd>' +
        t.asks +
        "</dd></div>\n        </dl>\n      </article>"
    ).join("\n"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>How it works</p>',
    '      <h2 class="section__title">Four steps, two evenings.</h2>',
    "    </div>",
    '    <ol class="steps steps--wide">',
    '      <li class="step" data-reveal><span class="step__n">01</span><h3>Apply</h3><p>Tell us what you already run and where. A link is enough; there is no minimum following.</p></li>',
    '      <li class="step" data-reveal><span class="step__n">02</span><h3>Check</h3><p>The regional office checks that the page is yours and that you are a member. It takes a week.</p></li>',
    '      <li class="step" data-reveal><span class="step__n">03</span><h3>Train</h3><p>Two evenings on the audit, the house style and the corrections policy, in person or online.</p></li>',
    '      <li class="step" data-reveal><span class="step__n">04</span><h3>Post</h3><p>You get the figures sheet every Monday at 08:00 and a press contact who answers.</p></li>',
    "    </ol>",
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell feedback">',
    '    <div class="feedback__copy">',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>Apply</p>',
    '      <h2 class="section__title">Tell us what you run.</h2>',
    '      <p class="section__lede">Applications are read by the regional office and answered within a week. You do not have to be a member to apply, but you do have to join before the training.</p>',
    "    </div>",
    '    <form class="form form--dark" data-form novalidate>',
    '      <div class="form__row">',
    '        <label class="field"><span class="field__label">Your name</span><input type="text" id="a-name" name="name" required><span class="field__error" data-error-for="a-name"></span></label>',
    '        <label class="field"><span class="field__label">Region</span><select id="a-region" name="region"><option>Kélimane</option><option>Bas-Solanga</option><option>Haut-Solanga</option><option>Ndamba</option><option>Fouta</option><option>Moriba</option><option>Îles de la Solanga</option></select><span class="field__error" data-error-for="a-region"></span></label>',
    "      </div>",
    '      <label class="field"><span class="field__label">What do you run?</span><textarea id="a-page" name="page" rows="4" placeholder="A market traders\' group with 3,200 followers…" required></textarea><span class="field__error" data-error-for="a-page"></span></label>',
    '      <label class="check"><input type="checkbox" id="a-consent" name="consent"><span>I agree that the party may keep this application in order to answer it.</span></label>',
    '      <p class="field__error" data-error-for="a-consent"></p>',
    '      <div class="form__foot">',
    '        <button class="btn btn--solid" type="submit">Send the application</button>',
    '        <p class="form__note" data-form-note role="status"></p>',
    "      </div>",
    '      <p class="form__demo">Demonstration site. Nothing is sent or stored.</p>',
    "    </form>",
    "  </div>",
    "</section>",
  ].join("\n"),
};