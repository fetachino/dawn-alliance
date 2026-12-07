import { pagehead, sectionHead } from "./_lib.mjs";
import { BUREAUS } from "../data.mjs";

// Every branch, not only the nineteen bureaus. The meeting day is the fact a
// new member needs and a directory usually leaves out.
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const FIRST = BUREAUS.map((b) => b.region);

// Twenty-four branches, spread across the seven regions, drawn from the branch
// network the site counts elsewhere. Each one meets on a fixed evening.
const BRANCHES = [
  ["Kélimane Nord", "Kélimane", "Tuesday", "18:00", "3 Market Row"],
  ["Riverside", "Kélimane", "Thursday", "18:30", "22 Ferry Street"],
  ["Ndougou", "Kélimane", "Wednesday", "18:00", "Old cooperative hall"],
  ["Kélimane East", "Kélimane", "Monday", "19:00", "Rue des Jardins, Kélimane Est"],
  ["Bakoy", "Bas-Solanga", "Wednesday", "17:30", "Bakoy community centre"],
  ["Coastal Ndamba", "Bas-Solanga", "Friday", "18:00", "Fishermen\u2019s hall, Ndamba"],
  ["Port Solanga", "Bas-Solanga", "Tuesday", "18:00", "Quay office, Port Solanga"],
  ["Kola", "Ndamba", "Thursday", "17:00", "Kola meeting house"],
  ["Ndamba town", "Ndamba", "Monday", "18:00", "Ndamba town hall"],
  ["Bélé", "Haut-Solanga", "Wednesday", "16:30", "Bélé school hall"],
  ["Soum", "Haut-Solanga", "Friday", "17:00", "Soum cooperative store"],
  ["Plateau market", "Haut-Solanga", "Tuesday", "16:00", "Plateau market office"],
  ["Saré", "Fouta", "Saturday", "10:00", "Saré market ground"],
  ["Ndiagou", "Fouta", "Thursday", "18:00", "Ndiagou health post hall"],
  ["Fouta ridge", "Fouta", "Monday", "17:30", "Ridge school, Fouta"],
  ["Karone", "Îles de la Solanga", "Wednesday", "17:00", "Karone ferry terminal hall"],
  ["Petite Île", "Îles de la Solanga", "Saturday", "09:30", "Petite Île school"],
  ["Moriba", "Moriba", "Thursday", "17:00", "Moriba bureau, first floor"],
  ["Moriba mill", "Moriba", "Tuesday", "18:00", "Mill workers\u2019 hall"],
  ["Selingue", "Kélimane", "Friday", "18:30", "Selingue community centre"],
  ["Bakoy north", "Bas-Solanga", "Monday", "18:00", "North Bakoy sports pavilion"],
  ["Kola river", "Ndamba", "Wednesday", "17:30", "River school, Kola"],
  ["Haut plateau", "Haut-Solanga", "Saturday", "11:00", "Haut plateau cooperative"],
  ["Île des Pêcheurs", "Îles de la Solanga", "Friday", "16:00", "Fishermen\u2019s coop, Île des Pêcheurs"],
];

export default {
  out: "directory/index.html",
  nav: "take-part",
  title: "Find your branch | Dawn Alliance",
  description: "Every Dawn Alliance branch, with its meeting day, time and address, region by region.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Our story", href: "{{B}}about/" }, { label: "Find your branch" }],
      label: "Take part",
      title: "Two hundred and fourteen branches. Here are the first twenty-four.",
      lede: "Every branch in the network has a night it meets. This directory lists the branches that have filed their own details; the rest are added as the secretariat receives them.",
      meta: "24 branches · 7 regions · updated November 2026",
    }),
    '<section class="section">',
    '  <div class="shell">',
    '    <div class="ledger-scroll">',
    '    <table class="ledger ledger--wide directory">',
    '      <thead><tr><th scope="col">Branch</th><th scope="col">Region</th><th scope="col">Meets</th><th scope="col">Where</th></tr></thead>',
    '      <tbody>',
    BRANCHES
      .map((b) => '        <tr><th scope="row">' + b[0] + '</th><td data-label="Region">' + b[1] + '</td><td data-label="Meets">' + b[2] + " " + b[3] + '</td><td data-label="Where">' + b[4] + "</td></tr>")
      .join("\n"),
    '      </tbody>',
    "    </table>",
    "    </div>",
    '    <p class="source">Membership is not tied to a branch by postcode: a member may join any branch that meets at a time they can keep. The nineteen permanent offices are on <a href="{{B}}engage/">find a bureau</a>.</p>',
    "  </div>",
    "</section>",
  ].join("\n"),
};
