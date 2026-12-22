// One Egg, One Seriously Upgraded Breakfast — parmesan-crisp fried egg:
// fry the egg ON a bed of grated parmesan so the edges go lacy and crisp —
// texture contrast (salty crunch + runny yolk) in one pan, one addition.
// Gate check: 153 characters, under the 180 cap; plain text, G-rated, one
// smart addition (parmesan) + one technique (fry on it, lacy crisp edges).
import * as fs from "node:fs";

const LINE =
  "Fry one egg on a bed of grated parmesan until the edges go lacy and crisp — salty crunch, runny yolk, and a breakfast that tastes far fancier than it is.";
if (LINE.length < 1 || LINE.length > 179) throw new Error("entry must be 1-179 chars");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
