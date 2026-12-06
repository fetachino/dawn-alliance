import { MEMBERS, ALLIES } from "../data.mjs";
import { pagehead } from "./_lib.mjs";

const REGIONS = ["Kélimane", "Bas-Solanga", "Haut-Solanga", "Ndamba", "Fouta", "Moriba", "Îles de la Solanga"];
const byRegion = (r) => MEMBERS.filter((m) => m.r === r).length;
const COMMITTEES = [...new Set(MEMBERS.map((m) => m.k))].sort();
const SEATS = 91;
const OWN = MEMBERS.length;
const SUPPORT = ALLIES.reduce((sum, group) => sum + group.seats, 0);
const BLOC = OWN + SUPPORT;
const GROUPS = SUPPORT + 1;

const ally = (g, i) =>
  '      <article class="ally" data-reveal>\n' +
  '        <div class="ally__head"><span class="ally__n">0' + (i + 1) + '</span><span class="ally__seats">' + g.seats + ' seats</span></div>\n' +
  '        <h3 class="ally__name">' + g.name + '</h3>\n' +
  '        <p class="ally__region">' + g.region + '</p>\n' +
  '        <p class="ally__note">' + g.note + '</p>\n' +
  '        <p class="ally__since">' + g.since + '</p>\n' +
  '      </article>';

const row = (m) =>
  '          <tr data-name="' +
  m.n +
  '" data-constituency="' +
  m.c +
  '" data-region="' +
  m.r +
  '"><th scope="row">' +
  m.n +
  "</th><td>" +
  m.c +
  "</td><td>" +
  m.r +
  "</td><td>" +
  m.k +
  "</td><td>" +
  m.y +
  "</td></tr>";

