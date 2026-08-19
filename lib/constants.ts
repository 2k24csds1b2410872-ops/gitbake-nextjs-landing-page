export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
}

export const NAV_LINKS = [
  { label: "The Menu", href: "#menu" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Reviews", href: "#reviews" },
] as const;

export const STARTER_PACK_ITEMS = [
  "Commit Cookies",
  "Merge Croissants",
  "Bug-Fix Brownies",
  "Deploy Cupcakes",
  "Pull Request Coffee",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "commit-cookies",
    name: "Commit Cookies",
    description: "Small commits. Big cravings.",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80",
    imageAlt: "Freshly baked chocolate chip commit cookies",
  },
  {
    id: "merge-croissants",
    name: "Merge Croissants",
    description: "Where two layers become one perfect merge.",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80",
    imageAlt: "Golden flaky merge croissants",
  },
  {
    id: "bug-fix-brownies",
    name: "Bug-Fix Brownies",
    description: "Debug your day. One bite at a time.",
    price: 349,
    image:
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    imageAlt: "Rich fudgy bug-fix brownies",
  },
  {
    id: "deploy-cupcakes",
    name: "Deploy Cupcakes",
    description: "Ship something sweet.",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?w=600&q=80",
    imageAlt: "Frosted deploy cupcakes with sprinkles",
  },
  {
    id: "pull-request-coffee",
    name: "Pull Request Coffee",
    description: "Approve your morning.",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    imageAlt: "Artisan pull request coffee in a ceramic mug",
  },
];

export const FEATURES = [
  {
    title: "Fresh Commits",
    description: "Baked fresh every morning.",
    icon: "commit",
  },
  {
    title: "Zero Merge Conflicts",
    description: "Every flavor works perfectly together.",
    icon: "merge",
  },
  {
    title: "Open Source Ingredients",
    description: "100% transparent ingredients.",
    icon: "source",
  },
  {
    title: "Continuous Delivery",
    description: "Freshly baked. Straight to your door.",
    icon: "delivery",
  },
] as const;

export const STEPS = [
  {
    number: "01",
    title: "Choose Your Commit",
    description: "Pick your favorite developer-approved treats.",
  },
  {
    number: "02",
    title: "Push Your Order",
    description: "Add your cravings to the cart and place your order.",
  },
  {
    number: "03",
    title: "Ship Happiness",
    description: "We bake fresh and deliver it to your door.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote: "Best commit I've made all week.",
    author: "A Sleep-Deprived Developer",
    role: "Backend Engineer",
  },
  {
    quote: "Finally fixed my 3 AM hunger bug.",
    author: "Frontend Engineer",
    role: "React Specialist",
  },
  {
    quote: "10/10 would git push again.",
    author: "Full Stack Developer",
    role: "DevOps Enthusiast",
  },
] as const;

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
