"use client";

import { Check, ArrowRight, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Pack Essentiel",
    price: "199",
    description:
      "Un logo professionnel, unique et propre pour bien démarrer.",
    features: [
      "3 propositions de logo",
      "2 séries de révisions",
      "Fichiers HD (PNG, SVG, PDF)",
      "Livraison sous 72h",
      "100% des droits inclus",
      "Brandboard basique",
    ],
    cta: "Passer commande",
    ctaLink: "https://comeup.com/fr/service/496740/creer-un-logo-intemporel-et-une-identite-visuelle-haut-de-gamme",
    popular: false,
  },
  {
    name: "Pack Pro",
    price: "399",
    description:
      "Affirmez votre professionnalisme avec une identité visuelle de haute qualité.",
    features: [
      "5 propositions de logo",
      "Révisions illimitées",
      "Fichiers HD (PNG, SVG, PDF, AI)",
      "Livraison sous 72h",
      "100% des droits inclus",
      "Brandboard complet",
      "Déclinaisons couleurs",
      "Carte de visite design",
    ],
    cta: "Passer commande",
    ctaLink: "https://www.malt.fr/profile/yacineben",
    popular: true,
  },
  {
    name: "Pack Signature",
    price: "899",
    description:
      "Développez votre image de marque haut de gamme, qui inspire confiance.",
    features: [
      "7 propositions de logo",
      "Révisions illimitées",
      "Tous formats professionnels",
      "Livraison sous 72h",
      "100% des droits inclus",
      "Brandbook complet",
      "Déclinaisons couleurs",
      "Carte de visite premium",
      "Papeterie complète",
      "Templates réseaux sociaux",
      "Guide d'utilisation",
    ],
    cta: "Passer commande",
    ctaLink: "https://www.malt.fr/profile/yacineben",
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="OFFER" className="py-24 md:py-32 relative">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <p className="text-sm font-semibold text-[#7c4dff] uppercase tracking-wider mb-4 border border-[#7c4dff]/20 bg-[#7c4dff]/10 inline-block px-4 py-1.5 rounded-full">
            Nos offres
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Des offres simples, pour une image qui marque
          </h2>
          <p className="text-lg text-white/60">
            Augmentez votre valeur perçue auprès de vos clients en choisissant
            l&apos;offre qui vous correspond.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 items-start lg:px-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border transition-transform duration-300 hover:-translate-y-2 overflow-hidden ${
                plan.popular
                  ? "bg-white border-white scale-105 z-10 shadow-[0_0_50px_rgba(124,77,255,0.4)]"
                  : "bg-white/5 border-white/10 backdrop-blur-xl mt-4"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="flex items-center justify-center gap-1.5 py-3 bg-[#0b0a1a] text-white text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-[#7c4dff]" />
                  Le plus populaire
                </div>
              )}

              {/* White Top Half (for popular card) or standard dark */}
              <div className={`p-8 ${plan.popular ? "bg-white text-[#0b0a1a]" : ""}`}>
                <p
                  className={`text-sm font-bold mb-3 uppercase tracking-wider ${
                    plan.popular ? "text-[#7c4dff]" : "text-[#9d7bff]"
                  }`}
                >
                  {plan.name}
                </p>

                <div className="flex items-baseline gap-1 mb-4">
                  <span
                    className={`text-6xl font-extrabold tracking-tight ${
                      plan.popular ? "text-[#0b0a1a]" : "text-white"
                    }`}
                  >
                    {plan.price}€
                  </span>
                </div>

                <p
                  className={`text-sm mb-6 leading-relaxed ${
                    plan.popular ? "text-[#0b0a1a]/70" : "text-white/60"
                  }`}
                >
                  {plan.description}
                </p>

                <a
                  href={plan.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full py-4 rounded-full text-base font-bold transition-all duration-300 mb-2 ${
                    plan.popular
                      ? "bg-[#1A1A2E] text-white hover:bg-[#7c4dff] shadow-lg shadow-[#1A1A2E]/20"
                      : "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  {plan.cta}
                  {plan.popular && <ArrowRight className="w-4 h-4" />}
                </a>
              </div>

              {/* Purple Gradient Bottom Half (for popular card) or standard dark list */}
              <div 
                className={`p-8 flex-1 ${
                  plan.popular ? "bg-gradient-to-br from-[#7c4dff] to-[#4F46E5] text-white" : "border-t border-white/5"
                }`}
              >
                <ul className="flex flex-col gap-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-3 text-sm ${
                        plan.popular ? "text-white/90 font-medium" : "text-white/70"
                      }`}
                    >
                      <Check
                        className={`w-5 h-5 flex-shrink-0 ${
                          plan.popular ? "text-white drop-shadow-md" : "text-[#7c4dff]"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Payment info */}
        <div className="text-center mt-16">
          <p className="text-sm text-white/40">
            Paiement sécurisé par{" "}
            <span className="font-semibold text-white/80">Malt</span> &{" "}
            <span className="font-semibold text-white/80">ComeUp</span>
          </p>
        </div>
      </div>
    </section>
  );
}
