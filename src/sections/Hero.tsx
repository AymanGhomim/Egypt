import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Scroll } from "lucide-react";
import { Link } from "react-router-dom";

const heroSlides = [
  {
    image: "/assets/7_6_035_Cairo_Egypt_Pyramid_Sunset.png",
    title: "TIMELESS WONDERS",
    subtitle: "Journey Through the Legacy of the Pharaohs",
  },
  {
    image: "/assets/4_Grand_Egyptian_Museum_The_Golden.png",
    title: "GOLDEN TREASURES",
    subtitle: "Discover the Splendor of Ancient Egyptian Art",
  },
  {
    image: "/assets/10_Interesting_Facts_About_Abu_Simbel.png",
    title: "ANCIENT TEMPLES",
    subtitle: "Explore the Sacred Monuments of a Lost World",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Background Images */}
      {heroSlides.map((slide, index) => (
        <motion.div
          key={index}
          initial={false}
          animate={{
            opacity: current === index ? 1 : 0,
            scale: current === index ? 1 : 1.1,
          }}
          transition={{ duration: 1.5, ease: [0.2, 1, 0.2, 1] }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/30 to-[#0a0a0a]/90" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-4"
        >
          <span className="text-[11px] font-semibold tracking-[0.4em] text-[#bfa374] uppercase">
            Digital Museum of Ancient Egypt
          </span>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8, ease: [0.2, 1, 0.2, 1] }}
          >
            <h1 className="font-[Cormorant_Garamond] text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-normal leading-[0.9] tracking-[-2px] mb-6">
              {heroSlides[current].title}
            </h1>
            <p className="text-white/60 text-base md:text-lg tracking-wide max-w-xl mx-auto mb-10">
              {heroSlides[current].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            to="/antiquities"
            className="group flex items-center gap-2 bg-[#bfa374] text-[#0a0a0a] px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-white transition-colors duration-300"
          >
            Explore Collection
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/articles"
            className="flex items-center gap-2 border border-white/30 text-white px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:border-[#bfa374] hover:text-[#bfa374] transition-colors duration-300"
          >
            Read Articles
            <Scroll className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-0.5 transition-all duration-500 ${
              current === index
                ? "w-8 bg-[#bfa374]"
                : "w-4 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 right-12 z-10 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase rotate-90 origin-center translate-y-8">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
