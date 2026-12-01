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
    <Card className="group/card overflow-hidden rounded-md p-0 shadow-md transition-shadow duration-300 hover:shadow-lg">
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
          <p className="mt-2 font-semibold">${product.price?.toFixed(2)}</p>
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
