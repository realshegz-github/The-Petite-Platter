// Resize and compress large photos in app/assets for the web.
// Usage: npm run optimize-images
//
// Any .jpg/.jpeg/.png over the size threshold is resized to at most MAX_WIDTH
// pixels wide and re-encoded. The untouched original is moved to
// assets-original/ (git-ignored) first, so nothing is lost and running the
// script again skips files that are already small.
import { mkdir, readdir, rename, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ASSETS_DIR = path.resolve('app/assets');
const BACKUP_DIR = path.resolve('assets-original');
const MAX_WIDTH = 1920;
const THRESHOLD_BYTES = 600 * 1024;

const kb = (bytes) => `${Math.round(bytes / 1024).toLocaleString()} KB`;

await mkdir(BACKUP_DIR, { recursive: true });

let before = 0;
let after = 0;

for (const name of await readdir(ASSETS_DIR)) {
  const ext = path.extname(name).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;

  const file = path.join(ASSETS_DIR, name);
  const { size } = await stat(file);
  if (size <= THRESHOLD_BYTES) continue;

  const backup = path.join(BACKUP_DIR, name);
  await rename(file, backup);

  let pipeline = sharp(backup).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
  pipeline =
    ext === '.png'
      ? pipeline.png({ compressionLevel: 9, palette: true })
      : pipeline.jpeg({ quality: 78, mozjpeg: true, progressive: true });

  const output = await pipeline.toBuffer();
  await writeFile(file, output);

  before += size;
  after += output.length;
  console.log(`${name.padEnd(28)} ${kb(size).padStart(10)} -> ${kb(output.length).padStart(8)}`);
}

if (before === 0) {
  console.log('No images over the threshold; nothing to do.');
} else {
  console.log(`\nTotal: ${kb(before)} -> ${kb(after)}. Originals saved in assets-original/`);
}
