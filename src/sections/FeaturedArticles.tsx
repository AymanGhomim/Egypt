import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, User } from "lucide-react";
import { articles } from "@/data/articles";

const featured = articles.filter((a) => a.featured).slice(0, 3);

export default function FeaturedArticles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-white py-24 lg:py-32" ref={ref}>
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
              From the Archive
            </span>
            <h2 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-[#0a0a0a] font-normal leading-[1.1] tracking-[-1px] mt-3">
              Featured Articles
            </h2>
          </div>
          <Link
            to="/articles"
            className="group flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#0a0a0a] uppercase hover:text-[#bfa374] transition-colors"
          >
            View All Articles
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.2, 1, 0.2, 1],
              }}
            >
              <Link to={`/articles`} className="group block">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden mb-5">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#0a0a0a]/80 text-[#bfa374] px-2.5 py-1 text-[9px] font-semibold tracking-[0.15em] uppercase">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-[#8a8a8a] text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3 h-3" />
                      {article.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-[Cormorant_Garamond] text-xl md:text-2xl text-[#0a0a0a] font-normal leading-tight group-hover:text-[#bfa374] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-[#8a8a8a] text-sm leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.15em] text-[#bfa374] uppercase group-hover:gap-2.5 transition-all">
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
