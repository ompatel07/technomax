import { aboutHero } from '../../data/siteData'

export default function AboutHero() {
  return (
    <section className="bg-base pt-[140px] sm:pt-[168px] pb-16 sm:pb-24">
      <div className="container-px" data-reveal>
        <p className="eyebrow mb-8">{aboutHero.eyebrow}</p>
        <h1 className="font-heading font-bold uppercase text-[2.75rem] leading-[1.05] sm:text-7xl sm:leading-[1.03] lg:text-8xl lg:leading-[1.0] max-w-5xl">
          {aboutHero.headline[0]}
          <br />
          {aboutHero.headline[1]}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-orange to-brand-orangeLight">
            {aboutHero.headlineAccent}
          </span>
        </h1>
      </div>
    </section>
  )
}
