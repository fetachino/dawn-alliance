const fs = require("fs");
const p = "tools/pages/home.mjs";
let s = fs.readFileSync(p, "utf8");
const start = s.indexOf("// The coalition, as a moving strip of badges");
const marker = "const NINE_POINTS_HTML = NINE_POINTS.map(point).join(\"\\n\");";
const end = s.indexOf(marker);
if (start < 0 || end < 0) { console.log("anchors missing", start, end); process.exit(1); }
s = s.slice(0, start) + s.slice(end + marker.length);
s = s.replace('import { mapArt, REGION_NOTES } from "./_map.mjs";', 'import { mapArt, REGION_NOTES } from "./_map.mjs";\nimport { COALITION_CHIPS, NINE_POINTS_HTML } from "./_shared.mjs";');
fs.writeFileSync(p, s, "utf8");
console.log("patched home.mjs");