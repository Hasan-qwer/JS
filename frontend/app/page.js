import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="text-center max-w-2xl">
        {/* Logo mark */}
        <div className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-purple-600 flex items-center justify-center shadow-lg shadow-purple-900/50">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>

        <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
          Welcome to <span className="text-purple-400">MyApp</span>
        </h1>
        <p className="text-slate-400 text-lg mb-10">
          The fastest way to ship your ideas. Join thousands of developers building with us.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-purple-900/40 hover:shadow-purple-800/50 hover:-translate-y-0.5"
          >
            Get started — it&apos;s free
          </Link>
          <button
            className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-base transition-all duration-200 border border-white/10"
          >
            Sign in
          </button>
        </div>

        <p className="mt-8 text-slate-500 text-sm">
          No credit card required &middot; Free forever plan
        </p>
      </div>
    </main>
  );
}
