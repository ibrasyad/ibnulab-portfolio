import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceRoot = path.resolve('public/images');
const outputRoot = path.resolve('public/media/optimized');
const supported = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const widths = [480, 960];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  }));
  return nested.flat();
}

const files = (await walk(sourceRoot)).filter((file) => supported.has(path.extname(file).toLowerCase()));
let generated = 0;

for (const file of files) {
  const relative = path.relative(sourceRoot, file);
  const metadata = await sharp(file).metadata();
  if (!metadata.width || !metadata.height) continue;

  for (const width of widths) {
    const output = path.join(outputRoot, relative + `. ${width}.webp`.replace('. ', '.'));
    await mkdir(path.dirname(output), { recursive: true });
    await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(output);
    generated += 1;
  }
}

console.log(`Generated ${generated} responsive WebP cover variants from ${files.length} source images.`);
