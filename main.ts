import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One line, at most 100 characters: the sharpest one-line git commit
// message for a Friday 5 PM production hotfix. It must read as a genuine
// commit subject: it names what broke (the deploy broke checkout) and that
// it is fixed (revert), and its wit comes from the hour itself — 4:59 PM,
// one minute before the weekend is supposed to start.
// Sharper second draft: "the Friday 4:59 PM deploy" names Friday outright
// and packs the time onto the deploy, so the line reads as a Friday hotfix
// at a glance and loses four words.
const ENTRY =
  "hotfix: revert the Friday 4:59 PM deploy that broke checkout";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644); // exact mode, regardless of umask
console.log(ENTRY);
