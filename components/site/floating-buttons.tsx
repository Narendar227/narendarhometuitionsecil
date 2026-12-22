import { WHATSAPP_URL } from './site-data'
import { WhatsAppIcon } from './whatsapp-icon'

export function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-all duration-200 hover:scale-105 hover:bg-[#20BD5A] hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:size-14"
      >
        <WhatsAppIcon className="size-7 sm:size-8" />
      </a>
    </div>
  )
}
