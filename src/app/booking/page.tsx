import { safeFetch } from "@/lib/sanity/safe-fetch";
import { siteSettingsQuery } from "@/lib/sanity/queries";
import Button from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Cut — TALAS | coldcutzjay",
  description: "Book your next haircut with @coldcutzjay.",
};

export const revalidate = 3600;

export default async function BookingPage() {
  const settings = await safeFetch<{ bookingUrl?: string } | null>(siteSettingsQuery, undefined, null);
  const bookingUrl = settings?.bookingUrl ?? process.env.NEXT_PUBLIC_BOOKING_URL ?? "#";

  return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-lg mx-auto px-6 text-center">
        <div className="w-16 h-px bg-[#2a2a2a] mx-auto mb-12" />

        <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-4">
          @coldcutzjay
        </p>

        <h1 className="font-display text-5xl md:text-6xl text-white tracking-wider mb-6">
          Book a Cut
        </h1>

        <p className="text-[#d4d4d4] text-sm leading-relaxed mb-10">
          Ready for a fresh cut? Click below to view availability and book your appointment with coldcutzjay.
        </p>

        <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
          <Button variant="primary" size="lg" pulse className="mx-auto">
            Book Your Appointment
          </Button>
        </a>

        <div className="mt-16 pt-12 border-t border-[#1c1c1c]">
          <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-4">
            Follow for updates
          </p>
          <a
            href="https://instagram.com/coldcutzjay"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-sm tracking-widest hover:text-[#d4d4d4] transition-colors border-b border-white hover:border-[#d4d4d4] pb-0.5"
          >
            @coldcutzjay
          </a>
        </div>
      </div>
    </div>
  );
}
