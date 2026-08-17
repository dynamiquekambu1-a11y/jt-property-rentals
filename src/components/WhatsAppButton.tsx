import { buildWhatsAppLink } from '../lib/whatsapp'

export default function WhatsAppButton({ propertyTitle, suburb }: { propertyTitle?: string; suburb?: string }) {
  return (
    <a
      href={buildWhatsAppLink(propertyTitle, suburb)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 bg-brand-600 text-white font-bold text-sm px-5 py-3.5 rounded-full shadow-lg shadow-navy/30 flex items-center gap-2 hover:bg-brand-500 transition"
    >
      💬 WhatsApp JT
    </a>
  )
}
