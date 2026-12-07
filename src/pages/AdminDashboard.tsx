import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../contexts/AdminContext';
import { whatsappLinkWithText, WHATSAPP_LINK } from '../config';
import { Camera, Save, MessageCircle } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  status: 'active' | 'inactive' | 'draft';
  is_featured: boolean;
  stock_quantity: number;
  stock_unit: string;
  image?: string;
  image_preview?: string;
  benefits?: string[];
  ingredients?: string;
  usage?: string;
  created_at: string;
}

interface Order {
  id: string;
  date: string;
  customerEmail: string;
  customerName?: string;
  customerPhone?: string;
  status: 'pending' | 'confirmed' | 'in-transit' | 'shipped' | 'delivered' | 'cancelled';
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  paymentMethod: string;
  deliveryAddress: string;
}

// Order lifecycle: pending -> confirmed -> in-transit -> delivered
const ORDER_STATUS_LABELS: Record<string, string> = {
  'pending': 'PENDING',
  'confirmed': 'CONFIRMED',
  'in-transit': 'ON TRANSIT',
  'shipped': 'ON TRANSIT',
  'delivered': 'DELIVERED',
  'cancelled': 'CANCELLED',
};

const ORDER_STATUS_BADGES: Record<string, string> = {
  'pending': 'bg-yellow-100 text-yellow-800',
  'confirmed': 'bg-green-100 text-green-800',
  'in-transit': 'bg-blue-100 text-blue-800',
  'shipped': 'bg-blue-100 text-blue-800',
  'delivered': 'bg-emerald-100 text-emerald-800',
  'cancelled': 'bg-red-100 text-red-800',
};

// Simple notification logger (localStorage based)
const NOTIFICATION_LOG_KEY = 'wolangalan_notification_log';

interface NotificationLog {
  id: string;
  orderId: string;
  type: 'order-placed' | 'order-confirmed' | 'order-approved';
  timestamp: string;
  message: string;
  customerEmail?: string;
  customerPhone?: string;
}

const initialProducts: Product[] = [
  { id: 1, name: 'Ashwagandha Root Powder', category: 'Adaptogens', price: 24.99, status: 'active', is_featured: false, stock_quantity: 500, stock_unit: 'grams', description: 'Adaptogenic herb for stress reduction and energy balance', image_preview: '/images/ashwagandha.jpg', benefits: ['Reduces stress and anxiety', 'Promotes better sleep quality'], created_at: '2024-01-15' },
  { id: 2, name: 'Dandelion Root Extract', category: 'Digestive Herbs', price: 19.99, status: 'active', is_featured: true, stock_quantity: 250, stock_unit: 'grams', description: 'Natural liver support and digestive health blend', image_preview: '/images/dandelion.jpg', benefits: ['Supports liver function', 'Aids digestion'], created_at: '2024-01-20' },
  { id: 3, name: 'Elderberry Immune Blend', category: 'Immune Support', price: 22.99, status: 'active', is_featured: true, stock_quantity: 1, stock_unit: 'kg', description: 'Vitamin C rich formula for seasonal immune support', image_preview: '/images/elderberry.jpg', benefits: ['Boosts immune system', 'High in vitamin C'], created_at: '2024-02-01' },
  { id: 4, name: 'Chamomile Calming Tea', category: 'Calming Herbs', price: 16.99, status: 'active', is_featured: false, stock_quantity: 50, stock_unit: 'bags', description: 'Relaxing herbal tea for restful sleep and stress relief', image_preview: '/images/chamomile.jpg', benefits: ['Promotes relaxation', 'Supports restful sleep'], created_at: '2024-02-10' },
  { id: 5, name: 'Milk Thistle Seeds', category: 'Digestive Herbs', price: 21.99, status: 'active', is_featured: false, stock_quantity: 300, stock_unit: 'grams', description: 'Premium liver and bile duct support formula', benefits: ['Supports liver detox', 'Rich in antioxidants'], created_at: '2024-02-15' },
  { id: 6, name: 'Valerian Root Extract', category: 'Calming Herbs', price: 23.99, status: 'active', is_featured: false, stock_quantity: 200, stock_unit: 'grams', description: 'Traditional herb for improved sleep quality', benefits: ['Improves sleep quality', 'Calms the nervous system'], created_at: '2024-02-20' },
  { id: 7, name: 'Kava Root Powder', category: 'Feeling High, Relaxing', price: 28.99, status: 'active', is_featured: false, stock_quantity: 150, stock_unit: 'grams', description: 'Traditional relaxation herb for ceremonial and social settings', benefits: ['Promotes relaxation', 'Eases social anxiety'], created_at: '2024-02-25' },
  { id: 8, name: 'Ashwagandha Root Powder - Premium', category: 'Adaptogens', price: 0.77, status: 'active', is_featured: true, stock_quantity: 100, stock_unit: 'grams', description: 'Premium grade Ashwagandha Root Powder - adaptogenic herb for stress reduction and energy balance', image: '/images/ashwagandha-premium.jpg', image_preview: '/images/ashwagandha-premium.jpg', benefits: ['Premium quality', 'Stress reduction', 'Better sleep quality'], created_at: '2024-02-25' },
];

