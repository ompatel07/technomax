import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { solutions } from '../../data/siteData'

export default function SolutionDetail({ solution }) {
  return (
    <section className="bg-base pt-[76px] sm:pt-[84px]">
      <div className="grid lg:grid-cols-[340px_1fr]">
        {/* Sidebar */}
        <aside className="bg-base border-r border-base-border lg:min-h-[calc(100vh-84px)]">
          <div className="container-px lg:px-10 py-10">
            <p className="text-brand-orange text-xs font-heading font-semibold uppercase tracking-[0.25em] mb-6">
              Solutions
            </p>
            <nav className="flex flex-col">
              {solutions.map((s) => {
                const active = s.slug === solution.slug
                return (
                  <Link
                    key={s.slug}
                    to={`/products/${s.slug}`}
                    className={`flex items-center justify-between gap-4 py-4 border-b border-base-border transition-colors ${
                      active ? 'text-brand-orange' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-xs font-heading text-ink-faint">{s.number}</span>
                      <span
                        className="solution-detail-text font-heading font-semibold uppercase text-sm sm:text-base tracking-wide text-white opacity-100"
                        style={{ color: active ? '#f2660f' : '#ffffff', opacity: 1, visibility: 'visible' }}
                      >
                        {s.title}
                      </span>
                    </span>
                    <ArrowRight size={16} className="shrink-0" />
                  </Link>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="container-px lg:pl-12 lg:pr-16 py-10 sm:py-14">
          <div className="relative aspect-[16/9] overflow-hidden mb-10" data-reveal>
            <img
              src={solution.image}
              alt={solution.detailTitle}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <div data-reveal data-reveal-delay="100">
            <p className="text-brand-orange text-xs font-heading font-semibold uppercase tracking-[0.25em] mb-4">
              Solution {solution.number}
            </p>
            <h1 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.08] mb-8 max-w-3xl">
              {solution.detailTitle}
            </h1>
            <p className="text-ink-muted text-base leading-relaxed max-w-2xl mb-10">{solution.description}</p>

            <p className="text-ink-faint text-xs font-heading uppercase tracking-[0.25em] mb-5">Key Components</p>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4 mb-12 max-w-2xl">
              {solution.keyComponents.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check size={16} className="text-brand-orange shrink-0" />
                  <span
                    className="solution-detail-text text-white text-sm sm:text-base opacity-100"
                    style={{ color: '#ffffff', opacity: 1, visibility: 'visible' }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link to="/#contact" className="btn-primary">
              Request a Quote
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
