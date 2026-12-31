import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <div className="w-full max-w-md border border-neutral-200 bg-white p-10 text-center shadow-xs">
        <p className="text-xs font-medium tracking-widest text-neutral-500 uppercase">
          404
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          The page you requested could not be found.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}
