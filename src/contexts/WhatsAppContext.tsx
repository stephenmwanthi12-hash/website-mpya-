import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { collection, query, where, onSnapshot, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase'; // Firebase Firestore instance
import { WhatsAppMessage } from '../types';

interface WhatsAppContextType {
  sendMessage: (message: WhatsAppMessage) => Promise<void>;
  sendOrderNotification: (orderId: string, status: string, customerPhone: string, vendorPhone: string) => Promise<void>;
  isEnabled: boolean;
  lastSent: Date | null;
}

const WhatsAppContext = createContext<WhatsAppContextType | undefined>(undefined);

export function useWhatsApp() {
  const context = useContext(WhatsAppContext);
  if (!context) {
    throw new Error('useWhatsApp must be used within a WhatsAppProvider');
  }
  return context;
}

interface WhatsAppProviderProps {
  children: ReactNode;
}

export function WhatsAppProvider({ children }: WhatsAppProviderProps) {
  const [isEnabled, setIsEnabled] = useState(true);
  const [lastSent, setLastSent] = useState<Date | null>(null);

  // Send WhatsApp message via Firebase Function
  const sendMessage = async (message: WhatsAppMessage) => {
    if (!isEnabled) return;

    try {
      const response = await fetch('/functions/sendWhatsAppMessage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
      });

      if (response.ok) {
        setLastSent(new Date());
      }
    } catch (error) {
      console.error('Failed to send WhatsApp message:', error);
    }
  };

  // Send order-specific notifications
  const sendOrderNotification = async (
    orderId: string,
    status: string,
    customerPhone: string,
    vendorPhone: string
  ) => {
    let message = '';
    let recipient = '';

    switch (status) {
      case 'pending':
        message = `Your order #${orderId} has been placed and is awaiting approval.`;
        recipient = customerPhone;
        // Also notify vendor
        if (vendorPhone) {
          await sendMessage({
            to: vendorPhone,
            message: `New order #${orderId} requires your attention. Please review.`,
          });
        }
        break;

      case 'confirmed':
        message = `Your order #${orderId} has been confirmed and is awaiting transit.`;
        recipient = customerPhone;
        break;

      case 'shipped':
        message = `Your order #${orderId} is now on transit. Expected delivery in 30 minutes - 3 hours.`;
        recipient = customerPhone;
        break;

      default:
        return;
    }

    if (recipient) {
      await sendMessage({
        to: recipient,
        message,
        orderId,
        timestamp: serverTimestamp(),
      });
    }
  };

  // Monitor orders collection for status changes
  useEffect(() => {
    if (!db) return;

    const ordersRef = collection(db, 'orders');
    const q = query(ordersRef, orderBy('updatedAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        const order = change.doc.data();
        const orderId = change.doc.id;
        const previousStatus = change.oldMetadata?.hasPendingWrites ? null : (change.oldDoc?.data() as any)?.status;

        // Handle status transitions
        if (change.type === 'modified' && previousStatus && order.status !== previousStatus) {
          sendOrderNotification(
            orderId,
            order.status,
            order.customerPhone,
            order.vendorPhone
          );
        }
      });
    });

    return () => unsubscribe();
  }, [db]);

  return (
    <WhatsAppContext.Provider value={{ sendMessage, sendOrderNotification, isEnabled, lastSent }}>
      {children}
    </WhatsAppContext.Provider>
  );
}