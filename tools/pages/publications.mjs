import { pagehead, sectionHead } from "./_lib.mjs";
import { BILLS } from "../data.mjs";

// Statements, not stories. A statement is issued in the party's own voice and
// carries a number, so it can be cited and corrected without a press officer
// having to place it in a newspaper first.
const STATEMENTS = [
  {
    no: "2026-42",
    date: "26 November 2026",
    title: "On the Moriba water interruption",
    lead: "Twenty-two days after new mains were laid, a valve failed at the Moriba junction. The party accepts the interruption was our works, and sets out the compensation.",
    body: ["The failure was in phase two of the Moriba mains, completed in October and handed over to the national water authority on the day the contractor left. The valve was a component the contractor supplied; the agreement has not yet been settled.", "The authority has restored supply. Compensation of 4,000 sana per household has been paid to the 1,180 households affected, and the party has published the maintenance schedule for the new mains so residents can see when the next interruption is planned.", "The Ministry of Water will report on the component failure to the Assembly next session."],
    tag: "Water",
  },
  {
    no: "2026-38",
    date: "9 November 2026",
    title: "On the date of the general election",
    lead: "The Commission has set 14 February 2027. The party welcomes the date and publishes the rules it will hold itself to during the campaign.",
    body: ["The campaign runs from 2 January. The party will publish its spending monthly, will not place paid advertising on the morning of the poll, and will send a scrutineer to every one of the 2,141 polling stations.", "Any candidate who reports a threat to a voter should write to the secretariat, which has kept a public log of such reports since 2019."],
    tag: "The election",
  },
  {
    no: "2026-31",
    date: "2 October 2026",
    title: "Correction: mileage in the regional assembly statement",
    lead: "The statement of 26 September gave the length of the Bas-Solanga coastal road as 96 kilometres. The correct figure, as of the last inspection, is 88.",
    body: ["The error came from a draft that counted the southern spur twice. The ledger on this site has always carried 88 kilometres; the statement did not.", "The statement has been corrected and marked as corrected. The Assembly member for Bakoy has written to the constituency association to explain the error."],
    tag: "Correction",
  },
  {
    no: "2026-24",
    date: "14 August 2026",
    title: "On the arrest of two members in Ndougou",
    lead: "Two branches’ officers were detained after a meeting on land titles. The party asks for the case to be heard and for its members to be able to pursue it through the courts.",
    body: ["The party has instructed counsel for both. It does not comment on the substance of the case while it is before a court, and it will not ask its members to demonstrate outside a courthouse.", "A record of the case will be kept in the public log of reports, as the constitution requires."],
    tag: "Rights",
  },
];

export default {
  out: "press/statements/index.html",
  nav: "contact",
  title: "Statements | Dawn Alliance",
  description: "Every statement the Dawn Alliance has issued, numbered and dated, including its corrections.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Newsroom", href: "{{B}}news/" }, { label: "Statements" }],
      label: "Press",
      title: "What the party said, in its own words.",
      lede: "Every statement is numbered and dated, so a reporter can cite it and a citizen can hold the party to it. Corrections stay where the error was.",
      meta: "Updated 26 November 2026",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="statements">',
      STATEMENTS.map((s) =>
        '      <article class="statement" data-reveal id="s' + s.no + '">' +
        '        <p class="statement__meta"><span class="statement__no">Statement ' + s.no + "</span><span>" + s.date + "</span><span>" + s.tag + "</span></p>" +
        '        <h2 class="statement__title">' + s.title + "</h2>" +
        '        <p class="statement__lead">' + s.lead + "</p>" +
        s.body.map((p) => '        <p class="statement__text">' + p + "</p>").join("\n") +
        '        <p class="statement__by">Issued by the press office, 14 Riverside Avenue, Kélimane</p>' +
        "      </article>"
      ).join("\n"),
    "    </div>",
    '    <p class="source">Statements are archived in full. There is no feed of statements that have been withdrawn; a correction is published in its own right.</p>',
    "  </div>",
    "</section>",
    '<section class="section section--sand">',
    sectionHead({
      label: "Also in press",
      title: "The other half of the record.",
      lede: "The press office answers questions from journalists, not only members. Deadlines are same-day for routine requests and 48 hours for anything needing the ministry.",
    }),
    '  <div class="shell">',
    '    <ul class="cards">',
    '      <li class="card"><h3><a href="{{B}}news/">Newsroom</a></h3><p>Statements, appointments and the dates that matter, in date order.</p></li>',
    '      <li class="card"><h3><a href="{{B}}transparency/">Accounts</a></h3><p>Income, spending and the register of donations above 500,000 sana.</p></li>',
    '      <li class="card"><h3><a href="{{B}}assembly/bills/">Bills</a></h3><p>What the party has legislated, and where each bill stands now.</p></li>',
    '      <li class="card"><h3><a href="{{B}}contact/">Press desk</a></h3><p>The officer on duty, the phone number, and the address for requests.</p></li>',
    "    </ul>",
    "  </div>",
    "</section>",
  ].join("\n"),
};
