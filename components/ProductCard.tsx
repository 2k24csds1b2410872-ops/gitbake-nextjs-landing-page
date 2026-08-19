import Image from "next/image";
import Button from "./Button";
import { Product, formatPrice } from "@/lib/constants";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal-border bg-charcoal-card transition-all duration-300 hover:-translate-y-1 hover:border-bakery/30 hover:shadow-[0_8px_40px_rgba(232,145,58,0.12)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-card/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-lg font-bold text-cream md:text-xl">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm text-cream-muted">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="font-display text-xl font-bold text-bakery">
            {formatPrice(product.price)}
          </span>
          <Button href="#menu" variant="secondary" size="sm">
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
