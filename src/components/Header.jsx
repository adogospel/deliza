import { Menu, X, MapPin, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Menu", href: "#menu" },
  { label: "Livraison", href: "#livraison" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#ead8d3] bg-[#fff7f4]/95 shadow-[0_10px_30px_rgba(94,20,10,0.08)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-deliza flex h-20 items-center justify-between gap-4">
        <a href="#accueil" className="flex items-center gap-3">
          <img
            src="/logo-deliza.png"
            alt="Deliza"
            className="h-12 w-12 rounded-full border border-[#ead8d3] bg-white object-contain p-1 shadow-sm"
          />
          <div>
            <p className="text-lg font-bold text-[#7B2013]">Deliza</p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6B6363]">
              Crêpes & Gaufres
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2E2A2A] transition hover:text-[#7B2013]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-2 rounded-full border border-[#ead8d3] bg-white px-4 py-2 text-sm text-[#6B6363] shadow-sm">
            <MapPin size={16} className="text-[#E5394A]" />
            Yassa, Douala
          </div>

          <a
            href="https://wa.me/237676638944"
            target="_blank"
            rel="noreferrer"
            className="cta-button"
          >
            <MessageCircle size={18} />
            Commander
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ead8d3] bg-white text-[#7B2013] shadow-sm lg:hidden"
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#ead8d3] bg-white lg:hidden">
          <div className="container-deliza flex flex-col gap-4 py-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#2E2A2A] transition hover:text-[#7B2013]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="https://wa.me/237676638944"
              target="_blank"
              rel="noreferrer"
              className="cta-button w-full"
            >
              <MessageCircle size={18} />
              Commander sur WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}