import { ImageResponse } from 'next/og'

export const config = { runtime: 'edge' }

const handler = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          backgroundColor: '#040405',
          color: '#f4f4f5',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -200,
            left: 200,
            width: 800,
            height: 600,
            display: 'flex',
            background: 'radial-gradient(circle, rgba(111,231,255,0.22), rgba(111,231,255,0) 70%)',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 22, letterSpacing: 4, color: '#71717a', textTransform: 'uppercase' }}>
          <span style={{ display: 'flex' }}>Senior Frontend · Platform</span>
          <span style={{ display: 'flex' }}>Prague, CZ</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>Alexander</div>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, letterSpacing: -3, color: '#d6d6dd' }}>Priadchenko</div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 30, color: '#a1a1aa', maxWidth: 820 }}>
            Frontend architecture for products that can&rsquo;t afford to feel fragile.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {['React', 'TypeScript', 'Fintech', 'Crypto', 'Production ownership'].map((tag) => (
            <div key={tag} style={{ display: 'flex', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 999, padding: '10px 20px', fontSize: 22, color: '#d6d6dd' }}>
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )

export default handler
