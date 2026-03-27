import { Bike, Clock3, MapPinned, MessageCircle } from "lucide-react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

export default function DeliveryInfo() {
  return (
    <section id="livraison" className="py-20">
      <div className="container-deliza">
        <Reveal>
          <SectionTitle
            badge="Livraison"
            title="Un service simple, rapide et pratique"
            text="Deliza mise sur une commande facile, une livraison ciblée et une expérience claire dès la première visite."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <Reveal delay={80}>
            <div className="rounded-[1.8rem] border border-[#E8D9D4] bg-gradient-to-br from-[#7B2013] to-[#5E140A] p-7 text-white shadow-[0_18px_50px_rgba(94,20,10,0.14)]">
              <div className="mb-4 inline-flex rounded-full bg-white/15 p-3 text-white">
                <Bike size={22} />
              </div>
              <h3 className="text-xl font-bold">Livraison uniquement</h3>
              <p className="mt-3 leading-7 text-white/80">
                Deliza se concentre uniquement sur la livraison pour vous servir
                plus simplement et plus rapidement.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-[1.8rem] border border-[#E8D9D4] bg-gradient-to-br from-[#E5394A] to-[#C92C3B] p-7 text-white shadow-[0_18px_50px_rgba(201,44,59,0.18)]">
              <div className="mb-4 inline-flex rounded-full bg-white/15 p-3 text-white">
                <MapPinned size={22} />
              </div>
              <h3 className="text-xl font-bold">Zone couverte</h3>
              <p className="mt-3 leading-7 text-white/85">
                Livraison à <strong>Yassa, Douala</strong>, avec une communication
                claire sur la zone desservie.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="rounded-[1.8rem] border border-[#E8D9D4] bg-[#2E2A2A] p-7 text-white shadow-[0_18px_50px_rgba(46,42,42,0.18)]">
              <div className="mb-4 inline-flex rounded-full bg-white/15 p-3 text-white">
                <Clock3 size={22} />
              </div>
              <h3 className="text-xl font-bold">Commande rapide</h3>
              <p className="mt-3 leading-7 text-white/80">
                En un clic, vous passez directement sur WhatsApp avec un message
                déjà prêt pour gagner du temps.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={260}>
          <div className="mt-10 overflow-hidden rounded-[2rem] border border-[#E8D9D4] bg-white shadow-[0_18px_50px_rgba(94,20,10,0.14)]">
            <div className="grid items-center gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-8 sm:p-10">
                <span className="inline-flex rounded-full border border-[#E8D9D4] bg-[#F6ECEE] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#7B2013]">
                  Commande facile
                </span>

                <h3 className="mt-5 text-3xl font-black leading-tight text-[#2E2A2A]">
                  Envie d’une pause gourmande ?
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-8 text-[#6B6363]">
                  Découvrez les produits, choisissez votre envie du moment et
                  commandez rapidement sur WhatsApp. Tout est pensé pour que ce
                  soit simple, clair et agréable.
                </p>

                <a
                  href="https://wa.me/237676638944?text=Bonjour%20Deliza%2C%20je%20veux%20commander."
                  target="_blank"
                  rel="noreferrer"
                  className="cta-button mt-8"
                >
                  <MessageCircle size={18} />
                  Commander maintenant
                </a>
              </div>

              <div className="relative min-h-[320px]">
                <img
                  src="https://bonnemaman.us/cdn/shop/articles/Bonne_Maman-Hazelnut_Chocolate_Crepes.png?v=1731700818&width=500"
                  alt="Commande Deliza"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#7B2013]/35 to-transparent" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}