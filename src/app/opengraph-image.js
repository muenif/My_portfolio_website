import { ImageResponse } from 'next/og';
import { BRAND, loadBrandFonts, loadProfilePhoto } from '@/lib/brandAssets';
import { OG_IMAGE } from '@/lib/site';

// The 1200×630 card shown when any page of the site is shared on LinkedIn, WhatsApp, X, etc.
// Generated once at build time.
export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const [fonts, photo] = await Promise.all([loadBrandFonts(), loadProfilePhoto()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0 80px',
          gap: 64,
          backgroundColor: BRAND.navy,
          borderBottom: `14px solid ${BRAND.teal}`,
        }}
      >
        <img
          src={photo}
          alt=""
          width={320}
          height={320}
          style={{
            width: 320,
            height: 320,
            borderRadius: 160,
            objectFit: 'cover',
            objectPosition: 'top',
            border: `6px solid ${BRAND.teal}`,
            flexShrink: 0,
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div
            style={{
              fontFamily: 'Playfair Display',
              fontWeight: 700,
              fontSize: 64,
              lineHeight: 1.1,
              color: '#ffffff',
            }}
          >
            Dr. Faith Mueni Musyoka
          </div>
          <div style={{ width: 96, height: 5, backgroundColor: BRAND.teal, margin: '28px 0' }} />
          <div style={{ fontFamily: 'Lora', fontSize: 32, lineHeight: 1.35, color: 'rgba(255,255,255,0.88)' }}>
            Senior Lecturer in Computing & Information Technology, University of Embu, Kenya
          </div>
          <div style={{ fontFamily: 'Lora', fontSize: 26, marginTop: 22, color: BRAND.teal }}>
            AI · Health Informatics · Data Governance
          </div>
          <div style={{ fontFamily: 'Lora', fontSize: 24, marginTop: 40, color: 'rgba(255,255,255,0.6)' }}>
            drfaithmueni.com
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
