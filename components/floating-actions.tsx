import { WHATSAPP } from '@/lib/site'
import { WhatsAppIcon } from '@/components/site/whatsapp-icon'

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-50 md:bottom-8 md:right-6">
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  )
}
