import Image from "next/image";
import Button from "./Button";
import ScrollReveal from "./ScrollReveal";
import { STARTER_PACK_ITEMS, formatPrice } from "@/lib/constants";

const BADGES = ["Freshly baked", "Developer approved", "Delivered fresh"];

export default function FeaturedProduct() {
  return (
    <section
      className="relative py-20 md:py-28"
      aria-labelledby="featured-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-card-glow" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <ScrollReveal>
          <div className="overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-card">
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[4/3] lg:aspect-auto">
                <Image
                     src="/developer-starter-pack.png"
                      alt="The Developer Starter Pack — assorted premium bakery treats"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
/>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal-card/40 lg:bg-gradient-to-l lg:from-charcoal-card lg:via-transparent lg:to-transparent" />

                <div className="absolute top-4 left-4 rounded-full border border-bakery/40 bg-charcoal/80 px-4 py-1.5 font-mono text-xs text-bakery backdrop-blur-sm">
                  ⭐ Best Seller
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                <span className="mb-3 font-mono text-xs tracking-widest text-bakery uppercase">
                  Featured Product
                </span>

                <h2
                  id="featured-heading"
                  className="font-display text-3xl font-bold tracking-tight text-cream md:text-4xl lg:text-5xl"
                >
                  THE DEVELOPER
                  <br />
                  STARTER PACK
                </h2>

                <p className="mt-4 text-base text-cream-muted md:text-lg">
                  Everything you need to survive your next sprint.
                </p>

                <ul className="mt-6 space-y-2">
                  {STARTER_PACK_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-mono text-sm text-cream/80"
                    >
                      <span className="text-bakery">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {BADGES.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-charcoal-border bg-charcoal-light px-3 py-1 text-xs text-cream-muted"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <span className="font-display text-4xl font-bold text-bakery">
                    {formatPrice(1499)}
                  </span>
                  <Button href="#menu" size="lg">
                    COMMIT TO CART →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
