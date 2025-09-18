import { useState } from "react";
import ProductCard, { Product } from "./ProductCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export interface ProductGridProps {
  products: Product[];
  selectedCategory?: string;
  searchQuery?: string;
  onWishlistToggle?: (productId: string, isWishlisted: boolean) => void;
  onRentNow?: (product: Product) => void;
  onViewDetails?: (product: Product) => void;
  onCategoryFilter?: (category: string | null) => void;
  wishlistedItems?: string[];
}

type SortOption = "featured" | "price-low" | "price-high" | "rating" | "newest";

export default function ProductGrid({
  products,
  selectedCategory,
  searchQuery,
  onWishlistToggle,
  onRentNow,
  onViewDetails,
  onCategoryFilter,
  wishlistedItems = [],
}: ProductGridProps) {
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  // Get unique categories
  const categories = Array.from(new Set(products.map(p => p.category)));

  // Filter products
  let filteredProducts = products;
  
  if (selectedCategory) {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }
  
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.pricePerDay - b.pricePerDay;
      case "price-high":
        return b.pricePerDay - a.pricePerDay;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return b.id.localeCompare(a.id); // Simple newest logic
      default:
        return 0; // Featured order
    }
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {selectedCategory ? `${selectedCategory} Rentals` : "All Products"}
          </h2>
          <span className="text-muted-foreground">
            {sortedProducts.length} items found
          </span>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={!selectedCategory ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryFilter?.(null)}
              data-testid="button-filter-all"
            >
              All Categories
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => onCategoryFilter?.(category)}
                data-testid={`button-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
            <SelectTrigger className="w-40" data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Active Filters */}
        {(selectedCategory || searchQuery) && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedCategory && (
              <Badge variant="secondary" className="flex items-center gap-1">
                {selectedCategory}
                <button
                  onClick={() => onCategoryFilter?.(null)}
                  className="ml-1 text-xs hover:text-foreground"
                  data-testid="button-clear-category-filter"
                >
                  ×
                </button>
              </Badge>
            )}
            {searchQuery && (
              <Badge variant="secondary" className="flex items-center gap-1">
                "{searchQuery}"
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Products Grid */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onWishlistToggle={onWishlistToggle}
              onRentNow={onRentNow}
              onViewDetails={onViewDetails}
              isWishlisted={wishlistedItems.includes(product.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search or filter criteria
          </p>
          <Button onClick={() => onCategoryFilter?.(null)} data-testid="button-clear-filters">
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
}