export default {
  out: "assembly/index.html",
  nav: "party",
  title: "The Assembly — Dawn Alliance",
  description: "All 61 Dawn Alliance members of the National Assembly, searchable by name, constituency and region.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "The party", href: "{{B}}about/" }, { label: "The Assembly" }],
      label: "The party",
      title: "Sixty-one seats, seventy-seven votes.",
      lede: "The Alliance holds 61 of the 91 seats. With three allied groups supporting the government it commands 77 — a majority, four short of the two-thirds a constitutional amendment needs. Here are the members, the constituencies, and the allies.",
      meta: "National Assembly · 2022–2027",
    }),
    '<section class="section section--tight">',
    '  <div class="shell">',
    '    <dl class="statline" data-reveal>',
    '      <div><dt>Seats held</dt><dd>' + OWN + '</dd></div>',
    '      <div><dt>Allied seats</dt><dd>' + SUPPORT + '</dd></div>',
    '      <div><dt>Coalition votes</dt><dd>' + BLOC + ' of ' + SEATS + '</dd></div>',
    '      <div><dt>Regions represented</dt><dd>7</dd></div>',
    '      <div><dt>Committees</dt><dd>' + COMMITTEES.length + "</dd></div>",
    '      <div><dt>Elected</dt><dd>2022</dd></div>',
    "    </dl>",
    "  </div>",
    "</section>",
    '<section class="section section--flush">',
    '  <div class="shell">',
    '    <div class="dir" data-dir>',
    '      <div class="dir__bar">',
    '        <label class="dir__search">',
    '          <span class="sr-only">Search members by name or constituency</span>',
    '          <span class="dir__icon" aria-hidden="true"></span>',
    '          <input type="search" placeholder="Search by name or constituency" autocomplete="off" data-dir-search>',
    "        </label>",
    '        <p class="dir__count" role="status" data-dir-count>61 members</p>',
    "      </div>",
    '      <div class="dir__filters" role="group" aria-label="Filter by region">',
    '        <button class="chip is-on" type="button" data-dir-region="all">All regions <span>' + MEMBERS.length + "</span></button>",
    REGIONS.map(
      (r) => '        <button class="chip" type="button" data-dir-region="' + r + '">' + r + " <span>" + byRegion(r) + "</span></button>"
    ).join("\n"),
    "      </div>",
    '      <div class="table-wrap">',
    '        <table class="table table--dir">',
    '          <caption class="sr-only">Dawn Alliance members of the National Assembly</caption>',
    '          <thead><tr><th scope="col">Member</th><th scope="col">Constituency</th><th scope="col">Region</th><th scope="col">Committee</th><th scope="col">Elected</th></tr></thead>',
    '          <tbody data-dir-body>',
    MEMBERS.map(row).join("\n"),
    "          </tbody>",
    "        </table>",
    "      </div>",
    '      <p class="dir__empty" data-dir-empty hidden>No member matches that search. Try a constituency, a region or a surname.</p>',
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>The majority</p>',
    '      <h2 class="section__title">Who else votes with the government.</h2>',
    '      <p class="section__lede">Nobody governs alone in a house of ninety-one. Three groups support the Alliance without merging with it, and each agreement is published in full, with the seats it brings and the votes it does not cover.</p>',
    "    </div>",
    '    <div class="allies">',
    ALLIES.map(ally).join(""),
    "    </div>",
    '    <div class="bloc" data-reveal>',
    '      <div class="bloc__bar" role="img" aria-label="' + BLOC + ' of ' + SEATS + ' seats vote with the government">',
    '        <span class="bloc__own" style="width:' + (OWN / SEATS) * 100 + '%"><b>' + OWN + '</b><i>Dawn Alliance</i></span>',
    ALLIES.map((g) => '        <span class="bloc__ally" style="width:' + (g.seats / SEATS) * 100 + '%" title="' + g.name + '"><b>' + g.seats + '</b><i>' + g.name + '</i></span>').join(""),
    '        <span class="bloc__rest" style="width:' + ((SEATS - BLOC) / SEATS) * 100 + '%"><b>' + (SEATS - BLOC) + '</b><i>Opposition</i></span>',
    "      </div>",
    '      <dl class="bloc__facts">',
    '        <div><dt>Government bloc</dt><dd>' + BLOC + ' of ' + SEATS + ' seats · ' + Math.round((BLOC / SEATS) * 100) + '%</dd></div>',
    '        <div><dt>Majority needed</dt><dd>46 seats — held with 31 to spare</dd></div>',
    '        <div><dt>Two-thirds needed</dt><dd>61 seats — reached only with its allies</dd></div>',
    '        <div><dt>Opposition and others</dt><dd>' + (SEATS - BLOC) + ' seats across four groups</dd></div>',
    "      </dl>",
    '      <p class="section__note">The two-thirds requirement is why the Alliance can amend the constitution only with its allies, and why the opposition can still force a public hearing on any contract above 50 million sana.</p>',
    "    </div>",
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    '  <div class="shell split">',
    '    <div class="split__text">',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>How the group works</p>',
    '      <h2 class="section__title">A majority of ten, and a habit of publishing.</h2>',
    "      <p>The parliamentary group meets on Tuesday mornings and publishes its voting record at the end of each session. Members vote with the group unless the group agrees a free vote; in the 2022–2027 parliament there have been eleven free votes, on conscience issues and on two constituency bills.</p>",
    "      <p>Each member holds a constituency surgery on the first Saturday of the month, at the same time as the branch meeting. The surgeries are listed in the <a href=\"{{B}}engage/\">bureau finder</a> and no appointment is needed.</p>",
    "      <p>The group's leader in the Assembly is Mamadou Kouré, member for Kélimane Nord and chair of the Public Accounts Committee.</p>",
    "    </div>",
    '    <aside class="split__aside split__aside--box">',
    '      <p class="split__label">Party group</p>',
    "      <dl class=\"facts facts--sm\">",
    "        <div><dt>Leader in the Assembly</dt><dd>Mamadou Kouré</dd></div>",
    "        <div><dt>Chief whip</dt><dd>Rokhaya Diabel</dd></div>",
    "        <div><dt>Committee chairs</dt><dd>9 of 14</dd></div>",
    "        <div><dt>Voting record</dt><dd>Published each session</dd></div>",
    "      </dl>",
    '      <p class="source">Constituency boundaries follow the 2019 review; the Îles return seven members for 41,000 voters.</p>',
    "    </aside>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="section__head" data-reveal>',
    '      <p class="eyebrow"><span class="eyebrow__mark"></span>The committees</p>',
    '      <h2 class="section__title">Fourteen committees, nine chairs.</h2>',
    "    </div>",
    '    <ul class="chips" data-reveal>',
    COMMITTEES.map((c) => "      <li>" + c + " <span>" + MEMBERS.filter((m) => m.k === c).length + "</span></li>").join("\n"),
    "    </ul>",
    "  </div>",
    "</section>",
  ].join("\n"),
};