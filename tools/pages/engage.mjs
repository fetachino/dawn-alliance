import { BUREAUS } from "../data.mjs";
import { pagehead } from "./_lib.mjs";
import { mapArt } from "./_map.mjs";

const REGIONS = ["Kélimane", "Bas-Solanga", "Haut-Solanga", "Ndamba", "Fouta", "Moriba", "Îles de la Solanga"];

const card = (b, i) =>
  '        <article class="bureau" data-bureau data-region="' +
  b.region +
  '" data-pin-ref="' +
  i +
  '" data-lat="' +
  b.lat +
  '" data-lng="' +
  b.lng +
  '">\n          <div class="bureau__head">\n            <h3 class="bureau__name">' +
  b.name +
  '</h3>\n            <span class="bureau__region" data-bureau-distance>' +
  b.region +
  '</span>\n          </div>\n          <p class="bureau__address">' +
  b.address +
  '</p>\n          <p class="bureau__hours">' +
  b.hours +
  '</p>\n          <div class="bureau__actions">\n            <a class="bureau__action" href="tel:' +
  b.phone.replace(/\s/g, "") +
  '">Call ' +
  b.phone +
  '</a>\n            <button class="bureau__action" type="button" data-copy="' +
  b.address.replace(/"/g, "&quot;") +
  '">Copy address</button>\n          </div>\n        </article>';

export default {
  out: "engage/index.html",
  nav: "take-part",
  title: "Find a bureau | Dawn Alliance",
  description: "Nineteen Dawn Alliance bureaus across the seven regions: addresses, opening hours and telephone numbers, plus the feedback form.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Our story", href: "{{B}}about/" }, { label: "Find a bureau" }],
      label: "Take part",
      title: "Nineteen doors, seven regions.",
      lede: "Every bureau is open to members and to anyone with a question. There is a table, a chair, and somebody whose job is to write down what you came about.",
      meta: "Open six days a week · no appointment needed",
    }),
    '<section class="section section--tight">',
    '  <div class="shell">',
    '    <div class="finder" data-finder>',
    '      <div class="finder__bar">',
    '        <label class="finder__label" for="region">Choose a region</label>',
    '        <select class="finder__select" id="region" data-finder-select>',
    '          <option value="all">All regions, 19 bureaus</option>',
    REGIONS.map(
      (r) => '          <option value="' + r + '">' + r + ": " + BUREAUS.filter((b) => b.region === r).length + " bureaus</option>"
    ).join("\n"),
    "        </select>",
    '        <button class="finder__near" type="button" data-finder-near>Find near me</button>',
    '        <p class="finder__count" role="status" data-finder-count>19 bureaus</p>',
    "      </div>",
    '    <div class="finder__map">' + mapArt({ kind: "finder", pins: true }) + "</div>",
    '      <div class="bureaus" data-finder-list>',
    BUREAUS.map((b, i) => card(b, i)).join("\n"),
    "      </div>",
    '      <p class="finder__empty" data-finder-empty hidden>No bureau in that region yet. Call the national secretariat and we will tell you the nearest branch meeting.</p>',
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell split">',
    '    <div class="split__text">',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>What happens at a bureau</p>',
    '      <h2 class="section__title">Three things, and none of them is a sales pitch.</h2>',
    "      <p><strong>Casework.</strong> If the state owes you something, a pension or a land title or a clinic referral, the bureau takes the details and follows it up. It keeps a reference number and tells you who is handling it.</p>",
    "      <p><strong>Membership.</strong> Join, pay, transfer branch, or resign. The fee is 2,000 sana a year and nobody is turned away for it; the branch treasurer records waivers without a name.</p>",
    "      <p><strong>Meetings.</strong> Every branch meets on the first Saturday of the month at ten. The agenda is posted on the door and in the member app three days before.</p>",
    "    </div>",
    '    <aside class="split__aside split__aside--box">',
    '      <p class="split__label">Before you come</p>',
    "      <ul class=\"ticks\">",
    "        <li>Bring the letter or reference number if you have one.</li>",
    "        <li>Casework is free. Nobody at a bureau may ask for a payment.</li>",
    "        <li>Interpreting in Solangan Sign Language: ask three days ahead.</li>",
    "        <li>If a bureau asks for money, call the secretariat and say so.</li>",
    "      </ul>",
    "    </aside>",
    "  </div>",
    "</section>",
    '<section class="section" id="feedback">',
    '  <div class="shell feedback">',
    '    <div class="feedback__copy">',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Tell us</p>',
    '      <h2 class="section__title">What is the party getting wrong?</h2>',
    '      <p class="section__lede">Complaints about a bureau, a member of the Assembly or a promise that has slipped go to the secretary-general\'s office. Every one is logged and answered.</p>',
    '      <p class="feedback__note">This is a demonstration site: the form checks what you type and then shows you what would be sent. Nothing leaves your browser.</p>',
    "    </div>",
    '    <form class="form" data-form novalidate>',
    '      <div class="form__row">',
    '        <label class="field"><span class="field__label">Your name</span><input type="text" name="name" id="g-name" autocomplete="name" required><span class="field__error" data-error-for="g-name"></span></label>',
    '        <label class="field"><span class="field__label">Email or phone</span><input type="text" name="contact" id="g-contact" autocomplete="email" required><span class="field__error" data-error-for="g-contact"></span></label>',
    "      </div>",
    '      <label class="field"><span class="field__label">What is it about?</span><select name="topic" id="g-topic"><option>A bureau</option><option>A member of the Assembly</option><option>A promise that has slipped</option><option>Something the party published</option><option>Something else</option></select><span class="field__error" data-error-for="g-topic"></span></label>',
    '      <label class="field"><span class="field__label">Tell us what happened</span><textarea name="message" id="g-message" rows="5" required></textarea><span class="field__error" data-error-for="g-message"></span></label>',
    '      <label class="check"><input type="checkbox" name="consent" id="g-consent"><span>I agree that the party may keep this message to answer it.</span></label>',
    '      <p class="field__error" data-error-for="g-consent"></p>',
    '      <div class="form__foot">',
    '        <button class="btn btn--solid" type="submit">Send the message</button>',
    '        <p class="form__note" data-form-note role="status"></p>',
    "      </div>",
    "    </form>",
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell story__grid">',
    '    <div class="story__copy">',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>Membership</p>',
    '      <h2 class="story__title">Two thousand sana, or nothing at all.</h2>',
    '      <p class="story__text">The subscription is 2,000 sana a year, paid at the branch. If you cannot pay it, the treasurer records a waiver and you are a member on the same terms as everyone else, including the right to vote at the branch meeting.</p>',
    '      <a class="link link--light" href="{{B}}#join">Join at your branch</a>',
    "    </div>",
    '    <div class="story__panel">',
    '      <dl class="facts facts--light">',
    "        <div><dt>National secretariat</dt><dd>14 Riverside Avenue, Kélimane</dd></div>",
    "        <div><dt>Telephone</dt><dd>+232 20 000 000</dd></div>",
    "        <div><dt>Email</dt><dd>secretariat@dawnalliance.sl</dd></div>",
    "        <div><dt>Hours</dt><dd>Mon-Fri, 09:00-17:00</dd></div>",
    "      </dl>",
    "    </div>",
    "  </div>",
    "</section>",
  ].join("\n"),
};