import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Crown, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-[#0a0a0a] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <Crown className="w-12 h-12 text-[#bfa374]/40 mx-auto mb-6" />
        <p className="text-[11px] font-semibold tracking-[0.4em] text-[#bfa374] uppercase mb-4">
          404 — Lost in the Sands of Time
        </p>
        <h1 className="font-[Cormorant_Garamond] text-6xl md:text-8xl text-white font-normal leading-none tracking-[-2px] mb-6">
          Page Not Found
        </h1>
        <p className="text-white/50 text-base max-w-md mx-auto mb-10">
          The page you are searching for may have been buried under the desert
          sands. Let us guide you back to the museum.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#bfa374] text-[#0a0a0a] px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-white transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Return Home
        </Link>
      </motion.div>
    </main>
  );
}
