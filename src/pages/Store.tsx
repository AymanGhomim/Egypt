import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Heart,
  Star,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Check,
  Filter,
} from "lucide-react";
import { products, productCategories } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/data/products";

export default function Store() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({ name: "", email: "", address: "" });
  const [checkoutErrors, setCheckoutErrors] = useState<Record<string, string>>({});
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    cartTotal,
    cartCount,
  } = useStore();

  const filtered = products.filter((p) => {
    const matchesCategory =
      activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCheckout = () => {
    setShowCheckout(true);
  };

  const completeCheckout = () => {
    const errors: Record<string, string> = {};
    if (!checkoutForm.name.trim()) errors.name = "Name is required";
    if (!checkoutForm.email.trim() || !/\S+@\S+\.\S+/.test(checkoutForm.email)) errors.email = "Valid email is required";
    if (!checkoutForm.address.trim()) errors.address = "Address is required";
    if (Object.keys(errors).length > 0) {
      setCheckoutErrors(errors);
      return;
    }
    setCheckoutErrors({});
    setCheckoutComplete(true);
    clearCart();
    setCheckoutForm({ name: "", email: "", address: "" });
    setTimeout(() => {
      setShowCheckout(false);
      setCheckoutComplete(false);
      setShowCart(false);
    }, 2500);
  };

  return (
    <main className="pt-20 bg-[#f6f5f5] min-h-screen" ref={ref}>
      {/* Header */}
      <section className="bg-[#0a0a0a] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div>
              <span className="text-[11px] font-semibold tracking-[0.3em] text-[#bfa374] uppercase">
                The Shop
              </span>
              <h1 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-white font-normal leading-[1.1] tracking-[-1px] mt-3">
                Collection Store
              </h1>
              <p className="text-white/60 text-base mt-3 max-w-xl">
                Authentic Egyptian-inspired jewelry, sculptures, and home decor
                crafted with museum-quality detail.
              </p>
            </div>
            <button
              onClick={() => setShowCart(true)}
              className="relative flex items-center gap-3 bg-[#bfa374] text-[#0a0a0a] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-white transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-white text-[#0a0a0a] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-[#f0e6d2] py-6 sticky top-16 lg:top-20 z-30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <Filter className="w-4 h-4 text-[#8a8a8a] mr-2 flex-shrink-0" />
              {productCategories.map((cat) => (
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
                placeholder="Search products..."
                className="w-full bg-[#f6f5f5] border-none py-2.5 pl-10 pr-4 text-sm text-[#0a0a0a] placeholder-[#8a8a8a] focus:outline-none focus:ring-1 focus:ring-[#bfa374]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.2, 1, 0.2, 1],
                }}
                className="group bg-white"
              >
                {/* Image */}
                <div
                  className="relative aspect-square overflow-hidden bg-[#141414] cursor-pointer"
                  onClick={() => setSelected(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:scale-105"
                  />
                  {product.badge && (
                    <div className="absolute top-3 left-3 bg-[#bfa374] text-[#0a0a0a] px-2 py-0.5 text-[9px] font-semibold tracking-[0.15em] uppercase">
                      {product.badge}
                    </div>
                  )}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#0a0a0a]/80 px-2 py-1">
                    <Star className="w-3 h-3 text-[#bfa374] fill-[#bfa374]" />
                    <span className="text-white text-[10px]">
                      {product.rating}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div>
                    <span className="text-[10px] tracking-[0.15em] text-[#8a8a8a] uppercase">
                      {product.category}
                    </span>
                    <h3
                      className="text-[#0a0a0a] text-base font-medium mt-1 cursor-pointer hover:text-[#bfa374] transition-colors"
                      onClick={() => setSelected(product)}
                    >
                      {product.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[#bfa374] font-semibold text-lg">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-[#8a8a8a] text-sm line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-[#0a0a0a] text-white py-2.5 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-[0.15em] uppercase hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`w-10 h-10 flex items-center justify-center border transition-colors ${
                        isInWishlist(product.id)
                          ? "bg-red-50 border-red-200 text-red-500"
                          : "border-[#e5e5e5] text-[#8a8a8a] hover:border-[#bfa374] hover:text-[#bfa374]"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-current" : ""}`}
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 text-[#bfa374]/30 mx-auto mb-4" />
              <p className="text-[#8a8a8a]">
                No products found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Product Detail Modal */}
      <AnimatePresence>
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
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4, ease: [0.2, 1, 0.2, 1] }}
              className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative aspect-square">
                  <img
                    src={selected.image}
                    alt={selected.name}
                    className="w-full h-full object-cover"
                  />
                  {selected.badge && (
                    <div className="absolute top-4 left-4 bg-[#bfa374] text-[#0a0a0a] px-3 py-1 text-[10px] font-semibold tracking-[0.15em] uppercase">
                      {selected.badge}
                    </div>
                  )}
                </div>
                <div className="p-8 lg:p-10 space-y-5 relative">
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-[#0a0a0a] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div>
                    <span className="text-[10px] tracking-[0.15em] text-[#8a8a8a] uppercase">
                      {selected.category}
                    </span>
                    <h2 className="font-[Cormorant_Garamond] text-3xl text-[#0a0a0a] font-normal mt-1">
                      {selected.name}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(selected.rating)
                              ? "text-[#bfa374] fill-[#bfa374]"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[#8a8a8a] text-sm">
                      ({selected.reviews} reviews)
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[#bfa374] font-semibold text-2xl">
                      ${selected.price.toFixed(2)}
                    </span>
                    {selected.originalPrice && (
                      <span className="text-[#8a8a8a] line-through">
                        ${selected.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <p className="text-[#8a8a8a] leading-relaxed">
                    {selected.description}
                  </p>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => {
                        addToCart(selected);
                        setSelected(null);
                      }}
                      className="flex-1 bg-[#0a0a0a] text-white py-3.5 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.15em] uppercase hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(selected)}
                      className={`w-12 h-12 flex items-center justify-center border transition-colors ${
                        isInWishlist(selected.id)
                          ? "bg-red-50 border-red-200 text-red-500"
                          : "border-[#e5e5e5] text-[#8a8a8a] hover:border-[#bfa374] hover:text-[#bfa374]"
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${isInWishlist(selected.id) ? "fill-current" : ""}`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50"
              onClick={() => setShowCart(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
            >
              {/* Cart Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#f0e6d2]">
                <h2 className="font-[Cormorant_Garamond] text-2xl text-[#0a0a0a]">
                  Shopping Cart
                </h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-[#0a0a0a]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingBag className="w-16 h-16 text-[#bfa374]/20 mb-4" />
                    <p className="text-[#8a8a8a]">Your cart is empty</p>
                    <button
                      onClick={() => setShowCart(false)}
                      className="mt-4 text-[#bfa374] text-sm hover:underline"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 p-3 bg-[#f6f5f5]"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover"
                        />
                        <div className="flex-1 space-y-2">
                          <h4 className="text-sm font-medium text-[#0a0a0a]">
                            {item.product.name}
                          </h4>
                          <p className="text-[#bfa374] font-semibold text-sm">
                            ${item.product.price.toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                              }
                              className="w-6 h-6 flex items-center justify-center border border-[#e5e5e5] hover:border-[#bfa374]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                              className="w-6 h-6 flex items-center justify-center border border-[#e5e5e5] hover:border-[#bfa374]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() =>
                                removeFromCart(item.product.id)
                              }
                              className="ml-auto text-red-400 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-[#f0e6d2] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#8a8a8a]">Subtotal</span>
                    <span className="font-semibold text-[#0a0a0a]">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-[#0a0a0a] text-white py-3.5 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.15em] uppercase hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-colors"
                  >
                    Checkout
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#0a0a0a]/95 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white max-w-lg w-full p-8"
            >
              {checkoutComplete ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-[Cormorant_Garamond] text-2xl text-[#0a0a0a] mb-2">
                    Order Complete!
                  </h3>
                  <p className="text-[#8a8a8a]">
                    Thank you for your purchase.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-[Cormorant_Garamond] text-2xl text-[#0a0a0a]">
                      Checkout
                    </h3>
                    <button
                      onClick={() => setShowCheckout(false)}
                      className="text-[#8a8a8a] hover:text-[#0a0a0a]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#8a8a8a]">Items</span>
                      <span className="text-[#0a0a0a] font-medium">
                        {cartCount}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#8a8a8a]">Shipping</span>
                      <span className="text-[#0a0a0a] font-medium">Free</span>
                    </div>
                    <div className="border-t border-[#f0e6d2] pt-3 flex justify-between">
                      <span className="font-semibold text-[#0a0a0a]">
                        Total
                      </span>
                      <span className="font-semibold text-[#bfa374] text-xl">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name *"
                        value={checkoutForm.name}
                        onChange={(e) => { setCheckoutForm(f => ({...f, name: e.target.value})); setCheckoutErrors(err => ({...err, name: ""})); }}
                        className={`w-full border py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374] transition-colors ${checkoutErrors.name ? "border-red-400" : "border-[#e5e5e5]"}`}
                      />
                      {checkoutErrors.name && <p className="text-red-500 text-xs mt-1">{checkoutErrors.name}</p>}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Email Address *"
                        value={checkoutForm.email}
                        onChange={(e) => { setCheckoutForm(f => ({...f, email: e.target.value})); setCheckoutErrors(err => ({...err, email: ""})); }}
                        className={`w-full border py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374] transition-colors ${checkoutErrors.email ? "border-red-400" : "border-[#e5e5e5]"}`}
                      />
                      {checkoutErrors.email && <p className="text-red-500 text-xs mt-1">{checkoutErrors.email}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Shipping Address *"
                        value={checkoutForm.address}
                        onChange={(e) => { setCheckoutForm(f => ({...f, address: e.target.value})); setCheckoutErrors(err => ({...err, address: ""})); }}
                        className={`w-full border py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374] transition-colors ${checkoutErrors.address ? "border-red-400" : "border-[#e5e5e5]"}`}
                      />
                      {checkoutErrors.address && <p className="text-red-500 text-xs mt-1">{checkoutErrors.address}</p>}
                    </div>
                    <button
                      onClick={completeCheckout}
                      className="w-full bg-[#bfa374] text-[#0a0a0a] py-3.5 text-[11px] font-semibold tracking-[0.15em] uppercase hover:bg-[#0a0a0a] hover:text-white transition-colors mt-2"
                    >
                      Complete Order
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
