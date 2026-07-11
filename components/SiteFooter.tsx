import Link from "next/link";

import { site, siteRoutes } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <strong>{site.name}</strong>
            <p>{site.description}</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {siteRoutes.map((route) => (
              <Link key={route.href} href={route.href}>
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          Official district portal prepared for public updates, constituent services, and community information. Office
          details and domain pending final confirmation.
        </div>
      </div>
    </footer>
  );
}
