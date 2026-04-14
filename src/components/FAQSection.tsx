"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "Comment fonctionne le processus de création ?",
    answer:
      "Après votre commande, vous remplissez un questionnaire détaillé pour nous partager votre vision. Nous créons ensuite plusieurs propositions de logo sous 72h. Vous choisissez votre direction préférée, puis nous affinons ensemble à travers des séries de révisions jusqu'à la validation finale.",
  },
  {
    question: "Combien de temps faut-il pour recevoir mon logo ?",
    answer:
      "Vous recevez vos premières propositions sous 72h après réception de vos réponses au questionnaire. Chaque série de modifications est ensuite livrée sous 24 à 48h.",
  },
  {
    question: "Est-ce que j'obtiens les droits sur mon logo ?",
    answer:
      "Oui, 100 % des droits sont inclus dans chaque pack. Une fois le projet validé, vous êtes l'unique propriétaire de votre identité visuelle et pouvez l'utiliser sans restriction.",
  },
  {
    question: "Quelle est la différence entre les packs ?",
    answer:
      "Le Pack Essentiel inclut un logo professionnel avec brandboard basique. Le Pack Pro ajoute des révisions illimitées, des déclinaisons couleurs et une carte de visite. Le Pack Signature est une identité complète avec brandbook, papeterie et templates réseaux sociaux.",
  },
  {
    question: "Et si le résultat ne me plaît pas ?",
    answer:
      "Nous travaillons jusqu'à votre satisfaction. Le Pack Pro et Signature incluent des révisions illimitées. Notre processus structuré, basé sur votre questionnaire initial, garantit un résultat aligné avec vos attentes dès les premières propositions.",
  },
  {
    question: "Comment se passe le paiement ?",
    answer:
      "Le paiement se fait de manière sécurisée via nos plateformes partenaires Malt et ComeUp, qui protègent à la fois le client et le prestataire. Vous ne payez qu'une fois le projet validé.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 relative">
      <div className="max-w-[720px] mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-[#7c4dff] uppercase tracking-wider mb-4 border border-[#7c4dff]/20 bg-[#7c4dff]/10 inline-block px-4 py-1.5 rounded-full">
            F.A.Q
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            Vous avez des questions ?
          </h2>
          <p className="text-lg text-white/60">
            Ça tombe bien, nous avons les réponses !
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === index
                  ? "border-[#7c4dff]/40 bg-[#7c4dff]/5 shadow-[0_4px_20px_rgba(124,77,255,0.15)]"
                  : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
              >
                <span
                  className={`text-base md:text-lg font-semibold transition-colors ${
                    openIndex === index
                      ? "text-white"
                      : "text-white/80"
                  }`}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index
                      ? "rotate-180 text-[#7c4dff]"
                      : "text-white/40"
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-white/60 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="https://wa.me/33743335827"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nav inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold"
          >
            <MessageCircle className="w-5 h-5 text-[#7c4dff]" />
            J&apos;ai d&apos;autres questions
          </a>
        </div>
      </div>
    </section>
  );
}
