import Image from "next/image";
import Button from "./Button";
import Terminal from "./Terminal";

const HERO_TERMINAL = [
  { prompt: "$", command: "git add cravings" },
  { prompt: "$", command: 'git commit -m "fixed hunger"' },
  { prompt: "$", command: "git push happiness" },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="pointer-events-none absolute top-1/4 -right-32 h-96 w-96 rounded-full bg-bakery/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-32 h-80 w-80 rounded-full bg-bakery/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="order-2 lg:order-1">
          <p
            className="mb-4 animate-fade-up font-mono text-xs tracking-widest text-bakery uppercase opacity-0 md:text-sm"
            style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
          >
            {/* // The bakery built for developers */}
          </p>

          <h1
            id="hero-heading"
            className="animate-fade-up font-display text-4xl leading-[1.05] font-bold tracking-tight text-cream opacity-0 sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            COMMIT TO
            <br />
            SOMETHING
            <br />
            <span className="bg-gradient-to-r from-bakery to-bakery-light bg-clip-text text-transparent">
              DELICIOUS.
            </span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-md text-base text-cream-muted opacity-0 md:text-lg"
            style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
          >
            The bakery built for developers. Premium treats crafted with the
            precision of clean code and the warmth of fresh-baked goodness.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-col gap-4 opacity-0 sm:flex-row sm:items-center"
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            <Button href="#menu" size="lg">
              COMMIT TO CART →
            </Button>
            <Button href="#menu" variant="secondary" size="lg">
              EXPLORE THE MENU
            </Button>
          </div>
        </div>

        <div
          className="relative order-1 lg:order-2"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="animate-float relative mx-auto max-w-lg">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-bakery/20 via-transparent to-bakery/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal-card shadow-2xl">
              <Image
  src="/hero-bakery.png"
  alt="GitBake automated bakery with technology-inspired baking"
  width={800}
  height={600}
  priority
  className="h-auto w-full object-cover"
  sizes="(max-width: 768px) 100vw, 50vw"
/>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

              <div className="absolute right-3 bottom-3 left-3 md:right-4 md:bottom-4 md:left-auto md:w-72">
                <Terminal lines={HERO_TERMINAL} animate />
              </div>
            </div>

            <div className="absolute -top-3 -right-3 rounded-full border border-bakery/30 bg-charcoal-card px-4 py-2 font-mono text-xs text-bakery shadow-lg md:text-sm">
              v2.0.26 — fresh build
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
