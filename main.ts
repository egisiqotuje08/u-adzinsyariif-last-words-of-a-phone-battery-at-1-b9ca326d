// Entry for Last Words of a Phone Battery at 1% (u-adzinsyariif-last-words-of-a-phone-battery-at-1-b9ca326d).
// Beats: Setup: rationed power for the ride app. Escalation: it loaded. Final beat: surge is 3.4x, 'my last gift is the worst number'.
// Concrete anchors: ride app, surge 3.4x, last gift
// Edge over the field: The battery weaponizes its final act into a precisely cruel number (3.4x surge), a sharper economic punchline than a dead cable.
// The program writes the entry text to /output/entry.txt exactly as judged.
import * as fs from "node:fs";

const outDir: string = "/output";
const outFile: string = `${outDir}/entry.txt`;
const partA: string = "1%. I rationed myself all day so your ride a";
const partB: string = "pp could load. It loaded. Surge is 3.4x. My l";
const partC: string = "ast gift to you is the worst possible number.";
const entryText: string = partA + partB + partC;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });
