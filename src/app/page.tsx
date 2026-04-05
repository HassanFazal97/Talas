import { safeFetch } from "@/lib/sanity/safe-fetch";
import {
  featuredProductsQuery,
  featuredBarberWorkQuery,
  siteSettingsQuery,
} from "@/lib/sanity/queries";
import type { Product } from "@/types/product";
import type { BarberWork } from "@/types/barberWork";
import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BarberPreview from "@/components/home/BarberPreview";
import InstagramStrip from "@/components/home/InstagramStrip";

export const revalidate = 60;

interface SiteSettings {
  heroHeadline?: string;
  heroSubline?: string;
  bookingUrl?: string;
  instagramHandle?: string;
  reelUrls?: string[];
}

interface ReelData {
  url: string;
  html?: string;
}

async function fetchOEmbed(url: string): Promise<ReelData> {
  try {
    const appId = process.env.FACEBOOK_APP_ID;
    const appSecret = process.env.FACEBOOK_APP_SECRET;
    if (!appId || !appSecret) return { url };

    const oEmbedUrl = new URL("https://graph.facebook.com/v19.0/instagram_oembed");
    oEmbedUrl.searchParams.set("url", url);
    oEmbedUrl.searchParams.set("access_token", `${appId}|${appSecret}`);
    oEmbedUrl.searchParams.set("omitscript", "true");

    const res = await fetch(oEmbedUrl.toString(), { next: { revalidate: 3600 } });
    if (!res.ok) return { url };
    const data = await res.json();
    return { url, html: data.html };
  } catch {
    return { url };
  }
}

export default async function HomePage() {
  const [products, barberWorks, settings] = await Promise.all([
    safeFetch<Product[]>(featuredProductsQuery, undefined, []),
    safeFetch<BarberWork[]>(featuredBarberWorkQuery, undefined, []),
    safeFetch<SiteSettings | null>(siteSettingsQuery, undefined, null),
  ]);

  const reelUrls: string[] = settings?.reelUrls ?? [];
  const reels: ReelData[] = await Promise.all(reelUrls.map(fetchOEmbed));

  return (
    <>
      <Hero
        headline={settings?.heroHeadline ?? "TALAS"}
        subline={settings?.heroSubline ?? "Clothing & Culture"}
      />
      <FeaturedProducts products={products} />
      <BarberPreview works={barberWorks} />
      {reels.length > 0 && (
        <InstagramStrip
          reels={reels}
          handle={settings?.instagramHandle ?? "coldcutzjay"}
        />
      )}
    </>
  );
}
