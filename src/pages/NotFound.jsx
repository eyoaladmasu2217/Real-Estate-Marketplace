import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="section bg-sand-50">
      <div className="container-x">
        <div className="mx-auto max-w-lg rounded-3xl border border-ink-100 bg-white p-8 text-center shadow-[0_24px_60px_-30px_rgba(6,21,35,0.35)] sm:p-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <Compass className="h-7 w-7" />
          </span>
          <p className="mt-5 font-display text-5xl font-bold tracking-tight text-ink-950">404</p>
          <h1 className="mt-2 font-display text-xl font-semibold text-ink-900">
            This address is not on Betach.
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
            The listing or page you are looking for may have moved, sold or never existed. Let’s get
            you back to homes in Addis Ababa.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Link to="/browse" className="btn btn-primary">
              <Home className="h-4 w-4" />
              Browse homes
            </Link>
            <Link to="/" className="btn btn-ghost">
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
