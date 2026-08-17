import { useState } from 'react'
import { MessageCircle, Phone, Plus, X } from 'lucide-react'
import { company } from '../data/siteData'

export default function FloatingButtons() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-8 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="flex flex-col items-end gap-3">
          <a
            href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent('Hello Technomax Enterprise, I\'d like to enquire about your fire & safety solutions.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:brightness-110 text-white font-heading font-semibold text-sm px-5 py-3.5 shadow-lg shadow-black/40 transition-all"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>

          <a
            href={`tel:${company.phonePrimary.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeLight text-white font-heading font-semibold text-sm px-5 py-3.5 shadow-lg shadow-black/40 transition-all"
          >
            <Phone size={18} />
            Call Now
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close quick contact menu' : 'Open quick contact menu'}
        aria-expanded={open}
        className="w-12 h-12 flex items-center justify-center bg-base-card border border-brand-orange text-brand-orange transition-transform duration-200 hover:scale-105"
      >
        {open ? <X size={22} /> : <Plus size={22} />}
      </button>
    </div>
  )
}
