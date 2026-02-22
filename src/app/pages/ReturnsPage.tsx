import { motion } from "motion/react";
import { RotateCcw, CheckCircle, XCircle, Package } from "lucide-react";

export function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl font-bold mb-4">Returns & Refunds</h1>
        <p className="text-gray-600 text-lg mb-8">
          We want you to be completely satisfied with your purchase. Review our return policy below.
        </p>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <RotateCcw className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">30-Day Return Policy</h2>
                <p className="text-gray-600 mb-3">
                  We offer a hassle-free 30-day return policy on most items. If you're not completely satisfied 
                  with your purchase, you can return it for a full refund or exchange.
                </p>
                <p className="text-gray-600">
                  Items must be in their original condition with all tags and packaging intact.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">Eligible Items</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Unopened products in original packaging</li>
                  <li>Items with all accessories and manuals</li>
                  <li>Products purchased within the last 30 days</li>
                  <li>Items with proof of purchase (receipt or order number)</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">Non-Returnable Items</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Opened software or digital downloads</li>
                  <li>Items marked as "Final Sale"</li>
                  <li>Products without original packaging</li>
                  <li>Damaged items (unless defective upon arrival)</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-lg shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">How to Return</h2>
                <ol className="list-decimal list-inside text-gray-600 space-y-2">
                  <li>Contact our customer service team to initiate a return</li>
                  <li>Receive your return authorization and shipping label</li>
                  <li>Pack the item securely with all original contents</li>
                  <li>Ship the package using the provided label</li>
                  <li>Receive your refund within 5-7 business days after we receive the item</li>
                </ol>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-blue-50 border-2 border-blue-200 p-6 rounded-lg"
          >
            <h3 className="font-bold text-lg mb-2">Need Help?</h3>
            <p className="text-gray-700">
              Have questions about returns? Contact our support team at{" "}
              <a href="mailto:returns@techstore.com" className="text-blue-600 hover:underline">
                returns@techstore.com
              </a>{" "}
              or call us at +1 (555) 123-4567
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
