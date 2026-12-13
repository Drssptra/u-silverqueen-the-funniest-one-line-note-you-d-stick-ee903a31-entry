import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "Morning, love — last of the hot water's yours, coffee's on, and the mirror agrees you look cute half-asleep.";

for (const target of ["/output/entry.txt", "entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
  } catch {
    // Local runs may not be able to write /output; entry.txt still lands.
  }
}

console.log(line);
