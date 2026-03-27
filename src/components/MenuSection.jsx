import { MessageCircle, ArrowRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { menuItems } from "../data/menu";

export default function MenuSection() {
  return (
    <section id="menu" className="py-20">
      <div className="container-deliza">
        <Reveal>
          <SectionTitle
            badge="Notre menu"
            title="Des produits mis en valeur pour donner faim dès le premier regard"
            text="Chaque carte est pensée pour exposer clairement le produit, son prix et sa valeur. Tu pourras ensuite remplacer les images temporaires par les vraies photos."
          />
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {menuItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 80}>
              <article className="group overflow-hidden rounded-[2rem] border border-deliza-line bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-card">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-deliza-wine shadow-soft">
                    {item.tag}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-deliza-text">{item.name}</h3>
                      <p className="mt-2 text-sm leading-7 text-deliza-soft">
                        {item.description}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-deliza-blush px-4 py-3 text-right">
                      <p className="text-xs uppercase tracking-[0.16em] text-deliza-soft">
                        Prix
                      </p>
                      <p className="text-lg font-black text-deliza-wine">{item.price}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/237676638944?text=Bonjour%20Deliza%2C%20je%20souhaite%20commander%20:${encodeURIComponent(
                        item.name
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-button flex-1"
                    >
                      <MessageCircle size={18} />
                      Commander
                    </a>

                    <a href="#contact" className="cta-button-light flex-1">
                      Plus d’infos
                      <ArrowRight size={18} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}