import { categories } from "@/lib/product";
import { Card, CardContent } from "@/components/ui/card";

const categoryList = Array.from(categories);

function getCategoryLabel(category: string) {
  return category === "All"
    ? "All products"
    : category[0].toUpperCase() + category.slice(1);
}

export function MediumScreenCategoryFilter({
  selectedCategory,
  onCategoryChange,
}: {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}) {
  return (
    <div className="mb-5 lg:hidden">
      <label
        htmlFor="product-category-filter"
        className="mb-2 block text-sm font-medium"
      >
        Category
      </label>
      <select
        id="product-category-filter"
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
        className="h-10 w-full cursor-pointer rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        {categoryList.map((category) => (
          <option key={category} value={category}>
            {getCategoryLabel(category)}
          </option>
        ))}
      </select>
    </div>
  );
}

export function LargeScreenCategoryFilter({
  selectedCategory,
  onCategoryChange,
}: {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}) {
  return (
    <aside aria-label="Product categories" className="hidden lg:block">
      <Card size="sm" className="rounded-lg shadow-sm">
        <CardContent className="space-y-3">
          <h2 className="text-sm font-semibold">Categories</h2>
          <div className="flex flex-col gap-1">
            {categoryList.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => onCategoryChange(category)}
                className={`min-h-9 w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  selectedCategory === category
                    ? "bg-primary font-medium text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                {getCategoryLabel(category)}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
