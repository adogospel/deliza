import { Heart, Sparkles, MapPin } from "lucide-react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="apropos" className="py-20">
      <div className="container-deliza grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionTitle
            badge="L’univers Deliza"
            title="Une marque gourmande, locale et accueillante"
            text="Deliza met en avant des crêpes et gaufres livrées avec soin à Yassa, Douala. Le site doit inspirer confiance, donner faim et transformer la visite en commande."
            align="left"
          />
        </Reveal>

        <div className="grid gap-5">
          <Reveal delay={80}>
            <div className="rounded-[1.8rem] border border-deliza-line bg-white p-6 shadow-soft">
              <div className="mb-4 inline-flex rounded-full bg-deliza-blush p-3 text-deliza-red">
                <Heart size={20} />
              </div>
              <h3 className="text-xl font-bold text-deliza-text">Une identité chaleureuse</h3>
              <p className="mt-2 leading-7 text-deliza-soft">
                On sent immédiatement la pâtisserie, la douceur et le côté fait
                avec attention.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-[1.8rem] border border-deliza-line bg-white p-6 shadow-soft">
              <div className="mb-4 inline-flex rounded-full bg-deliza-blush p-3 text-deliza-red">
                <Sparkles size={20} />
              </div>
              <h3 className="text-xl font-bold text-deliza-text">Une présence marketing</h3>
              <p className="mt-2 leading-7 text-deliza-soft">
                Le site est conçu pour mettre les produits au centre avec des appels
                à l’action visibles et naturels.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="rounded-[1.8rem] border border-deliza-line bg-white p-6 shadow-soft">
              <div className="mb-4 inline-flex rounded-full bg-deliza-blush p-3 text-deliza-red">
                <MapPin size={20} />
              </div>
              <h3 className="text-xl font-bold text-deliza-text">Livraison ciblée</h3>
              <p className="mt-2 leading-7 text-deliza-soft">
                Le message est clair : Deliza livre à Yassa, Douala, sans confusion
                avec un service sur place.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}