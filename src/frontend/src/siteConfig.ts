// Site configuration - Update these values with your actual contact information

export const siteConfig = {
  // WhatsApp configuration
  // Format: Country code + number (e.g., 919876543210 for India)
  // TODO: Replace with actual WhatsApp business number
  whatsappNumber: '919876543210', // PLACEHOLDER - Update this!
  whatsappMessage: 'Hi! I would like to order a Fresh Bites 49 fruit salad box.',
  
  // Contact information
  // TODO: Replace with actual phone number
  phoneNumber: '+91 98765 43210', // PLACEHOLDER - Update this!
  phoneNumberRaw: '919876543210',
  
  // Social media
  // TODO: Replace with actual Instagram handle
  instagramHandle: 'freshbites49', // PLACEHOLDER - Update this!
  instagramUrl: 'https://instagram.com/freshbites49', // PLACEHOLDER - Update this!
  
  // Business information
  brandName: 'FRESH BITES 49',
  tagline: 'Healthy Taste at Just ₹49',
  description: 'Fresh, hygienic, and delicious fruit salad boxes made daily with high-quality fruits.',
  price: '₹49',
};

// Helper function to generate WhatsApp URL
export function getWhatsAppUrl(): string {
  const encodedMessage = encodeURIComponent(siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}

// Helper function to generate phone call URL
export function getPhoneUrl(): string {
  return `tel:${siteConfig.phoneNumberRaw}`;
}
