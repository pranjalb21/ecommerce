"use client";

import ProductCard from "@/components/product-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { latestProducts } from "@/lib/product";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";

function LatestSection() {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Latest products</h2>
        <Link
          href="/products?sort=latest"
          className="text-sm font-medium text-primary hover:underline"
        >
          View all →
        </Link>
      </div>
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-auto relative mx-8"
        plugins={[Autoplay({ delay: 2000, stopOnInteraction: true })]}
      >
        <CarouselContent className="px-4">
          {latestProducts.map((product) => (
            <CarouselItem
              key={product.id}
              className="basis-1/2 md:basis-1/3 lg:basis-1/4 py-2"
            >
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2! cursor-pointer z-10" />
        <CarouselNext className="right-2! cursor-pointer z-10" />
      </Carousel>
    </section>
  );
}

export default LatestSection;
