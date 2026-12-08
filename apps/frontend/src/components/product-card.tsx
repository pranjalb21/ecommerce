import type { Product } from "@/lib/product";
import Image from "next/image";
import Link from "next/link";
import StarRating from "@/app/_components/star-rating";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="group/card h-full gap-0 rounded-lg p-0 shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-primary/30 motion-reduce:transform-none motion-reduce:transition-none">
      <Link
        href={product.href}
        className="flex flex-1 flex-col rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg border-b bg-white">
          <Image
            src={product.images[0] || "/51KuwK+TZVL_.jpg"}
            alt={product.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
            className="object-contain p-4 transition-transform duration-200 group-hover/card:scale-[1.03] motion-reduce:transform-none"
          />
        </div>

        <CardContent className="flex flex-1 flex-col p-4">
          <div className="mb-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className="truncate">{product.brand}</span>
            <span className="shrink-0 font-mono text-[11px]">
              {product.partNumber}
            </span>
          </div>

          <h3 className="line-clamp-2 min-h-10 text-sm leading-5 font-semibold transition-colors group-hover/card:text-primary">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-2">
            <StarRating rating={product.rating} />
          </div>

          <div className="mt-auto flex items-end justify-between gap-2 pt-4">
            <p className="text-lg font-semibold tracking-tight text-primary">
              ${product.price.toFixed(2)}
            </p>
            <span className="shrink-0 rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-medium text-green-700 dark:bg-green-950 dark:text-green-300">
              {product.stock}
            </span>
          </div>
        </CardContent>
      </Link>

      <CardContent className="p-4 pt-0">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full cursor-pointer px-2"
          >
            Add to cart
          </Button>
          <Button
            type="button"
            size="sm"
            className="w-full cursor-pointer px-2"
          >
            Buy now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
