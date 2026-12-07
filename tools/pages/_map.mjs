// The finder map on the bureau page. The outline is the Republic of Solanga as
// the site draws it: the mainland from the coastal plain up to the highlands,
// and the two inhabited islands. Markers are placed from each bureau's own
// coordinates, so the map and the list can never disagree.

const WIDTH = 900;
const HEIGHT = 620;
const BOUNDS = { lat0: 11.6, lat1: 14.6, lng0: -17.5, lng1: -13.0 };

const toX = (lng) => ((lng - BOUNDS.lng0) / (BOUNDS.lng1 - BOUNDS.lng0)) * WIDTH;
const toY = (lat) => ((BOUNDS.lat1 - lat) / (BOUNDS.lat1 - BOUNDS.lat0)) * HEIGHT;

const LAND =
  "M52 300 L84 252 L128 238 L150 200 L214 190 L262 150 L330 132 L368 156 L404 120 L470 96 L520 74 L566 58 " +
  "L626 46 L690 52 L736 44 L796 62 L842 100 L868 156 L874 236 L852 300 L886 372 L842 428 L772 466 L700 506 " +
  "L640 560 L566 588 L486 572 L420 548 L346 522 L286 470 L250 428 L246 380 L214 348 L176 384 L140 448 " +
  "L96 480 L54 430 L30 380 L24 336 Z";

// The two inhabited islands, and the capital.
const ISLANDS = [
  { x: 88, y: 452, rx: 46, ry: 26, label: "Îles de la Solanga" },
  { x: 168, y: 520, rx: 20, ry: 12, label: "Karone" },
];

const mark = (b, i) =>
  '<g class="finder__pin" data-pin="' +
  i +
  '" data-region="' +
  b.region +
  '" transform="translate(' +
  toX(b.lng).toFixed(1) +
  ' ' +
  toY(b.lat).toFixed(1) +
  ')">' +
  '<circle class="finder__pin-halo" r="16"/>' +
  '<circle class="finder__pin-dot" r="7"/>' +
  '<title>' +
  b.name +
  ", " +
  b.address +
  "</title></g>";

export function bureauMap(bureaus) {
  return (
    '<div class="finder__map" data-finder-map>' +
    '<svg class="finder__svg" viewBox="0 0 ' +
    WIDTH +
    ' 620" role="img" aria-label="Map of the Republic of Solanga with a marker for each bureau">' +
    '<rect class="finder__sea" width="' +
    WIDTH +
    '" height="620"/>' +
    '<path class="finder__land" d="' +
    LAND +
    '"/>' +
    ISLANDS.map((i) => '<ellipse class="finder__land" cx="' + i.x + '" cy="' + i.y + '" rx="' + i.rx + '" ry="' + i.ry + '"/>').join("") +
    '<circle class="finder__capital" cx="50" cy="300" r="4"/><text class="finder__capital-label" x="50" y="288">Kélimane</text>' +
    ISLANDS.map((i) => '<text class="finder__island-label" x="' + i.x + '" y="' + (i.y - i.ry - 6) + '">' + i.label + "</text>").join("") +
    bureaus.map(mark).join("") +
    '<text class="finder__region-label" x="470" y="352">Bas-Solanga</text>' +
    '<text class="finder__region-label" x="360" y="196">Haut-Solanga</text>' +
    '<text class="finder__region-label" x="600" y="252">Ndamba</text>' +
    '<text class="finder__region-label" x="700" y="140">Fouta</text>' +
    '<text class="finder__region-label" x="690" y="470">Moriba</text>' +
    "</svg>" +
    '<p class="finder__legend"><span class="finder__legend-dot"></span>Bureau<span class="finder__legend-ring"></span>Selected</p>' +
    "</div>"
  );
}