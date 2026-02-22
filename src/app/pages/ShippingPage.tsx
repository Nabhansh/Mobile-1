import { motion } from "motion/react";
import { Package, Truck, Clock, Globe } from "lucide-react";

export function ShippingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl font-bold mb-4">Shipping Information</h1>
        <p className="text-gray-600 text-lg mb-8">
          Everything you need to know about our shipping policies and delivery times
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
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">Free Shipping</h2>
                <p className="text-gray-600 mb-2">
                  Enjoy free standard shipping on all orders over $50 within the continental United States.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Orders under $50: $5.99 flat rate</li>
                  <li>No minimum purchase required</li>
                  <li>Free returns within 30 days</li>
                </ul>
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
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">Delivery Times</h2>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold mb-1">Standard Shipping (Free over $50)</h3>
                    <p className="text-gray-600">5-7 business days</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Express Shipping ($15)</h3>
                    <p className="text-gray-600">2-3 business days</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Overnight Shipping ($25)</h3>
                    <p className="text-gray-600">1 business day</p>
                  </div>
                </div>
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
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">International Shipping</h2>
                <p className="text-gray-600 mb-3">
                  We ship to over 100 countries worldwide. International delivery times vary by location:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Canada: 7-10 business days</li>
                  <li>Europe: 10-15 business days</li>
                  <li>Asia: 12-18 business days</li>
                  <li>Australia: 10-14 business days</li>
                </ul>
                <p className="text-gray-600 mt-3">
                  Note: International orders may be subject to customs fees and import duties.
                </p>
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
                <Truck className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">Order Tracking</h2>
                <p className="text-gray-600">
                  Once your order ships, you'll receive a confirmation email with a tracking number. 
                  You can track your package in real-time through our website or directly with the carrier.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
