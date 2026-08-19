import Link from "next/link";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export default function Logo({ className = "", showTagline = false }: LogoProps) {
  return (
    <Link href="#" className={`group inline-flex items-center gap-3 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          className="fill-charcoal-card stroke-bakery/40"
          strokeWidth="1.5"
        />
        <path
          d="M10 24C10 24 12 18 18 18C24 18 26 24 26 24"
          stroke="#e8913a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="2" fill="#e8913a" />
        <circle cx="22" cy="14" r="2" fill="#e8913a" />
        <path
          d="M18 8V12"
          stroke="#f5f0e8"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M14 10L18 8L22 10"
          stroke="#f5f0e8"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
      </svg>
      <div className="flex flex-col">
        <span className="font-display text-xl font-bold tracking-tight text-cream">
          Git<span className="text-bakery">Bake</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-sans tracking-widest text-cream-muted uppercase">
            Commit to something delicious
          </span>
        )}
      </div>
    </Link>
  );
}
