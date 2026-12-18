import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** The 404 page, in the same light corporate design as the rest of the site. */
export default function NotFound() {
  return (
    <main id="not-found-page" className="cx-page">
      <section className="cx-section cx-not-found" aria-labelledby="not-found-title">
        <div className="cx-wrap">
          <span className="cx-not-found-code" aria-hidden="true">404</span>
          <h1 id="not-found-title" className="cx-title">We couldn’t find that page.</h1>
          <p className="cx-lead">The page may have moved, or the address may be mistyped. These links can help you find what you need.</p>
          <div className="cx-btn-row">
            <Link href="/" className="cx-btn cx-btn-primary">Back to home <ArrowRight aria-hidden="true" /></Link>
            <Link href="/services" className="cx-btn cx-btn-outline">Explore services</Link>
            <Link href="/contact" className="cx-btn cx-btn-outline">Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
