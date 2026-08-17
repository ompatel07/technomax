import { BadgeCheck, FileText, Download } from 'lucide-react'

const certifications = ['NBC', 'NFPA', 'TAC', 'IS Standards']

const registrations = [
  {
    label: 'GST Registration',
    detail: 'GSTIN 24AAYFT8657J1Z5',
    file: '/certificates/gst-certificate.pdf',
  },
  {
    label: 'Udyam (MSME) Registration',
    detail: 'UDYAM-GJ-01-0632030',
    file: '/certificates/udyam-certificate.pdf',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="bg-base-panel py-16 sm:py-20 border-y border-base-border">
      <div className="container-px flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div data-reveal className="max-w-lg">
          <p className="eyebrow mb-4">Certifications</p>
          <h2 className="font-heading font-bold uppercase text-2xl sm:text-3xl leading-tight">
            Engineered to recognised fire safety standards.
          </h2>
        </div>

        <div className="flex flex-wrap gap-3" data-reveal data-reveal-delay="100">
          {certifications.map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-2 border border-base-border bg-base px-5 py-3 text-sm font-heading uppercase tracking-wide text-ink-muted hover:border-brand-orange/60 hover:text-white transition-colors"
            >
              <BadgeCheck size={16} className="text-brand-orange" />
              {cert}
            </span>
          ))}
        </div>
      </div>

      <div className="container-px mt-10 pt-10 border-t border-base-border">
        <div className="flex flex-col sm:flex-row gap-4" data-reveal data-reveal-delay="150">
          {registrations.map((reg) => (
            <a
              key={reg.label}
              href={reg.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border border-base-border bg-base px-5 py-4 flex-1 hover:border-brand-orange/60 transition-colors"
            >
              <div className="w-10 h-10 shrink-0 rounded-full bg-brand-orange/10 border border-brand-orange/40 flex items-center justify-center">
                <FileText size={18} className="text-brand-orange" />
              </div>
              <div className="min-w-0">
                <div className="font-heading font-bold uppercase text-sm text-white">{reg.label}</div>
                <div className="text-ink-faint text-xs tracking-wide truncate">{reg.detail}</div>
              </div>
              <Download size={16} className="ml-auto text-ink-faint group-hover:text-brand-orange transition-colors shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
