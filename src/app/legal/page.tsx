import Link from "next/link";
import { SiteHeader } from "../../components/tumble/header";
import { SiteFooter } from "../../components/tumble/footer";

export default function LegalPage() {
  return (
    <div className="kav-page">
      <SiteHeader variant="solid" />

      <section className="kav-hero">
        <p className="kav-eyebrow">
          <i aria-hidden="true" /> شفافیت و اعتماد
        </p>
        <h1 className="kav-h1">
          قوانین و <em>حریم خصوصی</em> کاوورا.
        </h1>
        <p className="kav-lead">
          اصول نگهداری اطلاعات، زمان‌بندی برشته‌کاری و شرایط ارسال و ضمانت تازگی دانه‌ها در برشته‌کاری کاوورا.
        </p>
      </section>

      <section className="kav-paper-band">
        <div className="kav-container max-w-3xl space-y-12">
          <article id="privacy" className="space-y-4">
            <h2 className="kav-h2">حریم خصوصی</h2>
            <p className="text-base leading-8 text-[#23150d]/85">
              اطلاعاتی که هنگام ثبت سفارش، اشتراک قهوه یا عضویت در خبرنامه کاوورا وارد می‌کنید (شامل نام، شماره تماس، نشانی ارسال و ایمیل) صرفاً برای آماده‌سازی سفارش، هماهنگی ارسال و اطلاع‌رسانی روزهای برشته‌کاری استفاده می‌شود.
            </p>
            <p className="text-base leading-8 text-[#23150d]/85">
              کاوورا اطلاعات تماس شما را با هیچ شخص یا مجموعه ثالثی به اشتراک نمی‌گذارد و هر زمان می‌توانید لغو اشتراک ایمیل‌های خبرنامه را درخواست کنید.
            </p>
          </article>

          <article id="terms" className="pt-10 border-t border-[#23150d]/15 space-y-4">
            <h2 className="kav-h2">قوانین و شرایط ارسال</h2>
            <p className="text-base leading-8 text-[#23150d]/85">
              تمام سفارش‌ها و اشتراک‌های کاوورا در چرخه هفتگی سه‌شنبه‌ها برشته و تا پایان هفته ارسال می‌شوند. تاریخ برشته‌کاری روی برچسب هر بسته با دقت درج شده است.
            </p>
            <p className="text-base leading-8 text-[#23150d]/85">
              در صورت بروز هرگونه خطا در درجه آسیاب یا آسیب فیزیکی بسته‌بندی هنگام حمل‌ونقل، بسته جایگزین بدون هزینه اضافی در اولین نوبت برشته‌کاری ارسال خواهد شد.
            </p>
            <div className="pt-4">
              <Link href="/coffee" className="kav-btn-dark">
                بازگشت به فروشگاه قهوه ←
              </Link>
            </div>
          </article>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
