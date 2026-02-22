import { motion } from "motion/react";
import { Tag } from "lucide-react";
import { ProductCard, Product } from "../components/ProductCard";

const dealsProducts: Product[] = [
  {
    id: "deal1",
    name: "Compact Power Bank 10000mAh",
    category: "Power Banks",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1736513963979-90b024508341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGJhbmslMjBwb3J0YWJsZSUyMGNoYXJnZXJ8ZW58MXx8fHwxNzcxNTk0NDA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Save 33%! Pocket-sized power bank",
    inStock: true,
  },
  {
    id: "deal2",
    name: "Portable Bluetooth Speaker",
    category: "Speakers",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1674303324806-7018a739ed11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzcxNjQyNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Limited time! Waterproof 360° sound",
    inStock: true,
  },
  {
    id: "deal3",
    name: "65W USB-C Wall Charger",
    category: "Chargers",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1770417999483-e5a313b33468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGNoYXJnZXIlMjBhZGFwdGVyJTIwd2hpdGV8ZW58MXx8fHwxNzcxNjg2OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Save 29%! Fast GaN charger",
    inStock: true,
  },
];

interface DealsPageProps {
  onAddToCart: (product: Product) => void;
}

export function DealsPage({ onAddToCart }: DealsPageProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <Tag className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-bold">Special Deals</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Limited time offers on selected products - Don't miss out!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {dealsProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}
