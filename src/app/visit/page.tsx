"use client";

import { useState } from "react";
import { MapPin, Clock, Check } from "lucide-react";
import { SiteHeader } from "../../components/tumble/header";
import { SiteFooter } from "../../components/tumble/footer";
import { CAFE_DATA, FOOTER, formatToman } from "../../config";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

type MenuTab = "espresso" | "pour" | "pastry";

const MENU_TABS: { id: MenuTab; label: string }[] = [
  { id: "espresso", label: "بار اسپرسو" },
  { id: "pour", label: "دمی دستی" },
  { id: "pastry", label: "شیرینی و همراه" },
];

function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

export default function VisitPage() {
  const [menuTab, setMenuTab] = useState<MenuTab>("espresso");
  const [barError, setBarError] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  return (
    <div className="kav-page">
      <SiteHeader variant="solid" />

      <section className="kav-hero">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="kav-eyebrow">
              <i aria-hidden="true" /> {CAFE_DATA.eyebrow}
            </p>
            <h1 className="kav-h1">
              <Starred text={CAFE_DATA.title} />
            </h1>
            <p className="kav-lead">{CAFE_DATA.intro}</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#f4ead9]/15 text-sm">
              <div className="flex gap-3">
                <MapPin size={18} className="text-[#e2a04a] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#f4ead9]">نشانی کافه و برشته‌کاری</p>
                  {FOOTER.visit.lines.map((line) => (
                    <p key={line} className="text-[#f4ead9]/75 mt-1">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Clock size={18} className="text-[#e2a04a] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#f4ead9]">ساعت کاری</p>
                  <div className="mt-1 space-y-1 text-[#f4ead9]/75 tabular-nums">
                    {FOOTER.visit.hours.map(([days, hrs]) => (
                      <p key={days}>
                        {days}: {hrs}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl aspect-16/10 bg-[#2a1a10] border border-[#f4ead9]/12">
              {!barError ? (
                <img
                  src={`${BASE}/img/pourover-bar.jpg`}
                  alt="بار دمی و میز مزه‌چشی در کافه کاوورا"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setBarError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-[#f4ead9]/60">
                  کافه و بار مزه‌چشی کاوورا
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="kav-paper-band">
        <div className="kav-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#9b5113] mb-2">منوی روزانه بار</p>
              <h2 className="kav-h2">
                <Starred text="آنچه امروز روی *بار* سرو می‌کنیم." />
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="بخش‌های منو">
              {MENU_TABS.map((tab) => {
                const active = tab.id === menuTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMenuTab(tab.id)}
                    className={`h-10 px-5 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                      active
                        ? "bg-[#23150d] text-[#efe4d0]"
                        : "border border-[#23150d]/20 text-[#23150d] hover:border-[#23150d]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#23150d]/15 border-t border-b border-[#23150d]/15">
            {CAFE_DATA.menu[menuTab].map((item) => (
              <div
                key={item.name}
                className="py-5 flex flex-wrap items-baseline justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-semibold text-[#23150d]">{item.name}</h3>
                  <p className="text-sm text-[#23150d]/70 mt-1">{item.detail}</p>
                </div>
                <span className="text-base font-semibold text-[#9b5113] tabular-nums">
                  {formatToman(item.price)}
                </span>
              </div>
            ))}
          </div>

          <div id="social" className="mt-14 pt-10 border-t border-[#23150d]/15">
            <p className="text-xs font-semibold text-[#9b5113] mb-3">شبکه‌های کاوورا</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="p-5 rounded-2xl bg-[#f8efe1] border border-[#23150d]/12">
                <p className="font-semibold text-[#23150d]">اینستاگرام</p>
                <p className="text-[#9b5113] mt-1" dir="ltr">
                  @cavora.roastery
                </p>
                <p className="text-[#23150d]/70 mt-2">گزارش دسته‌های جدید سه‌شنبه‌ها و ویدئوهای دم‌آوری.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#f8efe1] border border-[#23150d]/12">
                <p className="font-semibold text-[#23150d]">تلگرام</p>
                <p className="text-[#9b5113] mt-1" dir="ltr">
                  @cavoracoffee
                </p>
                <p className="text-[#23150d]/70 mt-2">اطلاع‌رسانی موجودی محدود تک‌خاستگاه‌ها و زمان کاپینگ عمومی.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#f8efe1] border border-[#23150d]/12">
                <p className="font-semibold text-[#23150d]">یوتیوب</p>
                <p className="text-[#9b5113] mt-1" dir="ltr">
                  Cavora Roasters
                </p>
                <p className="text-[#23150d]/70 mt-2">آموزش تنظیم آسیاب، کالیبراسیون اسپرسو و دم‌افزارهای دستی.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="wholesale" className="kav-dark-band">
        <div className="kav-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="kav-eyebrow">
              <i aria-hidden="true" /> همکاری و تامین عمده
            </p>
            <h2 className="kav-h2">
              <Starred text="تامین قهوه *تازه‌رست* برای کافه‌ها و مجموعه‌ها." />
            </h2>
            <p className="text-base leading-8 text-[#f4ead9]/80">
              ما با کافه‌ها، رستوران‌ها و دفاتر کاری که کیفیت فنجان برایشان اولویت دارد همکاری می‌کنیم. بسته نمونه کاپینگ هر هفته آماده ارسال است.
            </p>
          </div>

          <div className="lg:col-span-7">
            {inquirySent ? (
              <div className="rounded-3xl bg-[#241812] border border-[#e2a04a]/40 p-8 space-y-4">
                <p className="inline-flex items-center gap-2 text-[#e2a04a] font-semibold">
                  <Check size={18} /> درخواست همکاری ثبت شد
                </p>
                <p className="text-sm leading-7 text-[#f4ead9]/85">
                  تیم برشته‌کاری کاوورا ظرف ۲۴ ساعت برای هماهنگی ارسال نمونه کاپینگ و لیست قیمت عمده با شما تماس می‌گیرد.
                </p>
                <button
                  type="button"
                  onClick={() => setInquirySent(false)}
                  className="kav-btn-light"
                >
                  ارسال پیام جدید
                </button>
              </div>
            ) : (
              <form
                className="rounded-3xl bg-[#241812] border border-[#f4ead9]/12 p-6 sm:p-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySent(true);
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="نام و نام خانوادگی"
                    className="h-12 px-4 rounded-xl bg-[#19110c] border border-[#f4ead9]/20 text-sm text-[#f4ead9]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="نام کافه یا مجموعه"
                    className="h-12 px-4 rounded-xl bg-[#19110c] border border-[#f4ead9]/20 text-sm text-[#f4ead9]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    placeholder="0912 000 0000"
                    className="h-12 px-4 rounded-xl bg-[#19110c] border border-[#f4ead9]/20 text-sm text-[#f4ead9] text-left"
                  />
                  <select className="h-12 px-4 rounded-xl bg-[#19110c] border border-[#f4ead9]/20 text-sm text-[#f4ead9]">
                    <option value="cafe">کافه / بار تخصصی</option>
                    <option value="office">دفتر و شرکت</option>
                    <option value="sample">درخواست بسته نمونه کاپینگ</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  placeholder="توضیحات، برآورد مصرف ماهانه یا زمان پیشنهادی برای تست..."
                  className="w-full p-4 rounded-xl bg-[#19110c] border border-[#f4ead9]/20 text-sm text-[#f4ead9]"
                />
                <button type="submit" className="kav-btn-light">
                  ارسال درخواست همکاری ←
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
