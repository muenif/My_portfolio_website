import { ImageResponse } from 'next/og';
import { BRAND, loadBrandFonts } from '@/lib/brandAssets';

// Home-screen icon for iPhone/iPad. Full-bleed square: iOS applies its own rounded mask.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  const fonts = await loadBrandFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: BRAND.ink,
          borderBottom: `16px solid ${BRAND.teal}`,
          fontFamily: 'Playfair Display',
          fontWeight: 700,
          fontSize: 92,
          color: '#ffffff',
          letterSpacing: -2,
        }}
      >
        FM
      </div>
    ),
    { ...size, fonts }
  );
}
