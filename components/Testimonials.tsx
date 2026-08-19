import ScrollReveal from "./ScrollReveal";
import { TESTIMONIALS } from "@/lib/constants";

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="#e8913a"
          aria-hidden="true"
        >
          <path d="M8 1.5L9.8 5.8L14.5 6.3L11 9.5L11.9 14.2L8 12L4.1 14.2L5 9.5L1.5 6.3L6.2 5.8L8 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="relative py-20 md:py-28"
      aria-labelledby="reviews-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-card-glow" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <ScrollReveal>
          <div className="mb-12 text-center md:mb-16">
            <span className="font-mono text-xs tracking-widest text-bakery uppercase">
              {/* // Testimonials */}
            </span>
            <h2
              id="reviews-heading"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-cream md:text-5xl"
            >
              REAL DEVELOPERS.
              <br className="sm:hidden" /> REAL COMMITS.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <ScrollReveal key={testimonial.author} delay={index * 120}>
              <blockquote className="flex h-full flex-col rounded-2xl border border-charcoal-border bg-charcoal-card p-6 transition-all duration-300 hover:border-bakery/25 md:p-8">
                <StarRating />
                <p className="mt-5 flex-1 font-display text-lg leading-relaxed text-cream md:text-xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-charcoal-border pt-5">
                  <cite className="not-italic">
                    <span className="block font-sans text-sm font-semibold text-cream">
                      — {testimonial.author}
                    </span>
                    <span className="mt-1 block font-mono text-xs text-cream-dim">
                      {testimonial.role}
                    </span>
                  </cite>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
