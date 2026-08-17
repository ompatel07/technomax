import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Mail, PhoneCall } from 'lucide-react'
import { hero, company } from '../data/siteData'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center pt-[96px] sm:pt-[110px] pb-16 overflow-hidden"
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <img
          src={hero.backgroundImage}
          alt="Sparks flying from industrial metalwork, representing fire risk in industrial environments"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/85 to-base/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-base/60" />
      </div>

      <div className="relative container-px w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-end">
          <div className="max-w-3xl hero-content">
            <p className="eyebrow mb-6 hero-item hero-eyebrow">{hero.eyebrow}</p>

            <h1 className="hero-item hero-heading font-heading font-bold uppercase text-[2.5rem] leading-[1.05] sm:text-6xl sm:leading-[1.05] lg:text-7xl lg:leading-[1.02] mb-6">
              {hero.headline[0]}
              <br />
              {hero.headline[1]}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-orange to-brand-orangeLight">
                {hero.headlineAccent}
              </span>
            </h1>

            <p className="hero-item hero-description text-ink-muted text-base sm:text-lg leading-relaxed max-w-xl mb-9">
              {hero.paragraph}
            </p>

            <div className="hero-item hero-cta flex flex-wrap gap-4 mb-10">
              <Link to="/#contact" className="btn-primary">
                {hero.primaryCta}
                <ArrowRight size={16} />
              </Link>
              <Link to="/#products" className="btn-outline">
                {hero.secondaryCta}
              </Link>
            </div>

            <div className="hero-item hero-phone flex items-center gap-2 text-white/90">
              <Phone size={18} className="text-brand-orange" />
              <span className="font-heading text-lg">{company.phonePrimary}</span>
              <span className="text-ink-faint">/</span>
              <span className="font-heading text-lg">{company.phoneSecondary}</span>
            </div>
          </div>

          {/* Emergency line card */}
          <div className="w-full lg:w-[340px] border-l-2 border-brand-orange bg-base/70 backdrop-blur-sm p-7 hero-side-card">
            <p className="text-brand-orange text-xs font-heading font-semibold uppercase tracking-[0.25em] mb-3">
              {hero.emergencyLabel}
            </p>
            <a
              href={`tel:${company.phonePrimary.replace(/\s/g, '')}`}
              className="block font-heading font-bold text-3xl sm:text-4xl mb-5 hover:text-brand-orange transition-colors"
            >
              {company.phonePrimary}
            </a>
            <div className="h-px bg-base-border mb-5" />
            <div className="space-y-3 text-sm text-ink-muted">
              <div className="flex items-center gap-2">
                <PhoneCall size={15} className="text-brand-orange shrink-0" />
                <span>{company.phoneSecondary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-brand-orange shrink-0" />
                <span className="break-all">{company.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
