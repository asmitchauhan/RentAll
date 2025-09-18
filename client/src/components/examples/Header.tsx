import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header
      cartItemCount={3}
      wishlistItemCount={5}
      onSearchChange={(query) => console.log('Search:', query)}
      onCartClick={() => console.log('Cart clicked')}
      onWishlistClick={() => console.log('Wishlist clicked')}
      onCategoryClick={(category) => console.log('Category clicked:', category)}
    />
  );
}