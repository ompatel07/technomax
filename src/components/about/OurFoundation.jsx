import { Target, Eye, HeartHandshake } from 'lucide-react'
import { foundation } from '../../data/siteData'

const icons = { Target, Eye, HeartHandshake }

export default function OurFoundation() {
  return (
    <section className="bg-base py-16 sm:py-24">
      <div className="container-px">
        <div className="max-w-3xl mb-14 sm:mb-16" data-reveal>
          <p className="eyebrow mb-5">{foundation.eyebrow}</p>
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.08]">
            {foundation.headline}
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {foundation.cards.map((card, i) => {
            const Icon = icons[card.icon]
            return (
              <div
                key={card.title}
                data-reveal
                data-reveal-delay={i * 100}
                className={`reveal card-surface p-8 transition-colors duration-300 ${
                  card.active ? 'border-brand-orange' : 'hover:border-brand-orange/60'
                }`}
              >
                <div className="w-14 h-14 flex items-center justify-center bg-brand-orange/10 border border-brand-orange/40 mb-6">
                  <Icon size={26} className="text-brand-orange" strokeWidth={1.75} />
                </div>
                <h3 className="font-heading font-bold uppercase text-xl mb-3">{card.title}</h3>
                <p className="text-ink-muted text-sm leading-relaxed">{card.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
