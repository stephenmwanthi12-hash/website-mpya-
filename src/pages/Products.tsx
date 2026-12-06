import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image?: string;
  imagePreview?: string;
  priceNumber?: number;
}

const defaultProducts: Product[] = [
  { id: 1, name: 'Ashwagandha Root Powder', description: 'Adaptogenic herb for stress reduction and energy balance', price: '$24.99', category: 'Adaptogens', priceNumber: 24.99, image_preview: '/images/ashwagandha.jpg' },
  { id: 2, name: 'Dandelion Root Extract', description: 'Natural liver support and digestive health blend', price: '$19.99', category: 'Digestive Herbs', priceNumber: 19.99 },
  { id: 3, name: 'Elderberry Immune Blend', description: 'Vitamin C rich formula for seasonal immune support', price: '$22.99', category: 'Immune Support', priceNumber: 22.99 },
  { id: 4, name: 'Chamomile Calming Tea', description: 'Relaxing herbal tea for restful sleep and stress relief', price: '$16.99', category: 'Calming Herbs', priceNumber: 16.99 },
  { id: 5, name: 'Milk Thistle Seeds', description: 'Premium liver and bile duct support formula', price: '$21.99', category: 'Digestive Herbs', priceNumber: 21.99 },
  { id: 6, name: 'Valerian Root Extract', description: 'Traditional herb for improved sleep quality', price: '$23.99', category: 'Calming Herbs', priceNumber: 23.99 },
  { id: 7, name: 'Kava Root Powder', description: 'Traditional relaxation herb for ceremonial and social settings', price: '$28.99', category: 'Feeling High, Relaxing', priceNumber: 28.99 },
  { id: 8, name: 'Ashwagandha Root Powder - Premium', description: 'Premium grade Ashwagandha Root Powder - adaptogenic herb for stress reduction and energy balance', price: '$0.77', category: 'Adaptogens', priceNumber: 0.77, image: 'https://i.pinimg.com/736x/bc/02/2f/bc022fd2116ca8c5f7035b569f8db37f.jpg', imagePreview: 'https://i.pinimg.com/736x/bc/02/2f/bc022fd2116ca8c5f7035b569f8db37f.jpg', image_preview: 'https://i.pinimg.com/736x/bc/02/2f/bc022fd2116ca8c5f7035b569f8db37f.jpg' },
];

// Current product version - increment to force refresh from defaults
const PRODUCT_VERSION = '1.0.1';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    // The admin dashboard is the single source of truth: show exactly what it
    // has saved, so added products appear and deleted products disappear.
    const loadProducts = () => {
      // Check if stored data matches current version
      const storedVersion = localStorage.getItem('product_version');
      const useDefaults = storedVersion !== PRODUCT_VERSION;

      const storedProducts = localStorage.getItem('herbal_products');
      if (storedProducts && !useDefaults) {
        try {
          const parsed = JSON.parse(storedProducts);
          if (Array.isArray(parsed)) {
            const loaded: Product[] = parsed
              .filter((p: any) => p && typeof p === 'object' && p.name)
              .map((p: any, idx: number) => ({
                id: typeof p.id === 'number' ? p.id : idx + 1,
                name: String(p.name ?? ''),
                description: String(p.description ?? ''),
                price: `$${Number(p.price ?? 0).toFixed(2)}`,
                category: String(p.category ?? ''),
                imagePreview: p.imagePreview || p.image_preview || p.image || undefined,
                priceNumber: Number(p.price ?? 0),
              }));
            setProducts(loaded);
            return;
          }
        } catch {
          // corrupt storage - fall through to defaults
        }
      }
      // Use defaults and update localStorage
      setProducts(defaultProducts);
      localStorage.setItem('herbal_products', JSON.stringify(defaultProducts));
      localStorage.setItem('product_version', PRODUCT_VERSION);
    };

    loadProducts();
    // Re-check periodically so admin changes show up without a page reload
    const interval = setInterval(loadProducts, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.priceNumber || 0,
      category: product.category,
      imagePreview: product.imagePreview
    });
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Carefully curated medicinal herbs for traditional healing and modern wellness.
          </p>
        </motion.div>

        {/* Smaller grid: 1 column on mobile, 2 on tablet, 3 on desktop */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              {/* Product Image */}
              <div className="aspect-[1/1] bg-emerald-50 flex items-center justify-center overflow-hidden relative">
                {product.imagePreview ? (
                  <img
                    src={product.imagePreview}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to green placeholder if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="text-center p-4 flex flex-col items-center justify-center h-full">
                            <div class="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center mb-2">
                              <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6h18M3 12h18M3 18h18"/>
                              </svg>
                            </div>
                            <span class="text-xs text-slate-500">${product.category}</span>
                          </div>
                        `;
                      }
                    }}
                  />
                ) : (
                  <div className="text-center p-4 flex flex-col items-center justify-center h-full">
                    <div className="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center mb-2">
                      <svg
                        className="w-6 h-6 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 6h18M3 12h18M3 18h18"
                        />
                      </svg>
                    </div>
                    <span className="text-xs text-slate-500">{product.category}</span>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-800 mb-1">{product.name}</h3>
                <p className="text-xs text-slate-500 mb-2 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-emerald-600">
                    {product.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="px-3 py-1 bg-emerald-600 text-white text-xs rounded-full hover:bg-emerald-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <button className="px-6 py-2 border-2 border-emerald-600 text-emerald-600 font-medium rounded-full hover:bg-emerald-600 hover:text-white transition-all duration-300">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
}