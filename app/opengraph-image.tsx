import { ImageResponse } from 'next/og';
import { highlights, profile } from './content';

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0c0a09',
          color: '#f5f5f4'
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4, color: '#a8a29e', textTransform: 'uppercase' }}>
          {profile.role} · {profile.location}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ display: 'flex', fontSize: 40, color: '#fb923c', marginTop: 12 }}>{profile.focus}</div>
        </div>
        <div style={{ display: 'flex', gap: 48 }}>
          {highlights.slice(0, 3).map((h) => (
            <div key={h.label} style={{ display: 'flex', flexDirection: 'column', borderLeft: '4px solid #fb923c', paddingLeft: 20, width: 320 }}>
              <div style={{ display: 'flex', fontSize: 40, fontWeight: 700 }}>{h.value}</div>
              <div style={{ display: 'flex', fontSize: 22, color: '#a8a29e', marginTop: 6 }}>{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
