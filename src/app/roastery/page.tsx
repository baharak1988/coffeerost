"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteHeader } from "../../components/tumble/header";
import { SiteFooter } from "../../components/tumble/footer";
import { ROASTERY_CONTENT } from "../../config";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

export default function RoasteryPage() {
  const [activeProfileId, setActiveProfileId] = useState(ROASTERY_CONTENT.profiles[0].id);
  const [activeGuideId, setActiveGuideId] = useState(ROASTERY_CONTENT.brewGuides[1].id);
  const [dose, setDose] = useState(ROASTERY_CONTENT.brewGuides[1].defaultDose);
  const [drumError, setDrumError] = useState(false);
  const [beansError, setBeansError] = useState(false);

  const activeProfile =
    ROASTERY_CONTENT.profiles.find((p) => p.id === activeProfileId) ||
    ROASTERY_CONTENT.profiles[0];

  const activeGuide =
    ROASTERY_CONTENT.brewGuides.find((g) => g.id === activeGuideId) ||
    ROASTERY_CONTENT.brewGuides[0];

  const waterMl = Math.round(dose * activeGuide.ratio);

  return (
    <div className="kav-page">
      <SiteHeader variant="solid" />

      <section className="kav-hero">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="kav-eyebrow">
              <i aria-hidden="true" /> {ROASTERY_CONTENT.eyebrow}
            </p>
            <h1 className="kav-h1">
              <Starred text={ROASTERY_CONTENT.title} />
            </h1>
            <p className="kav-lead">{ROASTERY_CONTENT.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#brew-guide" className="kav-btn-light">
                محاسبه‌گر و راهنمای دم‌آوری
              </a>
              <Link
                href="/coffee"
                className="inline-flex items-center h-12 px-6 rounded-full border border-[#f4ead9]/30 text-sm font-medium text-[#f4ead9] hover:border-[#e2a04a] hover:text-[#e2a04a] transition-colors"
              >
                مشاهده دانه‌های هفته ←
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl aspect-16/10 bg-[#2a1a10] border border-[#f4ead9]/12">
              {!drumError ? (
                <img
                  src={`${BASE}/img/roastery-drum.jpg`}
                  alt="درام برشته‌کاری قهوه در کارگاه کاوورا"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setDrumError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#f4ead9]/60">
                  کارگاه برشته‌کاری کاوورا
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="kav-paper-band">
        <div className="kav-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROASTERY_CONTENT.pillars.map((pillar) => (
              <article
                key={pillar.step}
                className="pt-6 border-t border-[#23150d]/20 space-y-3"
              >
                <span className="text-xs font-semibold text-[#9b5113] tabular-nums">
                  گام {pillar.step}
                </span>
                <h2
                  className="text-2xl font-normal text-[#23150d]"
                  style={{ fontFamily: "var(--font-display), var(--font-serif), serif" }}
                >
                  {pillar.title}
                </h2>
                <p className="text-sm leading-7 text-[#23150d]/80">{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 pt-14 border-t border-[#23150d]/15 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl aspect-4/3 bg-[#dfd2be] border border-[#23150d]/15">
                {!beansError ? (
                  <img
                    src={`${BASE}/img/beans-macro.jpg`}
                    alt="دانه‌های برشته‌شده کاوورا از نمای نزدیک"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => setBeansError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-[#23150d]/60">
                    دانه‌های برشته‌شده کاوورا
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#9b5113] mb-2">پروفیل‌های حرارتی</p>
                <h2 className="kav-h2">
                  <Starred text="سه درجه رست برای *سه شخصیت* طعم." />
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="پروفیل برشته‌کاری">
                {ROASTERY_CONTENT.profiles.map((profile) => {
                  const active = profile.id === activeProfile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveProfileId(profile.id)}
                      className={`h-10 px-4 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#23150d] text-[#efe4d0]"
                          : "border border-[#23150d]/20 text-[#23150d] hover:border-[#23150d]"
                      }`}
                    >
                      {profile.name}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#f8efe1] border border-[#23150d]/12 p-6 space-y-4">
                <p className="text-base leading-8 text-[#23150d]">{activeProfile.character}</p>
                <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#23150d]/12 text-sm">
                  <div>
                    <dt className="text-xs text-[#23150d]/65">دمای تخلیه از درام</dt>
                    <dd className="font-semibold text-[#23150d] mt-1 tabular-nums">
                      {activeProfile.temp}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#23150d]/65">نسبت توسعه حرارتی</dt>
                    <dd className="font-semibold text-[#23150d] mt-1 tabular-nums">
                      {activeProfile.dev}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="brew-guide" className="kav-dark-band">
        <div className="kav-container">
          <div className="max-w-2xl">
            <p className="kav-eyebrow">
              <i aria-hidden="true" /> راهنمای دقیق دم‌آوری در خانه
            </p>
            <h2 className="kav-h2">
              <Starred text="نسبت طلایی برای *فنجان دلخواه* شما." />
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="روش‌های دم‌آوری">
            {ROASTERY_CONTENT.brewGuides.map((guide) => {
              const active = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveGuideId(guide.id);
                    setDose(guide.defaultDose);
                  }}
                  className={`h-11 px-5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#e2a04a] text-[#19110c]"
                      : "border border-[#f4ead9]/25 text-[#f4ead9] hover:border-[#e2a04a]"
                  }`}
                >
                  {guide.name}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-2xl bg-[#241812] border border-[#f4ead9]/12 p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="brew-dose" className="text-[#f4ead9]/80">
                    مقدار قهوه خشک (گرم)
                  </label>
                  <span className="text-xl font-semibold text-[#e2a04a] tabular-nums">
                    {dose.toLocaleString("fa-IR")} گرم
                  </span>
                </div>
                <input
                  id="brew-dose"
                  type="range"
                  min={10}
                  max={40}
                  step={1}
                  value={dose}
                  onChange={(e) => setDose(Number(e.target.value))}
                  className="w-full accent-[#e2a04a] cursor-pointer"
                />
              </div>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#f4ead9]/12">
                <div>
                  <dt className="text-xs text-[#f4ead9]/65">حجم آب یا خروجی</dt>
                  <dd className="text-2xl font-semibold text-[#f4ead9] mt-1 tabular-nums">
                    {waterMl.toLocaleString("fa-IR")} {activeGuide.id === "espresso" ? "گرم" : "میلی‌لیتر"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#f4ead9]/65">زمان کل عصاره‌گیری</dt>
                  <dd className="text-lg font-medium text-[#f4ead9] mt-1 tabular-nums">
                    {activeGuide.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#f4ead9]/65">دمای آب</dt>
                  <dd className="text-lg font-medium text-[#f4ead9] mt-1 tabular-nums">
                    {activeGuide.temp}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#f4ead9]/65">درجه آسیاب</dt>
                  <dd className="text-lg font-medium text-[#f4ead9] mt-1">
                    {activeGuide.grind}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#241812] border border-[#f4ead9]/12 p-6 space-y-4">
              <h3 className="text-lg font-semibold text-[#e2a04a]">
                مراحل دم‌آوری {activeGuide.name}
              </h3>
              <ol className="space-y-4">
                {activeGuide.steps.map((stepText, idx) => (
                  <li key={stepText} className="flex gap-3 text-sm leading-7 text-[#f4ead9]/85">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-[#e2a04a]/15 text-[#e2a04a] flex items-center justify-center text-xs font-semibold tabular-nums">
                      {(idx + 1).toLocaleString("fa-IR")}
                    </span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
