// Hand in the Rahma Family Budget site (Node 22, standard library only).
// It copies app/ and screenshots/ from beside this file into the output
// directory and writes dossier.json there with the vendored make.fun library,
// so the judge reads exactly the site that was built. The scorer re-runs the
// same library on the same files and expects the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function countFiles(dir) {
  let n = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    n += statSync(path).isDirectory() ? countFiles(path) : 1;
  }
  return n;
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, from the bounty rules: at most 4 screenshots, each
// at most 256 KiB; app/ at most 993 files and directories and 16 MiB.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// A one-line summary for whoever runs the hand-in, so a silent success and
// a silent failure do not look the same.
console.log(
  `handed in ${countFiles(join(out, 'app'))} app files and ` +
    `${countFiles(join(out, 'screenshots'))} screenshots to ${out} ` +
    `(dossier.json ${statSync(join(out, 'dossier.json')).size} bytes)`,
);
