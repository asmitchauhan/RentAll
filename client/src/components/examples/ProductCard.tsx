import ProductCard from '../ProductCard';
import watchImage from '@assets/generated_images/luxury_watch_product_photo_4bd02f84.png';

export default function ProductCardExample() {
  const sampleProduct = {
    id: "1",
    name: "Swiss Luxury Chronograph Watch",
    category: "Watches",
    image: watchImage,
    pricePerDay: 150,
    pricePerWeek: 900,
    rating: 4.8,
    reviewCount: 24,
    available: true,
    description: "Premium Swiss-made chronograph with sapphire crystal and leather strap. Perfect for special occasions and business meetings.",
    features: ["Sapphire Crystal", "Swiss Movement", "Water Resistant", "Leather Strap"]
  };

  return (
    <div className="max-w-sm">
      <ProductCard
        product={sampleProduct}
        onWishlistToggle={(id, isWishlisted) => console.log('Wishlist toggled:', id, isWishlisted)}
        onRentNow={(product) => console.log('Rent now clicked:', product.name)}
        onViewDetails={(product) => console.log('View details:', product.name)}
        isWishlisted={false}
      />
    </div>
  );
}