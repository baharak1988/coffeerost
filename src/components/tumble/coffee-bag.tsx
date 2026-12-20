"use client";

import { useState } from "react";
import { BRAND, COFFEES } from "../../config";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface CoffeeBagProps {
  edition: string;
  name: string;
  notes: string;
  weight?: string;
  origin?: string;
  roastLevel?: "light" | "medium" | "dark";
  className?: string;
}

const ROAST_NAME: Record<"light" | "medium" | "dark", string> = {
  light: "روشن",
  medium: "متوسط",
  dark: "تیره",
};

export function CoffeeBag({
  edition,
  name,
  notes,
  weight = "۲۵۰ گرم",
  origin,
  roastLevel,
  className = "",
}: CoffeeBagProps) {
  const [imgError, setImgError] = useState(false);

  const matchedCoffee = COFFEES.find((c) => c.name === name);
  const resolvedLevel = roastLevel || matchedCoffee?.roastLevel || "medium";
  const resolvedOrigin = origin || matchedCoffee?.origin || "اردبیل، ایران";
  const resolvedProcess = matchedCoffee?.process || "تک‌خاستگاه";

  return (
    <div className={`tshop-bag ${className}`.trim()}>
      {!imgError ? (
        <img
          src={`${BASE}/img/bag.webp`}
          alt={`بسته قهوه ${BRAND.name} (${BRAND.latinName}) — ${name}`}
          draggable={false}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="tshop-bag-fallback" aria-hidden="true" />
      )}

      <div className="tshop-print" aria-hidden="true">
        {/* بخش بالایی: شماره دسته و نام قهوه */}
        <div className="tshop-bag-head">
          <small>شماره {edition} · برشته‌کاری اردبیل</small>
          <b key={name}>{name}</b>
          <span className="tshop-bag-notes">{notes}</span>
        </div>

        {/* بخش میانی: جدول مشخصات چاپی مستقیم روی پاکت و مهر برشته‌کاری */}
        <div className="tshop-bag-mid">
          <div className="tshop-bag-table">
            <div>
              <span>خاستگاه</span>
              <strong>{resolvedOrigin}</strong>
            </div>
            <div>
              <span>فرآوری / رُست</span>
              <strong>
                {resolvedProcess} · {ROAST_NAME[resolvedLevel]}
              </strong>
            </div>
            <div>
              <span>وزن خالص</span>
              <strong>{weight}</strong>
            </div>
          </div>

          <div className="tshop-bag-stamp">
            <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="44" cy="44" r="40" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2.5" />
              <circle cx="44" cy="44" r="32" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
              <path
                d="M36 44C36 37.5 39.6 32.5 44 32.5C48.4 32.5 52 37.5 52 44C52 50.5 48.4 55.5 44 55.5C39.6 55.5 36 50.5 36 44Z"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path
                d="M44 33C42.2 38 45.8 49.5 44 55"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </svg>
            <span dir="ltr">FRESH ROAST · ARDABIL</span>
          </div>
        </div>

        {/* قسمت وسط به پایین: لوگوی کاوورا چاپ‌شده با جوهر روی کاغذ */}
        <div className="tshop-bag-logo">
          <svg
            className="tshop-bag-mark"
            viewBox="0 0 36 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 11H12M24 11H34"
              stroke="currentColor"
              strokeWidth="1.1"
              opacity="0.55"
            />
            <ellipse
              cx="18"
              cy="11"
              rx="4.6"
              ry="7.5"
              transform="rotate(-24 18 11)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M15.4 5.2C17.2 8.4 18.8 13.6 20.6 16.8"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
          <span className="tshop-bag-en" dir="ltr">
            {BRAND.latinName}
          </span>
          <span className="tshop-bag-fa">{BRAND.name}</span>
        </div>
      </div>
    </div>
  );
}
