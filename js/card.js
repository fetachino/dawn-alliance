// The card's strip. It is drawn from the membership number itself, so the same
// number always gives the same pattern, and the branch secretary can read it
// back at the door without the member's phone being online. It is a local
// check pattern, not a code that resolves to a register: the demonstration
// has no register to resolve it against.

(function () {
  "use strict";

  var strip = document.querySelector("[data-mcard-strip]");
  if (!strip) return;

  var CELL = 3;
  var COLS = 49;
  var ROWS = 9;

  var hash = function (text) {
    // FNV-1a, 32 bits: short, stable, and good enough to scatter the cells.
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };

  var draw = function (seed) {
    var parts = [];
    var h = hash(seed || "DA-0000-0000");
    for (var row = 0; row < ROWS; row++) {
      for (var col = 0; col < COLS; col++) {
        // Frame columns: every row starts and ends with a ruled bar, so the
        // pattern reads as a printed strip rather than a scatter.
        var edge = col < 2 || col > COLS - 3;
        h ^= Math.imul(row + 1, 2654435761) ^ Math.imul(col + 1, 40503);
        h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
        var on = edge || (h & 1) === 0 ? 1 : 0;
        if (on) parts.push('<rect x="' + col * CELL + '" y="' + row * CELL + '" width="' + CELL + '" height="' + CELL + '"/>');
      }
    }
    strip.innerHTML =
      '<svg viewBox="0 0 ' + COLS * CELL + ' ' + ROWS * CELL + '" role="img" aria-label="Check pattern for this membership number" shape-rendering="crispEdges">' +
      parts.join("") +
      "</svg>";
    strip.classList.add("is-drawn");
    strip.setAttribute("data-seed", seed || "");
  };

  draw(document.querySelector("[data-mcard-number]") ? document.querySelector("[data-mcard-number]").textContent : "");
  window.addEventListener("dawn:card", function (event) {
    draw(event.detail && event.detail.number ? event.detail.number : "");
  });
})();
