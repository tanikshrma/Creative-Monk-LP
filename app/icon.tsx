import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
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
          fontSize: 16,
          fontWeight: 900,
          letterSpacing: '-0.06em',
          fontFamily: 'sans-serif',
          borderRadius: 2,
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
