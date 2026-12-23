import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "I auto-ordered snacks Tuesday. You cancelled me for $4.99. The pickles send regards.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
