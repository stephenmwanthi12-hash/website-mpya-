/**
 * Netlify Function: sendWhatsAppMessage
 * Sends WhatsApp messages via Meta WhatsApp Business API
 *
 * Required environment variables (set in Netlify dashboard):
 * - VITE_WHATSAPP_TOKEN: WhatsApp Business API token
 * - VITE_WHATSAPP_PHONE_ID: Phone number ID from Meta Business Manager
 * - WHATSAPP_API_URL: https://graph.facebook.com/v19.0/<PHONE_ID>/messages
 */

interface WhatsAppMessage {
  to: string; // Phone number in E.164 format: 254706687489
  message: string;
  orderId?: string;
  type?: 'order-placed' | 'order-confirmed' | 'order-shipped';
}

interface Response {
  success: boolean;
  message_id?: string;
  error?: string;
}

export async function handler(event: any, context: any): Promise<Response> {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return { success: false, error: 'Method not allowed' };
  }

  const body = JSON.parse(event.body || '{}') as WhatsAppMessage;
  const { to, message, orderId, type } = body;

  if (!to || !message) {
    return { success: false, error: 'Missing required fields: to, message' };
  }

  const token = process.env.VITE_WHATSAPP_TOKEN || process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.VITE_WHATSAPP_PHONE_ID || process.env.WHATSAPP_PHONE_ID;

  if (!token || !phoneId) {
    console.error('WhatsApp credentials not configured in environment');
    return { success: false, error: 'Server misconfiguration' };
  }

  // Format phone number to E.164 if needed
  const formatPhone = (phone: string): string => {
    // If starts with '254', assume valid E.164
    if (phone.startsWith('254')) return phone;
    // If starts with '07', convert to 254
    if (phone.startsWith('07')) return '254' + phone.slice(1);
    return phone;
  };

  const formattedPhone = formatPhone(to);

  const apiUrl = `https://graph.facebook.com/v19.0/${phoneId}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    to: formattedPhone,
    type: 'text',
    text: { body: message },
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (response.ok && result.messages) {
      console.log(`WhatsApp message sent: order=${orderId}, type=${type}, to=${formattedPhone}`);
      return {
        success: true,
        message_id: result.messages?.[0]?.id,
      };
    } else {
      console.error('WhatsApp API error:', result);
      return {
        success: false,
        error: result.error?.message || 'Failed to send message',
      };
    }
  } catch (error) {
    console.error('WhatsApp send error:', error);
    return {
      success: false,
      error: String(error),
    };
  }
}