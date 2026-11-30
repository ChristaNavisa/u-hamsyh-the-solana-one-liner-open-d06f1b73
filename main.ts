import { mkdirSync, writeFileSync } from "node:fs";

// One line pitching Solana to someone who has never used the network:
// the network moves money at the speed of a text message.
const LINE = "Solana moves money at the speed of a text message.";

// The gate accepts 1-200 UTF-8 characters, not only white space.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error("entry line fails the 1-200 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
