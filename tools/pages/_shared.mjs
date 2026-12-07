// Fragments the app and the widget borrow from the front page, so the party
// has one coalition strip and one nine-point plan rather than three copies.

import { ALLIES, NINE_POINTS } from "../data.mjs";

const ALLY_GLYPH = {
  // Drawn at 60 by 48 and shown at about 15px wide, so every mark is two or three
  // thick strokes and nothing finer.
  wave:
    '<path d="M4 10 L24 8 L44 8 L56 9 L56 24 C48 23 42 16 32 16 C22 16 16 25 4 25 Z"/>' +
    '<path d="M4 28 C14 27 24 24 34 25 L56 26 L56 40 C44 39 34 33 24 34 C16 34 10 38 4 39 Z"/>',
  furrow:
    '<rect x="4" y="30" width="52" height="7" transform="rotate(-6 30 33)"/>' +
    '<rect x="4" y="18" width="46" height="6" transform="rotate(-7 27 21)"/>' +
    '<rect x="16" y="4" width="5" height="20"/>' +
    '<rect x="16" y="24" width="24" height="5"/>',
  seven:
    '<path d="M12 34 L20 12 L28 12 L20 44 L8 44 Z"/>' +
    '<path d="M29 20 L25 44 L15 44 L18 30 Z"/>' +
    '<rect x="28" y="8" width="24" height="7"/>' +
    '<rect x="33" y="15" width="6" height="24"/>',
};
const chip = (name, seats, { self = false, mark = null, colour = "" } = {}) => {
  const badge = self
    ? '<img class="coalition-chip__emblem" src="{{B}}assets/emblem.svg" alt="" width="18" height="19">'
    : '<svg class="coalition-chip__glyph" viewBox="0 0 60 48" aria-hidden="true">' + (ALLY_GLYPH[mark] || "") + "</svg>";
  return (
    '<li class="coalition-chip' +
    (self ? " coalition-chip--self" : " coalition-chip--ally") +
    (colour ? '" style="--ally: ' + colour + '">' : '">') +
    '<span class="coalition-chip__mark">' +
    badge +
    "</span>" +
    '<span class="coalition-chip__name">' +
    name +
    "<small>" +
    seats +
    (seats === 1 ? " seat" : " seats") +
    "</small></span>" +
    "</li>"
  );
};

const COALITION_CHIPS = [
  chip("Dawn Alliance", 61, { self: true }),
  ...ALLIES.map((a) => chip(a.name, a.seats, { mark: a.mark.glyph, colour: a.mark.colour })),
].join("");

const point = (p) =>
  '          <li class="plan__point"><span class="plan__n">' +
  p.n +
  '</span><div class="plan__body"><h3 class="plan__name">' +
  p.title +
  '</h3><p class="plan__promise">' +
  p.promise +
  '</p><p class="plan__first"><b>First into the budget</b>' +
  p.first +
  "</p></div></li>";

const NINE_POINTS_HTML = NINE_POINTS.map(point).join("\n");

export { COALITION_CHIPS, NINE_POINTS_HTML, NINE_POINTS };
