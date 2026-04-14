"use client";

import { Shield, Sparkles, Zap, Crown, Layout, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Inspirez confiance dès le premier regard",
    description:
      "Une identité claire augmente votre crédibilité, votre valeur perçue et votre capacité à attirer les bons clients.",
  },
  {
    icon: Sparkles,
    title: "Démarquez-vous réellement",
    description:
      "Un logo unique, mémorable et cohérent. Pas un visuel générique ou déjà vu.",
  },
  {
    icon: Zap,
    title: "Lancez-vous sans effort",
    description:
      "Un questionnaire simple, un process fluide, une livraison rapide : tout est fait pour vous simplifier la vie.",
  },
  {
    icon: Crown,
    title: "Bénéficiez d'une identité premium",
    description:
      "Recevez en 72 heures un logo premium sans sacrifier ni la qualité ni votre budget.",
  },
  {
    icon: Layout,
    title: "Renforcez votre image",
    description:
      "Une identité cohérente sur tous vos supports : site, réseaux, print. Vous inspirez confiance et crédibilité au premier regard.",
  },
];

export function WhyUsSection() {
  return (
    <section id="WHY-US" className="py-24 md:py-32 relative">
      {/* Decorative background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <p className="text-sm font-semibold text-[#7c4dff] uppercase tracking-wider mb-4 border border-[#7c4dff]/20 bg-[#7c4dff]/10 inline-block px-4 py-1.5 rounded-full">
            Pourquoi choisir Visunyx ?
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight mb-6">
            La combinaison parfaite entre impact visuel et accessibilité
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Une image forte et professionnelle, sans délais interminables ni
            tarifs d&apos;agence marketing.
          </p>
        </div>

        {/* Feature cards - top row (2 larger cards) */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {features.slice(0, 2).map((feature) => (
            <div
              key={feature.title}
              className="card-hover group relative p-8 md:p-10 rounded-3xl overflow-hidden"
            >
              {/* Purple glow on hover */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#7c4dff]/20 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7c4dff] to-[#4F46E5] flex items-center justify-center mb-6 shadow-lg shadow-[#7c4dff]/20">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-white/60 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature cards - bottom row (3 smaller cards) */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.slice(2).map((feature) => (
            <div
              key={feature.title}
              className="card-hover group relative p-8 rounded-3xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7c4dff]/15 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:border-[#7c4dff]/50 transition-colors">
                  <feature.icon className="w-5 h-5 text-[#9d7bff]" />
                </div>
                <h4 className="text-lg font-bold text-white mb-3">
                  {feature.title}
                </h4>
                <p className="text-sm text-white/60 leading-relaxed lg:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom text + CTA */}
        <div className="text-center mt-16">
          <a
            href="#OFFER"
            className="btn-purple inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold tracking-wide"
          >
            Découvrez nos offres
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
