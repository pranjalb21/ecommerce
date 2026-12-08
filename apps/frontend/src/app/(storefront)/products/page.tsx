"use client";

import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product-card";
import ProductListItem from "@/components/product-list-item";
import { LayoutGrid, SlidersHorizontal, TextAlignJustify } from "lucide-react";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getProducts } from "@/lib/product";
import {
  LargeScreenCategoryFilter,
  MediumScreenCategoryFilter,
} from "@/app/_components/category-section";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const DEFAULT_LIMIT = 8;
const PRODUCT_GRID_CLASSES =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

const SORT_LABELS: Record<string, string> = {
  latest: "Latest",
  "price-asc": "Price: Low to high",
  "price-desc": "Price: High to low",
  rating: "Top rated",
};

type ProductFilters = {
  category: string;
  sort: string;
  search: string;
  page: number;
  limit: number;
};

function parsePositiveInteger(value: string | null, fallback: number) {
  const parsedValue = Number.parseInt(value || "", 10);
  return Number.isFinite(parsedValue) && parsedValue > 0
    ? parsedValue
    : fallback;
}

function normalizeSort(sort: string) {
  if (sort === "newest") return "latest";
  if (sort === "rating-desc") return "rating";
  return sort in SORT_LABELS ? sort : "latest";
}

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawCategory = searchParams.get("category") || "All";
  const categoryParam = rawCategory.toLowerCase() === "all" ? "All" : rawCategory;
  const sortParam = normalizeSort(searchParams.get("sort") || "latest");
  const searchParam = searchParams.get("search") || "";
  const requestedPage = parsePositiveInteger(searchParams.get("page"), 1);
  const limitParam = parsePositiveInteger(
    searchParams.get("limit"),
    DEFAULT_LIMIT,
  );

  const [view, setView] = useState<"grid" | "list">("grid");

  const filters: ProductFilters = {
    category: categoryParam,
    sort: sortParam,
    search: searchParam,
    page: requestedPage,
    limit: limitParam,
  };

  const productResponse = getProducts(
    categoryParam,
    sortParam,
    searchParam,
    requestedPage,
    limitParam,
  );
  const { currentPage } = productResponse;

  const getProductsUrl = (overrides: Partial<ProductFilters> = {}) => {
    const nextFilters = { ...filters, ...overrides };
    const params = new URLSearchParams();

    if (nextFilters.category.toLowerCase() !== "all") {
      params.set("category", nextFilters.category);
    }
    if (nextFilters.sort !== "latest") {
      params.set("sort", nextFilters.sort);
    }
    if (nextFilters.search.trim()) {
      params.set("search", nextFilters.search.trim());
    }
    if (nextFilters.page > 1) {
      params.set("page", nextFilters.page.toString());
    }
    if (nextFilters.limit !== DEFAULT_LIMIT) {
      params.set("limit", nextFilters.limit.toString());
    }

    const queryString = params.toString();
    return `/products${queryString ? `?${queryString}` : ""}`;
  };

  const updateFilters = (overrides: Partial<ProductFilters>) => {
    router.push(getProductsUrl(overrides));
  };

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <header className="mb-6 flex flex-col gap-4 border-b pb-5 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <h1 className="font-heading text-2xl font-semibold tracking-tight capitalize sm:text-[28px]">
            {categoryParam === "All" ? "Products" : categoryParam}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
            {productResponse.totalProducts}{" "}
            {productResponse.totalProducts === 1 ? "result" : "results"}
            {categoryParam !== "All" && (
              <>
                {" "}
                in <span className="capitalize">{categoryParam}</span>
              </>
            )}
            {searchParam && (
              <>
                {" "}
                for <span className="font-medium">“{searchParam}”</span>
              </>
            )}
          </p>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="min-w-0 flex-1 sm:flex-none">
            <Select
              value={sortParam}
              onValueChange={(value) => {
                if (value) updateFilters({ sort: value, page: 1 });
              }}
            >
              <SelectTrigger
                aria-label="Sort products"
                className="w-full cursor-pointer sm:w-52"
              >
                <SelectValue placeholder="Sort by">
                  {SORT_LABELS[sortParam]}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Sort by</SelectLabel>
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to high</SelectItem>
                  <SelectItem value="price-desc">Price: High to low</SelectItem>
                  <SelectItem value="rating">Top rated</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div
            role="group"
            aria-label="Product layout"
            className="flex shrink-0 rounded-md border bg-card p-1"
          >
            <Button
              type="button"
              variant={view === "grid" ? "default" : "ghost"}
              size="icon-sm"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              title="Grid view"
              onClick={() => setView("grid")}
              className="cursor-pointer rounded"
            >
              <LayoutGrid aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant={view === "list" ? "default" : "ghost"}
              size="icon-sm"
              aria-label="List view"
              aria-pressed={view === "list"}
              title="List view"
              onClick={() => setView("list")}
              className="cursor-pointer rounded"
            >
              <TextAlignJustify aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <MediumScreenCategoryFilter
        selectedCategory={categoryParam}
        onCategoryChange={(category) =>
          updateFilters({ category, page: 1 })
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <LargeScreenCategoryFilter
          selectedCategory={categoryParam}
          onCategoryChange={(category) =>
            updateFilters({ category, page: 1 })
          }
        />

        <section aria-label="Product results" className="min-w-0">
          {productResponse.products.length === 0 ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center rounded-lg border border-dashed bg-card px-6 py-16 text-center">
              <div className="mb-4 rounded-full bg-muted p-3">
                <SlidersHorizontal
                  className="size-6 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <h2 className="text-lg font-semibold">No products found</h2>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Try a different search term or category, or clear your filters
                to see the full catalog.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-5 cursor-pointer"
                onClick={() => router.push("/products")}
              >
                Clear filters
              </Button>
            </div>
          ) : view === "grid" ? (
            <div className={PRODUCT_GRID_CLASSES}>
              {productResponse.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {productResponse.products.map((product) => (
                <ProductListItem key={product.id} product={product} />
              ))}
            </div>
          )}

          {productResponse.totalProducts > 0 && (
            <Pagination className="mt-8 border-t pt-6">
              <PaginationContent className="gap-2">
                <PaginationItem>
                  <PaginationPrevious
                    href={
                      productResponse.hasPreviousPage
                        ? getProductsUrl({ page: currentPage - 1 })
                        : undefined
                    }
                    aria-disabled={!productResponse.hasPreviousPage}
                    tabIndex={productResponse.hasPreviousPage ? 0 : -1}
                    className={
                      productResponse.hasPreviousPage
                        ? "cursor-pointer"
                        : "pointer-events-none opacity-50"
                    }
                    onClick={(event) => {
                      event.preventDefault();
                      if (productResponse.hasPreviousPage) {
                        updateFilters({ page: currentPage - 1 });
                      }
                    }}
                  />
                </PaginationItem>
                <PaginationItem>
                  <span
                    className="block min-w-28 text-center text-sm text-muted-foreground"
                    aria-live="polite"
                  >
                    Page {currentPage} of {productResponse.totalPages}
                  </span>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext
                    href={
                      productResponse.hasNextPage
                        ? getProductsUrl({ page: currentPage + 1 })
                        : undefined
                    }
                    aria-disabled={!productResponse.hasNextPage}
                    tabIndex={productResponse.hasNextPage ? 0 : -1}
                    className={
                      productResponse.hasNextPage
                        ? "cursor-pointer"
                        : "pointer-events-none opacity-50"
                    }
                    onClick={(event) => {
                      event.preventDefault();
                      if (productResponse.hasNextPage) {
                        updateFilters({ page: currentPage + 1 });
                      }
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </section>
      </div>
    </div>
  );
}

function ProductsPageSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-[1280px] animate-pulse px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      role="status"
      aria-label="Loading products"
    >
      <div className="mb-6 flex items-center justify-between border-b pb-5">
        <div>
          <div className="h-8 w-36 rounded bg-muted" />
          <div className="mt-2 h-4 w-24 rounded bg-muted" />
        </div>
        <div className="h-9 w-32 rounded bg-muted" />
      </div>
      <div className={PRODUCT_GRID_CLASSES}>
        {Array.from({ length: DEFAULT_LIMIT }, (_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg bg-card ring-1 ring-foreground/10"
          >
            <div className="aspect-[4/3] bg-muted" />
            <div className="space-y-3 p-4">
              <div className="h-3 w-1/3 rounded bg-muted" />
              <div className="h-4 w-full rounded bg-muted" />
              <div className="h-4 w-2/3 rounded bg-muted" />
              <div className="h-9 rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading products...</span>
    </div>
  );
}

function ProductsPage() {
  return (
    <Suspense fallback={<ProductsPageSkeleton />}>
      <ProductsPageContent />
    </Suspense>
  );
}

export default ProductsPage;
