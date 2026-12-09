// One-line Yelp review, filed by the good boy at the vet: one star, zero dignity, all treats.
// Second pass: the butt-sniffing stays in the record, and Thursday's treats stay on the calendar.
import * as fs from "node:fs";

const head = "1 star: the vet smelled my butt, stole my dignity, ";
const middle = "and charged extra for the privilege. ";
const tail = "Would not recommend, but I will be back Thursday for the treats.";
const review = head + middle + tail;

const size = [...review].length;
if (size < 1 || size > 200) {
  throw new Error("review length must be 1-200 characters, got " + size);
}
if (review.includes("\n")) {
  throw new Error("review must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = dir + "/entry.txt";
fs.writeFileSync(target, review, "utf8");
fs.chmodSync(target, 0o644);
console.log("review filed: " + size + " characters -> " + target);
