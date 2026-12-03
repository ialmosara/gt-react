// Runs after `vite build`: shrinks uploaded photos in dist/ so that large camera
// photos don't slow the site down or use up bandwidth. Only the published copy
// changes; the originals in public/images/uploads are left as uploaded.
// Re-encoding also drops metadata (such as GPS location) from the published copy.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = 'dist/images/uploads';
const MAX_SIDE = 1920;

const encoders = {
  '.jpg': (img) => img.jpeg({ quality: 80, mozjpeg: true }),
  '.jpeg': (img) => img.jpeg({ quality: 80, mozjpeg: true }),
  '.png': (img) => img.png({ compressionLevel: 9, palette: true, quality: 90 }),
  '.webp': (img) => img.webp({ quality: 80 }),
};

const entries = await readdir(ROOT, { recursive: true, withFileTypes: true }).catch(() => []);
let before = 0;
let after = 0;
let count = 0;

for (const entry of entries) {
  const encode = encoders[extname(entry.name).toLowerCase()];
  if (!entry.isFile() || !encode) continue;
  const file = join(entry.parentPath ?? entry.path, entry.name);
  try {
    const input = await readFile(file);
    const meta = await sharp(input).metadata();
    const image = sharp(input)
      .rotate() // apply the camera's orientation before metadata is dropped
      .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true });
    const output = await encode(image).toBuffer();
    const mustRewrite = Boolean(meta.exif || meta.xmp) || Math.max(meta.width, meta.height) > MAX_SIDE;
    const result = mustRewrite || output.length < input.length ? output : input;
    if (result !== input) await writeFile(file, result);
    before += input.length;
    after += result.length;
    count += 1;
  } catch (err) {
    // One unreadable file shouldn't block publishing everything else.
    console.warn(`Could not optimize ${file}: ${err.message}`);
  }
}

const mb = (n) => (n / 1024 / 1024).toFixed(2);
console.log(`Optimized ${count} photos: ${mb(before)} MB -> ${mb(after)} MB`);
