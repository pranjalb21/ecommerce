import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home | VOLTCORE",
};
import TrendingCards from "./_components/trending-cards";
import BestSellerSection from "./_components/best-seller-section";

const categories = [
  { name: "Microcontrollers", href: "/products?category=microcontrollers" },
  { name: "Resistors", href: "/products?category=resistors" },
  { name: "Capacitors", href: "/products?category=capacitors" },
  { name: "Connectors", href: "/products?category=connectors" },
  { name: "Cables", href: "/products?category=cables" },
  { name: "Switches", href: "/products?category=switches" },
  { name: "Sensors", href: "/products?category=sensors" },
  { name: "Tools", href: "/products?category=tools" },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 space-y-10">
      <section className="space-y-4 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/5 to-transparent p-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Electronics &amp; spare parts, made simple
          </h1>
          <p className="text-muted-foreground">
            Search by part number, browse by category, and reorder in seconds.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="rounded-full border border-primary/20 bg-surface px-4 py-1.5 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-md"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      <TrendingCards />
      <BestSellerSection />
    </div>
  );
}