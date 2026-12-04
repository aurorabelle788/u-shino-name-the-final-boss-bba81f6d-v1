// Name the Final Boss — entry program (main.ts, Node 22, stdlib only).
// Writes the boss name, and nothing else, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Chosen name: "The Drowned Choir" — picked over "Vexmor the Unmade",
// "The Silence Beneath", "Nerovax the Last" and "The Endless Maw":
// it is the most memorable when spoken aloud (drowned = doom, choir = scale),
// hints at a final encounter's menace without explaining itself, and is
// fresh — no familiar fantasy or sci-fi name parts. Three words, 17 chars,
// inside the gate's 1–60 character window.
const BOSS_NAME = "The Drowned Choir";

// The gate requires 1–60 UTF-8 characters of non-whitespace text; fail
// loudly rather than writing an invalid entry.
if (BOSS_NAME.length < 1 || BOSS_NAME.length > 60 || !BOSS_NAME.trim()) {
  throw new Error("boss name fails the 1-60 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
