import { pagehead } from "./_lib.mjs";
import { EVENTS } from "../data.mjs";
import { COALITION_CHIPS, NINE_POINTS } from "./_shared.mjs";

// Four screens, as one member sees them on a phone: the card, the next meeting,
// the plan, and the coalition in the house. Each is a small sum of the site's
// own data, not a separate invention made for the screenshot.
const UPCOMING = EVENTS
  .filter((e) => e.status === "upcoming")
  .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const when = (e) => {
  const d = new Date(e.date + "T00:00:00Z");
  return DAYS[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()] + ", " + e.time;
};

// The stack, named plainly: no store, no account server, no analytics vendor.
const STACK = [
  [
    "The page itself",
    "HTML, CSS and JavaScript, built by a Node script in this repository and served by GitHub Pages. Nothing is compiled to native code, and there is nothing to buy.",
  ],
  [
    "Offline",
    "One service worker, a little over a hundred lines, written against the browser's Cache API. Pages you have visited stay readable on a dead connection, the card above all.",
  ],
  [
    "Your card",
    "Kept in the browser's own storage on your device when you ask it to be. It is redrawn from the membership number you type and is never sent anywhere; clearing it takes one button.",
  ],
  [
    "Hosting",
    "GitHub Pages, and its CDN for the fonts. That is the whole bill: no server, no database, no monthly fee.",
  ],
  [
    "An app store",
    "Not yet, and not for free: a listing needs a developer account and a review. This is the honest way to ship the same screens today, and the way a party with 214 branches can run it.",
  ],
];

const screen = (frame, caption) =>
  '      <figure class="screen" data-reveal>\n' +
  '        <div class="screen__frame">\n' +
  '          <div class="screen__top"><img src="{{B}}assets/emblem.svg" alt="" width="18" height="19"><span>Dawn Alliance</span><span class="screen__dot"></span></div>\n' +
  '          <div class="screen__body">' +
  frame +
  "          </div>\n" +
  "        </div>\n" +
  '        <figcaption class="screen__caption">' + caption + "</figcaption>\n" +
  "      </figure>";

const CARD_FRAME =
  '<div class="mcard mcard--screen">' +
  '<div class="mcard__top"><img src="{{B}}assets/emblem.svg" alt="" width="24" height="25"><span>Dawn Alliance</span><span class="mcard__chip">Member</span></div>' +
  '<p class="mcard__label">This certifies that</p>' +
  '<p class="mcard__name" data-mcard-name>Awa Sélane</p>' +
  '<dl class="mcard__facts">' +
  "<div><dt>Branch</dt><dd data-mcard-branch>Kélimane Nord</dd></div>" +
  "<div><dt>Member since</dt><dd data-mcard-since>2016</dd></div>" +
  "<div><dt>Number</dt><dd data-mcard-number>DA-2016-0412</dd></div>" +
  "</dl>" +
  '<div class="mcard__strip" data-mcard-strip aria-hidden="true"></div>' +
  '<p class="mcard__foot">Valid for 2027 · Not transferable</p>' +
  "</div>";

const NEXT_FRAME =
  '<div class="appnext">' +
  '<p class="appnext__label">Next meeting</p>' +
  '<p class="appnext__title">' + UPCOMING[0].title + "</p>" +
  '<p class="appnext__when">' + when(UPCOMING[0]) + "</p>" +
  '<p class="appnext__place">' + UPCOMING[0].place + "</p>" +
  '<ul class="appnext__list">' +
  UPCOMING.slice(1, 4)
    .map((e) => '<li><span>' + e.kind + "</span><b>" + e.title + "</b><em>" + when(e) + "</em></li>")
    .join("") +
  "</ul>" +
  '<a class="btn btn--ghost btn--block" href="{{B}}events/dawn-alliance.ics">Add the calendar (.ics)</a>' +
  "</div>";

const PLAN_FRAME =
  '<div class="appplan">' +
  '<p class="appplan__label">The 2027-2031 plan</p>' +
  '<ol class="appplan__list">' +
  NINE_POINTS.map((p) => "<li><span>" + p.n + "</span>" + p.title + "</li>").join("") +
  "</ol>" +
  '<a class="btn btn--solid btn--block" href="{{B}}manifesto/">Read the manifesto</a>' +
  "</div>";

const HOUSE_FRAME =
  '<div class="apphouse">' +
  '<p class="apphouse__label">The Assembly</p>' +
  '<p class="apphouse__num">61<small>of 91 seats</small></p>' +
  '<p class="apphouse__note">With the coalition, 77. The record of every sitting is published.</p>' +
  '<ul class="coalition-strip coalition-strip--static">' + COALITION_CHIPS + "</ul>" +
  "</div>";

