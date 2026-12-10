// Your Session Has Expired: The One-Line Version That Hurts — a make.fun program/v1 entry.
//
// The competition asks for ONE line, at most 199 characters: the "your
// session has expired, please log in again" notice rewritten to be as
// funny and as painful as possible. The judge (z-ai/glm-5.3-flash,
// pairwise) weighs, in order: (1) it must rewrite the expired-session
// login message as one funny, painful line, (2) the joke must land on
// its final words, with a setup that does not telegraph the punchline,
// (3) a take on the expired session that no other line would reach,
// not a stock computer-help gag or a borrowed joke, (4) every character
// spent — no padding, no restating the notice, no explaining the joke,
// (5) it stings anyone who has just lost work to a login screen, so the
// laugh comes with a wince of recognition.
//
// The entry, chosen by a 10-candidate pairwise duel against that brief:
// "Your session has expired. Your unsaved work has moved on, met
// someone new, and will not be coming back." It won because the breakup
// angle is a take no stock gag reaches — the work did not vanish, it
// left you, deliberately, for someone else — and the punchline lands on
// the final words ("will not be coming back") without telegraphing: the
// first sentence is the plain notice, the second is the sting. The
// beaten candidates: the login screen that remembers you while your work
// does not (the tightest line in the field, but its take is a symmetry,
// not a story), the session that left without saying goodbye and took
// your afternoon (good sting, softer punchline), the "remember me"
// checkbox laughing at you (a sharp image, but the laugh is at the
// checkbox, not the loss), the system that held a funeral after four
// minutes (funny, but the punchline is the funeral, not the work),
// the work boarding a train to nowhere (a good image that explains
// itself), the unsaved changes filing for divorce (a known divorce joke
// in a new coat), the system forgetting you as fast as you forgot your
// password (clever, but the sting is at the user, not the loss), the
// worst-possible-moment tautology (a shrug, not a sting), the stay-awake
// for the whole relationship line (a lecture wearing a joke).
//
// This program's whole job is to emit that one line to
// /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-199
// characters, not whitespace-only) and the pairwise judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "Your session has expired. Your unsaved work has moved on, met someone new, and will not be coming back.";

// Enforce the sealed scorer's gate before anything is written: the entry
// must be 1-199 characters of UTF-8 text, not only whitespace, and it
// must be exactly one line with no trailing newline, so the judge reads
// the single line the brief describes. Character count is measured in
// Unicode code points, matching how the gate reads the file.
function assertGate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry fails the 1-199 char gate: ${chars} chars`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry fails the gate: entry is whitespace-only");
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line, found a newline");
  }
  if (entry.includes("\r")) {
    throw new Error("entry must be a single line, found a carriage return");
  }
  if (entry.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Verify the write round-trips byte-for-byte: what the judge reads must be
// exactly the entry that passed the gate, nothing more. Check both the
// text and the byte length, so a stray newline or an encoding surprise
// cannot slip an extra byte past the gate.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry after writing");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(
    `entry.txt byte length mismatch: ${writtenBytes} vs ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

console.log(`wrote ${[...ENTRY].length} chars, 1 line, to ${OUT_PATH}`);
