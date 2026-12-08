import ProductCard from "@/components/product-card";
import { bestSellingProducts } from "@/lib/product";

function BestSellerSection() {
  return (
    <section className="mt-2">
      <h2 className="text-xl font-semibold">Best selling products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-5">
        {bestSellingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default BestSellerSection;
