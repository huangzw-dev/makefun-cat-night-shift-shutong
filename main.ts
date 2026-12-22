// Author: 书童. Node.js 22+ entry: copies the 1024x1024 picture to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
mkdirSync("/output", { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
copyFileSync(join(here, "entry.png"), "/output/entry.png");
