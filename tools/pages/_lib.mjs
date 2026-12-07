// Small rendering helpers shared by the page templates.

import { MOTTO } from "../data.mjs";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parts = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
};

export const fmtDate = (iso) => {
  const { y, m, d } = parts(iso);
  return d + " " + MONTHS[m] + " " + y;
};

export const shortDate = (iso) => {
  const { y, m, d } = parts(iso);
  return d + " " + MONTHS_SHORT[m] + " " + y;
};

export const dayNum = (iso) => String(parts(iso).d).padStart(2, "0");
export const monthName = (iso) => MONTHS[parts(iso).m];
export const yearNum = (iso) => parts(iso).y;

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const crumb = (items) =>
  '<nav class="crumb" aria-label="Breadcrumb">' +
  items
    .map((it, i) =>
      i === items.length - 1
        ? '<span aria-current="page">' + esc(it.label) + "</span>"
        : '<a href="' + it.href + '">' + esc(it.label) + "</a><span class=\"crumb__sep\" aria-hidden=\"true\">/</span>"
    )
    .join("") +
  "</nav>";

export function pagehead({ trail = [], label, title, lede, meta = "" }) {
  return [
    '<header class="pagehead">',
    '  <div class="shell">',
    "    " + crumb(trail),
    '    <div class="pagehead__grid">',
    "      <div>",
    label ? '        <p class="eyebrow"><span class="eyebrow__mark"></span>' + label + "</p>" : "",
    '        <h1 class="pagehead__title">' + title + "</h1>",
    lede ? '        <p class="pagehead__lede">' + lede + "</p>" : "",
    "      </div>",
    meta ? '      <p class="pagehead__meta">' + meta + "</p>" : "",
    "    </div>",
    "  </div>",
    "</header>",
  ]
    .filter(Boolean)
    .join("\n");
}

export const prose = (paras) => paras.map((p) => "      <p>" + p + "</p>").join("\n");

export const sectionHead = ({ label, title, lede, light = false, row = false }) =>
  [
    '<div class="section__head' + (light ? " section__head--light" : "") + (row ? " section__head--row" : "") + '" data-reveal>',
    '  <p class="eyebrow"><span class="eyebrow__mark"></span>' + label + "</p>",
    '  <h2 class="section__title">' + title + "</h2>",
    lede ? '  <p class="section__lede">' + lede + "</p>" : "",
    "</div>",
  ]
    .filter(Boolean)
    .join("\n");

export const quote = (text, by, { light = false } = {}) =>
  '<blockquote class="quote' + (light ? " quote--light" : "") + '"><p>“' + text + '”</p>' + (by ? "<footer>" + by + "</footer>" : "") + "</blockquote>";

// The party itself, in one card: the emblem, the name and the motto.
const Q = String.fromCharCode(8220); // opening double quote
const QQ = String.fromCharCode(8221); // closing double quote

export const emblemCard = ({ label = "The party", light = false }) =>
  '    <aside class="emblem-card' + (light ? " emblem-card--light" : "") + '" data-reveal>' +
  '      <p class="emblem-card__label">' + esc(label) + '</p>' +
  '      <img class="emblem-card__mark" src="{{B}}assets/emblem.svg" alt="The emblem of the Dawn Alliance: a rising sun over the sea, red above and blue below." width="120" height="126">' +
  '      <p class="emblem-card__word"><span>Dawn</span> <span>Alliance</span></p>' +
  '      <p class="emblem-card__motto">' + Q + MOTTO + QQ + '</p>' +
  '      <p class="emblem-card__note">Founded March 2016, Kélimane · on the ballot in full, never abbreviated.</p>' +
  '    </aside>';