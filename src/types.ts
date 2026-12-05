import { Timestamp } from 'firebase/firestore';

export interface WhatsAppMessage {
  to: string;
  message: string;
  orderId?: string;
  timestamp?: Timestamp;
  type?: 'order-placed' | 'order-confirmed' | 'order-shipped';
}

export interface Order {
  id: string;
  customerId: string;
  vendorId: string;
  items: Array<{
    productId: string;
    quantity: number;
    price: number;
    name: string;
  }>;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  customerPhone: string;
  customerName: string;
  customerEmail: string;
  vendorPhone: string;
  vendorName: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  trackingNumber?: string;
  expectedDelivery?: Timestamp;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Timestamp;
}

export interface Vendor {
  id: string;
  name: string;
  phone: string;
  email: string;
  createdAt: Timestamp;
}

export interface WhatsAppMessageRecord extends WhatsAppMessage {
  id: string;
  sentAt: Timestamp;
  status: 'pending' | 'sent' | 'failed';
  error?: string;
}

export interface NotificationSettings {
  orderPlaced: boolean;
  orderConfirmed: boolean;
  orderShipped: boolean;
  deliveryUpdate: boolean;
}

// Environment variables for WhatsApp configuration
declare global {
  interface ImportMeta {
    env: {
      VITE_WHATSAPP_API_URL: string;
      VITE_WHATSAPP_TOKEN: string;
      VITE_WHATSAPP_PHONE_ID: string;
    };
  }
}