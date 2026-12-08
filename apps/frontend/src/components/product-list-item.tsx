import type { Product } from "@/lib/product";
import StarRating from "@/app/_components/star-rating";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

function ProductListItem({ product }: { product: Product }) {
  return (
    <Card
      size="sm"
      className="rounded-lg shadow-sm transition-shadow hover:shadow-md"
    >
      <CardContent className="flex flex-col gap-4 sm:flex-row">
        <Link
          href={product.href}
          className="relative mx-auto block aspect-square w-full max-w-56 shrink-0 overflow-hidden rounded-md border bg-white outline-none focus-visible:ring-2 focus-visible:ring-ring sm:mx-0 sm:size-32"
        >
          <Image
            src={product.images[0] || "/51KuwK+TZVL_.jpg"}
            alt={product.name}
            fill
            sizes="(max-width: 639px) 224px, 128px"
            className="object-contain p-3"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.partNumber}</span>
            </div>

            <Link
              href={product.href}
              className="rounded-sm outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              <h2 className="text-base font-semibold">{product.name}</h2>
            </Link>
            <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">
              {product.description}
            </p>
            <div className="mt-2">
              <StarRating rating={product.rating} />
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 border-t pt-4 md:w-44 md:border-t-0 md:border-l md:pt-0 md:pl-5">
            <div className="flex items-center justify-between gap-3 md:flex-col md:items-end">
              <p className="text-xl font-semibold tracking-tight text-primary">
                ${product.price.toFixed(2)}
              </p>
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-950 dark:text-green-300">
                {product.stock}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 md:grid-cols-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-9 w-full min-w-0 cursor-pointer rounded-md px-3 whitespace-nowrap"
              >
                Add to cart
              </Button>
              <Button
                type="button"
                size="sm"
                className="h-9 w-full min-w-0 cursor-pointer rounded-md px-3 whitespace-nowrap"
              >
                Buy now
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductListItem;
