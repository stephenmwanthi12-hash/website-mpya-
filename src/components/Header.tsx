import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Leaf, LogOut, Package } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/products' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, logout } = useUser();

  // New logo image URL
  const logoUrl = 'https://i.pinimg.com/736x/70/81/79/708179432fc841342664ecef4c9523da.jpg';

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-emerald-100"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand - using Pinterest image as logo with arc text */}
          <Link to="/" className="flex items-center gap-3">
            <div className="relative">
              {/* Image in a circular container */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden border-2 border-emerald-200"
              >
                <img
                  src={logoUrl}
                  alt="Wolangalan Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to gradient icon if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </motion.div>

              {/* Arc text "Wolangalan" around the image */}
              <svg
                className="absolute top-0 left-0 w-12 h-12 rotate-[-10deg]"
                viewBox="0 0 100 100"
              >
                {/* Top arc */}
                <path
                  d="M10,50 A35,35 0 0,1 90,50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-emerald-600"
                />
                {/* Text positioned along the top arc */}
                <text
                  x="50%"
                  y="42%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="5"
                  fill="currentColor"
                  className="text-emerald-700 font-bold"
                  transform="rotate(-15, 50, 45)"
                >
                  WOLANGALAN
                </text>
              </svg>
            </div>
            {/* Glassy + spongy brand word */}
            <motion.span
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 280, damping: 9 }}
              className="relative inline-flex items-center px-3 py-1 rounded-full bg-white/50 backdrop-blur-md border border-white/70 shadow-[0_4px_12px_rgba(16,185,129,0.18),inset_0_1px_2px_rgba(255,255,255,0.9)]"
            >
              {/* Glass shine highlight */}
              <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/70 via-transparent to-emerald-100/40 pointer-events-none" />
              <span className="relative text-2xl font-extrabold tracking-wide bg-gradient-to-b from-emerald-300 via-emerald-500 to-teal-700 bg-clip-text text-transparent drop-shadow-[0_2px_2px_rgba(255,255,255,0.9)]">
                Wolangalan
              </span>
            </motion.span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, i) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors pomodoro ${
                    isActive ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-600'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="p-2 rounded-full hover:bg-emerald-100 transition-colors relative"
            >
              <ShoppingCart className="w-5 h-5 text-emerald-600" />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-emerald-600 rounded-full"
                >
                  {itemCount}
                </motion.span>
              )}
              <span className="sr-only">Cart</span>
            </Link>

            {/* User Menu / Auth Buttons */}
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/purchase-history"
                  className="p-2 rounded-full hover:bg-emerald-100 transition-colors"
                  title="My Purchases"
                >
                  <Package className="w-5 h-5 text-emerald-600" />
                  <span className="sr-only">My Purchases</span>
                </Link>
                <span className="text-sm text-slate-600 hidden sm:block">
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="p-2 rounded-full hover:bg-emerald-100 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5 text-emerald-600" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-full hover:from-emerald-700 hover:to-teal-600 transition-all"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu */}
            <motion.div className="md:hidden">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-full hover:bg-emerald-100 transition-colors"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Menu className="w-5 h-5 text-emerald-600" />
                )}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-emerald-100"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-slate-600 hover:text-emerald-600 transition-colors font-medium py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {/* User Section in Mobile Menu */}
              {user ? (
                <>
                  <div className="border-t border-slate-200 pt-2 mt-2">
                    <span className="text-slate-500 text-sm block mb-2">Signed in as</span>
                    <span className="text-slate-700 font-medium block mb-2">{user.name}</span>
                    <Link
                      to="/purchase-history"
                      className="text-slate-600 hover:text-emerald-600 transition-colors font-medium py-2 flex items-center gap-2"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Package className="w-4 h-4" />
                      My Purchases
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      className="text-emerald-600 hover:text-emerald-700 font-medium py-2"
                    >
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="border-t border-slate-200 pt-2 mt-2">
                    <Link
                      to="/login"
                      className="text-slate-600 hover:text-emerald-600 transition-colors font-medium py-2 block"
                      onClick={() => setMobileOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="text-emerald-600 hover:text-emerald-700 transition-colors font-medium py-2 block"
                      onClick={() => setMobileOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}