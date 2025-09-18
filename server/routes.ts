import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertCartItemSchema, insertWishlistItemSchema, insertOrderSchema } from "@shared/schema";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Session management middleware
  function getSessionId(req: any): string {
    // Use session ID if available, otherwise create one
    if (!req.session.sessionId) {
      req.session.sessionId = randomUUID();
    }
    return req.session.sessionId;
  }

  // Product endpoints
  app.get("/api/products", async (req, res) => {
    try {
      const { category, search } = req.query;
      
      let products;
      if (search) {
        products = await storage.searchProducts(search as string);
      } else if (category) {
        products = await storage.getProductsByCategory(category as string);
      } else {
        products = await storage.getAllProducts();
      }
      
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const validatedData = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(req.params.id, validatedData);
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Cart endpoints
  app.get("/api/cart", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const cartItems = await storage.getCartItems(sessionId);
      
      // Enrich cart items with product details (optimize N+1 queries in future with JOIN)
      const enrichedItems = await Promise.all(
        cartItems.map(async (item) => {
          const product = await storage.getProduct(item.productId);
          return {
            ...item,
            product
          };
        })
      );
      
      res.json(enrichedItems);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const validatedData = insertCartItemSchema.parse({
        ...req.body,
        sessionId
      });
      
      const cartItem = await storage.addToCart(validatedData);
      res.status(201).json(cartItem);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(400).json({ error: "Invalid cart item data" });
    }
  });

  app.put("/api/cart/:id", async (req, res) => {
    try {
      const validatedData = insertCartItemSchema.partial().parse(req.body);
      const cartItem = await storage.updateCartItem(req.params.id, validatedData);
      res.json(cartItem);
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(400).json({ error: "Invalid cart item data" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      await storage.removeFromCart(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ error: "Failed to remove from cart" });
    }
  });

  app.delete("/api/cart", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      await storage.clearCart(sessionId);
      res.status(204).send();
    } catch (error) {
      console.error("Error clearing cart:", error);
      res.status(500).json({ error: "Failed to clear cart" });
    }
  });

  // Wishlist endpoints
  app.get("/api/wishlist", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const wishlistItems = await storage.getWishlistItems(sessionId);
      
      // Enrich wishlist items with product details (optimize N+1 queries in future with JOIN)
      const enrichedItems = await Promise.all(
        wishlistItems.map(async (item) => {
          const product = await storage.getProduct(item.productId);
          return {
            ...item,
            product
          };
        })
      );
      
      res.json(enrichedItems);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
      res.status(500).json({ error: "Failed to fetch wishlist" });
    }
  });

  app.post("/api/wishlist", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const validatedData = insertWishlistItemSchema.parse({
        ...req.body,
        sessionId
      });
      
      const wishlistItem = await storage.addToWishlist(validatedData);
      res.status(201).json(wishlistItem);
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      res.status(400).json({ error: "Invalid wishlist item data" });
    }
  });

  app.delete("/api/wishlist/:productId", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      await storage.removeFromWishlist(sessionId, req.params.productId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      res.status(500).json({ error: "Failed to remove from wishlist" });
    }
  });

  app.get("/api/wishlist/:productId/check", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const isInWishlist = await storage.isInWishlist(sessionId, req.params.productId);
      res.json({ isInWishlist });
    } catch (error) {
      console.error("Error checking wishlist:", error);
      res.status(500).json({ error: "Failed to check wishlist" });
    }
  });

  // Order endpoints
  app.post("/api/orders", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const orderNumber = `RNT-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
      
      const validatedData = insertOrderSchema.parse({
        ...req.body,
        sessionId,
        orderNumber
      });
      
      const order = await storage.createOrder(validatedData);
      
      // Clear the cart after successful order creation
      await storage.clearCart(sessionId);
      
      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(400).json({ error: "Invalid order data" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.get("/api/orders", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const orders = await storage.getOrdersBySession(sessionId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // Initialize with sample products if none exist
  app.get("/api/init", async (req, res) => {
    try {
      const existingProducts = await storage.getAllProducts();
      
      if (existingProducts.length === 0) {
        // Create sample products with the generated image paths
        const sampleProducts = [
          {
            name: "Swiss Luxury Chronograph Watch",
            category: "Watches",
            image: "/src/assets/generated_images/luxury_watch_product_photo_4bd02f84.png",
            pricePerDay: "150.00",
            pricePerWeek: "900.00",
            available: true,
            description: "Premium Swiss-made chronograph with sapphire crystal and leather strap. Perfect for special occasions and business meetings.",
            features: ["Sapphire Crystal", "Swiss Movement", "Water Resistant", "Leather Strap"]
          },
          {
            name: "Luxury Sports Car - Ferrari Style",
            category: "Luxury Cars",
            image: "/src/assets/generated_images/luxury_sports_car_rental_947ff242.png",
            pricePerDay: "850.00",
            pricePerWeek: "5000.00",
            available: true,
            description: "Experience the thrill of a premium sports car with this stunning red supercar. Perfect for special events.",
            features: ["V8 Engine", "Premium Interior", "Sport Mode", "GPS Navigation"]
          },
          {
            name: "Professional DSLR Camera Kit",
            category: "Electronics",
            image: "/src/assets/generated_images/professional_camera_equipment_rental_3a040490.png",
            pricePerDay: "75.00",
            pricePerWeek: "450.00",
            available: false,
            description: "Complete professional photography kit with telephoto lens and accessories. Ideal for events and shoots.",
            features: ["Full Frame", "4K Video", "Professional Lens", "Camera Bag"]
          },
          {
            name: "Designer Luxury Handbag",
            category: "Fashion",
            image: "/src/assets/generated_images/designer_handbag_rental_1cd8a182.png",
            pricePerDay: "125.00",
            pricePerWeek: "750.00",
            available: true,
            description: "Elegant designer handbag with gold hardware and premium leather construction. Perfect statement piece.",
            features: ["Genuine Leather", "Gold Hardware", "Designer Brand", "Dust Bag"]
          },
          {
            name: "Professional DJ Equipment Set",
            category: "Entertainment",
            image: "/src/assets/generated_images/DJ_equipment_rental_3f141d2e.png",
            pricePerDay: "200.00",
            pricePerWeek: "1200.00",
            available: true,
            description: "Complete DJ setup with turntables, mixer, and professional sound system. Perfect for events and parties.",
            features: ["Professional Turntables", "High-End Mixer", "Sound System", "Cables Included"]
          },
          {
            name: "Luxury Yacht - Premium Experience",
            category: "Boats & Yachts",
            image: "/src/assets/generated_images/luxury_yacht_rental_44ac97b9.png",
            pricePerDay: "2500.00",
            pricePerWeek: "15000.00",
            available: true,
            description: "Experience luxury on the water with this stunning yacht. Includes captain and crew for the ultimate experience.",
            features: ["Captain Included", "Crew Service", "Premium Amenities", "Full Kitchen"]
          },
          {
            name: "Premium MacBook Pro - Latest Model",
            category: "Electronics",
            image: "/src/assets/generated_images/premium_laptop_rental_c39db913.png",
            pricePerDay: "45.00",
            pricePerWeek: "270.00",
            available: true,
            description: "Latest MacBook Pro with M3 chip, perfect for creative work and business presentations.",
            features: ["M3 Chip", "16GB RAM", "512GB SSD", "Retina Display"]
          },
          {
            name: "Diamond Jewelry Set - Elegant Collection",
            category: "Jewelry",
            image: "/src/assets/generated_images/luxury_jewelry_rental_c5211973.png",
            pricePerDay: "300.00",
            pricePerWeek: "1800.00",
            available: true,
            description: "Stunning diamond jewelry set with necklace and earrings. Perfect for weddings and special occasions.",
            features: ["Real Diamonds", "18K Gold", "Certificate", "Elegant Box"]
          }
        ];

        await Promise.all(
          sampleProducts.map(product => storage.createProduct(product))
        );
        
        res.json({ message: "Sample products created successfully", count: sampleProducts.length });
      } else {
        res.json({ message: "Products already exist", count: existingProducts.length });
      }
    } catch (error) {
      console.error("Error initializing products:", error);
      res.status(500).json({ error: "Failed to initialize products" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
