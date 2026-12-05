import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart, CartItem } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';
import { ShoppingCart as ShoppingCartIcon, Trash2, ArrowLeft, CheckCircle, MessageCircle, Phone, CreditCard, MapPin } from 'lucide-react';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal, itemCount, recordPurchase } = useCart();
  const { user, isAuthenticated } = useUser();
  const navigate = useNavigate();

  const handleQuantityChange = (item: CartItem, value: string) => {
    const quantity = parseInt(value, 10);
    if (!isNaN(quantity) && quantity > 0) {
      updateQuantity(item.id, quantity);
    }
  };

  const handleDecrement = (item: CartItem) => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrement = (item: CartItem) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    // An order must belong to an account so it shows in admin + purchase history
    if (!isAuthenticated || !user) {
      navigate('/login');
      return;
    }
    // Record the order as pending - admin confirms it from the dashboard
    recordPurchase(user, 'cash-on-delivery', 'Standard Delivery');
    // Then open WhatsApp with the full order details
    const adminWhatsApp = '254706687489'; // E.164 format for wa.me
    const orderDetails = encodeURIComponent(
      `Hello, I have placed order on the website:\n\n` +
      cartItems.map(item => `- ${item.name} (Qty: ${item.quantity}) - $${item.price * item.quantity}`).join('\n') +
      `\n\nTotal: $${cartTotal.toFixed(2)}\n` +
      `Name: ${user.name}\nEmail: ${user.email}\n` +
      `Delivery address will be provided after confirmation.`
    );
    window.open(`https://wa.me/${adminWhatsApp}?text=${orderDetails}`, '_blank');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (cartItems.length === 0) {
    return (
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCartIcon className="w-12 h-12 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Your Cart is Empty
            </h2>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              Browse our products and add items to your cart to get started.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Your Shopping Cart
          </h2>
          <p className="text-lg text-slate-600">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 flex items-center gap-4"
                >
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center overflow-hidden">
                    {item.imagePreview ? (
                      <img src={item.imagePreview} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <ShoppingCartIcon className="w-6 h-6 text-emerald-600" />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-800">{item.name}</h3>
                    <p className="text-sm text-slate-500">{item.category}</p>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDecrement(item)}
                          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-slate-700">{item.quantity}</span>
                        <button
                          onClick={() => handleIncrement(item)}
                          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-lg font-bold text-emerald-600">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 rounded-full hover:bg-red-100 text-red-600 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                    <span className="sr-only">Remove item</span>
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-end mt-4">
              <button
                onClick={clearCart}
                className="px-4 py-2 text-sm text-red-600 hover:text-red-700 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </motion.div>

          {/* Cart Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-medium text-slate-800">{formatPrice(cartTotal)}</span>
                </div>
                <div className="border-t border-slate-300 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-slate-800">Total</span>
                    <span className="text-lg font-bold text-emerald-600">{formatPrice(cartTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Place Order button - records the order, then opens WhatsApp */}
              <button
                onClick={handleCheckout}
                className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-teal-600 transition-all mb-4"
              >
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Place Order</span>
                </div>
                <div className="text-xs text-emerald-100 mt-1">
                  Total: {formatPrice(cartTotal)}
                </div>
              </button>

              {/* WhatsApp follow-up for questions (guests see a login prompt) */}
              {isAuthenticated ? (
                <a
                  href={`https://wa.me/254706687489`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-full text-center hover:bg-green-700 transition-all mb-4"
                >
                  <div className="flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    <span>Contact Admin via WhatsApp</span>
                  </div>
                  <div className="text-xs text-green-100 mt-1">
                    +254 706 687 489
                  </div>
                </a>
              ) : (
                <Link
                  to="/login"
                  className="block w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-full text-center hover:bg-green-700 transition-all mb-4"
                >
                  <div className="flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    <span>Login to Place Order</span>
                  </div>
                  <div className="text-xs text-green-100 mt-1">
                    Orders are tied to your account
                  </div>
                </Link>
              )}

              <Link
                to="/products"
                className="block text-center text-emerald-600 hover:underline text-sm mt-4"
              >
                ← Continue Shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}