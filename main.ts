import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const lines = [
  "Weekend Coco, Fresh-Veil Method (30 ml spray)",
  "You need: glass jar, pipette, funnel, 30 ml spray bottle, 25 ml perfumer's alcohol (or 190-proof vodka), essential/fragrance oils below.",
  "1. BASE first, in jar: patchouli 6 drops, vetiver 3, vanilla 8, white musk 8. Swirl 10 seconds; warm and earthy.",
  "2. HEART: May rose 10 drops, jasmine 8, lychee 6. Swirl; floral and juicy, never soapy. Too sharp? Add 2 vanilla.",
  "3. TOP, half only: Sicilian orange 6 drops, bergamot FCF 5. Pour in the alcohol, funnel into the bottle, shake 30 seconds.",
  "4. Rest dark 2 days, shake daily. Before first wear add the fresh veil: orange 6 + bergamot 5, shake. Late citrus keeps the opening bright, not faded in the jar.",
  "Wear 2 sprays. Patch-test inner elbow first; keep sprayed skin out of strong sun. Label with date.",
];

const text = lines.join(String.fromCharCode(10));

for (const ch of text) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("control character in entry");
  }
}
if (text.length < 1 || text.length > 800) {
  throw new Error("entry length out of gate: " + text.length);
}

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outDir = isAbsolute(rawOut) ? rawOut : join(botDir, rawOut);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log("entry chars:", text.length);
