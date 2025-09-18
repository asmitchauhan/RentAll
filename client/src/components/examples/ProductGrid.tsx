import ProductGrid from '../ProductGrid';
import watchImage from '@assets/generated_images/luxury_watch_product_photo_4bd02f84.png';
import carImage from '@assets/generated_images/luxury_sports_car_rental_947ff242.png';
import cameraImage from '@assets/generated_images/professional_camera_equipment_rental_3a040490.png';
import handbagImage from '@assets/generated_images/designer_handbag_rental_1cd8a182.png';

export default function ProductGridExample() {
  const sampleProducts = [
    {
      id: "1",
      name: "Swiss Luxury Chronograph Watch",
      category: "Watches",
      image: watchImage,
      pricePerDay: 150,
      pricePerWeek: 900,
      rating: 4.8,
      reviewCount: 24,
      available: true,
      description: "Premium Swiss-made chronograph with sapphire crystal and leather strap.",
      features: ["Sapphire Crystal", "Swiss Movement", "Water Resistant"]
    },
    {
      id: "2",
      name: "Luxury Sports Car - Ferrari Style",
      category: "Luxury Cars",
      image: carImage,
      pricePerDay: 850,
      pricePerWeek: 5000,
      rating: 4.9,
      reviewCount: 156,
      available: true,
      description: "Experience the thrill of a premium sports car with this stunning red supercar.",
      features: ["V8 Engine", "Premium Interior", "Sport Mode"]
    },
    {
      id: "3",
      name: "Professional DSLR Camera Kit",
      category: "Electronics",
      image: cameraImage,
      pricePerDay: 75,
      pricePerWeek: 450,
      rating: 4.7,
      reviewCount: 89,
      available: false,
      description: "Complete professional photography kit with telephoto lens and accessories.",
      features: ["Full Frame", "4K Video", "Professional Lens"]
    },
    {
      id: "4",
      name: "Designer Luxury Handbag",
      category: "Fashion",
      image: handbagImage,
      pricePerDay: 125,
      pricePerWeek: 750,
      rating: 4.6,
      reviewCount: 42,
      available: true,
      description: "Elegant designer handbag with gold hardware and premium leather construction.",
      features: ["Genuine Leather", "Gold Hardware", "Designer Brand"]
    }
  ];

  return (
    <ProductGrid
      products={sampleProducts}
      onWishlistToggle={(id, isWishlisted) => console.log('Wishlist toggled:', id, isWishlisted)}
      onRentNow={(product) => console.log('Rent now clicked:', product.name)}
      onViewDetails={(product) => console.log('View details:', product.name)}
      onCategoryFilter={(category) => console.log('Category filter:', category)}
      wishlistedItems={["1", "3"]}
    />
  );
}