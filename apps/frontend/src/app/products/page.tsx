"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const sort = searchParams.get("sort");
  return (
    <div>
      <p>This is product details page</p>
      {category ? <p>Category: {category}</p> : <></>}
      {sort ? <p>Sort: {sort}</p> : <></>}
    </div>
  );
}

function ProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsPageContent />
    </Suspense>
  );
}

export default ProductsPage;
