// Generates the web versions of the photos: resources/**/*.jpg -> public/photos/**/<name>-<width>.webp
// Runs before `npm start` and `npm run build`; photos that are already up to date are skipped.
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Keep in sync with PHOTO_WIDTHS in src/app/photo-loader.ts
const WIDTHS = [640, 1024, 1600, 2560];
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'resources');
const target = join(root, 'public', 'photos');

const modified = (file) =>
  stat(file).then(
    (info) => info.mtimeMs,
    () => 0,
  );

// originali/ folders keep the untouched photos, for instance before the logo was cropped out
const files = (await readdir(source, { recursive: true })).filter(
  (file) => /\.jpe?g$/i.test(file) && !/(^|[\\/])originali[\\/]/.test(file),
);
let written = 0;

for (const file of files) {
  const input = join(source, file);
  const base = join(target, file.replace(/\.jpe?g$/i, ''));
  const inputTime = await modified(input);
  await mkdir(dirname(base), { recursive: true });

  for (const width of WIDTHS) {
    const output = `${base}-${width}.webp`;
    if ((await modified(output)) >= inputTime) continue;
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(output);
    written++;
  }
}

console.log(
  `Photos: ${files.length} originals, ${written} files written to ${relative(root, target)}`,
);
