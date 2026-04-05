import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2a2a2a] mt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-display text-2xl tracking-[0.3em] text-white uppercase mb-3">
              TALAS
            </p>
            <p className="text-[#6b6b6b] text-xs tracking-wider uppercase">
              Clothing & Culture
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-widest uppercase text-[#6b6b6b] mb-1">Navigate</p>
            {[
              { href: "/shop", label: "Shop" },
              { href: "/barbershop", label: "Barbershop" },
              { href: "/booking", label: "Book a Cut" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs tracking-widest uppercase text-[#d4d4d4] hover:text-white transition-colors w-fit"
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-[10px] tracking-widest uppercase text-[#6b6b6b] mb-1">Follow</p>
            <a
              href="https://instagram.com/coldcutzjay"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase text-[#d4d4d4] hover:text-white transition-colors w-fit"
            >
              @coldcutzjay
            </a>
          </div>
        </div>
        <div className="border-t border-[#1c1c1c] mt-12 pt-8">
          <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase">
            © {year} Talas. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
