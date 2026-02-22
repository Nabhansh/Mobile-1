import { motion } from "motion/react";
import { TrendingUp } from "lucide-react";
import { ProductCard, Product } from "../components/ProductCard";

const bestSellers: Product[] = [
  {
    id: "best1",
    name: "Wireless Earbuds Pro",
    category: "Audio",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1667178173387-7e0cb51c0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBlYXJidWRzfGVufDF8fHx8MTc3MTY3ODgyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Our most popular wireless earbuds with ANC",
    inStock: true,
  },
  {
    id: "best2",
    name: "Ultra-Fast Power Bank 20000mAh",
    category: "Power Banks",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1736513963979-90b024508341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGJhbmslMjBwb3J0YWJsZSUyMGNoYXJnZXJ8ZW58MXx8fHwxNzcxNTk0NDA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Fast charging portable power bank",
    inStock: true,
  },
  {
    id: "best3",
    name: "Professional Laptop 16GB RAM",
    category: "Laptops",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1675668409245-955188b96bf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMG1hY2Jvb2t8ZW58MXx8fHwxNzcxNTY1Mjg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "High-performance laptop for professionals",
    inStock: true,
  },
];

interface BestSellersPageProps {
  onAddToCart: (product: Product) => void;
}

export function BestSellersPage({ onAddToCart }: BestSellersPageProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-bold">Best Sellers</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Our most popular products loved by customers
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}
