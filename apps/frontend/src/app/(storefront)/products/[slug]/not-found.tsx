import Link from "next/link";

export default function ProductNotFound() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-medium text-primary">Product not found</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        We couldn’t find that product
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The product may have been removed, or its link may be incorrect.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex h-9 items-center justify-center rounded-4xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
      >
        Browse all products
      </Link>
    </section>
  );
}
