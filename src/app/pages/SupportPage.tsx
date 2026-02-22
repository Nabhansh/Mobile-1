import { motion } from "motion/react";
import { HelpCircle, MessageCircle, Book, Headphones } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

export function SupportPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl font-bold mb-4">Support Center</h1>
        <p className="text-gray-600 text-lg mb-8">
          Find answers to common questions and get the help you need
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-lg shadow-lg text-center"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Live Chat</h3>
            <p className="text-gray-600 text-sm">Chat with our support team in real-time</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-lg shadow-lg text-center"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Headphones className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Phone Support</h3>
            <p className="text-gray-600 text-sm">Call us at +1 (555) 123-4567</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-lg shadow-lg text-center"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Book className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Help Center</h3>
            <p className="text-gray-600 text-sm">Browse our knowledge base</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-lg shadow-lg"
        >
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I track my order?</AccordionTrigger>
              <AccordionContent>
                Once your order ships, you'll receive an email with a tracking number. 
                You can use this number to track your package on our website or directly 
                with the shipping carrier. If you haven't received your tracking information 
                within 24 hours of placing your order, please contact our support team.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>What is your warranty policy?</AccordionTrigger>
              <AccordionContent>
                All products come with the manufacturer's warranty. Most items are covered 
                for 1 year, but some products may have extended warranties. For warranty 
                claims, please contact our support team with your order number and details 
                about the issue. We'll help you process the warranty claim with the manufacturer.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Can I change or cancel my order?</AccordionTrigger>
              <AccordionContent>
                Orders can be modified or cancelled within 1 hour of placement. After that, 
                orders are processed and shipped quickly, making changes difficult. If you 
                need to make changes, please contact our support team immediately. For orders 
                already shipped, you'll need to follow our return process once received.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>Do you offer international shipping?</AccordionTrigger>
              <AccordionContent>
                Yes! We ship to over 100 countries worldwide. International shipping costs 
                and delivery times vary by location. Additional customs fees or import duties 
                may apply depending on your country. These fees are not included in our shipping 
                costs and are the responsibility of the customer.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
              <AccordionContent>
                We accept all major credit cards (Visa, Mastercard, American Express, Discover), 
                PayPal, Apple Pay, and Google Pay. All transactions are secured with industry-standard 
                encryption to protect your payment information.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>How do I return a product?</AccordionTrigger>
              <AccordionContent>
                We offer a 30-day return policy on most items. To initiate a return, contact 
                our customer service team with your order number. You'll receive a return 
                authorization and prepaid shipping label. Pack the item securely with all 
                original contents and ship it back. Refunds are processed within 5-7 business 
                days after we receive the item.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 bg-blue-50 border-2 border-blue-200 p-6 rounded-lg text-center"
        >
          <h3 className="font-bold text-lg mb-2">Still need help?</h3>
          <p className="text-gray-700 mb-4">
            Our support team is available Monday-Friday, 9am-6pm EST
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@techstore.com"
              className="text-blue-600 hover:underline font-medium"
            >
              support@techstore.com
            </a>
            <span className="hidden sm:inline text-gray-400">|</span>
            <a href="tel:+15551234567" className="text-blue-600 hover:underline font-medium">
              +1 (555) 123-4567
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
