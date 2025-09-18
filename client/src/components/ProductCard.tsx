import { useState } from "react";
import { Heart, Calendar, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  pricePerDay: number;
  pricePerWeek: number;
  rating: number;
  reviewCount: number;
  available: boolean;
  description: string;
  features: string[];
}

export interface ProductCardProps {
  product: Product;
  onWishlistToggle?: (productId: string, isWishlisted: boolean) => void;
  onRentNow?: (product: Product) => void;
  onViewDetails?: (product: Product) => void;
  isWishlisted?: boolean;
}

export default function ProductCard({
  product,
  onWishlistToggle,
  onRentNow,
  onViewDetails,
  isWishlisted = false,
}: ProductCardProps) {
  const [wishlistState, setWishlistState] = useState(isWishlisted);

  const handleWishlistClick = () => {
    const newState = !wishlistState;
    setWishlistState(newState);
    onWishlistToggle?.(product.id, newState);
  };

  const handleRentNow = () => {
    console.log('Rent Now clicked for:', product.name);
    onRentNow?.(product);
  };

  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-product-${product.id}`}
        />
        
        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleWishlistClick}
          className="absolute top-2 right-2 bg-background/80 backdrop-blur hover:bg-background/90"
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart 
            className={`h-4 w-4 ${wishlistState ? 'fill-destructive text-destructive' : 'text-muted-foreground'}`} 
          />
        </Button>

        {/* Availability Badge */}
        <Badge
          variant={product.available ? "default" : "secondary"}
          className="absolute top-2 left-2 bg-background/90 backdrop-blur"
          data-testid={`badge-availability-${product.id}`}
        >
          {product.available ? "Available" : "Rented"}
        </Badge>
      </div>

      <CardContent className="p-4">
        {/* Category */}
        <Badge variant="outline" className="mb-2 text-xs">
          {product.category}
        </Badge>

        {/* Product Name */}
        <h3 
          className="font-semibold text-lg mb-2 line-clamp-2"
          data-testid={`text-product-name-${product.id}`}
        >
          {product.name}
        </h3>

        {/* Description */}
        <p 
          className="text-sm text-muted-foreground mb-3 line-clamp-2"
          data-testid={`text-product-description-${product.id}`}
        >
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-chart-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < Math.floor(product.rating) ? "text-chart-3" : "text-muted-foreground/30"}>
                ★
              </span>
            ))}
          </div>
          <span className="text-sm text-muted-foreground ml-1">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-bold text-lg" data-testid={`text-price-day-${product.id}`}>
                ${product.pricePerDay}/day
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              ${product.pricePerWeek}/week
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails?.(product)}
          className="flex-1"
          data-testid={`button-view-details-${product.id}`}
        >
          <Info className="h-4 w-4 mr-1" />
          Details
        </Button>
        
        <Button
          onClick={handleRentNow}
          disabled={!product.available}
          className="flex-1"
          data-testid={`button-rent-now-${product.id}`}
        >
          Rent Now
        </Button>
      </CardFooter>
    </Card>
  );
}