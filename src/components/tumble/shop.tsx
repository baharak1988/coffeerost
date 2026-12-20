"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatToman, SHOP, toPersianDigits } from "../../config";
import { CoffeeBag } from "./coffee-bag";
import { SiteFooter } from "./footer";

function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

export function Shop() {
  const root = useRef<HTMLElement>(null);
  const [roast, setRoast] = useState(0);
  const [grind, setGrind] = useState(0);
  const [done, setDone] = useState(false);
  const r = SHOP.roasts[roast];

  // نمایش تدریجی المان‌ها هنگام ورود به دید کاربر
  useEffect(() => {
    const els = root.current?.querySelectorAll("[data-rv]");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section ref={root} id="shop" className="tshop">
        <div className="tshop-in">
          {/* کیسه قهوه با برند کاوورا / CAVORA روی بخش سفید بسته */}
          <div data-rv>
            <CoffeeBag
              edition={toPersianDigits(roast + 1)}
              name={r.name}
              notes={r.notes}
            />
          </div>

          <div className="tshop-copy">
            <p className="tshop-eyebrow" data-rv><i />{SHOP.eyebrow}</p>
            <h2 data-rv><Starred text={SHOP.title} /></h2>
            <p className="tshop-text" data-rv>{SHOP.text}</p>

            <div className="tshop-roasts" role="radiogroup" aria-label="انتخاب رُست" data-rv>
              {SHOP.roasts.map((x, i) => (
                <button key={x.name} type="button" role="radio" aria-checked={i === roast} className={i === roast ? "is-on" : ""} onClick={() => { setRoast(i); setDone(false); }}>
                  <b>{x.name}</b>
                  <span>{x.notes}</span>
                  <small>{x.origin}</small>
                  <em>{formatToman(x.price)}</em>
                </button>
              ))}
            </div>

            <div className="tshop-grinds" role="radiogroup" aria-label="نوع آسیاب" data-rv>
              {SHOP.grinds.map((g, i) => (
                <button key={g} type="button" role="radio" aria-checked={i === grind} className={i === grind ? "is-on" : ""} onClick={() => setGrind(i)}>{g}</button>
              ))}
            </div>

            <div className="tshop-buy" data-rv>
              <button type="button" className="tshop-go" onClick={() => setDone(true)}>
                {done ? "✓ " + SHOP.done : <>{SHOP.button} · {formatToman(r.price)} <i aria-hidden="true">←</i></>}
              </button>
              <p aria-live="polite">{r.name}، {SHOP.grinds[grind]}، ارسال هر دو هفته یک‌بار.</p>
            </div>

            <div className="tshop-links" data-rv>
              <Link href="/coffee">مشاهده همه قهوه‌ها ←</Link>
              <span aria-hidden="true">·</span>
              <Link href="/subscribe">سفارشی‌سازی اشتراک ←</Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
