import { Link } from "react-router-dom";
import { Facebook, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary/60 border-t border-border">
    <div className="container-main py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h3 className="font-heading text-xl font-bold mb-2">K &amp; M Petal Dreams</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Handmade pipe cleaner flowers crafted with love in Pitabeddara, Matara, Sri Lanka. 🌸
          </p>
          <p className="text-xs text-muted-foreground mt-3">Island-wide Delivery&nbsp;|&nbsp;COD&nbsp;/&nbsp;Bank Transfer</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["/", "/shop", "/about", "/offers", "/contact"].map((path) => (
              <li key={path}>
                <Link to={path} className="text-muted-foreground hover:text-foreground transition-colors">
                  {path === "/" ? "Home" : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact / Socials */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-2">Get in Touch</h4>
          <p className="text-sm text-muted-foreground mb-1">
            <Mail className="inline w-4 h-4 mr-1" /> kmpetaldreams@gmail.com
          </p>
          <p className="text-sm text-muted-foreground mb-3">📍 Pitabeddara, Matara, Sri Lanka</p>
          <div className="flex gap-4">
            <a href="https://facebook.com/KMCraft" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:scale-110 transition-transform">
              <Facebook size={20} />
            </a>
            <a href="https://tiktok.com/@KMCraft" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:scale-110 transition-transform text-foreground">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.73a8.19 8.19 0 004.76 1.52V6.8a4.84 4.84 0 01-1-.11z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-border text-center text-xs text-muted-foreground">
        © 2026 K &amp; M Petal Dreams. Handmade in Sri Lanka 🇱🇰
      </div>
    </div>
  </footer>
);

export default Footer;
