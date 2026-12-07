import { pagehead, sectionHead } from "./_lib.mjs";
import { ACCOUNTS } from "../data.mjs";

// The party's own accounts, at the level the law requires of it and then a
// level more: income by source, spending by function, and every donation above
// the threshold by name.
const total = (rows) => rows.reduce((sum, r) => sum + r[1], 0);
const money = (n) => new Intl.NumberFormat("en-GB").format(n) + " sana";
const INCOME = total(ACCOUNTS.income);
const SPEND = total(ACCOUNTS.spend);

// A table on a telephone is a table that scrolls: the wrapper takes the
// overflow, so the rows never squeeze the note into a column one letter wide.
const ledger = (rows, caption, sum, col) =>
  '    <div class="ledger-scroll">' +
  '    <table class="ledger ledger--wide">' +
  '      <caption>' + caption + "</caption>" +
  '      <thead><tr><th scope="col">' + col + '</th><th scope="col">Amount</th><th scope="col">Share</th><th scope="col">Note</th></tr></thead>' +
  '      <tbody>' +
  rows
    .map((r) =>
      '        <tr><th scope="row">' + r[0] + '</th><td data-label="Amount">' + money(r[1] * 1000) + '</td><td data-label="Share">' + Math.round((r[1] / sum) * 100) + '%</td><td data-label="Note">' + r[2] + "</td></tr>"
    )
    .join("\n") +
  '      </tbody>' +
  '      <tfoot><tr><th scope="row">Total</th><td data-label="Amount">' + money(sum * 1000) + '</td><td data-label="Share">100%</td><td data-label="Note"></td></tr></tfoot>' +
  "    </table>" +
  "    </div>";

export default {
  out: "transparency/index.html",
  nav: "party",
  title: "Accounts | Dawn Alliance",
  description: "The Dawn Alliance accounts: income by source, spending by function, and the register of donations above 500,000 sana.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Our story", href: "{{B}}about/" }, { label: "Accounts" }],
      label: "The party",
      title: "Every sana, by source and by use.",
      lede: "Published within ninety days of the year’s end, audited by a firm the secretariat may not appoint for more than three years running.",
      meta: "Year to 31 December " + ACCOUNTS.year + " · audited",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="ledger-grid">',
    ledger(ACCOUNTS.income, "Income", INCOME, "Source"),
    ledger(ACCOUNTS.spend, "Expenditure", SPEND, "Item"),
    "    </div>",
    sectionHead({
      label: "Donations",
      title: "Everyone above the threshold, by name.",
      lede: "The law requires publication above 2 million sana. The party publishes above 500,000, and individual donors below that by their initials.",
    }),
    '    <div class="ledger-scroll">',
    '    <table class="ledger ledger--wide">',
    '      <thead><tr><th scope="col">Donor</th><th scope="col">Amount</th><th scope="col">Kind</th></tr></thead>',
    '      <tbody>',
    ACCOUNTS.donors
      .map((d) => '        <tr><th scope="row">' + d[0] + '</th><td data-label="Amount">' + money(d[1]) + '</td><td data-label="Kind">' + d[2] + "</td></tr>")
      .join("\n"),
    '      </tbody>',
    "    </table>",
    "    </div>",
    '    <p class="source">The figures are rounded to the nearest thousand sana. The full audited statements, with the auditor’s note on the 2023 reserve, are held at the secretariat and posted to any member who asks.</p>',
    "  </div>",
    "</section>",
    '<section class="section section--ink">',
    '  <div class="shell">',
    sectionHead({
      label: "What is not shown",
      title: "The gaps, stated before anyone finds them.",
      light: true,
    }),
    '    <ul class="ticks ticks--lg ticks--light">',
    '      <li><strong>The branch floats.</strong> Branches keep their own cash boxes, and 41 of the 214 filed their returns late in 2025. Twenty-nine were audited at branch level and published in January; twelve were not, and are listed in the congress report.</li>',
    '      <li><strong>In-kind help.</strong> Two contractors lent vehicles for the 2025 regional assemblies. The value is estimated at 1.2 million sana and is included above as a donation from those firms.</li>',
    '      <li><strong>The 2023 reserve.</strong> 4 million sana of the reserve was spent on the Moriba bureau without a congress vote. The auditor recorded it as a breach of the finance rules; the secretary-general reported it to the 2024 congress.</li>',
    "    </ul>",
    "  </div>",
    "</section>",
  ].join("\n"),
};
