"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SiteHeader } from "../../components/tumble/header";
import { SiteFooter } from "../../components/tumble/footer";
import { CoffeeBag } from "../../components/tumble/coffee-bag";
import { COFFEES, SHOP, SUBSCRIPTION_CADENCES, formatToman } from "../../config";

function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

export default function SubscribePage() {
  const [selectedSlug, setSelectedSlug] = useState(COFFEES[0].slug);
  const [grind, setGrind] = useState(SHOP.grinds[0]);
  const [cadenceId, setCadenceId] = useState<string>(SUBSCRIPTION_CADENCES[1].id);
  const [bags, setBags] = useState(1);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const selectedCoffee = COFFEES.find((c) => c.slug === selectedSlug) || COFFEES[0];
  const cadence =
    SUBSCRIPTION_CADENCES.find((c) => c.id === cadenceId) || SUBSCRIPTION_CADENCES[1];

  const baseTotal = selectedCoffee.price * bags;
  const discountedTotal = Math.round(baseTotal * (1 - cadence.discount));

  return (
    <div className="kav-page">
      <SiteHeader variant="solid" />

      <section className="kav-hero">
        <p className="kav-eyebrow">
          <i aria-hidden="true" /> برشته‌کاری اختصاصی سه‌شنبه‌ها
        </p>
        <h1 className="kav-h1">
          <Starred text="اشتراک قهوه *تازه* کاوورا." />
        </h1>
        <p className="kav-lead">
          برنامه دریافت منظم دانه‌های تازه برشته‌شده را بر اساس مصرف خود بچینید؛ بدون تعهد بلندمدت و با امکان توقف یا تغییر دانه در هر زمان.
        </p>
      </section>

      <section className="kav-paper-band">
        <div className="kav-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl bg-[#f8efe1] border border-[#23150d]/12 p-8">
              <CoffeeBag
                edition={selectedCoffee.edition}
                name={selectedCoffee.name}
                notes={selectedCoffee.notes}
                weight={`${(bags * 250).toLocaleString("fa-IR")} گرم`}
              />

              <dl className="mt-8 pt-6 border-t border-[#23150d]/15 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#23150d]/70">انتخاب دانه</dt>
                  <dd className="font-semibold">{selectedCoffee.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#23150d]/70">درجه آسیاب</dt>
                  <dd className="font-semibold">{grind}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#23150d]/70">بازه ارسال</dt>
                  <dd className="font-semibold">
                    {cadence.label} ({cadence.badge})
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#23150d]/70">تعداد بسته ۲۵۰ گرمی</dt>
                  <dd className="font-semibold tabular-nums">{bags.toLocaleString("fa-IR")} بسته</dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#23150d]/15 text-base font-semibold text-[#9b5113]">
                  <dt>مبلغ هر دوره ارسال</dt>
                  <dd className="tabular-nums">{formatToman(discountedTotal)}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            {confirmed ? (
              <div className="rounded-3xl bg-[#f8efe1] border border-[#b5651d] p-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-[#9b5113] font-semibold">
                  <Check size={20} /> اشتراک کاوورا با موفقیت فعال شد
                </div>
                <h2 className="kav-h2">اولین بسته این سه‌شنبه برشته می‌شود.</h2>
                <p className="text-base leading-8 text-[#23150d]/85">
                  بسته <strong>{selectedCoffee.name}</strong> ({bags.toLocaleString("fa-IR")} عدد · {grind}) با دوره <strong>{cadence.label}</strong> برای شما تنظیم شد.
                  {isGift && giftNote ? ` متن کارت هدیه: «${giftNote}»` : ""}
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="kav-btn-dark"
                >
                  ویرایش تنظیمات اشتراک
                </button>
              </div>
            ) : (
              <form
                className="space-y-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  setConfirmed(true);
                }}
              >
                <div>
                  <h2 className="text-xl font-semibold mb-4">۱. قهوه خود را انتخاب کنید</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {COFFEES.map((coffee) => {
                      const active = coffee.slug === selectedSlug;
                      return (
                        <button
                          key={coffee.slug}
                          type="button"
                          onClick={() => setSelectedSlug(coffee.slug)}
                          className={`p-4 rounded-2xl border text-right cursor-pointer transition-colors ${
                            active
                              ? "border-[#23150d] bg-[#fff8ee]"
                              : "border-[#23150d]/15 hover:border-[#23150d]/45"
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-semibold text-base">{coffee.name}</span>
                            <span className="text-xs font-semibold text-[#9b5113] tabular-nums">
                              {formatToman(coffee.price)}
                            </span>
                          </div>
                          <p className="text-xs text-[#23150d]/70 mt-1">{coffee.notes}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-3">۲. نحوه آسیاب</h2>
                    <div className="flex flex-wrap gap-2">
                      {SHOP.grinds.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGrind(g)}
                          className={`h-10 px-4 rounded-full text-sm cursor-pointer transition-colors ${
                            grind === g
                              ? "bg-[#23150d] text-[#efe4d0]"
                              : "border border-[#23150d]/20 text-[#23150d]"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold mb-3">۳. تعداد بسته در هر نوبت</h2>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4].map((count) => (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setBags(count)}
                          className={`flex-1 h-10 rounded-full text-sm font-medium tabular-nums cursor-pointer transition-colors ${
                            bags === count
                              ? "bg-[#23150d] text-[#efe4d0]"
                              : "border border-[#23150d]/20 text-[#23150d]"
                          }`}
                        >
                          {count.toLocaleString("fa-IR")} بسته
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold mb-3">۴. تناوب ارسال</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SUBSCRIPTION_CADENCES.map((item) => {
                      const active = item.id === cadenceId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCadenceId(item.id)}
                          className={`p-4 rounded-2xl border text-right cursor-pointer transition-colors ${
                            active
                              ? "border-[#23150d] bg-[#fff8ee]"
                              : "border-[#23150d]/15 hover:border-[#23150d]/45"
                          }`}
                        >
                          <div className="font-semibold text-sm">{item.label}</div>
                          <div className="text-xs text-[#9b5113] mt-1">{item.badge}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#f8efe1] border border-[#23150d]/12 space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={isGift}
                      onChange={(e) => setIsGift(e.target.checked)}
                      className="w-4 h-4 accent-[#23150d]"
                    />
                    <span>ارسال به‌عنوان اشتراک هدیه همراه با کارت یادداشت کاوورا</span>
                  </label>
                  {isGift && (
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="متن یادداشت هدیه خود را بنویسید..."
                      className="w-full p-3 rounded-xl bg-white/80 border border-[#23150d]/20 text-sm"
                    />
                  )}
                </div>

                <div className="space-y-3">
                  <h2 className="text-lg font-semibold">۵. نشانی و اطلاعات تحویل</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="نام و نام خانوادگی گیرنده"
                      className="h-12 px-4 rounded-xl bg-[#f8efe1] border border-[#23150d]/20 text-sm"
                    />
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      placeholder="0912 000 0000"
                      className="h-12 px-4 rounded-xl bg-[#f8efe1] border border-[#23150d]/20 text-sm text-left"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="نشانی کامل پستی و پلاک"
                    className="w-full h-12 px-4 rounded-xl bg-[#f8efe1] border border-[#23150d]/20 text-sm"
                  />
                </div>

                <button type="submit" className="kav-btn-dark h-14 px-8 text-base">
                  فعال‌سازی اشتراک ({formatToman(discountedTotal)}) ←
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
