import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './pages/Hero';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import CheckoutSuccess from './pages/CheckoutSuccess';
import Login from './pages/Login';
import Register from './pages/Register';
import PurchaseHistory from './pages/PurchaseHistory';
import { CartProvider } from './contexts/CartContext';
import { UserProvider, useUser } from './contexts/UserContext';
import { AdminProvider, useAdmin } from './contexts/AdminContext';

// Admin Route Component - requires the separate admin session
function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdminAuthenticated } = useAdmin();
  return isAdminAuthenticated ? <>{children}</> : <Navigate to="/admin-login" replace />;
}

// Products Gate - products are only visible to customers with an account
function ProductsGate() {
  const { isAuthenticated } = useUser();

  if (isAuthenticated) {
    return <Products />;
  }

  return (
    <section className="py-24 bg-gradient-to-b from-emerald-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Members-Only Products
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Create an account to unlock our full range of medicinal herbs, place orders,
            and track your purchase history.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-teal-600 transition-all"
            >
              Create Account
            </Link>
            <Link
              to="/login"
              className="px-8 py-3 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-full hover:bg-emerald-600 hover:text-white transition-all"
            >
              Login
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Animated Page component for route transitions
function AnimatedPage() {
  const location = useLocation();

  // Public route layout - products gated behind account creation
  const publicPage = (
    <>
      <Header />
      <Hero />
      <ProductsGate />
      <About />
      <Contact />
      <Footer />
    </>
  );

  // Products-only page (for /products route)
  const productsPage = (
    <>
      <Header />
      <ProductsGate />
      <About />
      <Contact />
      <Footer />
    </>
  );

  // About-only page
  const aboutPage = (
    <>
      <Header />
      <Hero />
      <ProductsGate />
      <About />
      <Contact />
      <Footer />
    </>
  );

  // Contact-only page
  const contactPage = (
    <>
      <Header />
      <Hero />
      <ProductsGate />
      <Contact />
      <Footer />
    </>
  );

  // Admin page
  const adminPage = (
    <>
      <Header />
      <AdminDashboard />
      <Footer />
    </>
  );

  // Cart page
  const cartPage = (
    <>
      <Header />
      <Cart />
      <Footer />
    </>
  );

  // Checkout page
  const checkoutPage = (
    <>
      <Header />
      <Checkout />
      <Footer />
    </>
  );

  // Checkout Success page (standalone, no header/footer animation needed)
  const checkoutSuccessPage = (
    <>
      <Header />
      <CheckoutSuccess />
      <Footer />
    </>
  );

  // Login page
  const loginPage = (
    <>
      <Header />
      <Login />
      <Footer />
    </>
  );

  // Register page
  const registerPage = (
    <>
      <Header />
      <Register />
      <Footer />
    </>
  );

  // Purchase History page
  const purchaseHistoryPage = (
    <>
      <Header />
      <PurchaseHistory />
      <Footer />
    </>
  );

  // Admin Login page (standalone, dark theme)
  const adminLoginPage = (
    <AdminLogin />
  );

  let content;
  if (location.pathname === '/products') {
    content = productsPage;
  } else if (location.pathname === '/about') {
    content = aboutPage;
  } else if (location.pathname === '/contact') {
    content = contactPage;
  } else if (location.pathname.toLowerCase() === '/admin') {
    content = adminPage;
  } else if (location.pathname === '/cart') {
    content = cartPage;
  } else if (location.pathname === '/checkout') {
    content = checkoutPage;
  } else if (location.pathname === '/checkout-success') {
    content = checkoutSuccessPage;
  } else if (location.pathname === '/login') {
    content = loginPage;
  } else if (location.pathname === '/register') {
    content = registerPage;
  } else if (location.pathname === '/purchase-history') {
    content = purchaseHistoryPage;
  } else if (location.pathname.toLowerCase() === '/admin-login') {
    content = adminLoginPage;
  } else {
    content = publicPage;
  }

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {content}
    </motion.div>
  );
}

function App() {
  return (
    <CartProvider>
      <UserProvider>
        <div className="min-h-screen bg-gradient-to-t from-emerald-50 to-white">
          <BrowserRouter>
            <AdminProvider>
            <AnimatePresence mode="wait">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<AnimatedPage />} />
                <Route path="/products" element={<AnimatedPage />} />
                <Route path="/about" element={<AnimatedPage />} />
                <Route path="/contact" element={<AnimatedPage />} />
                <Route path="/cart" element={<AnimatedPage />} />
                <Route path="/checkout" element={<AnimatedPage />} />
                <Route path="/checkout-success" element={<AnimatedPage />} />
                <Route path="/login" element={<AnimatedPage />} />
                <Route path="/register" element={<AnimatedPage />} />
                <Route path="/purchase-history" element={<AnimatedPage />} />

                {/* Admin Routes - must use separate layout without public page elements */}
                <Route path="/admin-login" element={
                  <div className="min-h-screen bg-gradient-to-t from-slate-900 via-emerald-950 to-slate-900">
                    <AdminLogin />
                  </div>
                } />
                <Route path="/admin" element={
                  <AdminRoute>
                    <div className="min-h-screen bg-white">
                      <AdminDashboard />
                    </div>
                  </AdminRoute>
                } />
                <Route path="/admin/login" element={<Navigate to="/admin-login" replace />} />

                {/* Catch-all - redirect to home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
            </AdminProvider>
          </BrowserRouter>
        </div>
      </UserProvider>
    </CartProvider>
  );
}

export default App;