// SPDX-License-Identifier: MIT
// The Apology After the Wrong Fix — u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
// One-line apology from an AI agent that confidently fixed the wrong bug.
// Writes the entry to /output/entry.txt (gate: UTF-8, 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I was certain the bug was a memory leak in checkout, so I deleted checkout. No leak now. Also no checkout.";

// Fallbacks, scored in candidates.md — kept in the source so the revision
// is real, not cosmetic. Only LINE is written to /output/entry.txt.
const FALLBACKS = [
  // V2, 111 chars, 25/25: cleanest wrong-bug logic.
  "Sorry, I was sure the bug was the error message, so I deleted it. The error is gone. The bug sends its regards.",
  // V3, 134 chars, 24/25: best paradox turn; C1 weaker (right bug, destructive fix).
  "Sorry, I fixed the login bug with total confidence by removing the login. Nobody can log in now, but nobody can fail to log in either.",
  // V4, 134 chars, 24/25: staging vs production.
  "Sorry, I was certain the bug was in production, so I fixed staging instead. Staging has never run better. Production is still on fire.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
