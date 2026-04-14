"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Pourquoi nous ?", href: "#WHY-US" },
  { label: "Portfolio", href: "#PORTFOLIO" },
  { label: "Avis", href: "#TESTIMONIAL" },
  { label: "Nos offres", href: "#OFFER" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0b0a1a]/80 backdrop-blur-xl shadow-lg border-b border-white/5"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7c4dff] to-[#4F46E5] flex items-center justify-center shadow-[0_0_15px_rgba(124,77,255,0.4)] group-hover:shadow-[0_0_25px_rgba(124,77,255,0.6)] transition-all">
            <span className="text-white font-black text-sm">V</span>
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            Visunyx
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="/en"
            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            EN
          </a>
          <a
            href="https://wa.me/33743335827"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nav inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
          >
            Nous contacter
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-white/70 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0b0a1a]/95 backdrop-blur-3xl border-t border-white/10 animate-fade-in absolute w-full left-0 shadow-2xl">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-white/90 hover:text-[#7c4dff] transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-6 border-t border-white/10">
              <a
                href="/en"
                className="text-sm font-medium text-white/70"
              >
                En
              </a>
              <a
                href="https://wa.me/33743335827"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-nav flex-1 text-center justify-center px-5 py-3 rounded-xl text-sm font-semibold"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
