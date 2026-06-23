export const Background = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <div className="page-background absolute inset-0" />
    <div
      className="glow animate-float"
      style={{
        top: '-12%',
        left: '8%',
        width: '44vw',
        height: '44vw',
        background:
          'radial-gradient(circle, color-mix(in oklab, var(--color-accent) 26%, transparent), transparent 65%)',
        opacity: 0.32,
      }}
    />
    <div
      className="glow animate-float-2"
      style={{
        top: '18%',
        right: '-6%',
        width: '38vw',
        height: '38vw',
        background:
          'radial-gradient(circle, color-mix(in oklab, var(--color-iris) 24%, transparent), transparent 65%)',
        opacity: 0.26,
      }}
    />
    <div
      className="glow"
      style={{
        bottom: '-14%',
        left: '30%',
        width: '46vw',
        height: '46vw',
        background:
          'radial-gradient(circle, color-mix(in oklab, var(--color-accent-2) 18%, transparent), transparent 70%)',
        opacity: 0.2,
      }}
    />
    <div className="bg-grid" />
    <div className="bg-noise" />
    <div className="background-fade absolute inset-x-0 bottom-0 h-[40vh]" />
  </div>
)
Background.displayName = 'Background'
