import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity/image";
import type { BarberWork } from "@/types/barberWork";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function BarberPreview({ works }: { works: BarberWork[] }) {
  if (works.length === 0) return null;

  const featured = works.slice(0, 3);

  return (
    <section className="py-24 border-t border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal className="mb-14">
          <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-3">
            @coldcutzjay
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white tracking-wider">
            The Work
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-3 mb-10">
          {featured.map((work, i) => (
            <ScrollReveal key={work._id} delay={i * 0.1}>
              <div className="relative aspect-square bg-[#141414] overflow-hidden group">
                <Image
                  src={urlFor(work.image).width(600).height(600).url()}
                  alt={work.title || "Barber work"}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="flex items-center gap-6">
          <Link
            href="/barbershop"
            className="text-[11px] tracking-widest uppercase text-[#6b6b6b] hover:text-white transition-colors border-b border-[#2a2a2a] hover:border-white pb-0.5"
          >
            View Full Gallery
          </Link>
          <span className="text-[#2a2a2a]">—</span>
          <Link
            href="/booking"
            className="text-[11px] tracking-widest uppercase text-white border-b border-white pb-0.5 hover:text-[#d4d4d4] hover:border-[#d4d4d4] transition-colors"
          >
            Book a Cut
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
