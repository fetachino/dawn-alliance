// Static site builder: no dependencies, no framework.
//
// Every page is a module in tools/pages that exports { out, title, description,
// nav, body }. This script wraps the body in the shared head, masthead and
// footer, rewrites {{B}} to the right number of ../ for the page's depth, and
// writes the result into the site root. Articles, events and members are
// generated from tools/data.mjs.
//
//   node tools/build.mjs

import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { EVENTS, CHANNELS, MOTTO } from "./data.mjs";
import { qrSvg } from "./qr.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const SITE = "https://fetachino.github.io/dawn-alliance/";

export const NAV = [
  {
    key: "party",
    label: "The party",
    items: [
      { href: "about/", label: "Our story", note: "Founded in 2016 by fourteen organisations" },
      { href: "leadership/", label: "Leadership", note: "The president and the secretariat" },
      { href: "assembly/", label: "The Assembly", note: "Sixty-one members, by constituency" },
      { href: "assembly/bills/", label: "Bills", note: "Eight laws, and where each stands" },
      { href: "wings/", label: "The wings", note: "Women, youth and students" },
      { href: "transparency/", label: "Accounts", note: "Every sana in, every sana out" },
      { href: "magazine/", label: "Dawn magazine", note: "The quarterly, since 2017" },
    ],
  },
  { key: "record", label: "The record", href: "#record" },
  { key: "manifesto", label: "Manifesto", href: "manifesto/" },
  { key: "news", label: "News", href: "news/" },
  { key: "events", label: "Events", href: "events/" },
  {
    key: "take-part",
    label: "Take part",
    items: [
      { href: "#join", label: "Join the Alliance", note: "Membership from 2,000 sana a year" },
      { href: "engage/", label: "Find a bureau", note: "Nineteen offices, seven regions" },
      { href: "directory/", label: "Find your branch", note: "Every branch and when it meets" },
      { href: "branches/handbook/", label: "Branch handbook", note: "How a branch runs itself" },
      { href: "ambassador/", label: "Digital ambassador", note: "Carry the record online" },
      { href: "app/", label: "Member app", note: "Your card, your branch, your record" },
    ],
  },
  { key: "contact", label: "Contact", href: "contact/" },
];

const DEPTH = (out) => out.split("/").length - 1;
const BASE = (out) => "../".repeat(DEPTH(out));
const URLPATH = (out) => out.replace(/index\.html$/, "");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function navMarkup(page, base) {
  const active = (key) => (page.nav === key ? ' aria-current="page"' : "");
  return NAV.map((item, i) => {
    if (item.items) {
      const id = "nav-panel-" + item.key;
      const links = item.items
        .map((l) => '          <li><a href="' + base + l.href + '">' + l.label + '<span>' + l.note + "</span></a></li>")
        .join("\n");
      return [
        '        <li class="nav__item nav__item--menu">',
        '          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="' + id + '" data-nav-toggle>' + item.label + '<span class="nav__caret" aria-hidden="true"></span></button>',
        '          <div class="nav__panel" id="' + id + '" data-nav-panel hidden>',
        "            <ul>",
        links,
        "            </ul>",
        "          </div>",
        "        </li>",
      ].join("\n");
    }
    return (
      '        <li class="nav__item"><a href="' + base + item.href + '"' + (page.nav === item.key ? ' aria-current="page"' : "") + ">" + item.label + "</a></li>"
    );
  }).join("\n");
}

function mobileMarkup(base) {
  return NAV.map((item) => {
    if (item.items) {
      return (
        '        <li class="mobile__group">\n          <p class="mobile__label">' + item.label + "</p>\n          <ul>\n" +
        item.items.map((l) => '            <li><a href="' + base + l.href + '">' + l.label + "</a></li>").join("\n") +
        "\n          </ul>\n        </li>"
      );
    }
    return '        <li><a href="' + base + item.href + '">' + item.label + "</a></li>";
  }).join("\n");
}

