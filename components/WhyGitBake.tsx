import ScrollReveal from "./ScrollReveal";
import { FEATURES } from "@/lib/constants";

function FeatureIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    commit: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="4" r="2" fill="currentColor" />
        <circle cx="12" cy="20" r="2" fill="currentColor" />
        <line x1="12" y1="6" x2="12" y2="8" stroke="currentColor" strokeWidth="1.5" />
        <line x1="12" y1="16" x2="12" y2="18" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    merge: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 9V12C6 15 9 15 12 15C15 15 18 15 18 12V9" stroke="currentColor" strokeWidth="1.5" />
        <line x1="12" y1="15" x2="12" y2="18" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    source: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 19C4 20.5 4 16.5 2 16M22 16V19C22 20 21 21 20 21H4C3 21 2 20 2 19V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 2V14M12 14L8 10M12 14L16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    delivery: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="1" y="6" width="15" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 10H20L22 14V16H16V10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1 10H16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  };

  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-bakery/20 bg-bakery/10 text-bakery">
      {icons[type] ?? icons.commit}
    </div>
  );
}

export default function WhyGitBake() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28"
      aria-labelledby="why-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-50" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <ScrollReveal>
          <div className="mb-12 text-center md:mb-16">
            <span className="font-mono text-xs tracking-widest text-bakery uppercase">
              {/* // Why choose us */}
            </span>
            <h2
              id="why-heading"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-cream md:text-5xl"
            >
              BUILT FOR DEVELOPERS.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 100}>
              <article className="group h-full rounded-2xl border border-charcoal-border bg-charcoal-card p-6 transition-all duration-300 hover:border-bakery/30 hover:bg-charcoal-light">
                <FeatureIcon type={feature.icon} />
                <h3 className="mt-5 font-display text-lg font-bold tracking-wide text-cream uppercase">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                  {feature.description}
                </p>
                <div className="mt-4 font-mono text-[10px] text-cream-dim opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {/* // status: operational */}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
