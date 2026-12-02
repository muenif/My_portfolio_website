import { ImageResponse } from 'next/og';
import { BRAND, loadBrandFonts } from '@/lib/brandAssets';

// Browser-tab and search-result icon: an "FM" monogram in the site's heading font.
// 96×96 because Google asks for a square favicon in a multiple of 48px.
export const size = { width: 96, height: 96 };
export const contentType = 'image/png';

export default async function Icon() {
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
          borderRadius: 20,
          borderBottom: `10px solid ${BRAND.teal}`,
          fontFamily: 'Playfair Display',
          fontWeight: 700,
          fontSize: 52,
          color: '#ffffff',
          letterSpacing: -1,
        }}
      >
        FM
      </div>
    ),
    { ...size, fonts }
  );
}
