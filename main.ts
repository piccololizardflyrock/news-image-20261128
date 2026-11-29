// Entry for make.fun news-image-20261128: copies entry.png to /output/entry.png
import { chmodSync, copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
chmodSync(dest, 0o644);

const size = statSync(dest).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry.png invalid size: ${size} bytes`);
}
