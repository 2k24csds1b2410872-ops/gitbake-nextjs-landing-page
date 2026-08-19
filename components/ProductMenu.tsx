import ScrollReveal from "./ScrollReveal";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/constants";

export default function ProductMenu() {
  return (
    <section
      id="menu"
      className="relative py-20 md:py-28"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <ScrollReveal>
          <div className="mb-12 text-center md:mb-16">
            <span className="font-mono text-xs tracking-widest text-bakery uppercase">
              {/* // Browse our commits */}
            </span>
            <h2
              id="menu-heading"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-cream md:text-5xl"
            >
              THE MENU
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-cream-muted md:text-lg">
              Small commits. Big cravings.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 100} className="h-full">
              <ProductCard product={product} index={index} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
