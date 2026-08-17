import { stats } from '../data/siteData'

export default function Stats() {
  return (
    <section className="border-t-2 border-dashed border-brand-orange/60 bg-base-panel">
      <div className="container-px grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 py-12 sm:py-16">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            data-reveal
            data-reveal-delay={i * 80}
            className="reveal"
          >
            <div className="font-heading font-bold text-4xl sm:text-5xl text-brand-orange mb-1">
              {stat.value}
            </div>
            <div className="text-ink-muted text-xs sm:text-sm uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
