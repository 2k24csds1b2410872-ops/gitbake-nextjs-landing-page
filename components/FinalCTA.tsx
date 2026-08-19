import Button from "./Button";
import Terminal from "./Terminal";
import ScrollReveal from "./ScrollReveal";

const CTA_TERMINAL = [
  { prompt: "$", command: "git add cookies" },
  { prompt: "$", command: 'git commit -m "fixed hunger"' },
  { prompt: "$", command: "git push", output: "→ Happiness deployed successfully." },
];

export default function FinalCTA() {
  return (
    <section
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="cta-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-cta-glow" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bakery/5 blur-3xl animate-pulse-glow" />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <ScrollReveal>
          <span className="font-mono text-xs tracking-widest text-bakery uppercase">
            {/* // One last commit */}
          </span>

          <h2
            id="cta-heading"
            className="mt-4 font-display text-4xl leading-[1.1] font-bold tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl"
          >
            YOUR HUNGER
            <br />
            HAS A{" "}
            <span className="bg-gradient-to-r from-bakery to-bakery-light bg-clip-text text-transparent">
              BUG.
            </span>
          </h2>

          <p className="mt-4 font-display text-xl text-cream-muted md:text-2xl">
            Let&apos;s fix it.
          </p>

          <div className="mt-8 flex justify-center">
            <Button href="#menu" size="lg">
              COMMIT TO CART →
            </Button>
          </div>

          <div className="mx-auto mt-12 max-w-md text-left">
            <Terminal lines={CTA_TERMINAL} animate={false} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
