import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/assets/2_Ancient_Egyptian_Hieroglyphics_Stock.png"
          alt="Hieroglyphs"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/85" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
            Stay Connected
          </span>
          <h2 className="font-[Cormorant_Garamond] text-4xl md:text-5xl text-white font-normal leading-[1.1] tracking-[-1px] mt-3 mb-4">
            Join Our Community
          </h2>
          <p className="text-white/60 text-base mb-10">
            Subscribe to receive exclusive content, early access to new
            articles, and special offers from our collection.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 text-[#bfa374]"
            >
              <Check className="w-5 h-5" />
              <span className="text-sm font-medium">
                Thank you for subscribing!
              </span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 bg-white/5 border border-[#bfa374]/30 py-3.5 px-5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#bfa374] transition-colors"
              />
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 bg-[#bfa374] text-[#0a0a0a] px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-white transition-colors"
              >
                Subscribe
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
