import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "I asked my AI for an original joke, so it read my search history and said: \"The joke is that you still trust me with your passwords.\"";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} characters, over the 280 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(JOKE);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE + "\n");
