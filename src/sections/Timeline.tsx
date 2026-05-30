import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { timelineEvents } from "@/data/timeline";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const active = timelineEvents[activeIndex];

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % timelineEvents.length);
  };

  const prev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + timelineEvents.length) % timelineEvents.length
    );
  };

  return (
    <section
      id="timeline"
      className="bg-[#0a0a0a] py-24 lg:py-32 overflow-hidden"
      ref={ref}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
            Through the Ages
          </span>
          <h2 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-[1.1] tracking-[-1px] mt-3">
            Historical Timeline
          </h2>
        </motion.div>

        {/* Timeline Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-16"
        >
          {/* Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-[#bfa374]/20 -translate-y-1/2" />

          {/* Points */}
          <div className="relative flex items-center justify-between overflow-x-auto pb-4 scrollbar-hide">
            {timelineEvents.map((event, index) => (
              <button
                key={event.id}
                onClick={() => setActiveIndex(index)}
                className="relative flex flex-col items-center gap-3 min-w-[100px] group"
              >
                <div
                  className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                    index === activeIndex
                      ? "bg-[#bfa374] border-[#bfa374] scale-125"
                      : "bg-transparent border-[#bfa374]/40 group-hover:border-[#bfa374]"
                  }`}
                />
                <span
                  className={`text-[10px] tracking-[0.1em] uppercase transition-colors duration-300 whitespace-nowrap ${
                    index === activeIndex
                      ? "text-[#bfa374]"
                      : "text-white/40 group-hover:text-white/60"
                  }`}
                >
                  {event.year}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5, ease: [0.2, 1, 0.2, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={active.image}
                alt={active.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/40 to-transparent" />
              <div className="absolute top-4 left-4 bg-[#bfa374] text-[#0a0a0a] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase">
                {active.period}
              </div>
            </div>

            {/* Text */}
            <div className="space-y-6">
              <span className="font-[Cormorant_Garamond] text-5xl text-[#bfa374]/40">
                {active.year}
              </span>
              <h3 className="font-[Cormorant_Garamond] text-3xl md:text-4xl text-white font-normal leading-[1.1]">
                {active.title}
              </h3>
              <p className="text-white/60 text-base leading-relaxed">
                {active.description}
              </p>

              {/* Navigation */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={prev}
                  className="w-12 h-12 border border-[#bfa374]/30 flex items-center justify-center text-[#bfa374] hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-all duration-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-white/40 text-sm">
                  {activeIndex + 1} / {timelineEvents.length}
                </span>
                <button
                  onClick={next}
                  className="w-12 h-12 border border-[#bfa374]/30 flex items-center justify-center text-[#bfa374] hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-all duration-300"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
