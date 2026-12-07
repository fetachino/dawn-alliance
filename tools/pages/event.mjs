import { EVENTS } from "../data.mjs";
import { pagehead, prose, fmtDate } from "./_lib.mjs";

export default EVENTS.map((e) => ({
  out: "events/" + e.slug + "/index.html",
  nav: "events",
  title: e.title + " | Dawn Alliance",
  description: e.place + ", " + fmtDate(e.date) + ". " + e.kind + " of the Dawn Alliance.",
  body: [
    pagehead({
      trail: [
        { label: "Home", href: "{{B}}" },
        { label: "Events", href: "{{B}}events/" },
        { label: e.kind },
      ],
      label: e.kind + (e.status === "past" ? " · held" : " · upcoming"),
      title: e.title,
      lede: e.body[0],
      meta: fmtDate(e.date) + " · " + e.time + " · " + e.place,
    }),
    '<section class="section">',
    '  <div class="shell article">',
    '    <div class="article__body" data-reveal>',
    '      <div class="prose">',
    '        <p class="prose__lede">' + e.body[0] + "</p>",
    prose(e.body.slice(1)),
    "      </div>",
    '      <div class="article__foot">',
    '        <p class="article__stamp">' + e.region + " · " + e.kind + "</p>",
    '        <div class="article__actions">',
    '          <a class="btn btn--ghost" href="{{B}}events/dawn-alliance.ics" download>Add to calendar</a>',
    '          <button class="btn btn--ghost" type="button" data-copy-link>Copy link</button>',
    "        </div>",
    "      </div>",
    "    </div>",
    '    <aside class="article__aside">',
    '      <p class="aside__label">Practical</p>',
    '      <dl class="facts facts--sm">',
    "        <div><dt>Date</dt><dd>" + fmtDate(e.date) + "</dd></div>",
    "        <div><dt>Time</dt><dd>" + e.time + "</dd></div>",
    "        <div><dt>Place</dt><dd>" + e.place + "</dd></div>",
    "        <div><dt>Region</dt><dd>" + e.region + "</dd></div>",
    "        <div><dt>Open to</dt><dd>" + (e.kind === "Congress" ? "Accredited delegates and press" : "Members, press and the public") + "</dd></div>",
    "      </dl>",
    '      <a class="link" href="{{B}}engage/">Find the regional bureau</a>',
    "    </aside>",
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell">',
    '    <div class="section__head section__head--row" data-reveal>',
    '      <div><p class="eyebrow"><span class="eyebrow__mark"></span>Also on</p><h2 class="section__title">The rest of the calendar</h2></div>',
    '      <a class="link" href="{{B}}events/">All events</a>',
    "    </div>",
    '    <ul class="list" data-reveal>',
    EVENTS.filter((x) => x.slug !== e.slug)
      .slice(0, 4)
      .map(
        (x) =>
          '      <li><span class="list__kind">' +
          x.kind +
          '</span><a href="{{B}}events/' +
          x.slug +
          '/">' +
          x.title +
          '</a><time datetime="' +
          x.date +
          '">' +
          fmtDate(x.date) +
          "</time></li>"
      )
      .join("\n"),
    "    </ul>",
    "  </div>",
    "</section>",
  ].join("\n"),
}));