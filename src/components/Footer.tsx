import { Mail, Globe, MapPin, MessageCircle } from "lucide-react";

const footerLinks = {
  navigation: [
    { label: "Pourquoi nous ?", href: "#WHY-US" },
    { label: "Portfolio", href: "#PORTFOLIO" },
    { label: "Avis", href: "#TESTIMONIAL" },
    { label: "Nos offres", href: "#OFFER" },
  ],
  legal: [
    { label: "Mentions Légales", href: "/legal" },
    { label: "CGV", href: "/cgv" },
  ],
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/visunyx_studio/",
      icon: Globe,
    },
    {
      label: "Pinterest",
      href: "https://fr.pinterest.com/visunyxstudio/",
      icon: MapPin,
    },
    {
      label: "WhatsApp",
      href: "tel:+33743335827",
      icon: MessageCircle,
    },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0a1a] py-16 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[100px] bg-[#7c4dff]/10 blur-[80px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7c4dff] to-[#4F46E5] flex items-center justify-center shadow-[0_0_15px_rgba(124,77,255,0.4)]">
                <span className="text-white font-black text-sm">V</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Visunyx</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              Studio de branding premium pour indépendants et TPE.
            </p>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <MapPin className="w-4 h-4 text-[#7c4dff]" />
              France
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
              Navigation
            </h4>
            <ul className="flex flex-col gap-4">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
              Légal
            </h4>
            <ul className="flex flex-col gap-4">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="mailto:contact@visunyx.com"
                  className="inline-flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#7c4dff]" />
                  contact@visunyx.com
                </a>
              </li>
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                  >
                    <link.icon className="w-4 h-4 text-[#7c4dff]" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Visunyx Studio. Tous droits réservés.
          </p>
          <p className="text-xs text-white/40">
            Création de branding premium en 72h
          </p>
        </div>
      </div>
    </footer>
  );
}
