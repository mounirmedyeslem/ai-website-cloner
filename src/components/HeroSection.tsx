"use client";

import { ArrowRight, Star } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background decorations - Dark Theme Glowing Orbs */}
      <div className="glow-orb top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#7c4dff]/20" />
      <div className="glow-orb top-[40%] right-[-10%] w-[500px] h-[500px] bg-[#4F46E5]/20" />
      <div className="glow-orb bottom-[-20%] left-[20%] w-[800px] h-[400px] bg-[#7c4dff]/10" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)"
        }}
      />

      <div className="relative z-10 max-w-[800px] mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]"
              />
            ))}
          </div>
          <span className="text-sm font-medium text-white/80">
            Noté 5/5 sur Google
          </span>
        </div>

        {/* Main heading */}
        <h1
          className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-8 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Avec notre Méthode{" "}
          <span className="text-gradient">LUNYX™</span>
          <br className="hidden md:block"/>
          , recevez une identité premium en{" "}
          <span className="text-gradient">72h</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg md:text-xl text-white/70 max-w-[650px] mx-auto mb-10 leading-relaxed animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          Conçue par des designers humains et pensée pour renforcer votre
          crédibilité, sans délais, sans complexité, dès{" "}
          <span className="font-semibold text-white">199 €</span>.
        </p>

        {/* CTA Button */}
        <div
          className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href="#OFFER"
            className="btn-purple inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-bold tracking-wide"
          >
            Découvrez nos offres
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        {/* Google rating secondary text */}
        <a
          href="https://www.google.com/search?q=Visunyx+Studio+Reviews"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-10 text-sm text-white/50 hover:text-white transition-colors animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          Découvrez pourquoi nos clients nous font confiance
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
