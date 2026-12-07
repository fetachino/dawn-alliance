import { pagehead, sectionHead } from "./_lib.mjs";

// Dawn: the party's quarterly. The argument at length, signed, with a reader's
// letters page that prints the objections rather than only the praise.
const ISSUES = [
  {
    no: "No. 41",
    season: "Winter 2026",
    lead: "The election the party has to win on the record, not on the fear.",
    pieces: [
      ["Fourteen regions of water", "Awa Sélane", "What the water programme taught us about the rest of the programme."],
      ["The bill that stalled", "Ibrahim Sow, MP for Plateau", "Land digitisation, the fee cap, and why the Rural Accord’s objection is right."],
      ["The map it returns to", "Fatou Ndiago", "A note from the secretary-general on what a party owes its oldest branches."],
      ["Letters", "Readers", "Eight letters, including two defending the 2023 reserve decision."],
    ],
  },
  {
    no: "No. 40",
    season: "Autumn 2026",
    lead: "Schools that stay open in the rains.",
    pieces: [
      ["Seven hundred roofs", "Ministry of Education", "The school works, region by region, and the ones that ran late."],
      ["A job is not a slogan", "Salif Camara", "On the 118,000 who now have a payslip, and the 96,000 still waiting."],
      ["Letters", "Readers", "Five letters, and a correction to No. 39."],
    ],
  },
  {
    no: "No. 39",
    season: "Summer 2026",
    lead: "The coalition is not a compromise. Here is the arithmetic.",
    pieces: [
      ["Seventy-seven of ninety-one", "Kadiatou Barry", "How four parties with different histories came to vote together, and where they do not."],
      ["Fouta in August", "Photographs", "Ten days on the ridge road with the contractors and the villagers."],
    ],
  },
];

export default {
  out: "magazine/index.html",
  nav: "party",
  title: "Dawn magazine | Dawn Alliance",
  description: "Dawn, the quarterly of the Dawn Alliance: the argument at length, signed, with readers’ letters.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Our story", href: "{{B}}about/" }, { label: "Dawn magazine" }],
      label: "The party",
      title: "Dawn, the quarterly.",
      lede: "Published four times a year since 2017 and sent to every member who asks for it. The editor is appointed by the congress, not by the leader.",
      meta: "No. 41 · Winter 2026 · 48 pages",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="issues">',
    ISSUES.map((issue, i) =>
      '      <article class="issue' + (i === 0 ? " issue--current" : "") + '" data-reveal>' +
      '        <p class="issue__head"><span>' + issue.no + "</span><span>" + issue.season + "</span>" + (i === 0 ? '<span class="issue__now">Current</span>' : "") + "</p>" +
      '        <h2 class="issue__lead">' + issue.lead + "</h2>" +
      '        <ul class="issue__list">' +
      issue.pieces.map((p, n) => '          <li><span class="issue__n">' + String(n + 1).padStart(2, "0") + '</span><div><p class="issue__title">' + p[0] + "</p><p class=\"issue__by\">" + p[1] + "</p><p class=\"issue__note\">" + p[2] + "</p></div></li>").join("\n") +
      '        </ul>' +
      '        <p class="issue__foot">Printed in Kélimane · ask the branch secretary for a copy, or read it here</p>' +
      '      </article>'
    ).join("\n"),
    "    </div>",
    '    <p class="source">The magazine prints readers’ letters on both sides of each argument. Letters are edited for length only, and the edit is marked.</p>',
    "  </div>",
    "</section>",
  ].join("\n"),
};
