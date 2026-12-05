// Firebase Functions for WhatsApp Order Notifications
// Deploy with: firebase deploy --only functions
// Set environment variables with: firebase functions:config:set whatsapp.token="YOUR_TOKEN" whatsapp.phone_id="YOUR_PHONE_ID"

const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

const db = admin.firestore();

// WhatsApp API configuration - these should be set in Firebase Functions config
const WHATSAPP_TOKEN = functions.config().whatsapp?.token || process.env.WHATSAPP_TOKEN;
const WHATSAPP_PHONE_ID = functions.config().whatsapp?.phone_id || process.env.WHATSAPP_PHONE_ID;

// Send WhatsApp message via Meta Cloud API
async function sendWhatsAppMessage(to, message, template = null) {
  const url = `https://graph.facebook.com/v19.0/${WHATSAPP_PHONE_ID}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    to: to,
    text: { body: message }
  };

  // Fallback to template if provided
  if (template) {
    payload.template = {
      name: template,
      language: { code: 'en' },
      components: []
    };
    delete payload.text;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}

// Webhook endpoint for WhatsApp messages (when user messages the business)
exports.handleWhatsAppWebhook = functions.https.onRequest(async (req, res) => {
  const body = req.body;

  if (body.object) {
    res.status(200).send('EVENT_RECEIVED');
  } else {
    res.status(404).send('Not found');
  }
});

// Send order confirmation messages
exports.sendOrderPlacedNotification = functions.firestore
  .document('orders/{orderId}')
  .onWrite(async (change, context) => {
    const orderId = context.params.orderId;
    const before = change.before.data();
    const after = change.after.data();

    // Check if order status changed to 'pending' (awaiting approval)
    if (!before || (before.status !== 'pending' && after.status === 'pending')) {
      // Get order data
      const order = after;

      // Notify customer
      if (order.customerPhone) {
        const customerMessage = `Your order #${orderId} has been placed and is awaiting approval.`;
        await sendWhatsAppMessage(order.customerPhone, customerMessage);
      }

      // Notify vendor
      if (order.vendorPhone) {
        const vendorMessage = `New order #${orderId} requires your attention. Please review.`;
        await sendWhatsAppMessage(order.vendorPhone, vendorMessage);
      }
    }

    // Check if order status changed to 'confirmed'
    if (before && before.status !== 'confirmed' && after.status === 'confirmed') {
      const order = after;

      if (order.customerPhone) {
        const customerMessage = `Your order #${orderId} has been confirmed and is awaiting transit.`;
        await sendWhatsAppMessage(order.customerPhone, customerMessage);
      }
    }

    // Check if order status changed to 'shipped'
    if (before && before.status !== 'shipped' && after.status === 'shipped') {
      const order = after;

      if (order.customerPhone) {
        const customerMessage = `Your order #${orderId} is now on transit. Expected delivery in 30 minutes - 3 hours.`;
        await sendWhatsAppMessage(order.customerPhone, customerMessage);
      }
    }

    return null;
  });

// Manual trigger for testing
exports.sendTestMessage = functions.https.onCall(async (data, context) => {
  const { phone, message } = data;

  if (!phone || !message) {
    throw new functions.https.HttpsError('invalid-argument', 'Phone and message required');
  }

  try {
    const result = await sendWhatsAppMessage(phone, message);
    return { success: true, result };
  } catch (error) {
    throw new functions.https.HttpsError('internal', error.message);
  }
});

// Get order status helper
exports.getOrderStatus = functions.https.onCall(async (data, context) => {
  const { orderId } = data;

  if (!orderId) {
    throw new functions.https.HttpsError('invalid-argument', 'Order ID required');
  }

  try {
    const orderDoc = await db.collection('orders').doc(orderId).get();

    if (!orderDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'Order not found');
    }

    return { success: true, order: orderDoc.data() };
  } catch (error) {
    throw new functions.https.HttpsError('internal', error.message);
  }
});