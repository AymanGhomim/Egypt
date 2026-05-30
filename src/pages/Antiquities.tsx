import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Search,
  MapPin,
  Calendar,
  Ruler,
  Gem,
  X,
  Filter,
} from "lucide-react";
import { antiquities, antiquityCategories } from "@/data/antiquities";
import type { Antiquity } from "@/data/antiquities";

export default function Antiquities() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState<Antiquity | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = antiquities.filter((a) => {
    const matchesCategory =
      activeCategory === "All" || a.category === activeCategory;
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="pt-20 bg-[#f6f5f5] min-h-screen" ref={ref}>
      {/* Header */}
      <section className="bg-[#0a0a0a] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
              The Collection
            </span>
            <h1 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-[1.1] tracking-[-1px] mt-3 mb-4">
              Antiquities
            </h1>
            <p className="text-white/60 text-base max-w-2xl">
              Explore our museum-quality catalog of Ancient Egyptian artifacts,
              from golden treasures to monumental sculptures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-[#f0e6d2] py-6 sticky top-16 lg:top-20 z-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <Filter className="w-4 h-4 text-[#8a8a8a] mr-2 flex-shrink-0" />
              {antiquityCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-[#bfa374] text-[#0a0a0a]"
                      : "bg-[#f6f5f5] text-[#8a8a8a] hover:bg-[#0a0a0a] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8a8a]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artifacts..."
                className="w-full bg-[#f6f5f5] border-none py-2.5 pl-10 pr-4 text-sm text-[#0a0a0a] placeholder-[#8a8a8a] focus:outline-none focus:ring-1 focus:ring-[#bfa374]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.2, 1, 0.2, 1],
                }}
                onClick={() => setSelected(item)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#0a0a0a] mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.2,1)]">
                    <p className="text-white/80 text-xs line-clamp-2">
                      {item.description}
                    </p>
                    <span className="text-[#bfa374] text-[10px] tracking-[0.15em] uppercase mt-2 inline-block">
                      View Details
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-[#bfa374] text-[#0a0a0a] px-2 py-0.5 text-[9px] font-semibold tracking-[0.15em] uppercase">
                    {item.category}
                  </div>
                </div>
                <h3 className="font-[Cormorant_Garamond] text-lg text-[#0a0a0a] font-normal leading-tight group-hover:text-[#bfa374] transition-colors">
                  {item.name}
                </h3>
                <p className="text-[#8a8a8a] text-[11px] mt-1">
                  {item.period} | {item.dynasty}
                </p>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Gem className="w-12 h-12 text-[#bfa374]/30 mx-auto mb-4" />
              <p className="text-[#8a8a8a]">
                No antiquities found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-lg flex items-center justify-center p-4 lg:p-8"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 1, 0.2, 1] }}
            className="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-square lg:aspect-auto">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 space-y-6">
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-[#0a0a0a] text-white flex items-center justify-center hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-1">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#bfa374] uppercase">
                    {selected.category}
                  </span>
                  <h2 className="font-[Cormorant_Garamond] text-3xl lg:text-4xl text-[#0a0a0a] font-normal leading-tight">
                    {selected.name}
                  </h2>
                </div>

                <p className="text-[#8a8a8a] leading-relaxed">
                  {selected.description}
                </p>

                <div className="space-y-3 pt-4 border-t border-[#f0e6d2]">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-[#bfa374]" />
                    <span className="text-[#8a8a8a]">{selected.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Gem className="w-4 h-4 text-[#bfa374]" />
                    <span className="text-[#8a8a8a]">{selected.material}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Ruler className="w-4 h-4 text-[#bfa374]" />
                    <span className="text-[#8a8a8a]">
                      {selected.dimensions}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-[#bfa374]" />
                    <span className="text-[#8a8a8a]">
                      {selected.location}
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <span className="text-[11px] tracking-[0.15em] text-[#8a8a8a] uppercase">
                    Period: {selected.period} | Dynasty: {selected.dynasty}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
}
