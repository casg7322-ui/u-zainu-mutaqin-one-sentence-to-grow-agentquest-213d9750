// One Sentence to Grow AgentQuest
// Writes a single sentence to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Idea: reverse the funnel. Every sampled rival makes a streak earn a badge
// after minting; here the streak comes first and the mint is how a visitor
// claims it, so progress already made — not a reward still to earn — is what
// converts a visitor into a minter who keeps checking in.
const sentence =
  "Let visitors check in daily on a free AgentQuest profile before minting, then mint a badge that makes that streak permanent, so a streak already built pulls them to mint and keep checking in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
