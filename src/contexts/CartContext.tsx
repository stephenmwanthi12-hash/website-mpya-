import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from './UserContext';

export interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imagePreview?: string | null;
  quantity: number;
}

export interface PurchaseRecord {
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

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
  recordPurchase: (user: User, paymentMethod: 'cash-on-delivery' | 'mobile-money' | 'bank-transfer', deliveryAddress: string, whatsappContact?: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'herbal_cart_items';

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (storedCart) {
      try {
        const parsed = JSON.parse(storedCart);
        setCartItems(parsed);
      } catch {
        setCartItems([]);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const recordPurchase = (
    user: User,
    paymentMethod: 'cash-on-delivery' | 'mobile-money' | 'bank-transfer',
    deliveryAddress: string,
    whatsappContact?: string
  ) => {
    const purchasesKey = `herbal_purchases_${user.email}`;
    const newPurchase: PurchaseRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: 'pending',
      items: cartItems.map(item => ({
        id: item.id.toString(),
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        imagePreview: item.imagePreview || undefined,
      })),
      total: cartTotal,
      paymentMethod,
      deliveryAddress,
      whatsappContact,
    };

    setCartItems(prev => {
      const existingPurchases = localStorage.getItem(purchasesKey);
      const purchases: PurchaseRecord[] = existingPurchases
        ? JSON.parse(existingPurchases)
        : [];
      localStorage.setItem(purchasesKey, JSON.stringify([newPurchase, ...purchases]));
      return [];
    });
  };

  const value: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    itemCount,
    recordPurchase,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}