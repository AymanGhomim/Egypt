import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";

const featured = products.slice(0, 4);

export default function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  return (
    <section className="bg-[#0a0a0a] py-24 lg:py-32" ref={ref}>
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
              The Store
            </span>
            <h2 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-[1.1] tracking-[-1px] mt-3">
              Featured Products
            </h2>
          </div>
          <Link
            to="/store"
            className="group flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-white uppercase hover:text-[#bfa374] transition-colors"
          >
            Shop All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.2, 1, 0.2, 1],
              }}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden bg-[#141414] mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:scale-105"
                />

                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-[#bfa374] text-[#0a0a0a] px-2 py-0.5 text-[9px] font-semibold tracking-[0.15em] uppercase">
                    {product.badge}
                  </div>
                )}

                {/* Actions */}
                <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.2,1,0.2,1)]">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product);
                    }}
                    className="flex-1 bg-[#bfa374] text-[#0a0a0a] py-2.5 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-[0.15em] uppercase hover:bg-white transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(product);
                    }}
                    className={`w-10 h-10 flex items-center justify-center transition-colors ${
                      isInWishlist(product.id)
                        ? "bg-red-500 text-white"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-current" : ""}`}
                    />
                  </button>
                </div>
              </div>

              <Link to="/store">
                <h3 className="text-white text-sm font-medium mb-1 group-hover:text-[#bfa374] transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-[#bfa374] font-semibold text-sm">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-white/40 text-sm line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
