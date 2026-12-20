"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "../../config";

interface SiteHeaderProps {
  variant?: "overlay" | "solid";
}

export function SiteHeader({ variant = "solid" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={`ts-head ${variant === "solid" ? "ts-head-solid" : ""}`}>
        <Link className="ts-brand" href="/" aria-label={BRAND.name}>
          {BRAND.name}
          <i aria-hidden="true" />
        </Link>

        <nav className="ts-nav" aria-label="منوی اصلی">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ts-head-actions">
          <Link className="ts-cta" href="/subscribe">
            اشتراک
          </Link>
          <button
            type="button"
            className="ts-menu-btn"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="ts-mobile-nav" role="dialog" aria-label="منوی موبایل">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            صفحه اصلی
          </Link>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "is-active" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
