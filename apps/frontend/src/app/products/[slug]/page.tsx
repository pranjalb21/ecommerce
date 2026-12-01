"use client";
import { Suspense } from "react";
import { useParams } from "next/navigation";

function ProductDetailsContent() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <div>
      <p>This is product details page</p>
      <p>Product Slug: {slug}</p>
    </div>
  );
}

function ProductDetails() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductDetailsContent />
    </Suspense>
  );
}

export default ProductDetails;