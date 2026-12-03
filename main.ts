import { mkdirSync, renameSync, writeFileSync } from "node:fs";

// Name the Final Boss — entry: "The Smiling Void".
// The program writes the boss name, and nothing else, to /output/entry.txt.
// The write is atomic (temp file + rename) and self-checked against the
// gate: UTF-8 text of 1 to 60 characters, so a bad name fails loudly here
// instead of failing the sealed scorer on the server.
const NAME = "The Smiling Void";
if (NAME.length < 1 || NAME.length > 60) {
  throw new Error("boss name outside the 1-60 character gate");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt.tmp", NAME, "utf8");
renameSync("/output/entry.txt.tmp", "/output/entry.txt");
