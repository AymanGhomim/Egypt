import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function EditorialIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-white py-24 lg:py-32" ref={ref}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.2, 1, 0.2, 1] }}
            className="space-y-8"
          >
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
              About the Museum
            </span>
            <h2 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-[#0a0a0a] font-normal leading-[1.1] tracking-[-1px]">
              Ancient Egypt was a civilization of extraordinary depth
            </h2>
            <div className="space-y-4">
              <p className="text-[#8a8a8a] text-base leading-relaxed">
                For over three millennia, Ancient Egypt stood as one of the most
                magnificent civilizations the world has ever known. From the
                towering pyramids of Giza to the intricate hieroglyphic scripts,
                the legacy of the pharaohs continues to captivate and inspire.
              </p>
              <p className="text-[#8a8a8a] text-base leading-relaxed">
                Eternal Egypt is dedicated to preserving and sharing this rich
                heritage through meticulously researched articles, detailed
                artifact documentation, and authentic educational content. Our
                mission is to combat historical misinformation and celebrate the
                true wonders of Egyptian civilization.
              </p>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <span className="font-[Cormorant_Garamond] text-4xl text-[#bfa374]">
                  3,000+
                </span>
                <p className="text-[11px] tracking-[0.2em] text-[#8a8a8a] uppercase mt-1">
                  Years of History
                </p>
              </div>
              <div className="w-px h-12 bg-[#bfa374]/30" />
              <div>
                <span className="font-[Cormorant_Garamond] text-4xl text-[#bfa374]">
                  700+
                </span>
                <p className="text-[11px] tracking-[0.2em] text-[#8a8a8a] uppercase mt-1">
                  Hieroglyphic Signs
                </p>
              </div>
              <div className="w-px h-12 bg-[#bfa374]/30" />
              <div>
                <span className="font-[Cormorant_Garamond] text-4xl text-[#bfa374]">
                  170+
                </span>
                <p className="text-[11px] tracking-[0.2em] text-[#8a8a8a] uppercase mt-1">
                  Pharaohs Ruled
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.2, 1, 0.2, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/assets/7_6_035_Cairo_Egypt_Pyramid_Sunset.png"
                alt="Pyramids at golden hour"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-[#bfa374]/40" />
            <div className="absolute -top-6 -right-6 w-24 h-24 border border-[#bfa374]/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
