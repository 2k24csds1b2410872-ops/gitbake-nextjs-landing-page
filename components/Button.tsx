import Link from "next/link";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
}

export default function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-wide transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal";

  const variants = {
    primary:
      "bg-bakery text-charcoal hover:bg-bakery-light hover:shadow-[0_0_30px_rgba(232,145,58,0.35)] active:scale-[0.98]",
    secondary:
      "border border-cream/20 text-cream hover:border-bakery/50 hover:bg-bakery/10 active:scale-[0.98]",
    ghost:
      "text-cream-muted hover:text-bakery hover:bg-white/5 active:scale-[0.98]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-sm md:text-base",
  };

  const combined = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combined} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combined}>
      {children}
    </button>
  );
}
