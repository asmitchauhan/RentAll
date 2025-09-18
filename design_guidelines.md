# Design Guidelines for Rentify - Modern Rental Ecommerce Platform

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium e-commerce platforms like Airbnb (for rental experience), Shopify (for product catalog), and modern marketplaces like Turo for the rental-specific UI patterns.

## Core Design Elements

### A. Color Palette
**Primary Brand Colors:**
- Primary: 220 85% 25% (Deep navy blue for trust and premium feel)
- Secondary: 220 25% 95% (Light blue-gray for backgrounds)

**Dark Mode:**
- Background: 220 15% 8% (Deep charcoal)
- Surface: 220 10% 12% (Slightly lighter panels)
- Text: 0 0% 95% (Near white)

**Accent Colors:**
- Success/Available: 142 76% 36% (Forest green for availability)
- Warning/Limited: 25 95% 53% (Orange for limited stock)

### B. Typography
- **Primary Font**: Inter (Google Fonts) - Clean, modern sans-serif
- **Headings**: Font weights 600-700, sizes from text-lg to text-4xl
- **Body Text**: Font weight 400, text-sm to text-base
- **Price Display**: Font weight 700 for emphasis

### C. Layout System
**Spacing Units**: Primarily use Tailwind units of 2, 4, 6, and 8
- Small spacing: p-2, m-2 (8px)
- Medium spacing: p-4, m-4 (16px) 
- Large spacing: p-6, m-6 (24px)
- Section spacing: p-8, m-8 (32px)

### D. Component Library

**Product Cards:**
- Clean white cards with subtle shadows
- High-quality product images with 4:3 aspect ratio
- Prominent "Rent Now" buttons with primary color
- Wishlist heart icons (outline when not saved, filled when saved)
- Price display with rental period (per day/week)

**Navigation:**
- Fixed header with search bar, logo, cart, and user menu
- Category navigation with hover effects
- Mobile hamburger menu for smaller screens

**Cart & Checkout:**
- Slide-out cart drawer from right side
- Multi-step checkout with progress indicator
- Date picker for rental periods with calendar interface
- Order summary with rental calculations

**Search & Filters:**
- Prominent search bar in header
- Filter sidebar with categories, price range, availability
- Sort dropdown (price, popularity, newest)

### E. Visual Enhancements

**Gradients:**
- Subtle gradient overlays on hero images: from 220 85% 25% to 220 60% 40%
- Button gradients for premium feel on primary CTAs

**Cards & Surfaces:**
- Subtle box shadows: shadow-sm for cards, shadow-lg for modals
- Rounded corners: rounded-lg (8px) for cards, rounded-xl (12px) for modals
- Hover effects: gentle scale and shadow transitions

## Images Section

**Hero Image:**
- Large hero banner (full viewport height) showcasing premium rental items
- Multiple product categories in a lifestyle setting
- Gradient overlay for text readability
- Prominent search bar overlaid on hero

**Product Images:**
- High-quality lifestyle photos showing items in use
- Multiple angles for each product
- Consistent lighting and background treatment
- 4:3 aspect ratio for grid consistency

**Category Images:**
- Hero-style banners for each category page
- Lifestyle imagery relevant to category (luxury cars, watches, electronics)
- Consistent overlay treatment with category titles

**Additional Visual Elements:**
- Trust badges and security icons for checkout
- Customer review photos integrated with testimonials
- Availability indicators with visual status icons

## Responsive Behavior
- **Mobile**: Single column product grid, collapsible filters
- **Tablet**: 2-3 column product grid, slide-out filter panel
- **Desktop**: 4+ column grid, persistent filter sidebar

## Key Interactions
- Smooth hover transitions on product cards (lift effect)
- Animated wishlist heart icon (scale and color change)
- Slide-in cart drawer with smooth animations
- Date picker with intuitive calendar navigation
- Progressive checkout flow with clear step indicators

This design creates a premium, trustworthy rental platform that emphasizes product discovery and seamless booking experience.