import { Link } from 'react-router-dom'
import { ArrowUpRight, Wind, Droplets } from 'lucide-react'
import { productsIntro, products, solutions } from '../data/siteData'

const iconMap = { Wind, Droplets }

// Home-page product cards mirror the first entries of the solutions catalogue,
// matched on `number`, so each card can deep-link to its own detail page.
const slugForNumber = (number) => solutions.find((s) => s.number === number)?.slug

function ProductCard({ product, index }) {
  const IconComp = product.kind === 'icon' ? iconMap[product.icon] : null
  const slug = slugForNumber(product.number)

  return (
    <div
      data-reveal
      data-reveal-delay={index * 90}
      className="reveal group card-surface overflow-hidden hover:border-brand-orange/60 transition-colors duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-base-panel">
        <span className="absolute top-4 left-4 z-10 bg-brand-orange text-white text-xs font-heading font-bold px-2.5 py-1">
          {product.number}
        </span>

        {product.kind === 'photo' ? (
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
          decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-base-card to-base-panel">
            <div className="w-24 h-24 rounded-full bg-brand-orange/10 border border-brand-orange/40 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
              <IconComp size={44} strokeWidth={1.5} className="text-brand-orange" />
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 sm:p-7">
        <h3 className="font-heading font-bold uppercase text-lg sm:text-xl mb-3">
          {product.title}
        </h3>
        <p className="text-ink-muted text-sm leading-relaxed mb-5 line-clamp-3">
          {product.description}
        </p>
        <Link
          to={slug ? `/products/${slug}` : '/products'}
          className="inline-flex items-center gap-1.5 text-brand-orange text-xs font-heading font-semibold uppercase tracking-wider hover:text-brand-orangeLight transition-colors"
        >
          Learn More
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  )
}

export default function Products() {
  return (
    <section id="products" className="bg-base py-20 sm:py-28">
      <div className="container-px">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 sm:mb-16" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow mb-5">{productsIntro.eyebrow}</p>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl leading-[1.08] mb-5">
              {productsIntro.headline}
            </h2>
            <p className="text-ink-muted text-base sm:text-lg leading-relaxed max-w-xl">
              {productsIntro.paragraph}
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-brand-orange font-heading font-semibold uppercase tracking-wider text-sm hover:text-brand-orangeLight transition-colors shrink-0"
          >
            {productsIntro.viewAll}
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => (
            <ProductCard key={product.number} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
