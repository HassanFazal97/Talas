import { safeFetch } from "@/lib/sanity/safe-fetch";
import { allBarberWorkQuery } from "@/lib/sanity/queries";
import type { BarberWork } from "@/types/barberWork";
import GalleryGrid from "@/components/barbershop/GalleryGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Barbershop — TALAS | coldcutzjay",
  description: "View the work of @coldcutzjay. Book your cut today.",
};

export const revalidate = 60;

export default async function BarbershopPage() {
  const works: BarberWork[] = await safeFetch(allBarberWorkQuery, undefined, []);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal className="mb-16">
          <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-3">
            @coldcutzjay
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h1 className="font-display text-5xl md:text-7xl text-white tracking-wider">
              The Work
            </h1>
            <Link href="/booking">
              <div className="inline-flex h-12 px-8 bg-white text-black text-[11px] tracking-widest uppercase items-center hover:bg-[#d4d4d4] transition-colors cursor-pointer">
                Book a Cut
              </div>
            </Link>
          </div>
        </ScrollReveal>

        {works.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-[#6b6b6b] text-xs tracking-widest uppercase">
              Gallery coming soon
            </p>
          </div>
        ) : (
          <GalleryGrid works={works} />
        )}
      </div>
    </div>
  );
}
