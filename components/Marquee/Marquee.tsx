const tokens = [
  "React 19",
  "TypeScript",
  "Turborepo / pnpm",
  "Design systems",
  "Svelte · SvelteKit",
  "Docker · Traefik",
  "CI/CD",
  "Keycloak · SIEM",
  "Kotlin · Compose",
  "Node · NestJS",
  "Monitoring",
  "Release ops",
];

export const Marquee = () => (
  <div className="marquee-mask relative border-y border-line bg-ink/[0.012] py-4">
    <div className="marquee">
      {[0, 1].map((dup) => (
        <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
          {tokens.map((tok) => (
            <span key={tok} className="flex items-center">
              <span className="mono px-6 text-sm text-ink-3">{tok}</span>
              <span className="text-accent/50">◇</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
Marquee.displayName = "Marquee";
