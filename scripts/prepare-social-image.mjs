import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'public/images/social/ibnulab-social-default.svg');
const destination = path.join(root, 'public/images/social/ibnulab-social-default.png');

const artwork = await readFile(source);
await sharp(artwork, { density: 144 })
  .resize(1200, 630, { fit: 'contain' })
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(destination);

console.log('Prepared 1200×630 PNG social preview:', path.relative(root, destination));
