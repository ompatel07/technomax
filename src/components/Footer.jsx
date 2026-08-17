import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Factory } from 'lucide-react'
import Logo from './Logo'
import { company, footerLinks } from '../data/siteData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-base border-t border-base-border pt-16 sm:pt-20 pb-8">
      <div className="container-px grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-14">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo variant="footer" className="mb-6" />
          <p className="text-ink-muted text-sm leading-relaxed max-w-xs">
            {footerLinks.description}
          </p>
        </div>

        <FooterColumn title="Company" links={footerLinks.company} />
        <FooterColumn title="Solutions" links={footerLinks.solutions} />

        <div>
          <h4 className="font-heading font-semibold uppercase text-sm tracking-[0.2em] text-white mb-6">
            Reach Us
          </h4>
          <div className="space-y-4 text-sm text-ink-muted">
            <div className="flex items-start gap-3">
              <Phone size={16} className="text-brand-orange shrink-0 mt-0.5" />
              <div>
                <a href={`tel:${company.phonePrimary.replace(/\s/g, '')}`} className="block hover:text-white transition-colors">
                  {company.phonePrimary}
                </a>
                <a href={`tel:${company.phoneSecondary.replace(/\s/g, '')}`} className="block hover:text-white transition-colors">
                  {company.phoneSecondary}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail size={16} className="text-brand-orange shrink-0 mt-0.5" />
              <a href={`mailto:${company.email}`} className="hover:text-white transition-colors break-all">
                {company.email}
              </a>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-brand-orange shrink-0 mt-0.5" />
              <div>
                <div className="text-brand-orange text-xs font-heading uppercase tracking-widest mb-1">Office</div>
                <p style={{ color: '#ffffff', opacity: 1, visibility: 'visible' }}>{company.office}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Factory size={16} className="text-brand-orange shrink-0 mt-0.5" />
              <div>
                <div className="text-brand-orange text-xs font-heading uppercase tracking-widest mb-1">Factory</div>
                <p style={{ color: '#ffffff', opacity: 1, visibility: 'visible' }}>{company.factory}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-px pt-8 border-t border-base-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-faint">
        <p className="uppercase tracking-wide">
          © {year} Techno Max Enterprise. All rights reserved.
        </p>
        <p className="flex items-center gap-2 uppercase tracking-wide">
          <span className="w-2 h-2 bg-brand-orange inline-block" />
          {footerLinks.bottomTagline}
        </p>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-heading font-semibold uppercase text-sm tracking-[0.2em] text-white mb-6">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.href} className="text-ink-muted text-sm hover:text-brand-orange transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
