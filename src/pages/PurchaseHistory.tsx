import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { whatsappLinkWithText } from '../config';
import { ShoppingBag, Calendar, CreditCard, MapPin, Phone, CheckCircle, Clock, Package } from 'lucide-react';

export interface Purchase {
  id: string;
  date: string;
  status: 'pending' | 'confirmed' | 'in-transit' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    imagePreview?: string;
  }>;
  total: number;
  paymentMethod: 'cash-on-delivery' | 'mobile-money' | 'bank-transfer';
  deliveryAddress: string;
  whatsappContact?: string;
}

// Steps shown in the progress tracker (order lifecycle)
const TRACKER_STEPS = [
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'in-transit', label: 'On Transit' },
  { key: 'delivered', label: 'Delivered' },
] as const;

// Map any stored status (incl. legacy values) onto a tracker step index
const statusToStep = (status: string): number => {
  switch (status) {
    case 'pending': return 0;
    case 'confirmed': return 1;
    case 'in-transit':
    case 'processing':
    case 'shipped': return 2;
    case 'delivered': return 3;
    case 'cancelled':
    default: return 0;
  }
};

export default function PurchaseHistory() {
  const { user } = useUser();
  const navigate = useNavigate();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load purchases from localStorage
    const loadPurchases = () => {
      if (!user?.email) {
        navigate('/login');
        return;
      }

      const storedPurchases = localStorage.getItem(`herbal_purchases_${user.email}`);
      if (storedPurchases) {
        setPurchases(JSON.parse(storedPurchases));
      }
      setLoading(false);
    };

    loadPurchases();

    // Re-check storage every few seconds so status changes made by the
    // vendor (confirm / on transit / delivered) appear without a refresh.
    const interval = setInterval(loadPurchases, 4000);
    return () => clearInterval(interval);
  }, [user, navigate]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'in-transit':
      case 'processing':
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-emerald-100 text-emerald-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      case 'in-transit':
      case 'shipped': return <Package className="w-4 h-4" />;
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'processing': return <Clock className="w-4 h-4" />;
      case 'pending': return <Calendar className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'in-transit':
      case 'shipped': return 'On Transit';
      case 'confirmed': return 'Confirmed';
      case 'pending': return 'Pending';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full animate-spin flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-6 h-6 text-emerald-600" />
            </div>
            <p className="text-slate-600">Loading purchase history...</p>
          </div>
        </div>
      </section>
    );
  }

  if (purchases.length === 0) {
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
              <ShoppingBag className="w-12 h-12 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              No Purchases Yet
            </h2>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              You haven't made any purchases yet. Browse our products and make your first order!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-colors"
            >
              Browse Products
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
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Your Purchase History
          </h2>
          <p className="text-lg text-slate-600">
            {purchases.length} {purchases.length === 1 ? 'purchase' : 'purchases'} found
          </p>
        </motion.div>

        <div className="space-y-6">
          {purchases.map((purchase, index) => (
            <motion.div
              key={purchase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Order #{purchase.id}</h3>
                  <p className="text-sm text-slate-500">{formatDate(purchase.date)}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(purchase.status)}`}>
                  {getStatusText(purchase.status)}
                </span>
              </div>

              {/* Order Progress Tracker */}
              {purchase.status !== 'cancelled' && (
                <div className="mb-6">
                  <div className="flex items-center">
                    {TRACKER_STEPS.map((step, i) => {
                      const currentStep = statusToStep(purchase.status);
                      const isReached = i <= currentStep;
                      const isCurrent = i === currentStep;
                      return (
                        <React.Fragment key={step.key}>
                          {i > 0 && (
                            <div className={`flex-1 h-1 rounded transition-colors duration-500 ${i <= currentStep ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                          )}
                          <div className="flex flex-col items-center gap-1">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                              isCurrent
                                ? 'bg-emerald-500 text-white ring-4 ring-emerald-100 scale-110'
                                : isReached
                                ? 'bg-emerald-500 text-white'
                                : 'bg-slate-200 text-slate-400'
                            }`}>
                              {isReached ? '✓' : i + 1}
                            </div>
                            <span className={`text-[10px] sm:text-xs font-medium whitespace-nowrap ${
                              isCurrent ? 'text-emerald-600' : isReached ? 'text-slate-600' : 'text-slate-400'
                            }`}>
                              {step.label}
                            </span>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Order Items */}
              <div className="space-y-3 mb-4">
                {purchase.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center overflow-hidden">
                      {item.imagePreview ? (
                        <img src={item.imagePreview} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <ShoppingBag className="w-6 h-6 text-emerald-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-800">{item.name}</h4>
                      <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-medium text-emerald-600">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="border-t border-slate-200 pt-4 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-slate-800">Total</span>
                  <span className="text-lg font-bold text-emerald-600">
                    {formatPrice(purchase.total)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-slate-500 mt-2">
                  <span>Payment Method: {purchase.paymentMethod.replace('-', ' ')}</span>
                  <span>Delivery: {purchase.deliveryAddress}</span>
                </div>
              </div>

              {/* Payment Instructions - shown once the order is confirmed,
                  and stays visible while it is on transit */}
              {(purchase.status === 'confirmed' || purchase.status === 'in-transit') && (
                <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <CreditCard className="w-5 h-5 text-emerald-600" />
                    <h4 className="font-bold text-emerald-800">Payment Instructions</h4>
                  </div>
                  <p className="text-sm text-slate-700 mb-3">
                    Your order has been confirmed! Please complete your payment using one of the methods below:
                  </p>
                  <ol className="space-y-2 text-sm text-slate-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-medium">1</span>
                      <span>Send payment of <strong>{formatPrice(purchase.total)}</strong> via M-Pesa — the paybill number is shared on WhatsApp (@wolangalan_apothecary) when your order is confirmed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-medium">2</span>
                      <span>Use your Order number <strong>#{purchase.id}</strong> as the account reference</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-medium">3</span>
                      <span>Send the confirmation message via WhatsApp to the admin</span>
                    </li>
                  </ol>
                  <a
                    href={whatsappLinkWithText(`Hello, I have completed payment for order #${purchase.id}. Here is my M-Pesa confirmation message...`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-full hover:bg-green-700 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Send Payment Confirmation via WhatsApp
                  </a>
                </div>
              )}

              {/* Contact Info */}
              {purchase.whatsappContact && (
                <div className="bg-green-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-slate-700">
                      Contact: <a
                        href={`https://wa.me/${purchase.whatsappContact.replace(/^\+/, '').replace(/^0/, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:underline"
                      >
                        {purchase.whatsappContact}
                      </a>
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-full hover:bg-emerald-600 hover:text-white transition-all"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}