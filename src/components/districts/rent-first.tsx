import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n/dictionaries";
import { L } from "@/lib/i18n/locale-path";
import { sabaiDistrictUrl } from "@/lib/sabaistay";

/**
 * «Сначала поживите здесь»: мост с района RW на помесячную аренду в том же районе
 * на SabaiStay (отдельный продукт, RW аренду не ведёт). Стоит ПОСЛЕ блока объектов
 * района — покупательский CTA остаётся первым. Клик PostHog ловит автозахватом,
 * источник на стороне SabaiStay — utm_content = slug района.
 */

export function RentFirst({ locale, slug, name }: { locale: Locale; slug: string; name: string }) {
  const t = L(locale, {
    en: {
      eyebrow: "Not ready to buy yet?",
      title: `Live in ${name} for a few months first.`,
      body: "Monthly rentals from Facebook groups and Telegram channels, gathered in one place. We recommend SabaiStay — Right Way itself handles sales only.",
      cta: `Rentals in ${name} on SabaiStay`,
    },
    ru: {
      eyebrow: "Пока не готовы покупать?",
      title: `Сначала поживите в районе ${name} пару месяцев.`,
      body: "Помесячная аренда из Facebook-групп и Telegram-каналов — в одном месте. Рекомендуем SabaiStay; сам Right Way занимается только продажей.",
      cta: `Аренда в районе ${name} на SabaiStay`,
    },
    th: {
      eyebrow: "ยังไม่พร้อมซื้อ?",
      title: `ลองอยู่ที่${name}สักสองสามเดือนก่อน`,
      body: "ที่พักให้เช่ารายเดือนจากกลุ่ม Facebook และช่อง Telegram รวมไว้ในที่เดียว เราแนะนำ SabaiStay (เว็บไซต์ภาษาอังกฤษ) — Right Way ดูแลเฉพาะการซื้อขาย",
      cta: `ที่พักให้เช่าใน${name} บน SabaiStay`,
    },
  });

  return (
    <section className="container-prose pb-4 pt-14 md:pt-20">
      <div className="rounded-bezel bg-cream-200/50 p-1.5 ring-1 ring-forest-900/5">
        <div className="flex flex-col gap-6 rounded-core bg-cream-50 p-6 shadow-bezel md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-medium uppercase tracking-eyebrow text-brass-500">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-2xl text-forest-900 md:text-3xl">{t.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-forest-500/80">{t.body}</p>
          </div>
          <Button asChild variant="outline" size="md" className="h-auto min-h-11 shrink-0 self-start whitespace-normal py-2.5 text-left md:self-center">
            <a href={sabaiDistrictUrl(slug)} target="_blank" rel="noopener">
              {t.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
