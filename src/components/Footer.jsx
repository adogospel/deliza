import {
  MapPin,
  MessageCircle,
  Music2,
  ChevronRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#E8D9D4] bg-[#2A1713] pt-16 text-white"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-[#E5394A] blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-[#7B2013] blur-3xl" />
      </div>

      <div className="container-deliza relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/logo-deliza.png"
              alt="Deliza"
              className="h-14 w-14 rounded-full border border-white/10 bg-white object-contain p-1 shadow-sm"
            />
            <div>
              <p className="text-xl font-bold text-white">Deliza</p>
              <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                Crêpes & Gaufres
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-md leading-7 text-white/70">
            Des crêpes et gaufres gourmandes livrées à Yassa, Douala, avec une
            commande simple et rapide sur WhatsApp.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://wa.me/237676638944"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:-translate-y-1 hover:bg-white/15"
            >
              <MessageCircle size={18} />
            </a>

            <a
              href="https://www.tiktok.com/@lesdelicesdeliza10?_r=1&_t=ZT-951giEazCso"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:-translate-y-1 hover:bg-white/15"
            >
              <Music2 size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold">Navigation</h3>
          <div className="mt-5 space-y-3">
            {[
              ["Accueil", "#accueil"],
              ["À propos", "#apropos"],
              ["Menu", "#menu"],
              ["Livraison", "#livraison"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-2 text-white/70 transition hover:text-white"
              >
                <ChevronRight size={16} />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold">Informations</h3>
          <div className="mt-5 space-y-4 text-white/70">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 text-[#E5394A]" />
              <span>Yassa, Douala, Cameroun</span>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle size={18} className="mt-1 text-[#E5394A]" />
              <span>+237 676 638 944</span>
            </div>

            <div className="flex items-start gap-3">
              <Music2 size={18} className="mt-1 text-[#E5394A]" />
              <span>TikTok Deliza</span>
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <p className="text-sm uppercase tracking-[0.18em] text-white/50">
              Commande rapide
            </p>
            <h3 className="mt-3 text-2xl font-black">
              Une envie gourmande ?
            </h3>
            <p className="mt-3 leading-7 text-white/70">
              Cliquez et commandez directement sur WhatsApp.
            </p>

            <a
              href="https://wa.me/237676638944?text=Bonjour%20Deliza%2C%20je%20souhaite%20passer%20une%20commande."
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-[#7B2013] transition hover:-translate-y-0.5"
            >
              <MessageCircle size={18} />
              Commander
            </a>
          </div>
        </div>
      </div>

      <div className="container-deliza relative z-10 mt-12 border-t border-white/10 py-6 text-sm text-white/50">
        © {new Date().getFullYear()} Deliza — Crêpes & Gaufres.
      </div>
    </footer>
  );
}