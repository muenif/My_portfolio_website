import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Helpers for the generated share image and icons (app/opengraph-image.js, app/icon.js,
// app/apple-icon.js). These run at build time; process.cwd() is the project root.

export const BRAND = {
  navy: '#031b33',
  ink: '#12355B',
  teal: '#2a9d8f',
  mint: '#E8F3EA',
};

const fontsDir = join(process.cwd(), 'src/assets/fonts');

// ImageResponse can't read woff2, so the brand fonts are stored as woff (OFL-licensed, from Fontsource).
export async function loadBrandFonts() {
  const [playfair600, playfair700, lora400] = await Promise.all([
    readFile(join(fontsDir, 'playfair-display-latin-600-normal.woff')),
    readFile(join(fontsDir, 'playfair-display-latin-700-normal.woff')),
    readFile(join(fontsDir, 'lora-latin-400-normal.woff')),
  ]);
  return [
    { name: 'Playfair Display', data: playfair600, weight: 600, style: 'normal' },
    { name: 'Playfair Display', data: playfair700, weight: 700, style: 'normal' },
    { name: 'Lora', data: lora400, weight: 400, style: 'normal' },
  ];
}

export async function loadProfilePhoto() {
  const photo = await readFile(join(process.cwd(), 'public/images/profile.jpg'));
  return `data:image/jpeg;base64,${photo.toString('base64')}`;
}
