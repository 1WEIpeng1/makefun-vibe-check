import * as fs from "node:fs";
import * as path from "node:path";

// Vibe Check (u-pucuys-vibe-check-d15fe71b): one funny, specific line, 1-199
// chars, naming the vibe this codebase gives off.
const entry =
  "My codebase has the vibe of a hoarder's garage: forty half-finished bounties, a mountain of kit tarballs, and a file proudly named final-final-v2.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");

// Read-back verification: the file must hold exactly the entry, byte for
// byte. Any drift (encoding, trailing newline, partial write) fails loudly
// instead of shipping a different line than the one above.
const written = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
if (written !== entry) {
  throw new Error("entry.txt read-back mismatch: file differs from entry");
}
