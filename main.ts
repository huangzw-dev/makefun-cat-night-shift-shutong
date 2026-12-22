// Author: 书童. Node.js 22+ entry: copies the 1024x1024 picture to /output/entry.png.
// Night Shift, Third Coffee — a cat cashier working the convenience-store night shift.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
mkdirSync("/output", { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
copyFileSync(source, "/output/entry.png");
console.log("Night shift done: entry.png written to /output/entry.png");
