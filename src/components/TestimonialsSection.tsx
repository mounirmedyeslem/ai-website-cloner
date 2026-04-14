"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Naim",
    company: "Social Strada",
    text: "Yacine et son équipe ont compris le fond de ma réflexion et l'ont retranscrit dans un logo qui est devenu mon identité. Ils ont mis en couleur et en image tous les sens de Social Strada. La patience, la disponibilité et le professionnalisme sont à souligner. Merci infiniment !",
    color: "#7c4dff",
  },
  {
    name: "Michelle",
    company: "Harvest Pak",
    text: "La vision a été parfaitement comprise et le résultat livré était soigné, professionnel et totalement aligné avec l'identité de marque. Une collaboration à renouveler sans hésitation, vivement recommandée pour toute personne recherchant un design de qualité.",
    color: "#651fff",
  },
  {
    name: "Eli",
    company: "TutorBee",
    text: "Après avoir examiné le travail de dizaines de designers, ce travail se démarque clairement. Véritable travail d'artiste visuel, parfaitement maîtrisé. Qualité irréprochable des visuels et communication honnête. Résultat impeccable.",
    color: "#4F46E5",
  },
  {
    name: "Andry",
    company: "Tohana",
    text: "Nous avons fait appel à Visunyx pour la modernisation d'un logo et nous sommes pleinement satisfaits du résultat ! Travail rapide, efficace et parfaitement en accord avec les attentes. Équipe très professionnelle.",
    color: "#00E5FF",
  },
  {
    name: "Lucas",
    company: "Jardinier",
    text: "Un service vraiment remarquable ! J'avais besoin d'un logo pour mon entreprise et tout a été fait en moins de 72h. Plusieurs propositions créatives, des révisions pertinentes. Le résultat final reflète parfaitement l'image.",
    color: "#FF3366",
  },
  {
    name: "Soren",
    company: "Glow Studio",
    text: "Une agence tout simplement remarquable. La communication est fluide et réactive, et le résultat livré dépasse largement mes attentes. La qualité du logo est impressionnante, du niveau de grandes agences.",
    color: "#FFA000",
  },
];

export function TestimonialsSection() {
  return (
    <section id="TESTIMONIAL" className="py-24 md:py-32 bg-white rounded-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] my-12 mx-4 md:mx-10 lg:mx-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7c4dff]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-[600px] mx-auto mb-16">
          <p className="text-sm font-semibold text-[#7c4dff] uppercase tracking-wider mb-4 border border-[#7c4dff]/20 bg-[#7c4dff]/5 inline-block px-4 py-1.5 rounded-full">
            Témoignages
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0b0a1a] leading-tight mb-6 tracking-tight">
            Approuvé par tous nos clients
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-6 border border-[#e8e8f0] bg-[#f8f7ff] rounded-full px-5 py-2.5 inline-flex shadow-sm">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                />
              ))}
            </div>
            <span className="ml-2 text-sm font-semibold text-[#0b0a1a]">
              5/5 sur Google
            </span>
          </div>
        </div>

        {/* Testimonials masonry grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group relative flex flex-col p-8 rounded-3xl bg-white border border-[#e8e8f0] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(124,77,255,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-[#7c4dff]/15 mb-6 group-hover:text-[#7c4dff]/30 transition-colors" />

              <p className="text-[#4A4A68] leading-relaxed flex-1 mb-8 text-base">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-[#e8e8f0]">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${testimonial.color}, ${testimonial.color}DD)`,
                  }}
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-base font-bold text-[#0b0a1a]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs font-medium text-[#8989A8] uppercase tracking-wide mt-0.5">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
