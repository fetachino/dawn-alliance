import { pagehead, sectionHead } from "./_lib.mjs";
import { BILLS } from "../data.mjs";

// A party in government is judged by what it passed, not only by what it
// promised. Each bill: where it came from, where it is, and how the house voted.
export default {
  out: "assembly/bills/index.html",
  nav: "party",
  title: "Bills | Dawn Alliance",
  description: "The bills the Dawn Alliance has brought to the Assembly since 2022, where each one stands, and how the house voted.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "The Assembly", href: "{{B}}assembly/" }, { label: "Bills" }],
      label: "The Assembly",
      title: "Eight bills, and where each one stands.",
      lede: "Written in the ministries, carried by the party’s members in the house, and voted on the floor. A bill that stalled stays on this list with the reason.",
      meta: "Live as of 3 November 2026",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="bills">',
      BILLS.map((b) =>
        '      <article class="bill" data-reveal>' +
        '        <p class="bill__head"><span class="bill__ref">Bill ' + b.ref + '</span><span class="bill__stage' + (/committee/i.test(b.stage) ? " bill__stage--committee" : "") + '">' + b.stage + "</span></p>" +
        '        <h2 class="bill__title">' + b.title + "</h2>" +
        '        <p class="bill__note">' + b.note + "</p>" +
        '        <dl class="bill__facts"><div><dt>House</dt><dd>' + b.house + "</dd></div><div><dt>Vote</dt><dd>" + b.vote + "</dd></div><div><dt>Lead</dt><dd>" + b.lead + "</dd></div></dl>" +
        "      </article>"
      ).join("\n"),
    "    </div>",
    '    <p class="source">Votes are the recorded division, published in the Assembly minutes, not a party whip count.</p>',
    "  </div>",
    "</section>",
  ].join("\n"),
};