const stockUnits = ['grams', 'kilograms', 'pieces', 'bags', 'jars', 'ml', 'liters'];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { adminLogout } = useAdmin();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  React.useEffect(() => {
    // Product version for cache invalidation
    const PRODUCT_VERSION = '2026-12-07-01';

    // Load products from localStorage or use initial products
    const storedProducts = localStorage.getItem('herbal_products');
    const storedVersion = localStorage.getItem('product_version');
    const useDefaults = storedVersion !== PRODUCT_VERSION;

    if (storedProducts && !useDefaults) {
      try {
        const parsed = JSON.parse(storedProducts);
        if (Array.isArray(parsed)) {
          // Sanitize every product so missing/corrupt fields from older
          // versions of the site can never crash the dashboard render.
          const migrated = parsed
            .filter((p: any) => p && typeof p === 'object')
            .map((p: any, idx: number) => ({
              ...p,
              id: typeof p.id === 'number' ? p.id : idx + 1,
              name: typeof p.name === 'string' ? p.name : 'Unnamed Product',
              category: typeof p.category === 'string' ? p.category : 'Uncategorized',
              description: typeof p.description === 'string' ? p.description : '',
              price: typeof p.price === 'number' && !isNaN(p.price) ? p.price : 0,
              status: ['active', 'inactive', 'draft'].includes(p.status) ? p.status : 'draft',
              is_featured: !!p.is_featured,
              stock_quantity: typeof p.stock_quantity === 'number' && !isNaN(p.stock_quantity) ? p.stock_quantity : 0,
              stock_unit: p.stock_unit || 'grams',
              created_at: p.created_at || new Date().toISOString().split('T')[0],
            }));
          setProducts(migrated);
        } else {
          setProducts(initialProducts);
          localStorage.setItem('herbal_products', JSON.stringify(initialProducts));
          localStorage.setItem('product_version', PRODUCT_VERSION);
        }
      } catch {
        setProducts(initialProducts);
        localStorage.setItem('herbal_products', JSON.stringify(initialProducts));
        localStorage.setItem('product_version', PRODUCT_VERSION);
      }
    } else {
      setProducts(initialProducts);
      localStorage.setItem('herbal_products', JSON.stringify(initialProducts));
    }

    // Load orders from localStorage across all user purchase keys
    loadAllOrders();
  }, []);

  const loadAllOrders = () => {
    const loadedOrders: Order[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('herbal_purchases_')) {
        const customerEmail = key.replace('herbal_purchases_', '');
        try {
          const userPurchases = JSON.parse(localStorage.getItem(key) || '[]');
          userPurchases.forEach((p: any) => {
            loadedOrders.push({
              id: p.id,
              date: p.date,
              customerEmail: customerEmail,
              status: p.status || 'pending',
              items: p.items || [],
              total: p.total || 0,
              paymentMethod: p.paymentMethod || 'cash-on-delivery',
              deliveryAddress: p.deliveryAddress || 'Standard Delivery'
            });
          });
        } catch {
          // ignore parse errors
        }
      }
    }
    setOrders(loadedOrders);
  };

  // Log notification for audit
  const logNotification = (type: 'order-placed' | 'order-confirmed' | 'order-approved', orderId: string, customerEmail?: string, customerPhone?: string) => {
    const logEntry: NotificationLog = {
      id: Date.now().toString(),
      orderId,
      type,
      timestamp: new Date().toISOString(),
      message: `Order ${type} notified for ${orderId}`,
      customerEmail,
      customerPhone,
    };
    const existing = JSON.parse(localStorage.getItem(NOTIFICATION_LOG_KEY) || '[]');
    localStorage.setItem(NOTIFICATION_LOG_KEY, JSON.stringify([logEntry, ...existing]));
  };

  // Advance an order to a specific status (pending -> confirmed -> in-transit -> delivered)
  const handleUpdateOrderStatus = async (orderId: string, customerEmail: string, newStatus: Order['status'], customerPhone?: string) => {
    const purchasesKey = `herbal_purchases_${customerEmail}`;
    const stored = localStorage.getItem(purchasesKey);
    if (stored) {
      try {
        let userPurchases = JSON.parse(stored);
        userPurchases = userPurchases.map((p: any) => {
          if (p.id === orderId) {
            const updated = { ...p, status: newStatus };
            // Auto-send customer notification on status change
            if (newStatus === 'confirmed' && customerPhone) {
              const customerMsg = `Hello! Your order #${orderId} has been confirmed. Please complete payment via M-Pesa to continue.`;
              window.open(whatsappLinkWithText(customerMsg), '_blank');
              logNotification('order-confirmed', orderId, customerEmail, customerPhone);
            }
            if (newStatus === 'in-transit') {
              const customerMsg = `Great news! Your order #${orderId} is now on transit and will arrive soon.`;
              window.open(whatsappLinkWithText(customerMsg), '_blank');
              logNotification('order-approved', orderId, customerEmail, customerPhone);
            }
            return updated;
          }
          return p;
        });
        localStorage.setItem(purchasesKey, JSON.stringify(userPurchases));
        loadAllOrders();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProduct = () => {
    setEditingProduct({
      id: -1,
      name: '',
      category: '',
      description: '',
      price: 0,
      status: 'draft',
      is_featured: false,
      stock_quantity: 0,
      stock_unit: 'grams',
      benefits: [],
      ingredients: '',
      usage: '',
      created_at: new Date().toISOString().split('T')[0],
      image: '',
      image_preview: null,
    });
    setShowModal(true);
  };

  const isNewProduct = (product: Product | null): boolean => {
    return product !== null && product.id === -1;
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  // Two-click delete: first click arms the button, second click deletes.
  // (window.confirm is avoided - browsers suppress it after "prevent more
  // dialogs", which made delete silently do nothing.)
  const handleDeleteClick = (id: number) => {
    if (confirmDeleteId === id) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      setConfirmDeleteId(null);
      try {
        localStorage.setItem('herbal_products', JSON.stringify(updated));
      } catch {
        alert('Could not save the change - browser storage is full. Try resetting the catalog.');
      }
    } else {
      setConfirmDeleteId(id);
      window.setTimeout(() => {
        setConfirmDeleteId((current) => (current === id ? null : current));
      }, 3000);
    }
  };

  // Re-seed storage with the built-in 7-product catalog (clears bad/old data)
  const handleResetCatalog = () => {
    if (confirmReset) {
      try {
        localStorage.setItem('herbal_products', JSON.stringify(initialProducts));
        setProducts(initialProducts);
      } catch {
        alert('Could not reset the catalog - browser storage error.');
      }
      setConfirmReset(false);
    } else {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 3000);
    }
  };

  const handleSaveProduct = (updatedProduct: Product) => {
    try {
      let updatedList: Product[];
      if (updatedProduct.id !== -1) {
        updatedList = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
      } else {
        const newId = products.length > 0
          ? Math.max(...products.map(p => p.id)) + 1
          : 1;
        updatedList = [...products, { ...updatedProduct, id: newId }];
      }
      const saveList = updatedList.map(p => ({
        ...p,
        image_preview: p.image_preview || p.image || p.imagePreview || '',
        imagePreview: p.imagePreview || p.image || p.image_preview || ''
      }));
      const serialized = JSON.stringify(saveList);
      // Persist first - if storage is full this throws and the modal stays open
      localStorage.setItem('herbal_products', serialized);
      setProducts(updatedList);
      setShowModal(false);
    } catch {
      // QuotaExceededError etc. - usually a photo too large for storage
      alert(
        'Could not save the product. Your browser storage is full - try choosing a smaller image or removing old products.'
      );
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Products Management ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Customer Orders ({orders.length})
          </button>
          <button
            onClick={() => { adminLogout(); navigate('/admin-login'); }}
            className="px-6 py-3 rounded-full font-semibold bg-rose-50 text-rose-600 hover:bg-rose-100 transition-all ml-auto"
          >
            ⎋ Admin Logout
          </button>
        </div>

        {activeTab === 'products' ? (
          <>
            {/* Stats Overview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-4 gap-6 mb-8"
            >
              <StatCard title="Total Products" value={products.length} icon="📦" />
              <StatCard title="Active Products" value={products.filter(p => p.status === 'active').length} icon="✅" />
              <StatCard title="Featured Products" value={products.filter(p => p.is_featured).length} icon="⭐" />
              <StatCard title="Draft Products" value={products.filter(p => p.status === 'draft').length} icon="📝" />
            </motion.div>

            {/* Products Table */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl overflow-hidden"
            >
              <div className="p-6 border-b border-emerald-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <h2 className="text-2xl font-bold text-slate-800">Products Management</h2>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none min-w-0 flex-1 sm:flex-none"
                    />
                    <button
                      onClick={handleResetCatalog}
                      className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                        confirmReset
                          ? 'bg-red-600 text-white hover:bg-red-700'
                          : 'border border-slate-300 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {confirmReset ? 'Click again to confirm reset' : '↺ Reset Catalog'}
                    </button>
                    <button
                      onClick={handleAddProduct}
                      className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-teal-600 transition-all"
                    >
                      + Add New Product
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white border-b border-emerald-200">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-slate-700">Product</th>
                      <th className="px-4 py-3 text-left font-medium text-slate-700">Category</th>
                      <th className="px-4 py-3 text-right font-medium text-slate-700">Price</th>
                      <th className="px-4 py-3 text-center font-medium text-slate-700">Stock</th>
                      <th className="px-4 py-3 text-center font-medium text-slate-700">Status</th>
                      <th className="px-4 py-3 text-right w-24"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <motion.tr
                        key={product.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b border-emerald-100 hover:bg-white/50 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div className="font-medium text-slate-800">{product.name}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-slate-600">{product.category}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="font-medium text-slate-800">${Number(product.price || 0).toFixed(2)}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={product.stock_quantity > 50 ? 'text-emerald-600' : product.stock_quantity > 0 ? 'text-amber-500' : 'text-red-500'}>
                            {product.stock_quantity} {product.stock_unit}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`status-badge ${product.status === 'active' ? 'status-active' : product.status === 'draft' ? 'status-draft' : 'status-inactive'}`}>
                            {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="p-2 rounded-full hover:bg-emerald-100 text-emerald-600 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5l-5-5z"/>
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteClick(product.id)}
                            className={`p-2 rounded-full transition-colors ml-1 ${
                              confirmDeleteId === product.id
                                ? 'bg-red-600 text-white font-bold'
                                : 'hover:bg-red-100 text-red-600'
                            }`}
                            title={confirmDeleteId === product.id ? 'Click again to confirm' : 'Delete product'}
                          >
                            {confirmDeleteId === product.id ? (
                              <span className="text-[10px] font-bold px-1">SURE?</span>
                            ) : (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                              </svg>
                            )}
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </>
        ) : (
          /* Orders Management Tab */
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl overflow-hidden p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Customer Orders</h2>
              <button
                onClick={loadAllOrders}
                className="px-4 py-2 bg-emerald-600 text-white rounded-full text-sm hover:bg-emerald-700 transition-colors"
              >
                Refresh Orders
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                <p className="text-slate-500">No customer orders found yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-slate-800">Order #{order.id}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          ORDER_STATUS_BADGES[order.status] || 'bg-slate-100 text-slate-800'
                        }`}>
                          {ORDER_STATUS_LABELS[order.status] || order.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-1">Customer: <span className="font-medium">{order.customerEmail}</span></p>
                      <p className="text-sm text-slate-600 mb-2">Date: {new Date(order.date).toLocaleString()}</p>
                      <div className="space-y-1 bg-slate-50 p-3 rounded-lg">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="text-sm text-slate-700 flex justify-between">
                            <span>{item.name} (Qty: {item.quantity})</span>
                            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 text-sm font-bold text-emerald-600">
                        Total: ${order.total.toFixed(2)}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 w-full md:w-auto">
                      {order.status === 'pending' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, order.customerEmail, 'confirmed', order.customerPhone)}
                          className="px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all text-center shadow-md"
                        >
                          ✓ Confirm Order
                        </button>
                      )}
                      {order.status === 'confirmed' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, order.customerEmail, 'in-transit', order.customerPhone)}
                          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all text-center shadow-md"
                        >
                          🚚 Mark as On Transit
                        </button>
                      )}
                      {order.status === 'in-transit' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, order.customerEmail, 'delivered', order.customerPhone)}
                          className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all text-center shadow-md"
                        >
                          📦 Mark as Delivered
                        </button>
                      )}
                      {order.status === 'delivered' && (
                        <div className="px-6 py-3 bg-emerald-50 text-emerald-700 font-semibold rounded-full text-center border border-emerald-200">
                          ✓ Delivered
                        </div>
                      )}
                      {order.status === 'cancelled' && (
                        <div className="px-6 py-3 bg-red-50 text-red-700 font-semibold rounded-full text-center border border-red-200">
                          Cancelled
                        </div>
                      )}
                      <a
                        href={whatsappLinkWithText(`Hello, regarding your order #${order.id}, your payment instructions are ready...`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2 bg-slate-100 text-slate-700 font-medium rounded-full hover:bg-slate-200 transition-all text-center text-sm"
                      >
                        Contact via WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {showModal && editingProduct && (
            <ProductModal
              product={editingProduct}
              onClose={() => setShowModal(false)}
              onSave={handleSaveProduct}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function StatCard({ title, value, icon }: { title: string; value: number; icon: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-slate-800">{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </motion.div>
  );
}

function ProductModal({ product, onClose, onSave }: {
  product: Product;
  onClose: () => void;
  onSave: (product: Product) => void;
}) {
  const [formData, setFormData] = useState({ ...product });
  const [imagePreview, setImagePreview] = useState<string | null>(product.image_preview || product.image || null);
  const [isUploading, setIsUploading] = useState(false);

  const isNewProduct = (p: Product): boolean => p.id === -1;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
      }
      setIsUploading(true);
      const reader = new FileReader();
      reader.onload = (event) => {
        const originalUrl = event.target?.result as string;
        // Downscale via canvas before storing - full-size photos base64-encoded
        // blow past the browser storage quota and make saving fail silently.
        const img = new Image();
        img.onload = () => {
          try {
            const MAX_DIM = 800;
            let width = img.width;
            let height = img.height;
            if (width > MAX_DIM || height > MAX_DIM) {
              const scale = Math.min(MAX_DIM / width, MAX_DIM / height);
              width = Math.round(width * scale);
              height = Math.round(height * scale);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('canvas unavailable');
            ctx.drawImage(img, 0, 0, width, height);
            const imageUrl = canvas.toDataURL('image/jpeg', 0.8);
            setImagePreview(imageUrl);
            setFormData(prev => ({ ...prev, image_preview: imageUrl }));
          } catch {
            // Canvas not available - keep the original image
            setImagePreview(originalUrl);
            setFormData(prev => ({ ...prev, image_preview: originalUrl }));
          }
          setIsUploading(false);
        };
        img.onerror = () => {
          setImagePreview(originalUrl);
          setFormData(prev => ({ ...prev, image_preview: originalUrl }));
          setIsUploading(false);
        };
        img.src = originalUrl;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // onSave closes the modal itself when the save succeeds; if saving fails
    // it keeps the modal open (with an alert) so nothing typed is lost.
    onSave(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    let finalValue: string | number | boolean = value;

    if (type === 'number') {
      finalValue = parseFloat(value) || 0;
    } else if (type === 'checkbox') {
      finalValue = (e.target as HTMLInputElement).checked;
    }

    setFormData(prev => ({ ...prev, [name]: finalValue }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-xl font-bold text-slate-800">
            {isNewProduct(product) ? 'Add New Product' : 'Edit Product'}
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Product Image</label>
            <div className="flex items-center gap-4">
              {imagePreview && (
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center overflow-hidden">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
              {!imagePreview && (
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Camera className="w-8 h-8 text-emerald-600" />
                </div>
              )}
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="px-4 py-2 border border-slate-300 rounded-full text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  disabled={isUploading}
                />
                {isUploading && <p className="text-xs text-slate-500 mt-1">Processing image...</p>}
                <p className="text-xs text-slate-400 mt-1">PNG, JPG, WEBP up to 5MB</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="e.g., Ashwagandha Root Powder"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="">Select Category</option>
                <option value="Adaptogens">Adaptogens</option>
                <option value="Digestive Herbs">Digestive Herbs</option>
                <option value="Immune Support">Immune Support</option>
                <option value="Calming Herbs">Calming Herbs</option>
                <option value="Liver Support">Liver Support</option>
                <option value="Feeling High, Relaxing">Feeling High, Relaxing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Stock Unit</label>
              <select
                name="stock_unit"
                value={formData.stock_unit}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="">Select Unit</option>
                {stockUnits.map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Stock Quantity</label>
              <input
                type="number"
                min="0"
                name="stock_quantity"
                value={formData.stock_quantity}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
              placeholder="Brief product description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.is_featured}
              onChange={handleInputChange}
              className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
              name="is_featured"
            />
            <label className="text-sm text-slate-700">Feature this product</label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-teal-600 transition-all shadow-md hover:shadow-lg"
            >
              <Save className="w-4 h-4" />
              Save Product
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-slate-300 rounded-full text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}