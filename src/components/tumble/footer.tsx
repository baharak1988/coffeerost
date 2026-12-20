"use client";

import Link from "next/link";
import { useState } from "react";
import { BRAND, FOOTER } from "../../config";

function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

export function SiteFooter() {
  const [joined, setJoined] = useState(false);

  return (
    <footer className="tfoot">
      <div className="tfoot-in">
        <div className="tfoot-lead">
          <p className="tfoot-line">
            <Starred text={FOOTER.line} />
          </p>
          <form
            className="tfoot-news"
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
          >
            <label htmlFor="tfoot-email">{FOOTER.news.label}</label>
            {joined ? (
              <p role="status">✓ {FOOTER.news.done}</p>
            ) : (
              <div>
                <input
                  id="tfoot-email"
                  type="email"
                  dir="ltr"
                  required
                  autoComplete="email"
                  placeholder={FOOTER.news.placeholder}
                />
                <button type="submit">
                  {FOOTER.news.button} <i aria-hidden="true">←</i>
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="tfoot-visit">
          <h3>{FOOTER.visit.title}</h3>
          <address>
            {FOOTER.visit.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <dl>
            {FOOTER.visit.hours.map(([d, h]) => (
              <div key={d}>
                <dt>{d}</dt>
                <dd>{h}</dd>
              </div>
            ))}
          </dl>
        </div>

        {FOOTER.columns.map((c) => (
          <nav key={c.title} className="tfoot-col" aria-label={c.title}>
            <h3>{c.title}</h3>
            {c.links.map((l) => (
              <Link key={l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className="tfoot-base">
        <Link className="tfoot-brand" href="/" aria-label={BRAND.name}>
          {BRAND.name}
          <i aria-hidden="true" />
        </Link>
        <span>{FOOTER.small}</span>
        <span className="tfoot-credit">{FOOTER.credit}</span>
        <span className="tfoot-legal">
          {FOOTER.legal.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </span>
      </div>
    </footer>
  );
}
