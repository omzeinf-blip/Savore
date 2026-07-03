import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center">
      <div className="container-luxe text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="text-display-lg mb-6">This table isn&apos;t set</h1>
        <p className="text-muted max-w-md mx-auto mb-10">
          The page you&apos;re looking for has been cleared. Let&apos;s get you
          back to the menu.
        </p>
        <Link href="/" className="btn-gold">
          Return Home
        </Link>
      </div>
    </section>
  );
}
