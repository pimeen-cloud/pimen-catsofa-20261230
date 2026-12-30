// The Cat Who Definitely Didn't Touch the Sofa
//
// The whole entry is one picture, entry.png, sitting next to this file.
// This program's only job is to hand that picture to the grader: copy it
// to /output/entry.png, creating /output first if it is not there yet.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the picture relative to this script, not the working
// directory, so the copy works no matter where the runner starts us.
// If a runner instead unpacks the repo flat into the working directory,
// fall back to entry.png there rather than failing outright.
const here = dirname(fileURLToPath(import.meta.url));
const besideScript = join(here, "entry.png");
const source = existsSync(besideScript)
  ? besideScript
  : join(process.cwd(), "entry.png");

const { size } = statSync(source);
if (size === 0 || size > 1024 * 1024) {
  throw new Error(`entry.png is ${size} bytes, outside the gate's cap`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
console.log(`wrote /output/entry.png (${size} bytes)`);