export default {
  out: "app/index.html",
  nav: "take-part",
  title: "Member app | Dawn Alliance",
  description: "Install the Dawn Alliance site as an app: your card kept on your device, the next meeting, the plan and the record, and it still opens offline.",
  scripts: ["card.js", "app.js"],
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Our story", href: "{{B}}about/" }, { label: "Member app" }],
      label: "Take part",
      title: "Your card, your branch, your record.",
      lede: "The app is this website, installed. Four screens, well under two megabytes, that open on a dead connection when the branch hall has no signal.",
      meta: "Install from the browser · free · works offline",
    }),
    '<section class="section section--tight">',
    '  <div class="shell app-now" data-reveal>',
    '    <p class="app-now__label"><span class="eyebrow__mark"></span>On this device</p>',
    '    <p class="app-now__status" data-app-status>This is the site in a browser tab. To install it, use your browser\u2019s own menu; there is no store download.</p>',
    '    <div class="app-now__row">',
    '      <button class="btn btn--solid" type="button" data-app-install>Install the app</button>',
    '      <a class="btn btn--ghost" href="{{B}}events/dawn-alliance.ics">Add the calendar</a>',
    '      <a class="btn btn--ghost" href="{{B}}engage/">Find your bureau</a>',
    "    </div>",
    '    <p class="app-now__hint" data-app-hint hidden></p>',
    '    <p class="source">Chrome and Edge on Android offer the install directly; on a computer, and in Safari, the browser menu adds it to the home screen. Nothing leaves this device.</p>',
    "  </div>",
    "</section>",
    '<section class="section section--flush">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Four screens</p>',
    '      <h2 class="section__title">What is inside, screen by screen.</h2>',
    '      <p class="section__lede">No feed, no store, no badge for streaks. A member opens it at the door of a meeting, and it answers.</p>',
    "    </div>",
    '    <div class="screens">',
      screen(CARD_FRAME, "The card, which works offline"),
      screen(NEXT_FRAME, "The next meeting, and the three after it"),
      screen(PLAN_FRAME, "The nine points, adopted in December"),
      screen(HOUSE_FRAME, "The house, and the coalition in it"),
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell">',
    '    <div class="section__head section__head--light" data-reveal>',
    '      <p class="eyebrow eyebrow--light"><span class="eyebrow__mark"></span>What it costs</p>',
    '      <h2 class="section__title">Built for nothing, and it says how.</h2>',
    '      <p class="section__lede">Every part of this app is a public file you can read, and none of it carries a bill.</p>',
    "    </div>",
    '    <dl class="stack">',
      STACK.map(([k, v]) => '      <div><dt>' + k + "</dt><dd>" + v + "</dd></div>").join("\n"),
    "    </dl>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell app">',
    '    <div class="app__copy" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Your own card</p>',
    '      <h2 class="section__title">Type your number, read your card.</h2>',
    '      <ul class="ticks ticks--lg">',
    "        <li><strong>The card.</strong> A membership card with your number and branch, drawn on this page.</li>",
    "        <li><strong>Kept, or not.</strong> If you tick the box, it stays on this device for your next visit. Untick it, and it is gone.</li>",
    "        <li><strong>Never sent.</strong> There is no register behind this page: the card is a drawing, and the check pattern is drawn from the number itself.</li>",
    "      </ul>",
    '      <form class="form form--inline" data-member novalidate>',
    '        <p class="form__title">Try the card</p>',
    '        <div class="form__row">',
    '          <label class="field"><span class="field__label">Full name</span><input type="text" id="m-name" name="name" placeholder="Awa Sélane" autocomplete="name"></label>',
    '          <label class="field"><span class="field__label">Membership number</span><input type="text" id="m-number" name="number" placeholder="DA-2016-0412" autocomplete="off"></label>',
    "        </div>",
    '        <label class="field"><span class="field__label">Branch</span><input type="text" id="m-branch" name="branch" placeholder="Kélimane Nord" autocomplete="off"></label>',
    '        <label class="check"><input type="checkbox" data-card-keep> <span>Keep the card on this device</span></label>',
    '        <div class="form__foot">',
    '          <button class="btn btn--solid" type="submit">Show my card</button>',
    '          <p class="form__note" data-form-note role="status"></p>',
    "        </div>",
    '        <p class="form__demo">Demonstration only. The card is drawn in your browser from what you type; nothing is sent, stored on a server or checked against a register.</p>',
    "      </form>",
    "    </div>",
    '    <div class="app__device" data-reveal>',
    '      <div class="phone">',
    '        <div class="phone__notch" aria-hidden="true"></div>',
    '        <div class="phone__screen">',
      CARD_FRAME,
    '          <div class="phone__app">',
    '            <p class="phone__app-label">Next branch meeting</p>',
    '            <p class="phone__app-title">' + when(UPCOMING[0]) + "</p>",
    '            <p class="phone__app-note">' + UPCOMING[0].place + " · agenda posted</p>",
    "          </div>",
    "        </div>",
    "      </div>",
    '      <p class="app__caption">The card, as it appears offline. The strip is a check pattern drawn from the membership number.</p>',
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell split">',
    '    <div class="split__text">',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Not a smartphone?</p>',
    '      <h2 class="section__title">The card is also a card.</h2>',
    "      <p>Every member receives a printed card at the branch, whether or not they use the app. The number is the same, and the branch secretary can look it up in the register at the door.</p>",
    "      <p>If you have no phone, the branch keeps a paper list of the minutes and the agenda. Ask the secretary; it is part of the job.</p>",
    '      <p><a class="link" href="{{B}}engage/">Find your branch</a></p>',
    "    </div>",
    '    <aside class="split__aside split__aside--box">',
    '      <p class="split__label">Requirements</p>',
    "      <p>Any browser that supports service workers: Chrome 80 and above, Safari 16 and above, Firefox 90 and above. About 1.4 MB on first visit, less after.</p>",
    '      <p class="source">Demonstration site. The party, its members and its register are invented; the card here is drawn from what you type.</p>',
    "    </aside>",
    "  </div>",
    "</section>",
  ].join("\n"),
};
