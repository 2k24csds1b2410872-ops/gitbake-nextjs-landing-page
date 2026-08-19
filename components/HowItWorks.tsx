import ScrollReveal from "./ScrollReveal";
import { STEPS } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-20 md:py-28"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <ScrollReveal>
          <div className="mb-12 text-center md:mb-16">
            <span className="font-mono text-xs tracking-widest text-bakery uppercase">
              {/* // Workflow */}
            </span>
            <h2
              id="how-heading"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-cream md:text-5xl"
            >
              {/* HOW IT WORKS */}
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative flex flex-col items-center gap-0 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          {/* Connecting line — desktop */}
          <div
            className="pointer-events-none absolute top-8 right-[16.67%] left-[16.67%] hidden h-px lg:block"
            aria-hidden="true"
          >
            <div className="h-full w-full bg-gradient-to-r from-transparent via-bakery/40 to-transparent" />
          </div>

          {STEPS.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 150}>
              <div className="flex flex-col items-center lg:flex-1">
                <article className="relative w-full max-w-sm text-center">
                  <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-bakery/30 bg-charcoal-card">
                    <span className="font-mono text-lg font-bold text-bakery">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-wide text-cream uppercase md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-cream-muted md:text-base">
                    {step.description}
                  </p>

                  {/* Desktop arrow */}
                  {index < STEPS.length - 1 && (
                    <div
                      className="absolute top-8 -right-6 hidden text-xl text-bakery/50 lg:block xl:-right-4"
                      aria-hidden="true"
                    >
                      →
                    </div>
                  )}
                </article>

                {/* Vertical connector — mobile/tablet */}
                {index < STEPS.length - 1 && (
                  <div className="my-6 flex flex-col items-center lg:hidden" aria-hidden="true">
                    <div className="h-8 w-px bg-bakery/30" />
                    <span className="text-bakery/50">↓</span>
                    <div className="h-8 w-px bg-bakery/30" />
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
