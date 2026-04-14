"use client";

import { ExternalLink } from "lucide-react";

const portfolioItems = [
  { name: "Glow Studio", category: "Agence Web", color: "#FF7B54" },
  { name: "Tohana", category: "Agence Media", color: "#00E5FF" },
  { name: "Silvrline", category: "Agence Marketing", color: "#7c4dff" },
  { name: "ParrainGo", category: "Plateforme", color: "#FF3366" },
  { name: "ExpTravel", category: "Agence de voyage", color: "#00C853" },
  { name: "Tube Automate", category: "Automatisation", color: "#FFA000" },
  { name: "Monsieur Melt", category: "Restauration", color: "#FF5252" },
  { name: "HDA", category: "Immobilier", color: "#536DFE" },
  { name: "Sharky Plaza", category: "Mall Shop", color: "#E040FB" },
  { name: "Greenbrier IT", category: "Développement", color: "#00B0FF" },
  { name: "Tools Media", category: "Marketing", color: "#F50057" },
  { name: "Webaroo", category: "Digital", color: "#1DE9B6" },
];

export function PortfolioSection() {
  return (
    <section id="PORTFOLIO" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute -left-[20%] top-[40%] w-[500px] h-[500px] bg-[#7c4dff]/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-[600px] mx-auto mb-16">
          <p className="text-sm font-semibold text-[#7c4dff] uppercase tracking-wider mb-4 border border-[#7c4dff]/20 bg-[#7c4dff]/10 inline-block px-4 py-1.5 rounded-full">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            Nos dernières créations
          </h2>
        </div>

        {/* Portfolio grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {portfolioItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            >
              {/* Placeholder logo area */}
              <div
                className="relative h-48 flex items-center justify-center p-6"
                style={{
                  background: `linear-gradient(180deg, ${item.color}0A 0%, rgba(255,255,255,0) 100%)`,
                }}
              >
                {/* Abstract logo representation */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}, ${item.color}99)`,
                  }}
                >
                  {item.name.charAt(0)}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0b0a1a]/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="btn-nav inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white border border-white/20">
                    Voir le projet
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 border-t border-white/5">
                <h3 className="text-base font-bold text-white mb-1">
                  {item.name}
                </h3>
                <span className="text-sm text-white/50">
                  {item.category}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
