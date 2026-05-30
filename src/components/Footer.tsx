import { Link } from "react-router-dom";
import { Crown, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#bfa374]/20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <Crown className="w-5 h-5 text-[#bfa374]" />
              <span className="text-sm font-semibold tracking-[0.3em] text-white uppercase">
                Eternal Egypt
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              A digital museum dedicated to preserving and sharing the wonders
              of Ancient Egyptian civilization with the world.
            </p>
            <div className="flex items-center gap-3 text-white/40 text-sm">
              <MapPin className="w-4 h-4 text-[#bfa374]" />
              <span>Cairo, Egypt</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#bfa374] uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Articles", href: "/articles" },
                { label: "Antiquities", href: "/antiquities" },
                { label: "Store", href: "/store" },
                { label: "Timeline", href: "/#timeline" },
                { label: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/50 text-sm hover:text-[#bfa374] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#bfa374] uppercase">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Mail className="w-4 h-4 text-[#bfa374]" />
                <span>info@eternalegypt.com</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Phone className="w-4 h-4 text-[#bfa374]" />
                <span>+20 2 1234 5678</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <MapPin className="w-4 h-4 text-[#bfa374]" />
                <span>Tahrir Square, Cairo</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#bfa374] uppercase">
              Newsletter
            </h4>
            <p className="text-white/50 text-sm">
              Subscribe to receive updates on new articles, artifacts, and
              exclusive offers.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-white/5 border border-[#bfa374]/30 py-3 pl-4 pr-12 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#bfa374] transition-colors"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 text-[#bfa374] hover:text-white transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-[#bfa374] text-xs">
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; 2025 Eternal Egypt. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <span
                  key={item}
                  className="text-white/30 text-xs hover:text-[#bfa374] transition-colors cursor-pointer"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
