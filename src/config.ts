// Shared site-wide configuration
// WhatsApp contact: use the username link (wa.me/<username>) instead of a
// raw phone number so the admin's number is not exposed on the site.
export const WHATSAPP_USERNAME = 'wolangalan_apothecary';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_USERNAME}`;

// Helper to build a wa.me link with a pre-filled message
export const whatsappLinkWithText = (text: string) =>
  `https://wa.me/${WHATSAPP_USERNAME}?text=${encodeURIComponent(text)}`;
