import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { ProductCard, Product } from "../components/ProductCard";

const newProducts: Product[] = [
  {
    id: "new1",
    name: "Smartphone Pro Max 512GB",
    category: "Phones",
    price: 1199.99,
    image: "https://images.unsplash.com/photo-1592647416962-838a003e9859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzcxNTkwMzY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Latest flagship with revolutionary camera system",
    inStock: true,
  },
  {
    id: "new2",
    name: "Premium Wireless Earbuds Ultra",
    category: "Audio",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1667178173387-7e0cb51c0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBlYXJidWRzfGVufDF8fHx8MTc3MTY3ODgyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Premium sound with adaptive noise cancellation",
    inStock: true,
  },
  {
    id: "new3",
    name: "Smart Watch Ultra 2026",
    category: "Wearables",
    price: 449.99,
    image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNoJTIwd2VhcmFibGV8ZW58MXx8fHwxNzcxNjQ4Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Advanced health tracking and fitness features",
    inStock: true,
  },
];

interface NewArrivalsPageProps {
  onAddToCart: (product: Product) => void;
}

export function NewArrivalsPage({ onAddToCart }: NewArrivalsPageProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-bold">New Arrivals</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Check out our latest products just added to the store
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {newProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}
