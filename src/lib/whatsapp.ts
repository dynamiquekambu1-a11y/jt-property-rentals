const WHATSAPP_NUMBER = import.meta.env.VITE_JT_WHATSAPP_NUMBER as string

/**
 * Builds a wa.me link with a pre-filled message.
 * Falls back to a generic message if no property context is given.
 */
export function buildWhatsAppLink(propertyTitle?: string, suburb?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  const message = propertyTitle
    ? `Hello JT Property Rentals, I am interested in the ${propertyTitle}${
        suburb ? ` in ${suburb}` : ''
      }. Please provide more information.`
    : `Hello JT Property Rentals, I would like more information about your available student accommodation in Pietermaritzburg.`
  return `${base}?text=${encodeURIComponent(message)}`
}
