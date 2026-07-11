"use client";

import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

import { LanguageToggle } from "@/components/LanguageTranslator";
import { site, siteRoutes } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label={`${site.name} home`}>
          <span className="brand-mark">CM</span>
          <span className="brand-text">
            <span className="brand-title">{site.shortName}</span>
            <span className="brand-subtitle">Assembly District Portal</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {siteRoutes.slice(0, 7).map((route) => (
            <Link key={route.href} href={route.href}>
              {route.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="button-secondary" href="/contact">
            Get Help
          </Link>
          <LanguageToggle />
          <button className="icon-button" aria-label="Search">
            <Search size={19} />
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile navigation">
        {siteRoutes.map((route) => (
          <Link key={route.href} href={route.href} onClick={() => setOpen(false)}>
            {route.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
