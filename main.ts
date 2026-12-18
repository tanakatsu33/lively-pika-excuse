import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: what the (fictional) app does, and the joke of the three excuse tones.
const PITCH =
  "Pigeon Did It writes a boss-ready late excuse in one tap—sincere, absurd, or traffic-related—and sends it before 9:00.";
// The close: a call to action with the payoff.
const CLOSE = "Download now; arrive forgiven.";

const ENTRY = `${PITCH} ${CLOSE}`;

// Bounty spec: one non-empty line, at most 160 characters (counted as code points).
const MAX_CHARS = 160;

if (ENTRY.trim().length === 0) throw new Error("entry is empty or whitespace-only");
if (/[\r\n]/.test(ENTRY)) throw new Error("entry must be a single line");
if ([...ENTRY].length > MAX_CHARS) throw new Error(`entry exceeds ${MAX_CHARS} characters`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
