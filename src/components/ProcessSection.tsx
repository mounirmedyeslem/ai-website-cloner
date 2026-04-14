"use client";

import { ClipboardList, Palette, MessageSquare, Package } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "On clarifie votre vision",
    subtitle:
      "Après votre commande, vous remplissez un questionnaire structuré. Il nous permet de cerner votre vision, vos objectifs, votre cible et vos concurrents.",
    color: "#7c4dff",
  },
  {
    number: "02",
    icon: Palette,
    title: "On crée vos concepts",
    subtitle:
      "Nos designers développent plusieurs directions visuelles à partir de vos réponses. Vous recevez vos premières propositions sous 72h.",
    color: "#4F46E5",
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "On ajuste ensemble",
    subtitle:
      "Vous partagez vos retours via un formulaire de révision simple et rapide. Chaque série de modifications est livrée sous 24 à 48h, jusqu'à validation finale.",
    color: "#9d7bff",
  },
  {
    number: "04",
    icon: Package,
    title: "On livre votre identité",
    subtitle:
      "Vous recevez tous vos fichiers professionnels (logo, déclinaisons, brandboard), avec 100 % des droits inclus.",
    color: "#7c4dff",
  },
];

export function ProcessSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Massive central purple aura background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#7c4dff]/15 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <p className="text-sm font-semibold text-[#7c4dff] uppercase tracking-wider mb-4 border border-[#7c4dff]/20 bg-[#7c4dff]/10 inline-block px-4 py-1.5 rounded-full">
            Méthode LUNYX™
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            Comment ça fonctionne ?
          </h2>
          <p className="text-lg text-white/60">
            Un process structuré et rapide, pensé pour livrer une identité visuelle
            professionnelle sans complexité inutile.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="card-hover group relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden"
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Connecting line on desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[4.5rem] -right-3 w-6 h-[1px] bg-gradient-to-r from-white/20 to-transparent z-20" />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}, ${step.color}99)`,
                      boxShadow: `0 0 20px ${step.color}40`,
                    }}
                  >
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-4xl font-extrabold text-white/10 select-none">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-4">
                  {step.title}
                </h3>

                <p className="text-white/60 leading-relaxed">
                  {step.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
