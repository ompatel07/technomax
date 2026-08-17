import { MapPin, Factory, Navigation } from 'lucide-react'
import { locationsSection } from '../../data/siteData'

const icons = { MapPin, Factory }

const mapUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

export default function OurLocations() {
  return (
    <section className="bg-base py-16 sm:py-24">
      <div className="container-px">
        <div className="max-w-3xl mb-12" data-reveal>
          <p className="eyebrow mb-5">{locationsSection.eyebrow}</p>
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.08] mb-5">
            {locationsSection.headline}
          </h2>
          <p className="text-ink-muted text-base sm:text-lg leading-relaxed max-w-2xl">
            {locationsSection.paragraph}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {locationsSection.cards.map((card, i) => {
            const Icon = icons[card.icon]
            return (
              <div
                key={card.title}
                data-reveal
                data-reveal-delay={i * 100}
                className={`reveal card-surface p-8 sm:p-10 transition-colors duration-300 ${
                  card.active ? 'border-brand-orange' : ''
                }`}
              >
                <div className="w-14 h-14 flex items-center justify-center bg-brand-orange/10 border border-brand-orange/40 mb-6">
                  <Icon size={24} className="text-brand-orange" strokeWidth={1.75} />
                </div>
                <p className="text-brand-orange text-xs font-heading font-semibold uppercase tracking-[0.25em] mb-2">
                  {card.label}
                </p>
                <h3 className="font-heading font-bold uppercase text-2xl sm:text-3xl mb-4">{card.title}</h3>
                <p style={{ color: '#ffffff', opacity: 1, visibility: 'visible' }} className="text-white text-sm sm:text-base leading-relaxed">{card.address}</p>
                <a
                  href={mapUrl(card.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 px-5 py-3 bg-brand-orange text-white font-heading font-semibold uppercase tracking-wide text-sm hover:bg-brand-orange/90 transition-colors"
                  aria-label={`Open ${card.title} location in Google Maps`}
                >
                  <Navigation size={17} strokeWidth={2} />
                  Get Directions
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
