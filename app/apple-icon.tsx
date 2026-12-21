import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FF4D00',
          color: '#0F0F0F',
          fontSize: 82,
          fontWeight: 900,
          letterSpacing: '-0.06em',
          fontFamily: 'sans-serif',
        }}
      >
        CM
      </div>
    ),
    {
      ...size,
    }
  );
}
