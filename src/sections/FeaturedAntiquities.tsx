import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { antiquities } from "@/data/antiquities";

const featured = antiquities.slice(0, 6);

export default function FeaturedAntiquities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-[#f0e6d2] py-24 lg:py-32" ref={ref}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
              The Collection
            </span>
            <h2 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-[#0a0a0a] font-normal leading-[1.1] tracking-[-1px] mt-3">
              Featured Antiquities
            </h2>
          </div>
          <Link
            to="/antiquities"
            className="group flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#0a0a0a] uppercase hover:text-[#bfa374] transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.2, 1, 0.2, 1],
              }}
            >
              <Link to={`/antiquities`}>
                <div className="relative aspect-[4/5] overflow-hidden cursor-pointer group">
                  {/* Image */}
                  <div className="absolute inset-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:scale-105"
                    />
                  </div>

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-black/80 translate-x-[-110%] skew-x-[-20deg] transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:translate-x-[-10%]" />

                  {/* Text */}
                  <div className="absolute bottom-0 left-0 p-6 text-white z-10">
                    <h3 className="relative overflow-hidden m-0 font-[Cormorant_Garamond] text-2xl">
                      <span className="block translate-y-[110%] transition-transform duration-400 ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:translate-y-0">
                        {item.name}
                      </span>
                    </h3>
                    <p className="relative overflow-hidden m-0 mt-1 text-xs uppercase tracking-widest">
                      <span className="block translate-y-[110%] transition-transform duration-400 ease-[cubic-bezier(0.2,1,0.2,1)] delay-75 group-hover:translate-y-0">
                        {item.period}, {item.dynasty}
                      </span>
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
