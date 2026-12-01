import { appendUtm } from "@/lib/analytics/utm";

// Slug'и районов RW → страницы sabaistay.com/district/<slug>; где страницы нет — главная.
const SABAI_SLUG: Record<string, string | null> = {
  "madeau-wan": "madeua-wan",
  "thong-nai-pan": "thong-nai-pan-noi",
  "haad-yuan-tien": null,
};

export function sabaiDistrictUrl(slug: string): string {
  const s = slug in SABAI_SLUG ? SABAI_SLUG[slug] : slug;
  return appendUtm(s ? `https://sabaistay.com/district/${s}` : "https://sabaistay.com/", {
    source: "rightwaygroup.co",
    medium: "referral",
    campaign: "district",
    content: slug,
  });
}
