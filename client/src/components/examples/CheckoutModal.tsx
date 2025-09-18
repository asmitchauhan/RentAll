import { useState } from 'react';
import CheckoutModal from '../CheckoutModal';
import { Button } from '@/components/ui/button';
import watchImage from '@assets/generated_images/luxury_watch_product_photo_4bd02f84.png';
import carImage from '@assets/generated_images/luxury_sports_car_rental_947ff242.png';

export default function CheckoutModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  const sampleCartItems = [
    {
      id: "cart-1",
      productId: "1",
      name: "Swiss Luxury Chronograph Watch",
      image: watchImage,
      category: "Watches",
      pricePerDay: 150,
      quantity: 1,
      rentalDays: 3,
      startDate: "Dec 15",
      endDate: "Dec 18"
    },
    {
      id: "cart-2",
      productId: "2",
      name: "Luxury Sports Car - Ferrari Style",
      image: carImage,
      category: "Luxury Cars",
      pricePerDay: 850,
      quantity: 1,
      rentalDays: 2,
      startDate: "Dec 20",
      endDate: "Dec 22"
    }
  ];

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Open Checkout
      </Button>
      
      <CheckoutModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        cartItems={sampleCartItems}
        onCompleteCheckout={(orderData) => {
          console.log('Checkout completed:', orderData);
          setIsOpen(false);
        }}
      />
    </div>
  );
}