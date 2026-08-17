import { chairman } from '../data/siteData'

export default function ChairmanMessage() {
  return (
    <section className="bg-base py-20 sm:py-28">
      <div className="container-px grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative w-full max-w-xs sm:max-w-sm mx-auto lg:mx-0 aspect-[4/5] overflow-hidden" data-reveal>
          <img
            src={chairman.image}
            alt={`${chairman.name}, ${chairman.title} of Techno Max Enterprise`}
            loading="lazy"
          decoding="async"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base/40 to-transparent" />
        </div>

        <div data-reveal data-reveal-delay="120">
          <p className="eyebrow mb-6">{chairman.eyebrow}</p>
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.1] mb-7">
            {chairman.headline}
          </h2>
          <p className="text-ink-muted text-base leading-relaxed mb-8">{chairman.paragraph}</p>

          <div className="flex items-center gap-4 border-l-2 border-brand-orange pl-5">
            <div>
              <div className="font-heading font-bold uppercase text-lg">{chairman.name}</div>
              <div className="text-brand-orange text-xs font-heading uppercase tracking-[0.2em]">
                {chairman.title}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