function head(page, base) {
  const url = SITE + URLPATH(page.out);
  const title = esc(page.title);
  const desc = esc(page.description);
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    "  <title>" + title + "</title>",
    '  <meta name="description" content="' + desc + '">',
    '  <meta name="theme-color" content="#07131c">',
    '  <link rel="canonical" href="' + url + '">',
    "",
    '  <meta property="og:type" content="' + (page.type || "website") + '">',
    '  <meta property="og:site_name" content="Dawn Alliance">',
    '  <meta property="og:title" content="' + title + '">',
    '  <meta property="og:description" content="' + desc + '">',
    '  <meta property="og:image" content="' + base + 'assets/og.png">',
    '  <meta property="og:image:width" content="1200">',
    '  <meta property="og:image:height" content="630">',
    '  <meta property="og:url" content="' + url + '">',
    '  <meta name="twitter:card" content="summary_large_image">',
    "",
    '  <link rel="icon" href="' + base + 'assets/favicon.svg" type="image/svg+xml">',
    '  <link rel="icon" href="' + base + 'assets/favicon.ico" sizes="32x32">',
    '  <link rel="apple-touch-icon" href="' + base + 'assets/apple-touch-icon.png">',
    '  <link rel="icon" href="' + base + 'assets/favicon-32.png" sizes="32x32" type="image/png">',
    '  <link rel="manifest" href="' + base + 'site.webmanifest">',
    "",
    '  <link rel="preload" href="' + base + 'assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>',
    '  <link rel="preload" href="' + base + 'assets/fonts/instrument-serif-1.woff2" as="font" type="font/woff2" crossorigin>',
    '  <link rel="stylesheet" href="' + base + 'css/main.css">',
    '  <script src="' + base + 'js/main.js" defer></script>',
    // Pages that need their own behaviour ask for it, in order, after the site's.
    ...(page.scripts || []).map((s) => '  <script src="' + base + "js/" + s + '" defer></script>'),
    "</head>",
  ].join("\n");
}

function chrome(page, base) {
  return [
    '<body class="page page--' + (page.nav || "home") + '">',
    '  <a class="skip" href="#main">Skip to content</a>',
    "",
    '  <div class="utility">',
    '    <div class="shell utility__inner">',
    '      <p class="utility__place"><span class="utility__dot" aria-hidden="true"></span>Republic of Solanga</p>',
    '      <p class="utility__date">General elections · 14 February 2027</p>',
    '      <p class="utility__links">',
    '        <button class="utility__search" type="button" data-search-open aria-haspopup="dialog"><span class="utility__glass" aria-hidden="true"></span>Search</button>',
    '        <a href="' + base + '#news">Press office</a>',
    '        <a href="' + base + 'engage/">Branches</a>',
    '        <span class="utility__lang">English</span>',
    "      </p>",
    "    </div>",
    "  </div>",
    "",
    '  <header class="masthead" data-masthead>',
    '    <div class="shell masthead__inner">',
    '      <a class="brand" href="' + base + '" aria-label="Dawn Alliance, home">',
    '        <img class="brand__mark" src="' + base + 'assets/emblem.svg" alt="" width="52" height="55">',
    '        <span class="brand__type"><span class="brand__a">Dawn</span>&nbsp;<span class="brand__b">Alliance</span></span>',
    "      </a>",
    '      <nav class="nav" aria-label="Primary">',
    "        <ul class=\"nav__list\">",
    navMarkup(page, base),
    "        </ul>",
    "      </nav>",
    '      <a class="btn btn--join" href="' + base + '#join">Join the Alliance</a>',
    '      <button class="menu" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu>',
    '        <span class="menu__bars" aria-hidden="true"><span></span><span></span></span>',
    '        <span class="menu__label">Menu</span>',
    "      </button>",
    "    </div>",
    '    <div class="mobile" id="mobile-menu" hidden data-mobile-menu>',
    '      <ul class="mobile__list">',
    mobileMarkup(base),
    '        <li class="mobile__cta"><a class="btn btn--solid" href="' + base + '#join">Join the Alliance</a></li>',
    "      </ul>",
    "    </div>",
    "  </header>",
  ].join("\n");
}

