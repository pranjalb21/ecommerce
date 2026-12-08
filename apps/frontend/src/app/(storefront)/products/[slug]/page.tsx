import { Suspense } from "react";
import ProductDetailsContent from "@/app/_components/product-details";
import { getProductBySlug } from "@/lib/product";
import { notFound } from "next/navigation";

async function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductDetailsContent product={product} />
    </Suspense>
  );
}

export default ProductDetails;
