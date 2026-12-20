"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Minus, Plus, ShoppingBag, Trash2, X, Check } from "lucide-react";
import { SiteHeader } from "../../components/tumble/header";
import { SiteFooter } from "../../components/tumble/footer";
import { CoffeeBag } from "../../components/tumble/coffee-bag";
import { COFFEES, CoffeeProduct, SHOP, formatToman } from "../../config";

type FilterKey = "all" | "single" | "blend" | "light" | "medium" | "dark";

interface CartItem {
  coffee: CoffeeProduct;
  grind: string;
  qty: number;
}

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "همه قهوه‌ها" },
  { key: "single", label: "تک‌خاستگاه" },
  { key: "blend", label: "ترکیبی" },
  { key: "light", label: "رست روشن" },
  { key: "medium", label: "رست متوسط" },
  { key: "dark", label: "رست تیره" },
];

function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

function CoffeeCatalogInner() {
  const searchParams = useSearchParams();
  const highlightedSlug = searchParams.get("roast") || "";

  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedGrinds, setSelectedGrinds] = useState<Record<string, string>>(() =>
    Object.fromEntries(COFFEES.map((c) => [c.slug, SHOP.grinds[0]]))
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const [orderDone, setOrderDone] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightedSlug) return;
    const el = document.getElementById(`coffee-${highlightedSlug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightedSlug]);

  const filteredCoffees = useMemo(() => {
    return COFFEES.filter((c) => {
      if (filter === "all") return true;
      if (filter === "single" || filter === "blend") return c.category === filter;
      return c.roastLevel === filter;
    });
  }, [filter]);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.coffee.price * item.qty, 0);

  const addToCart = (coffee: CoffeeProduct) => {
    const grind = selectedGrinds[coffee.slug] || SHOP.grinds[0];
    setCart((prev) => {
      const existing = prev.find((i) => i.coffee.slug === coffee.slug && i.grind === grind);
      if (existing) {
        return prev.map((i) =>
          i.coffee.slug === coffee.slug && i.grind === grind ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { coffee, grind, qty: 1 }];
    });
    setOrderDone(null);
    setAddedSlug(coffee.slug);
    window.setTimeout(() => {
      setAddedSlug((curr) => (curr === coffee.slug ? null : curr));
    }, 1500);
  };

  const updateQty = (slug: string, grind: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.coffee.slug === slug && i.grind === grind ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (slug: string, grind: string) => {
    setCart((prev) => prev.filter((i) => !(i.coffee.slug === slug && i.grind === grind)));
  };

  return (
    <div className="kav-page">
      <SiteHeader variant="solid" />

      <section className="kav-hero">
        <p className="kav-eyebrow">
          <i aria-hidden="true" /> برشته‌شده در اردبیل، ایران · بسته‌های ۲۵۰ گرمی
        </p>
        <h1 className="kav-h1">
          <Starred text="دانه‌های *فصلی* کاوورا." />
        </h1>
        <p className="kav-lead">
          همه دانه‌ها هر سه‌شنبه در کارگاه کاوورا به روش خرده‌دانه برشته می‌شوند و با سوپاپ یک‌طرفه و درج تاریخ رست ارسال می‌گردند.
        </p>
      </section>

      <section className="kav-paper-band">
        <div className="kav-container">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#23150d]/15">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="فیلتر قهوه‌ها">
              {FILTERS.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.key)}
                    className={`h-10 px-4 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#23150d] text-[#efe4d0]"
                        : "border border-[#23150d]/20 text-[#23150d] hover:border-[#23150d]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="kav-btn-dark"
            >
              <ShoppingBag size={17} />
              <span>سبد خرید</span>
              <span className="tabular-nums opacity-85">({totalCount.toLocaleString("fa-IR")})</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-10">
            {filteredCoffees.map((coffee) => {
              const grind = selectedGrinds[coffee.slug] || SHOP.grinds[0];
              const isHighlighted = highlightedSlug === coffee.slug;
              const justAdded = addedSlug === coffee.slug;

              return (
                <article
                  key={coffee.slug}
                  id={`coffee-${coffee.slug}`}
                  className={`flex flex-col justify-between rounded-2xl p-6 transition-colors ${
                    isHighlighted
                      ? "bg-[#fff8ee] ring-2 ring-[#b5651d]"
                      : "bg-[#f8efe1] border border-[#23150d]/12"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#7a4c28] font-medium mb-4">
                      <span>شماره {coffee.edition} · {coffee.roastLabel}</span>
                      <span>{coffee.origin}</span>
                    </div>

                    <div className="py-4 flex justify-center">
                      <CoffeeBag
                        edition={coffee.edition}
                        name={coffee.name}
                        notes={coffee.notes}
                        className="tshop-bag-card"
                      />
                    </div>

                    <div className="mt-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="text-2xl font-normal text-[#23150d]" style={{ fontFamily: "var(--font-display), var(--font-serif), serif" }}>
                          {coffee.name}
                        </h2>
                        <span className="text-base font-semibold text-[#23150d] tabular-nums whitespace-nowrap">
                          {formatToman(coffee.price)}
                        </span>
                      </div>

                      <p className="mt-1.5 text-sm font-medium text-[#9b5113]">
                        {coffee.notes}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-[#23150d]/80">
                        {coffee.description}
                      </p>

                      <dl className="mt-4 pt-3 border-t border-[#23150d]/12 grid grid-cols-3 gap-2 text-xs text-[#23150d]/75">
                        <div>
                          <dt className="opacity-65">فرآوری</dt>
                          <dd className="font-medium text-[#23150d] mt-0.5">{coffee.process}</dd>
                        </div>
                        <div>
                          <dt className="opacity-65">ارتفاع</dt>
                          <dd className="font-medium text-[#23150d] mt-0.5 tabular-nums">{coffee.altitude}</dd>
                        </div>
                        <div>
                          <dt className="opacity-65">گونه</dt>
                          <dd className="font-medium text-[#23150d] mt-0.5">{coffee.varietal}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#23150d]/12 space-y-3">
                    <div>
                      <span className="block text-xs text-[#23150d]/65 mb-2">نوع آسیاب:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {SHOP.grinds.map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() =>
                              setSelectedGrinds((prev) => ({ ...prev, [coffee.slug]: g }))
                            }
                            className={`h-8 px-3 rounded-full text-xs cursor-pointer transition-colors ${
                              grind === g
                                ? "bg-[#23150d] text-[#efe4d0]"
                                : "border border-[#23150d]/20 text-[#23150d] hover:border-[#23150d]"
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(coffee)}
                      className="w-full h-11 rounded-full bg-[#23150d] text-[#efe4d0] text-sm font-semibold hover:bg-[#9b5113] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      {justAdded ? (
                        <>
                          <Check size={16} /> به سبد خرید اضافه شد
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={16} /> افزودن به سبد خرید
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="سبد خرید کاوورا"
        >
          <div className="w-full max-w-md bg-[#efe4d0] text-[#23150d] h-full flex flex-col justify-between p-6 overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#23150d]/15">
                <h2 className="text-2xl font-normal" style={{ fontFamily: "var(--font-display), var(--font-serif), serif" }}>
                  سبد خرید شما
                </h2>
                <button
                  type="button"
                  aria-label="بستن سبد خرید"
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full border border-[#23150d]/20 flex items-center justify-center cursor-pointer hover:bg-[#23150d] hover:text-[#efe4d0]"
                >
                  <X size={18} />
                </button>
              </div>

              {orderDone ? (
                <div className="mt-8 p-6 rounded-2xl bg-[#f8efe1] border border-[#b5651d]/40 space-y-3">
                  <p className="text-lg font-semibold text-[#7a4213]">✓ سفارش شما ثبت شد</p>
                  <p className="text-sm leading-7 text-[#23150d]/85">
                    کد پیگیری <strong className="tabular-nums">{orderDone}</strong> برای ارسال در نزدیک‌ترین سه‌شنبه برشته‌کاری ثبت گردید. هماهنگی ارسال از طریق پیامک انجام می‌شود.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3 text-[#23150d]/70">
                  <ShoppingBag className="mx-auto opacity-45" size={32} />
                  <p className="text-sm">سبد خرید شما هنوز خالی است.</p>
                </div>
              ) : (
                <ul className="divide-y divide-[#23150d]/12 mt-4">
                  {cart.map((item) => (
                    <li key={`${item.coffee.slug}-${item.grind}`} className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-base">{item.coffee.name}</p>
                        <p className="text-xs text-[#23150d]/70 mt-0.5">
                          آسیاب: {item.grind} · ۲۵۰ گرم
                        </p>
                        <p className="text-sm font-semibold text-[#9b5113] mt-1 tabular-nums">
                          {formatToman(item.coffee.price * item.qty)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="کاهش تعداد"
                          onClick={() => updateQty(item.coffee.slug, item.grind, -1)}
                          className="w-7 h-7 rounded-full border border-[#23150d]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center text-sm font-medium tabular-nums">
                          {item.qty.toLocaleString("fa-IR")}
                        </span>
                        <button
                          type="button"
                          aria-label="افزایش تعداد"
                          onClick={() => updateQty(item.coffee.slug, item.grind, 1)}
                          className="w-7 h-7 rounded-full border border-[#23150d]/25 flex items-center justify-center cursor-pointer"
                        >
                          <Plus size={14} />
                        </button>
                        <button
                          type="button"
                          aria-label="حذف کالا"
                          onClick={() => removeItem(item.coffee.slug, item.grind)}
                          className="w-7 h-7 rounded-full text-[#23150d]/60 hover:text-red-700 flex items-center justify-center cursor-pointer mr-1"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && !orderDone && (
              <form
                className="mt-6 pt-5 border-t border-[#23150d]/20 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setCart([]);
                  setOrderDone("CAV-۱۴۰۳-۱۰۴۲");
                }}
              >
                <div className="flex items-center justify-between text-base font-semibold pb-2">
                  <span>جمع کل سفارش</span>
                  <span className="tabular-nums text-[#9b5113]">{formatToman(subtotal)}</span>
                </div>
                <input
                  type="text"
                  required
                  placeholder="نام و نام خانوادگی"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#f8efe1] border border-[#23150d]/20 text-sm"
                />
                <input
                  type="tel"
                  required
                  dir="ltr"
                  placeholder="0912 000 0000"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#f8efe1] border border-[#23150d]/20 text-sm text-left"
                />
                <input
                  type="text"
                  required
                  placeholder="نشانی کامل ارسال در شهر"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#f8efe1] border border-[#23150d]/20 text-sm"
                />
                <button type="submit" className="w-full kav-btn-dark">
                  ثبت نهایی سفارش ←
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}

export default function CoffeePage() {
  return (
    <Suspense fallback={<div className="kav-page min-h-screen" />}>
      <CoffeeCatalogInner />
    </Suspense>
  );
}
