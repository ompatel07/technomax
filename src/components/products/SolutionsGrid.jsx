import { Link } from 'react-router-dom'
import { catalogueIntro, solutions } from '../../data/siteData'

export default function SolutionsGrid() {
  return (
    <section className="bg-base pb-20 sm:pb-28">
      <div className="container-px">
        <div className="mb-12 sm:mb-14" data-reveal>
          <p className="eyebrow mb-5">{catalogueIntro.eyebrow}</p>
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.08]">
            {catalogueIntro.headline}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((solution, i) => (
            <Link
              key={solution.slug}
              to={`/products/${solution.slug}`}
              data-reveal
              data-reveal-delay={(i % 3) * 90}
              className="reveal group card-surface overflow-hidden block"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-base-panel">
                <img
                  src={solution.image}
                  alt={solution.title}
                  loading="lazy"
          decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative bg-base-card px-6 py-6">
                <p className="text-ink-faint text-xs font-heading tracking-wider mb-2">{solution.number}</p>
                <h3 className="font-heading font-bold uppercase text-lg sm:text-xl text-white group-hover:text-brand-orange transition-colors duration-200">
                  {solution.title}
                </h3>
                <span className="absolute left-0 bottom-0 h-[3px] w-0 bg-brand-orange transition-all duration-300 group-hover:w-full" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
