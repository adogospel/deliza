import { ArrowRight, MessageCircle, Star, Clock3, Bike } from "lucide-react";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(229,57,74,0.12),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(123,32,19,0.10),transparent_25%)] pt-24"
    >
      <div className="container-deliza grid min-h-[calc(100vh-80px)] items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <Reveal>
            <span className="inline-flex rounded-full border border-[#E8D9D4] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#7B2013] shadow-sm">
              Livraison uniquement • Yassa, Douala
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight text-[#2E2A2A] sm:text-5xl lg:text-6xl">
              Des <span className="text-[#7B2013]">crêpes</span> et{" "}
              <span className="text-[#E5394A]">gaufres</span> qui donnent
              vraiment envie de commander.
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#6B6363] md:text-lg">
              Deliza vous propose des douceurs simples, gourmandes et accessibles,
              livrées à Yassa, Douala. Un parcours rapide, des prix visibles et
              une commande facile sur WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/237676638944?text=Bonjour%20Deliza%2C%20je%20souhaite%20passer%20une%20commande."
                target="_blank"
                rel="noreferrer"
                className="cta-button"
              >
                <MessageCircle size={18} />
                Commander maintenant
              </a>

              <a href="#menu" className="cta-button-light">
                Voir le menu
                <ArrowRight size={18} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="glass-card rounded-3xl p-4 shadow-sm">
                <div className="mb-2 inline-flex rounded-full bg-[#F6ECEE] p-2 text-[#E5394A]">
                  <Star size={18} />
                </div>
                <p className="font-semibold text-[#2E2A2A]">Saveurs gourmandes</p>
                <p className="mt-1 text-sm text-[#6B6363]">
                  Des produits simples mais très appétissants.
                </p>
              </div>

              <div className="glass-card rounded-3xl p-4 shadow-sm">
                <div className="mb-2 inline-flex rounded-full bg-[#F6ECEE] p-2 text-[#E5394A]">
                  <Clock3 size={18} />
                </div>
                <p className="font-semibold text-[#2E2A2A]">Commande rapide</p>
                <p className="mt-1 text-sm text-[#6B6363]">
                  Quelques clics suffisent pour commander.
                </p>
              </div>

              <div className="glass-card rounded-3xl p-4 shadow-sm">
                <div className="mb-2 inline-flex rounded-full bg-[#F6ECEE] p-2 text-[#E5394A]">
                  <Bike size={18} />
                </div>
                <p className="font-semibold text-[#2E2A2A]">Livraison locale</p>
                <p className="mt-1 text-sm text-[#6B6363]">
                  Service clair, pratique et ciblé sur Yassa.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="relative">
            <div className="absolute -left-6 top-10 hidden h-24 w-24 rounded-full bg-[#E5394A]/10 blur-2xl md:block" />
            <div className="absolute -right-4 bottom-8 hidden h-28 w-28 rounded-full bg-[#7B2013]/10 blur-2xl md:block" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white p-4 shadow-[0_18px_50px_rgba(94,20,10,0.14)]">
              <div className="grid gap-4">
                <div className="overflow-hidden rounded-[1.6rem]">
                  <img
                    src="https://www.hersheyland.ca/content/dam/hersheyland_canada/fr_ca/recipe/recipe-images/gaufres-au-chocolat-en-dessert.jpg"
                    alt="Délicieuse pâtisserie Deliza"
                    className="h-[420px] w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-[#E8D9D4] bg-[#FFF7F4] p-4">
                    <p className="text-sm font-medium text-[#6B6363]">Produit phare</p>
                    <p className="mt-2 text-lg font-bold text-[#2E2A2A]">
                      Gaufres Choco
                    </p>
                    <p className="mt-1 text-sm text-[#6B6363]">
                      Une gourmandise qui attire immédiatement l’œil.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-[#E8D9D4] bg-[#F6ECEE] p-4">
                    <p className="text-sm font-medium text-[#6B6363]">À partir de</p>
                    <p className="mt-2 text-3xl font-black text-[#7B2013]">
                      150 FCFA
                    </p>
                    <p className="mt-1 text-sm text-[#6B6363]">
                      Des prix accessibles et visibles tout de suite.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}