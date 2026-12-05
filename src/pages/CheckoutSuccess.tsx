import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, Truck } from 'lucide-react';

export default function CheckoutSuccess() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-emerald-600" />
          </div>

          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            Order Confirmed!
          </h1>

          <p className="text-lg text-slate-600 mb-8">
            Thank you for your purchase! Your order has been successfully processed.
          </p>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-4">What's Next?</h2>
            <div className="grid md:grid-cols-3 gap-4 text-left">
              <div className="flex items-start gap-3">
                <Package className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-slate-800">Order Processing</h3>
                  <p className="text-sm text-slate-500">We'll process your order within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-slate-800">Shipping</h3>
                  <p className="text-sm text-slate-500">Estimated delivery: 5-7 business days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-slate-800">Confirmation</h3>
                  <p className="text-sm text-slate-500">You'll receive an email with tracking info</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Link
              to="/products"
              className="px-8 py-3 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              to="/cart"
              className="px-8 py-3 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-full hover:bg-emerald-600 hover:text-white transition-all"
            >
              View Cart
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}