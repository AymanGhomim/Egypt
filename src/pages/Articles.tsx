import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Search,
  Clock,
  User,
  ArrowRight,
  Tag,
  BookOpen,
} from "lucide-react";
import { articles, articleCategories } from "@/data/articles";

export default function Articles() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const articlesPerPage = 6;

  const filtered = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / articlesPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * articlesPerPage,
    currentPage * articlesPerPage
  );

  // Hero article
  const heroArticle = articles.find((a) => a.featured);

  return (
    <main className="pt-20 bg-white min-h-screen" ref={ref}>
      {/* Header */}
      <section className="bg-[#f6f5f5] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
              The Archive
            </span>
            <h1 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-[#0a0a0a] font-normal leading-[1.1] tracking-[-1px] mt-3 mb-4">
              Historical Articles
            </h1>
            <p className="text-[#8a8a8a] text-base max-w-2xl">
              Explore our collection of meticulously researched articles about
              Ancient Egyptian civilization, from the dawn of the pharaohs to
              the Ptolemaic era.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hero Article */}
      {heroArticle && (
        <section className="py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src={heroArticle.image}
                  alt={heroArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#bfa374] text-[#0a0a0a] px-3 py-1 text-[10px] font-semibold tracking-[0.15em] uppercase">
                  Featured
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex items-center gap-4 text-[#8a8a8a] text-[11px]">
                  <span className="text-[#bfa374] font-semibold tracking-[0.15em] uppercase">
                    {heroArticle.category}
                  </span>
                  <span>|</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    {heroArticle.readTime}
                  </span>
                </div>
                <h2 className="font-[Cormorant_Garamond] text-3xl md:text-4xl text-[#0a0a0a] font-normal leading-tight">
                  {heroArticle.title}
                </h2>
                <p className="text-[#8a8a8a] leading-relaxed">
                  {heroArticle.excerpt}
                </p>
                <div className="flex items-center gap-2 text-[#8a8a8a] text-xs">
                  <User className="w-3.5 h-3.5" />
                  <span>{heroArticle.author}</span>
                  <span className="mx-2">|</span>
                  <span>{heroArticle.date}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {heroArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 text-[10px] tracking-[0.1em] text-[#8a8a8a] uppercase bg-[#f6f5f5] px-2 py-1"
                    >
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.15em] text-[#bfa374] uppercase mt-2 hover:gap-3 transition-all">
                  Read Full Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Filters */}
      <section className="border-t border-[#f0e6d2] py-8">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {articleCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`whitespace-nowrap px-4 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-[#0a0a0a] text-white"
                      : "bg-[#f6f5f5] text-[#8a8a8a] hover:bg-[#0a0a0a] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8a8a]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search articles..."
                className="w-full bg-[#f6f5f5] border-none py-2.5 pl-10 pr-4 text-sm text-[#0a0a0a] placeholder-[#8a8a8a] focus:outline-none focus:ring-1 focus:ring-[#bfa374]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {paginated.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginated.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.2, 1, 0.2, 1],
                  }}
                  className="group"
                >
                  <div className="relative aspect-[16/10] overflow-hidden mb-4">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-[#0a0a0a]/80 text-[#bfa374] px-2 py-0.5 text-[9px] font-semibold tracking-[0.15em] uppercase">
                      {article.category}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-[#8a8a8a] text-[11px]">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="font-[Cormorant_Garamond] text-xl text-[#0a0a0a] font-normal leading-tight group-hover:text-[#bfa374] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-[#8a8a8a] text-sm line-clamp-2">
                      {article.excerpt}
                    </p>
                    <button className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#bfa374] uppercase pt-1 group-hover:gap-2.5 transition-all">
                      Read More
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <BookOpen className="w-12 h-12 text-[#bfa374]/30 mx-auto mb-4" />
              <p className="text-[#8a8a8a]">
                No articles found matching your criteria.
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 flex items-center justify-center text-sm font-medium transition-all ${
                    currentPage === i + 1
                      ? "bg-[#0a0a0a] text-white"
                      : "bg-[#f6f5f5] text-[#8a8a8a] hover:bg-[#0a0a0a] hover:text-white"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
