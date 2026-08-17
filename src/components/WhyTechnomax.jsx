import { ShieldCheck, Wrench, Award, Users } from 'lucide-react'
import { whyTechnomax, whyCards } from '../data/siteData'

const icons = { ShieldCheck, Wrench, Award, Users }

export default function WhyTechnomax() {
  return (
    <section id="about" className="bg-base py-20 sm:py-28">
      <div className="container-px">
        <div className="max-w-3xl mb-14 sm:mb-16" data-reveal>
          <p className="eyebrow mb-5">{whyTechnomax.eyebrow}</p>
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.08] mb-5">
            {whyTechnomax.headline}
          </h2>
          <p className="text-ink-muted text-base sm:text-lg leading-relaxed max-w-2xl">
            {whyTechnomax.paragraph}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyCards.map((card, i) => {
            const Icon = icons[card.icon]
            return (
              <div
                key={card.title}
                data-reveal
                data-reveal-delay={i * 100}
                className="reveal group card-surface p-8 hover:border-brand-orange/60 transition-colors duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-brand-orange/10 border border-brand-orange/40 mb-6 group-hover:bg-brand-orange/20 transition-colors duration-300">
                  <Icon size={26} className="text-brand-orange" strokeWidth={1.75} />
                </div>
                <h3 className="font-heading font-semibold uppercase text-lg mb-3">
                  {card.title}
                </h3>
                <p className="text-ink-muted text-sm leading-relaxed">{card.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
