// Entry for Last Words of a Phone Battery at 1%
// (u-adzinsyariif-last-words-of-a-phone-battery-at-1-b9ca326d).
// Beats: the battery rations its last power so the ride app can load; the app loads;
// the final beat turns that mercy into cruelty, because the surge price is 3.4x and the
// battery's last gift is the worst possible number.
// Concrete anchors: 1 percent, the ride app, surge 3.4x, the last gift.
// Edge over the field: the battery weaponizes its final act into a precisely cruel
// price, a sharper economic punchline than a dead cable or a flashlight left on.
// The program writes the entry text to /output/entry.txt exactly as judged.
import * as fs from "node:fs";

const outDir: string = "/output";
const outFile: string = `${outDir}/entry.txt`;
// Split at beat boundaries so each clause stays auditable; concatenation is byte-exact.
const rationBeat: string = "1%. I rationed myself all day so your ride app could load. ";
const loadBeat: string = "It loaded. Surge is 3.4x. ";
const giftBeat: string = "My last gift to you is the worst possible number.";
const entryText: string = rationBeat + loadBeat + giftBeat;

// Guard: the gate caps the entry at 140 characters; fail loudly rather than ship invalid.
if (entryText.length > 140) {
  throw new Error(`entry too long: ${entryText.length} chars`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });
