import { useState } from "react";
import { Switch, Route } from "wouter";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import CartDrawer, { CartItem } from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import Footer from "./components/Footer";
import NotFound from "./pages/not-found";

// Product type to match API
type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  pricePerDay: string;
  pricePerWeek: string;
  available: boolean;
  description: string;
  features: string[];
  createdAt?: string;
};

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Fetch products from API
  const { data: products = [], isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['/api/products'],
    select: (data: Product[]) => data.map(product => ({
      ...product,
      pricePerDay: parseFloat(product.pricePerDay),
      pricePerWeek: parseFloat(product.pricePerWeek),
      rating: 4.8, // Default rating since not in schema yet
      reviewCount: Math.floor(Math.random() * 200) + 10 // Random review count for demo
    }))
  });

  // Fetch cart items from API
  const { data: cartItems = [], refetch: refetchCart } = useQuery({
    queryKey: ['/api/cart']
  }) as { data: any[], refetch: () => void };

  // Fetch wishlist items from API
  const { data: wishlistData = [], refetch: refetchWishlist } = useQuery({
    queryKey: ['/api/wishlist']
  }) as { data: any[], refetch: () => void };

  const wishlistedItems = (wishlistData as any[]).map((item: any) => item.productId);

  // Add to cart mutation
  const addToCartMutation = useMutation({
    mutationFn: async (product: any) => {
      const response = await apiRequest('POST', '/api/cart', {
        productId: product.id,
        quantity: 1,
        rentalDays: 3,
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
      return response.json();
    },
    onSuccess: () => {
      refetchCart();
      setIsCartOpen(true);
    }
  });

  // Add to wishlist mutation
  const addToWishlistMutation = useMutation({
    mutationFn: async (productId: string) => {
      const response = await apiRequest('POST', '/api/wishlist', { productId });
      return response.json();
    },
    onSuccess: () => refetchWishlist()
  });

  // Remove from wishlist mutation
  const removeFromWishlistMutation = useMutation({
    mutationFn: async (productId: string) => {
      await apiRequest('DELETE', `/api/wishlist/${productId}`);
    },
    onSuccess: () => refetchWishlist()
  });

  // Update cart item mutation
  const updateCartMutation = useMutation({
    mutationFn: async ({ itemId, updates }: { itemId: string, updates: any }) => {
      const response = await apiRequest('PUT', `/api/cart/${itemId}`, updates);
      return response.json();
    },
    onSuccess: () => refetchCart()
  });

  // Remove from cart mutation
  const removeFromCartMutation = useMutation({
    mutationFn: async (itemId: string) => {
      await apiRequest('DELETE', `/api/cart/${itemId}`);
    },
    onSuccess: () => refetchCart()
  });

  // Clear cart mutation
  const clearCartMutation = useMutation({
    mutationFn: async () => {
      await apiRequest('DELETE', '/api/cart');
    },
    onSuccess: () => refetchCart()
  });

  // Create order mutation
  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest('POST', '/api/orders', orderData);
      return response.json();
    },
    onSuccess: () => {
      refetchCart();
      setIsCheckoutOpen(false);
    }
  });

  // Loading state
  if (productsLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading premium rentals...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (productsError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
          <p className="text-muted-foreground">Unable to load products. Please try again later.</p>
        </div>
      </div>
    );
  }

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(selectedCategory === category ? null : category);
  };

  const handleWishlistToggle = (productId: string, isWishlisted: boolean) => {
    if (isWishlisted) {
      removeFromWishlistMutation.mutate(productId);
    } else {
      addToWishlistMutation.mutate(productId);
    }
  };

  const handleRentNow = (product: any) => {
    addToCartMutation.mutate(product);
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCartMutation.mutate(itemId);
    } else {
      updateCartMutation.mutate({ itemId, updates: { quantity } });
    }
  };

  const handleUpdateRentalDays = (itemId: string, days: number) => {
    updateCartMutation.mutate({ itemId, updates: { rentalDays: days } });
  };

  const handleRemoveItem = (itemId: string) => {
    removeFromCartMutation.mutate(itemId);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCompleteCheckout = (orderData: any) => {
    createOrderMutation.mutate(orderData);
  };

  const handleExplore = () => {
    // Scroll to products section
    const element = document.getElementById('products-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWishlistClick = () => {
    console.log('Wishlist clicked - showing wishlisted items:', wishlistedItems);
    // Future: Navigate to dedicated wishlist page
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cartItems.length}
        wishlistItemCount={wishlistedItems.length}
        onSearchChange={handleSearchChange}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={handleWishlistClick}
        onCategoryClick={handleCategoryClick}
      />
      
      <Hero
        onSearch={handleSearchChange}
        onExplore={handleExplore}
      />
      
      <div id="products-section">
        <ProductGrid
          products={products}
          selectedCategory={selectedCategory || undefined}
          searchQuery={searchQuery}
          onWishlistToggle={handleWishlistToggle}
          onRentNow={handleRentNow}
          onViewDetails={(product) => console.log('View details:', product)}
          onCategoryFilter={setSelectedCategory}
          wishlistedItems={wishlistedItems}
        />
      </div>
      
      <Footer />

      {/* Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems as any[]}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateRentalDays={handleUpdateRentalDays}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems as any[]}
        onCompleteCheckout={handleCompleteCheckout}
      />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;