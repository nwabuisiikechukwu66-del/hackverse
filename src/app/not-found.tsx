import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-paper">
      <div className="container-wide text-center">
        <p className="font-mono text-xs tracking-widest uppercase text-[#888] mb-6">
          404 — Page Not Found
        </p>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-tight text-carbon mb-4">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-[#555] max-w-md mx-auto mb-10 leading-relaxed">
          The page you are looking for may have been moved or no longer exists.
          Try navigating back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-carbon text-paper text-sm font-medium rounded-xl hover:bg-graphite transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-border text-carbon text-sm font-medium rounded-xl hover:border-[#999] transition-colors"
          >
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}
