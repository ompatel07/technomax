import { productsHero } from '../../data/siteData'

export default function ProductsHero() {
  return (
    <section className="bg-base pt-[140px] sm:pt-[168px] pb-16 sm:pb-24">
      <div className="container-px max-w-3xl" data-reveal>
        <p className="eyebrow mb-8">{productsHero.eyebrow}</p>
        <h1 className="font-heading font-bold uppercase text-[2.5rem] leading-[1.05] sm:text-6xl sm:leading-[1.05] lg:text-7xl lg:leading-[1.02] mb-6">
          {productsHero.headline}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-orange to-brand-orangeLight">
            {productsHero.headlineAccent}
          </span>
        </h1>
        <p className="text-ink-muted text-base sm:text-lg leading-relaxed max-w-2xl">{productsHero.paragraph}</p>
      </div>
    </section>
  )
}
