import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ShoppingCart, MapPin, CreditCard } from 'lucide-react';

export default function Checkout() {
  const adminWhatsApp = '254706687489'; // Admin's WhatsApp number (E.164 format without + for URL)
  const whatsappLink = `https://wa.me/${adminWhatsApp}`;

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Complete Your Order
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            To proceed with your order, please contact the admin directly via WhatsApp to confirm payment and delivery details.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* WhatsApp Order Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <div className="bg-green-50 rounded-2xl p-8 mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                Contact Admin via WhatsApp
              </h3>
              <p className="text-slate-600 mb-6">
                Your order will be processed once payment is confirmed
              </p>
              <a
                href={`https://wa.me/${adminWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-white font-semibold rounded-full shadow-lg hover:bg-green-700 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Contact Admin: +254 706 687 489
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="bg-slate-50 rounded-lg p-4">
                <Phone className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-700">WhatsApp</p>
                <p className="text-xs text-slate-500">+254 706 687 489</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <CreditCard className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-700">Payment</p>
                <p className="text-xs text-slate-500">Cash on Delivery / Mobile Money</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <MapPin className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-700">Delivery</p>
                <p className="text-xs text-slate-500">5-7 Business Days</p>
              </div>
            </div>
          </motion.div>

          {/* Payment Method Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 mb-8"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-4">Available Payment Methods</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-800">Cash on Delivery</p>
                  <p className="text-sm text-slate-500">Pay when your order arrives</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-800">Mobile Money</p>
                  <p className="text-sm text-slate-500">Contact admin for M-Pesa details</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-slate-800 mb-4">How It Works</h3>
            <ol className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-medium">1</span>
                <span>Click the WhatsApp button above to contact the admin</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-medium">2</span>
                <span>Provide your order details and delivery address</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-medium">3</span>
                <span>Receive confirmation and payment instructions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-medium">4</span>
                <span>Pay upon delivery or as instructed</span>
              </li>
            </ol>
          </motion.div>

          {/* Back to Cart */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-8"
          >
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-full hover:bg-emerald-600 hover:text-white transition-all"
            >
              <ShoppingCart className="w-4 h-4" />
              Back to Cart
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}