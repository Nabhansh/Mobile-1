import { useState } from "react";
import { motion } from "motion/react";
import { CategoryFilter } from "../components/CategoryFilter";
import { ProductCard, Product } from "../components/ProductCard";

const products: Product[] = [
  {
    id: "1",
    name: "Ultra-Fast Power Bank 20000mAh",
    category: "Power Banks",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1736513963979-90b024508341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGJhbmslMjBwb3J0YWJsZSUyMGNoYXJnZXJ8ZW58MXx8fHwxNzcxNTk0NDA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Fast charging portable power bank with dual USB ports and LED display",
    inStock: true,
  },
  {
    id: "2",
    name: "65W USB-C Wall Charger",
    category: "Chargers",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1770417999483-e5a313b33468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGNoYXJnZXIlMjBhZGFwdGVyJTIwd2hpdGV8ZW58MXx8fHwxNzcxNjg2OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Compact and powerful USB-C charger with GaN technology",
    inStock: true,
  },
  {
    id: "3",
    name: "Smartphone Pro Max 256GB",
    category: "Phones",
    price: 999.99,
    image: "https://images.unsplash.com/photo-1592647416962-838a003e9859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzcxNTkwMzY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Latest flagship smartphone with advanced camera system and 5G",
    inStock: true,
  },
  {
    id: "4",
    name: "Professional Laptop 16GB RAM",
    category: "Laptops",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1675668409245-955188b96bf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMG1hY2Jvb2t8ZW58MXx8fHwxNzcxNTY1Mjg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "High-performance laptop perfect for professionals and creators",
    inStock: true,
  },
  {
    id: "5",
    name: "Portable Bluetooth Speaker",
    category: "Speakers",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1674303324806-7018a739ed11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzcxNjQyNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Waterproof speaker with 360° sound and 20-hour battery life",
    inStock: true,
  },
  {
    id: "6",
    name: "Wireless Earbuds Pro",
    category: "Audio",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1667178173387-7e0cb51c0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBlYXJidWRzfGVufDF8fHx8MTc3MTY3ODgyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Active noise cancellation with premium sound quality",
    inStock: true,
  },
  {
    id: "7",
    name: "Smart Watch Series 8",
    category: "Wearables",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNoJTIwd2VhcmFibGV8ZW58MXx8fHwxNzcxNjQ4Nzk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Advanced health monitoring with GPS and cellular connectivity",
    inStock: true,
  },
  {
    id: "8",
    name: "Premium Tablet 128GB",
    category: "Tablets",
    price: 599.99,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2UlMjBpcGFkfGVufDF8fHx8MTc3MTYwNDAxNXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Powerful tablet with stunning display and all-day battery",
    inStock: true,
  },
  {
    id: "9",
    name: "Compact Power Bank 10000mAh",
    category: "Power Banks",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1736513963979-90b024508341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGJhbmslMjBwb3J0YWJsZSUyMGNoYXJnZXJ8ZW58MXx8fHwxNzcxNTk0NDA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Pocket-sized power bank perfect for daily use",
    inStock: true,
  },
  {
    id: "10",
    name: "Multi-Port Charging Station",
    category: "Chargers",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1770417999483-e5a313b33468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGNoYXJnZXIlMjBhZGFwdGVyJTIwd2hpdGV8ZW58MXx8fHwxNzcxNjg2OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Charge up to 6 devices simultaneously with intelligent power distribution",
    inStock: true,
  },
  {
    id: "11",
    name: "Gaming Laptop RTX 4060",
    category: "Laptops",
    price: 1799.99,
    image: "https://images.unsplash.com/photo-1675668409245-955188b96bf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMG1hY2Jvb2t8ZW58MXx8fHwxNzcxNTY1Mjg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "High-performance gaming laptop with RGB keyboard and advanced cooling",
    inStock: false,
  },
  {
    id: "12",
    name: "Smart Speaker with Display",
    category: "Speakers",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1674303324806-7018a739ed11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwcG9ydGFibGV8ZW58MXx8fHwxNzcxNjQyNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Voice-controlled smart speaker with touchscreen display",
    inStock: true,
  },
];

const categories = [
  "All",
  "Power Banks",
  "Chargers",
  "Phones",
  "Laptops",
  "Speakers",
  "Audio",
  "Wearables",
  "Tablets",
];

interface HomePageProps {
  searchQuery: string;
  onAddToCart: (product: Product) => void;
}

export function HomePage({ searchQuery, onAddToCart }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter products based on category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h2>
          <p className="text-gray-600">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
          </p>
        </motion.div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
