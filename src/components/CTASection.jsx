import { MessageCircle, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="py-20">
      <div className="container-deliza">
        <Reveal>
          <div className="overflow-hidden rounded-[2.2rem] border border-[#E8D9D4] bg-gradient-to-r from-[#7B2013] to-[#5E140A] shadow-[0_18px_50px_rgba(94,20,10,0.14)]">
            <div className="grid items-center gap-0 lg:grid-cols-2">
              <div className="p-8 sm:p-10 lg:p-12 text-white">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                  Deliza
                </span>

                <h2 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
                  Faites-vous livrer vos crêpes et gaufres préférées
                </h2>

                <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
                  Des produits gourmands, accessibles et prêts à être commandés en
                  quelques secondes sur WhatsApp.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="https://wa.me/237676638944?text=Bonjour%20Deliza%2C%20je%20souhaite%20commander."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#7B2013] transition duration-300 hover:-translate-y-0.5"
                  >
                    <MessageCircle size={18} />
                    Commander via WhatsApp
                  </a>

                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                  >
                    Voir le menu
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>

              <div className="relative h-full min-h-[340px] overflow-hidden">
                <img
                  src="https://mf.b37mrtl.ru/rbthmedia/images/2022.03/original/62444f2e2934246e076481a2.jpg"
                  alt="Pâtisserie Deliza"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#5E140A]/25 to-transparent" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}