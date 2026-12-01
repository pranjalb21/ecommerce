"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import ProductCard from "@/components/product-card";
import { SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

const products = [
  { id: 1, name: "Arduino Uno R3", slug: "arduino-uno-r3", description: "Microcontroller board", rating: 4.6, category: "microcontrollers", price: 24.99 },
  { id: 2, name: "10kΩ Resistor Pack", slug: "resistor-10k", description: "Carbon film resistors", rating: 4.2, category: "resistors", price: 4.5 },
  { id: 3, name: "USB-C Cable 1m", slug: "usbc-cable", description: "Fast charging cable", rating: 4.8, category: "cables", price: 6.99 },
  { id: 4, name: "DHT22 Sensor", slug: "dht22", description: "Temperature & humidity sensor", rating: 4.5, category: "sensors", price: 9.99 },
  { id: 5, name: "Breadboard 830", slug: "breadboard", description: "Solderless breadboard", rating: 4.3, category: "tools", price: 5.49 },
  { id: 6, name: "LED Pack 100", slug: "led-pack", description: "Assorted LEDs", rating: 4.1, category: "components", price: 3.99 },
];

const categories = ["All", "Microcontrollers", "Resistors", "Cables", "Sensors", "Tools"];

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const sortParam = searchParams.get("sort");

  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState(
    categoryParam ?? "All",
  );
  const [sort, setSort] = useState(sortParam ?? "latest");

  const filtered = products.filter((product) => {
    if (selectedCategory === "All") return true;
    return product.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return b.id - a.id;
  });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground">
            {sorted.length} results
            {categoryParam ? ` in ${categoryParam}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="h-9 rounded-md border border-border bg-background px-3 text-sm"
          >
            <option value="latest">Latest</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
            <option value="rating">Top rated</option>
          </select>

          <div className="flex rounded-md border border-border">
            <Button
              variant={view === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setView("grid")}
            >
              Grid
            </Button>
            <Button
              variant={view === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setView("list")}
            >
              List
            </Button>
          </div>
        </div>
      </div>

      <div className="mb-4 lg:hidden">
        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="hidden space-y-4 lg:block">
          <Card size="sm">
            <CardContent className="space-y-2">
              <p className="text-sm font-medium">Categories</p>
              <div className="flex flex-col gap-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md px-3 py-1.5 text-left text-sm transition-colors ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>

        <div>
          {sorted.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <SlidersHorizontal className="size-10 text-muted-foreground" />
              <p className="text-muted-foreground">No products found.</p>
            </div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{ ...product, href: `/products/${product.slug}` }}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {sorted.map((product) => (
                <Card key={product.id} size="sm">
                  <CardContent className="flex gap-4">
                    <div className="size-20 shrink-0 overflow-hidden rounded-md bg-muted">
                      <Image
                        src="/51KuwK+TZVL_.jpg"
                        alt={product.name}
                        width={80}
                        height={80}
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-medium hover:underline"
                      >
                        {product.name}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {product.description}
                      </p>
                      <p className="text-sm font-medium">
                        ${product.price.toFixed(2)}
                      </p>
                      <div className="flex gap-2 pt-1">
                        <Button variant="outline" size="sm">
                          Add to cart
                        </Button>
                        <Button size="sm">Buy now</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <ProductsPageContent />
    </Suspense>
  );
}

export default ProductsPage;
