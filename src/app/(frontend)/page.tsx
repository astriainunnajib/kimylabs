export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <div className="w-full max-w-xl border border-neutral-200 bg-white p-10 shadow-xs">
        <p className="text-xs font-medium tracking-widest text-neutral-500 uppercase">
          Workspace Ready
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950">
          Your Next.js app is running
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-600">
          The App Router entry point is configured and the development server is
          live on port 3000. Describe what you would like to build next to start
          shaping your application.
        </p>
      </div>
    </main>
  )
}
