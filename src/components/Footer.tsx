import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8"
        >
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-2xl font-bold gradient-text">Wolangalan</span>
            </div>
            <p className="text-emerald-200 text-sm">
              Premium medicinal herbs for wellness and healing.
            </p>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-emerald-200 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-emerald-200 hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="text-emerald-200 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-emerald-200 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/products" className="text-emerald-200 hover:text-white transition-colors">Adaptogens</Link></li>
              <li><Link to="/products" className="text-emerald-200 hover:text-white transition-colors">Digestive Herbs</Link></li>
              <li><Link to="/products" className="text-emerald-200 hover:text-white transition-colors">Immune Support</Link></li>
              <li><Link to="/products" className="text-emerald-200 hover:text-white transition-colors">Calming Herbs</Link></li>
              <li><Link to="/products" className="text-emerald-200 hover:text-white transition-colors">Feeling High, Relaxing</Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-emerald-200">
                <MapPin className="w-4 h-4" />
                <span>Nairobi, Kenya</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-200">
                <Mail className="w-4 h-4" />
                <span>wolangalan@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-200">
                <Phone className="w-4 h-4" />
                <span>@wolangalan_apothecary</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-emerald-700 text-center text-emerald-400 text-sm"
        >
          <p>&copy; {new Date().getFullYear()} Wolangalan Apothecary. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}