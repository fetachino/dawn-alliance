import { pagehead, sectionHead, prose } from "./_lib.mjs";

// Public institutions publish what does not work for disabled visitors. A
// party that goes to the length of an internet should say the same.
export default {
  out: "accessibility/index.html",
  nav: "contact",
  title: "Accessibility | Dawn Alliance",
  description: "How accessible the Dawn Alliance site is, what is known to fall short, and how to report a barrier.",
  body: [
    pagehead({
      trail: [{ label: "Home", href: "{{B}}" }, { label: "Contact", href: "{{B}}contact/" }, { label: "Accessibility" }],
      label: "Accessibility",
      title: "A party that asks for every vote should be readable by every voter.",
      lede: "This site aims at WCAG 2.2 level AA. Where it falls short, the shortfall is listed here with the reason and the date it will be fixed.",
      meta: "Reviewed 28 November 2026",
    }),
    '<section class="section">',
    '  <div class="shell prose">',
    prose([
      "<h2>What works.</h2>",
      "The site is text first and reads without images: every photograph carries a description, every map has a list beside it, and every table has headers a screen reader can follow. Type can be enlarged to 200 per cent without the layout breaking, and the colours on every section clear the AA contrast threshold, including the red on paper.",
      "<h2>What does not, yet.</h2>",
      "The map on the home page moves when you point at it. It stops when your system asks for reduced motion, but a keyboard user still cannot scroll the map itself; the list of regions underneath is the same information. We are replacing the map’s zoom with buttons, which is a larger job than it sounds.",
      "Two of the history pages carry photographs of rooms with boards that were readable only in the room. Their descriptions are written from the minutes rather than from the image, and should be checked against the originals.",
      "The video on the congress page is captioned in Solanga French and English; the captions for the question session were added late and are not yet timed to the second.",
      "<h2>Reading the site your own way.</h2>",
      "There is a reader view for every article, and a printed version of the record, in which the colour is dropped and the figures keep their tables. The card and the app are the same page: they take the size of the text on your device, and the card works with the screen reader on the phone.",
      "<h2>Telling us where we have failed.</h2>",
      "Write to the digital officer at the secretariat. Every report is answered within ten working days, by a person, with what was done about it. Reports are logged, and the log is summarised at each congress.",
    ]),
    '    <p class="source">This statement covers the site at dawnalliance.sl. It does not cover the printed material or the branch offices, whose accessibility is a question for each branch committee.</p>',
    "  </div>",
    "</section>",
  ].join("\n"),
};
