import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Eye, BookOpen, Globe, Shield, Heart } from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Education",
    description:
      "We believe in the power of knowledge to inspire and transform. Every article is meticulously researched to ensure accuracy.",
  },
  {
    icon: Shield,
    title: "Authenticity",
    description:
      "We are committed to presenting historical facts without embellishment or distortion, fighting misinformation about Egyptian history.",
  },
  {
    icon: Globe,
    title: "Accessibility",
    description:
      "Our platform makes the wonders of ancient Egypt accessible to everyone, everywhere, breaking down barriers to cultural education.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "Driven by a deep love for Egyptian heritage, we pour our hearts into every piece of content we create.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <main className="pt-20 bg-white min-h-screen" ref={ref}>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/7_6_035_Cairo_Egypt_Pyramid_Sunset.png"
            alt="Pyramids"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/70" />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
              Our Story
            </span>
            <h1 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-7xl text-white font-normal leading-[1.1] tracking-[-1px] mt-3 mb-6">
              Preserving the Legacy
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Eternal Egypt was born from a passion for one of history's
              greatest civilizations and a desire to share its wonders with the
              world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="w-14 h-14 bg-[#f0e6d2] flex items-center justify-center">
                <Target className="w-6 h-6 text-[#bfa374]" />
              </div>
              <h2 className="font-[Cormorant_Garamond] text-3xl md:text-4xl text-[#0a0a0a] font-normal">
                Our Mission
              </h2>
              <p className="text-[#8a8a8a] leading-relaxed">
                Eternal Egypt is dedicated to preserving, documenting, and
                sharing the rich cultural heritage of Ancient Egyptian
                civilization. Our mission is to provide a comprehensive,
                accurate, and engaging digital platform that serves as both an
                educational resource and a celebration of one of humanity's most
                remarkable achievements.
              </p>
              <p className="text-[#8a8a8a] leading-relaxed">
                We strive to combat historical misinformation by presenting
                well-researched, peer-reviewed content that honors the true
                legacy of ancient Egypt. Through our articles, artifact
                documentation, and educational initiatives, we aim to inspire a
                new generation of Egypt enthusiasts and scholars.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="w-14 h-14 bg-[#f0e6d2] flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#bfa374]" />
              </div>
              <h2 className="font-[Cormorant_Garamond] text-3xl md:text-4xl text-[#0a0a0a] font-normal">
                Our Vision
              </h2>
              <p className="text-[#8a8a8a] leading-relaxed">
                We envision Eternal Egypt as the world's premier digital
                destination for ancient Egyptian history and culture. Our goal
                is to create an immersive experience that rivals the world's
                greatest museums, making the wonders of Egypt accessible to
                everyone regardless of their location or background.
              </p>
              <p className="text-[#8a8a8a] leading-relaxed">
                By 2030, we aim to build the most comprehensive online archive
                of Egyptian antiquities, partner with leading museums and
                universities worldwide, and establish scholarship programs that
                support the next generation of Egyptologists.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f6f5f5] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-16"
          >
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
              What Drives Us
            </span>
            <h2 className="font-[Cormorant_Garamond] text-4xl md:text-5xl text-[#0a0a0a] font-normal leading-[1.1] tracking-[-1px] mt-3">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="bg-white p-8 space-y-4 group hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-[#f0e6d2] flex items-center justify-center group-hover:bg-[#bfa374] transition-colors duration-300">
                  <value.icon className="w-5 h-5 text-[#bfa374] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-[Cormorant_Garamond] text-xl text-[#0a0a0a]">
                  {value.title}
                </h3>
                <p className="text-[#8a8a8a] text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Awareness */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="/assets/8_Great_Sphinx_of_Giza_Photos_Nose.png"
                alt="The Great Sphinx"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/20 to-transparent" />
            </div>
            <div className="space-y-6">
              <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
                Cultural Impact
              </span>
              <h2 className="font-[Cormorant_Garamond] text-3xl md:text-4xl text-[#0a0a0a] font-normal leading-[1.1]">
                Fighting Misinformation, Celebrating Truth
              </h2>
              <p className="text-[#8a8a8a] leading-relaxed">
                In an age of widespread historical misinformation, Eternal Egypt
                stands as a beacon of accuracy and integrity. We work closely
                with leading Egyptologists, archaeologists, and historians to
                ensure that every piece of content we publish is grounded in
                rigorous research and peer review.
              </p>
              <p className="text-[#8a8a8a] leading-relaxed">
                Our cultural awareness initiatives extend beyond the digital
                platform. We collaborate with schools, universities, and museums
                to develop educational programs that introduce young minds to
                the wonders of ancient Egyptian civilization.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-4">
                <div className="text-center">
                  <span className="font-[Cormorant_Garamond] text-3xl text-[#bfa374]">
                    50+
                  </span>
                  <p className="text-[11px] tracking-[0.1em] text-[#8a8a8a] uppercase mt-1">
                    Partner Museums
                  </p>
                </div>
                <div className="text-center">
                  <span className="font-[Cormorant_Garamond] text-3xl text-[#bfa374]">
                    200+
                  </span>
                  <p className="text-[11px] tracking-[0.1em] text-[#8a8a8a] uppercase mt-1">
                    Scholarly Articles
                  </p>
                </div>
                <div className="text-center">
                  <span className="font-[Cormorant_Garamond] text-3xl text-[#bfa374]">
                    1M+
                  </span>
                  <p className="text-[11px] tracking-[0.1em] text-[#8a8a8a] uppercase mt-1">
                    Annual Visitors
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
