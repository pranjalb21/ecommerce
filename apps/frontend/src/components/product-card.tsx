import { Card, CardContent } from "./ui/card";
import Image from "next/image";
import { Button } from "./ui/button";
import StarRating from "@/app/_components/star-rating";
import Link from "next/link";

function ProductCard({
  product,
}: {
  product: {
    id: number;
    name: string;
    slug: string;
    description: string;
    rating: number;
    href: string;
    price?: number;
  };
}) {
  return (
    <Card className="group/card overflow-hidden rounded-md p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative h-40 w-full sm:h-48">
          <Image
            src="/51KuwK+TZVL_.jpg"
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain p-3"
          />
        </div>

        <CardContent className="p-4">
          <h3 className="font-medium">{product.name}</h3>
          <small className="text-muted-foreground">{product.description}</small>
          <StarRating product={product} />
          <div className="mt-2 flex items-center justify-between">
            <p className="font-semibold text-primary">
              ${product.price?.toFixed(2)}
            </p>
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
              In stock
            </span>
          </div>
        </CardContent>
      </Link>

      <CardContent className="p-4 pt-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Button variant="outline" size="sm">
            Add to cart
          </Button>
          <Button size="sm">Buy now</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
