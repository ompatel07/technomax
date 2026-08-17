import { Quote } from 'lucide-react'
import { chairmanCard, chairmanMessage2 } from '../../data/siteData'

export default function ChairmanSection() {
  return (
    <section className="bg-base py-16 sm:py-24">
      <div className="container-px grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Left: chairman card */}
        <div
          data-reveal
          className="relative card-surface p-8 sm:p-10"
        >
          <Quote size={40} className="absolute top-8 right-8 text-brand-orange/40" strokeWidth={1.5} />

          <p className="text-brand-orange text-xs font-heading font-semibold uppercase tracking-[0.25em] mb-3">
            {chairmanCard.eyebrow}
          </p>
          <h2 className="font-heading font-bold uppercase text-3xl mb-6">{chairmanCard.name}</h2>

          <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-brand-orange/60 mb-6">
            <img
              src={chairmanCard.image}
              alt={`${chairmanCard.name}, ${chairmanCard.role} of Technomax Enterprise`}
              loading="lazy"
          decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <p className="text-ink-muted text-sm leading-relaxed mb-8 max-w-xs">{chairmanCard.blurb}</p>

          <div className="h-px bg-base-border mb-6" />

          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-ink-faint text-xs font-heading uppercase tracking-[0.2em] mb-1">Role</div>
              <div className="font-heading font-semibold uppercase text-sm">{chairmanCard.role}</div>
            </div>
            <div>
              <div className="text-ink-faint text-xs font-heading uppercase tracking-[0.2em] mb-1">Based</div>
              <div className="font-heading font-semibold uppercase text-sm">{chairmanCard.based}</div>
            </div>
          </div>
        </div>

        {/* Right: message */}
        <div data-reveal data-reveal-delay="120">
          <p className="eyebrow mb-6">{chairmanMessage2.eyebrow}</p>
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.1] mb-8">
            {chairmanMessage2.headline}
          </h2>
          {chairmanMessage2.paragraphs.map((p, i) => (
            <p key={i} className="text-ink-muted text-base leading-relaxed mb-6 last:mb-0">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