function footer(base) {
  return [
    '  <footer class="footer">',
    '    <div class="shell footer__top">',
    '      <div class="footer__brand">',
    '        <img src="' + base + 'assets/emblem.svg" alt="" width="56" height="59">',
    '        <p class="footer__word"><span>Dawn</span> <span>Alliance</span></p>',
    '        <p class="footer__place">Republic of Solanga</p>',
    '        <p class="footer__motto">\u201cPeace. Progress. Unity.\u201d</p>',
    '        <p class="footer__note">In government since January 2022. 214 branches, seven regions, and a bureau open to anyone with a question.</p>',
    '        <ul class="footer__social">',
    ...CHANNELS.map(
      (c) =>
        '          <li><a href="' + c.url + '" target="_blank" rel="noopener noreferrer" aria-label="Dawn Alliance on ' + esc(c.name) + '">' + esc(c.name) + "</a></li>"
    ),
    "        </ul>",
    "      </div>",
    '      <nav class="footer__nav" aria-label="Footer">',
    "        <div><h4>The party</h4><ul>" +
      '<li><a href="' + base + 'about/">Our story</a></li>' +
      '<li><a href="' + base + 'leadership/">Leadership</a></li>' +
      '<li><a href="' + base + 'assembly/">The Assembly</a></li>' +
      '<li><a href="' + base + 'wings/">The wings</a></li>' +
      '<li><a href="' + base + 'assembly/bills/">Bills</a></li>' +
      '<li><a href="' + base + 'transparency/">Accounts</a></li>' +
      '<li><a href="' + base + 'magazine/">Dawn magazine</a></li>' +
      "</ul></div>",
    "        <div><h4>The record</h4><ul>" +
      '<li><a href="' + base + '#record">In numbers</a></li>' +
      '<li><a href="' + base + '#ledger">The ledger</a></li>' +
      '<li><a href="' + base + '#regions">By region</a></li>' +
      '<li><a href="' + base + 'manifesto/">The manifesto</a></li>' +
      "</ul></div>",
    "        <div><h4>Take part</h4><ul>" +
      '<li><a href="' + base + '#join">Join</a></li>' +
      '<li><a href="' + base + 'engage/">Find a bureau</a></li>' +
      '<li><a href="' + base + 'events/">Events</a></li>' +
      '<li><a href="' + base + 'ambassador/">Ambassador</a></li>' +
      '<li><a href="' + base + 'directory/">Find your branch</a></li>' +
      '<li><a href="' + base + 'branches/handbook/">Branch handbook</a></li>' +
      "</ul></div>",
    "        <div><h4>Press</h4><ul>" +
      '<li><a href="' + base + 'news/">Newsroom</a></li>' +
      '<li><a href="' + base + 'press/statements/">Statements</a></li>' +
      '<li><a href="' + base + 'contact/">Contact</a></li>' +
      '<li><a href="' + base + 'accessibility/">Accessibility</a></li>' +
      '<li><a href="mailto:press@dawnalliance.sl">press@dawnalliance.sl</a></li>' +
      "</ul></div>",
    "      </nav>",
    "    </div>",
    '    <div class="shell footer__legal">',
    "      <p>Promoted by the Dawn Alliance, 14 Riverside Avenue, Kélimane. Printed and published in the Republic of Solanga.</p>",
    '      <p>© <span data-year>2026</span> Dawn Alliance. Solanga, its regions and its institutions are fictional; this site is a design demonstration.</p>',
    "    </div>",
    "  </footer>",
    "",
    '  <dialog class="search" data-search-dialog aria-label="Search this site">',
    '    <form class="search__form" method="dialog" role="search">',
    '      <label class="search__label" for="q">Search the Alliance</label>',
    '      <input class="search__input" id="q" type="search" name="q" placeholder="Water, Kélimane, manifesto, bursary…" autocomplete="off" data-search-input>',
    "    </form>",
    '    <div class="search__results" data-search-results><p class="search__hint">Type a word. Results come from every page of this site.</p></div>',
    '    <button class="search__close" type="button" data-search-close aria-label="Close search"><span>Close</span></button>',
    "  </dialog>",
    "",
    '  <aside class="ask" data-ask hidden aria-label="Ask the record">',
    '    <div class="ask__head"><p class="ask__title">Ask the record</p><button class="ask__close" type="button" data-ask-close aria-label="Close">×</button></div>',
    '    <div class="ask__log" data-ask-log aria-live="polite"></div>',
    '    <form class="ask__form" data-ask-form>',
    '      <label class="sr-only" for="ask-q">Your question</label>',
    '      <input class="ask__input" id="ask-q" type="text" name="q" placeholder="What did you build in Kélimane?" autocomplete="off" data-ask-input>',
    '      <button class="ask__send" type="submit">Ask</button>',
    "    </form>",
    "  </aside>",
    '  <button class="ask-open" type="button" data-ask-open aria-expanded="false" aria-controls="ask"><span class="ask-open__dot" aria-hidden="true"></span>Ask the record</button>',
    "",
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

async function writePage(page) {
  const base = BASE(page.out);
  const body = page.body.replace(/\{\{B\}\}/g, base);
  const html = head(page, base) + "\n" + chrome(page, base) + "\n\n  <main id=\"main\">\n" + body + "\n  </main>\n\n" + footer(base);
  const file = join(ROOT, page.out);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html, "utf8");
  return page.out;
}

const ENTRIES = (html) => {
  const enc = String(html).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return enc.replace(/\\n/g, "\\n ");
};

// One .ics file for every event, so a reader can take the whole calendar home.
function calendar() {
  const text = (value) =>
    String(value)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  const stamp = (date, time) => date.replace(/-/g, "") + "T" + (time || "09:00").replace(":", "") + "00";
  // RFC 5545 folds at 75 octets, never inside a character, continuation lines start with a space.
  const fold = (line) => {
    const out = [];
    let current = "";
    for (const ch of line) {
      if (Buffer.byteLength(current + ch, "utf8") > 75 && current) {
        out.push(current);
        current = " " + ch;
      } else {
        current += ch;
      }
    }
    out.push(current);
    return out.join("\r\n");
  };
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Dawn Alliance//Solanga//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Dawn Alliance",
    "X-WR-TIMEZONE:Africa/Banjul",
  ];
  for (const e of EVENTS) {
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + e.slug + "@dawnalliance.sl",
      "DTSTAMP:20261120T120000Z",
      "DTSTART;TZID=Africa/Banjul:" + stamp(e.date, e.time),
      "DURATION:PT2H",
      "SUMMARY:" + text(e.title),
      "LOCATION:" + text(e.place + ", " + e.region),
      "CATEGORIES:" + text(e.kind),
      "URL:" + SITE + "events/" + e.slug + "/",
      "DESCRIPTION:" + text(e.body.join(" ")),
      "END:VEVENT"
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

// A flat index for the site search: every page, with the words it actually says.
async function searchIndex(pages) {
  const seen = new Set();
  const entries = [];
  const strip = (html) =>
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<(header|footer|dialog|aside|nav)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\s+/g, " ")
      .trim();
  const kindOf = (out) => {
    if (!out.includes("/")) return "Home";
    const head = out.split("/")[0];
    return { news: "News", press: "Press", events: "Event", about: "The party", leadership: "The party", assembly: "The party", wings: "The party", manifesto: "Manifesto", magazine: "The party", transparency: "The party", engage: "Take part", ambassador: "Take part", app: "Take part", directory: "Take part", branches: "Take part", contact: "Contact", social: "Social", accessibility: "Contact", "404.html": "Not found" }[head] || "Page";
  };
  for (const page of pages) {
    const path = page.out.replace(/index\.html$/, "");
    if (seen.has(path)) continue;
    seen.add(path);
    const file = await readFile(join(ROOT, page.out), "utf8");
    const main = (file.match(/<main id="main">([\s\S]*)<\/main>/) || [null, file])[1];
    entries.push({
      path,
      title: (main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [null, page.title])[1].replace(/<[^>]+>/g, "").trim() || page.title,
      kind: kindOf(page.out),
      text: strip(main).slice(0, 1400),
    });
  }
  return entries;
}

async function main() {
  const mods = ["home", "about", "leadership", "assembly", "wings", "manifesto", "news", "article", "events", "event", "engage", "contact", "social", "app", "ambassador", "publications", "bills", "transparency", "directory", "accessibility", "handbook", "magazine", "notfound"];
  const pages = [];
  for (const name of mods) {
    try {
      const mod = await import("./pages/" + name + ".mjs?t=" + Date.now());
      pages.push(...(Array.isArray(mod.default) ? mod.default : [mod.default]));
    } catch (err) {
      if (!/Cannot find module/.test(String(err))) throw err;
    }
  }
  const written = [];
  for (const page of pages) written.push(await writePage(page));
  await writeFile(join(ROOT, "sitemap.xml"), sitemap(pages), "utf8");
  await writeFile(join(ROOT, "search.json"), JSON.stringify(await searchIndex(pages)), "utf8");
  // The service worker ships inside the app folder. GitHub Pages serves this site
  // from a subfolder, and a worker may only control the paths beneath its own
  // file, so the copy at the root would be refused for scope.
  await mkdir(join(ROOT, "app"), { recursive: true });
  await copyFile(join(ROOT, "sw.js"), join(ROOT, "app", "sw.js"));
  await mkdir(join(ROOT, "events"), { recursive: true });
  await writeFile(join(ROOT, "events", "dawn-alliance.ics"), calendar(), "utf8");
  console.log("built " + written.length + " pages, search.json and events/dawn-alliance.ics");
  for (const w of written) console.log("  " + w);
}

function sitemap(pages) {
  const urls = pages
    .map((p) => "  <url><loc>" + SITE + URLPATH(p.out) + "</loc></url>")
    .join("\n");
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "\n</urlset>\n";
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});