import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { NewArrivalsPage } from "./pages/NewArrivalsPage";
import { BestSellersPage } from "./pages/BestSellersPage";
import { DealsPage } from "./pages/DealsPage";
import { ContactPage } from "./pages/ContactPage";
import { ShippingPage } from "./pages/ShippingPage";
import { ReturnsPage } from "./pages/ReturnsPage";
import { AboutPage } from "./pages/AboutPage";
import { SupportPage } from "./pages/SupportPage";
import { Product } from "./components/ProductCard";
import { CartItem } from "./components/CartSidebar";
import { toast, Toaster } from "sonner";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Add product to cart
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        toast.success(`Increased quantity of ${product.name}`);
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      toast.success(`Added ${product.name} to cart`);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Update cart item quantity
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Remove item from cart
  const handleRemoveItem = (productId: string) => {
    const item = cartItems.find((item) => item.id === productId);
    if (item) {
      toast.error(`Removed ${item.name} from cart`);
    }
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      
      <Layout
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isCartOpen={isCartOpen}
        onCartClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      >
        <Routes>
          <Route 
            path="/" 
            element={<HomePage searchQuery={searchQuery} onAddToCart={handleAddToCart} />} 
          />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/new-arrivals" element={<NewArrivalsPage onAddToCart={handleAddToCart} />} />
          <Route path="/best-sellers" element={<BestSellersPage onAddToCart={handleAddToCart} />} />
          <Route path="/deals" element={<DealsPage onAddToCart={handleAddToCart} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/shipping" element={<ShippingPage />} />
          <Route path="/returns" element={<ReturnsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/support" element={<SupportPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
