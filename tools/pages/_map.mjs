// One map of the Republic of Solanga, drawn once and used twice: on the home page
// to read the record by region, and on the finder to place the nineteen bureaus.
// A boundary moves here and both pages follow.

import { BUREAUS } from "../data.mjs";

export const MAP_ART = "<svg class=\"map\" viewBox=\"0 0 400 520\" role=\"img\" aria-labelledby=\"map-title map-desc\">\n  <title id=\"map-title\">The Republic of Solanga, by region</title>\n  <desc id=\"map-desc\">A stylised map of Solanga divided into six regions (Haut-Solanga, Fouta, Kélimane, Ndamba, Bas-Solanga and Moriba) plus the offshore Îles de la Solanga. The selected region is highlighted.</desc>\n  <g class=\"map__region\" data-region=\"haut\"><path d=\"M208.0,172.8 L144.4,32.9 L170.0,36.0 L214.0,24.0 L262.0,30.0 L300.0,18.0 L340.0,40.0 L356.0,66.0 L352.0,104.0 L366.0,140.0 L364.6,144.9 Z\"/><text x=\"268\" y=\"82\">Haut-Solanga</text></g>\n  <g class=\"map__region\" data-region=\"fouta\"><path d=\"M70.0,42.0 L120.0,30.0 L144.4,32.9 L208.0,172.8 L191.4,203.2 L69.1,213.6 L66.0,206.0 L82.0,172.0 L68.0,138.0 L84.0,106.0 L72.0,74.0 Z\"/><text x=\"104\" y=\"152\">Fouta</text></g>\n  <g class=\"map__region\" data-region=\"ndamba\"><path d=\"M220.1,326.2 L217.6,324.3 L191.4,203.2 L208.0,172.8 L364.6,144.9 L356.0,176.0 L370.0,210.0 L358.0,248.0 L370.0,282.0 L363.3,304.7 Z\"/><text x=\"300\" y=\"230\">Ndamba</text></g>\n  <g class=\"map__region\" data-region=\"kelimane\"><path d=\"M191.4,203.2 L217.6,324.3 L70.1,346.0 L66.0,340.0 L82.0,306.0 L64.0,272.0 L80.0,240.0 L69.1,213.6 Z\"/><text x=\"110\" y=\"272\">Kélimane</text></g>\n  <g class=\"map__region\" data-region=\"bas\"><path d=\"M217.6,324.3 L220.1,326.2 L228.7,488.5 L222.0,492.0 L190.0,480.0 L158.0,492.0 L126.0,480.0 L100.0,494.0 L78.0,468.0 L88.0,436.0 L72.0,404.0 L88.0,372.0 L70.1,346.0 Z\"/><text x=\"146\" y=\"420\">Bas-Solanga</text></g>\n  <g class=\"map__region\" data-region=\"moriba\"><path d=\"M220.1,326.2 L363.3,304.7 L360.0,316.0 L372.0,348.0 L356.0,380.0 L362.0,414.0 L344.0,446.0 L316.0,468.0 L286.0,482.0 L252.0,476.0 L228.7,488.5 Z\"/><text x=\"312\" y=\"398\">Moriba</text></g>\n  <g class=\"map__region\" data-region=\"iles\"><path d=\"M30.0,286.0 L40.0,280.0 L48.0,288.0 L46.0,298.0 L36.0,302.0 L28.0,296.0 Z\"/><path d=\"M18.0,330.0 L28.0,322.0 L38.0,330.0 L36.0,342.0 L24.0,344.0 L16.0,338.0 Z\"/><path d=\"M40.0,366.0 L48.0,362.0 L54.0,368.0 L52.0,376.0 L44.0,378.0 L38.0,373.0 Z\"/><text x=\"30\" y=\"356\" class=\"map__isles\">Îles</text></g>\n  <g class=\"map__scale\" aria-hidden=\"true\"><path d=\"M296,498 h72\"/><path d=\"M296,494 v8 M332,496 v4 M368,494 v8\"/><text x=\"296\" y=\"512\">0</text><text x=\"368\" y=\"512\">120 km</text></g>\n</svg>";

export const REGION_NOTES = {
  "Kélimane": "The capital region: the riverfront works, the Kélimane North water plant and the port road.",
  "Bas-Solanga": "The coastal road, the Bakoy port road and the Sindou fish market cold store.",
  "Haut-Solanga": "The Kédou water scheme, ninety-six clinics and the hill road to Fadou.",
  "Ndamba": "The Ndamba solar field, the logistics park and the Kélimane to Ndamba road.",
  "Fouta": "The Saré pipeline, the sand dams at Walia and the Fouta regional assembly.",
  "Moriba": "The Moriba cold store, the Badiara branch and the district road programme.",
  "Îles de la Solanga": "The barge school, the Karone ferry terminal and the island clinics.",
};

// The drawn plane is an equirectangular projection of the country's bounding box,
// so the bureau coordinates and the borders agree by construction.
const BOX = { lat0: 11.6, lat1: 14.9, lng0: -17.5, lng1: -13.1 };
const W = 400;
const H = 520;

export const project = (lat, lng) => [
  ((lng - BOX.lng0) / (BOX.lng1 - BOX.lng0)) * W,
  ((BOX.lat1 - lat) / (BOX.lat1 - BOX.lat0)) * H,
];

const f1 = (n) => (Math.round(n * 10) / 10).toFixed(1);

const pinPath = (x, y) =>
  '<path d="M' + f1(x - 7) + ' ' + f1(y) + ' A7 7 0 1 0 ' + f1(x + 7) + ' ' + f1(y) +
  ' A7 7 0 1 0 ' + f1(x - 7) + ' ' + f1(y) + 'Z' +
  'M' + f1(x) + ' ' + f1(y + 2) + ' L' + f1(x) + ' ' + f1(y + 13) + 'Z"/>';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The home page passes no marks: the map is the illustration of the record.
// The finder passes `pins: true` and gets one red pin per bureau.
export function mapArt({ kind = 'record', bureaus = BUREAUS, pins = false } = {}) {
  const marks = pins
    ? bureaus
        .map((b, i) => {
          const p = project(b.lat, b.lng);
          return (
            '<g class="map__pin" data-pin="' + i + '" data-region="' + esc(b.region) + '" transform="translate(' + f1(p[0]) + ' ' + f1(p[1]) + ')">' +
            '<circle class="map__pin-halo" r="12"/>' +
            pinPath(0, 0) +
            '<circle class="map__pin-dot" r="4.6"/>' +
            '<title>' + esc(b.name) + '</title></g>'
          );
        })
        .join('')
    : '';

  // Reuse the home page's own title and description, then swap the ids so two
  // maps can never share one label on the same page.
  const art = MAP_ART
    .replace('map-title', 'map-title-' + kind)
    .replace('map-desc', 'map-desc-' + kind)
    .replace('class="map"', 'class="map map--' + kind + '"');

  if (!pins) return art;

  return art.replace(
    '<g class="map__scale"',
    marks + '<g class="map__scale"'
  );
}
