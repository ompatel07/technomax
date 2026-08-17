import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center pt-28 pb-20">
      <div className="container-px text-center max-w-2xl">
        <p className="eyebrow mb-5">404 — Page Not Found</p>
        <h1 className="font-heading font-bold uppercase text-5xl sm:text-7xl leading-none mb-6">
          We can’t find that page.
        </h1>
        <p className="text-ink-muted text-base sm:text-lg leading-relaxed mb-9">
          The page may have moved or the address may be incorrect. Use one of the options below to continue.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn-primary">
            <Home size={16} /> Back to Home
          </Link>
          <Link to="/products" className="btn-outline">
            <ArrowLeft size={16} /> View Solutions
          </Link>
        </div>
      </div>
    </section>
  )
}
