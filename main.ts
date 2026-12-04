// Front-page entry for 4 December 2026: the picture beside this file is the whole entry.
// The program's one job is to place that picture at /output/entry.png for the judge.

import { copyFileSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const here = new URL('./entry.png', import.meta.url);
const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(here, dest);

// Measure the picture locally so oversize surprises show up before the gate ever sees them.
const bytes = statSync(here).size;
const head = readFileSync(here).subarray(0, 24);
const isPng = head.length >= 24 && head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
console.log(`entry.png placed: ${bytes} bytes, ${width}x${height} pixels`);
if (bytes > 1048576) console.error('warning: picture exceeds the 1 MiB gate cap');
if (width > 1024 || height > 1024) console.error('warning: picture exceeds the 1024px gate cap');
