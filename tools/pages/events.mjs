import { EVENTS } from "../data.mjs";
import { pagehead, dayNum, monthName, yearNum, fmtDate } from "./_lib.mjs";

const upcoming = EVENTS.filter((e) => e.status === "upcoming").sort((a, b) => a.date.localeCompare(b.date));
const past = EVENTS.filter((e) => e.status === "past").sort((a, b) => b.date.localeCompare(a.date));

const months = [];
for (const e of upcoming) {
  const key = monthName(e.date) + " " + yearNum(e.date);
  const last = months[months.length - 1];
  if (last && last.key === key) last.items.push(e);
  else months.push({ key, items: [e] });
}

const item = (e) =>
  '        <li class="event" data-reveal>\n          <div class="event__date"><span class="event__day">' +
  dayNum(e.date) +
  '</span><span class="event__month">' +
  monthName(e.date).slice(0, 3) +
  '</span></div>\n          <div class="event__body">\n            <p class="event__kind">' +
  e.kind +
  '</p>\n            <h4 class="event__title"><a href="{{B}}events/' +
  e.slug +
  '/">' +
  e.title +
  '</a></h4>\n            <p class="event__meta"><time datetime="' +
  e.date +
  '">' +
  fmtDate(e.date) +
  "</time> · " +
  e.time +
  " · " +
  e.place +
  '</p>\n          </div>\n          <a class="event__go" href="{{B}}events/' +
  e.slug +
  '/" aria-label="Details: ' +
  e.title.replace(/"/g, "&quot;") +
  '">Details</a>\n        </li>';

export default {
  out: "events/index.html",
  nav: "events",
  title: "Events — Dawn Alliance",
  description: "What's on, month by month: the third congress, the manifesto launch, regional rallies and the meetings before the election on 14 February 2027.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Events" }],
      label: "What's on",
      title: "Month by month, to the poll.",
      lede: "Nine meetings between now and 14 February 2027, and the record of the ones already held. Members and press are welcome at all of them; none is invitation-only.",
      meta: "Next: 12 December 2026 · Kélimane",
    }),
    '<section class="section section--tight">',
    '  <div class="shell">',
    '    <div class="calendar-bar" data-reveal>',
    '      <p class="calendar-bar__text">Seven of the next nine events are open to the public. The congress and the women\'s conference require branch accreditation.</p>',
    '      <a class="btn btn--ghost" href="{{B}}events/dawn-alliance.ics" download>Add the calendar (.ics)</a>',
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--flush">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Upcoming</p>',
    '      <h2 class="section__title">What\'s on.</h2>',
    "    </div>",
    months
      .map(
        (m) =>
          '    <div class="monthgroup" data-reveal>\n      <h3 class="monthgroup__name">' +
          m.key +
          '</h3>\n      <ol class="events">\n' +
          m.items.map(item).join("\n") +
          "\n      </ol>\n    </div>"
      )
      .join("\n"),
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Already held</p>',
    '      <h2 class="section__title">The last three months.</h2>',
    '      <p class="section__lede">Attendance figures are the regional police estimates, which the party publishes as given to it — including where they are lower than the crowd looked.</p>',
    "    </div>",
    '    <ol class="events events--past">',
    past.map(item).join("\n"),
    "    </ol>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell split">',
    '    <div class="split__text">',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>Coming to one</p>',
    '      <h2 class="section__title">No ticket, no list.</h2>',
    "      <p>Regional rallies and meetings are open. You do not need to be a member, and you will not be asked to sign anything at the gate. Bring a question; the chair takes them from the floor for the first hour.</p>",
    "      <p>If you need a seat, transport or an interpreter in Solangan Sign Language, call the regional bureau three days before. The <a href=\"{{B}}engage/\">bureau finder</a> has the numbers.</p>",
    "      <p>The press office accredits journalists for the congress until 5 December. Everything else is open to a press card on the day.</p>",
    "    </div>",
    '    <aside class="split__aside split__aside--box">',
    '      <p class="split__label">Campaign calendar</p>',
    '      <dl class="facts facts--sm">',
    "        <div><dt>Congress</dt><dd>12 December 2026</dd></div>",
    "        <div><dt>Manifesto launch</dt><dd>9 January 2027</dd></div>",
    "        <div><dt>Poll</dt><dd>14 February 2027</dd></div>",
    "        <div><dt>Results</dt><dd>By 18 February 2027</dd></div>",
    "      </dl>",
    '      <a class="link" href="{{B}}social/">Follow the sessions</a>',
    "    </aside>",
    "  </div>",
    "</section>",
  ].join("\n"),
};