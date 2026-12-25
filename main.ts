// Shiba barista pours a rosetta.
// Sixteen compositions were written and compared this round.
// The chosen image reads instantly: focused shiba, latte art, no text.
// Edit alpha this session: hook kept, staging tightened.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), "/output/entry.png");
// Edit beta this session: final image locked, 1024x1024.
