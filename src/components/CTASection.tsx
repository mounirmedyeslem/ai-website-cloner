"use client";

import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#7c4dff]/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[800px] mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-8">
          Chaque jour avec une image moyenne vous coûte des opportunités.{" "}
          <br className="hidden md:block"/>
          <span className="text-gradient">
            Corrigez ça en 72h
          </span>
        </h2>
        <p className="text-xl text-white/60 mb-12 max-w-[600px] mx-auto leading-relaxed">
          Donnez à votre projet l&apos;image qu&apos;il mérite. Gagnez en
          crédibilité, attirez les bons clients et inspirez confiance dès le
          premier regard.
        </p>
        <a
          href="#OFFER"
          className="btn-purple inline-flex items-center gap-2.5 px-10 py-5 rounded-full text-lg font-bold tracking-wide"
        >
          Voir les offres
          <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
