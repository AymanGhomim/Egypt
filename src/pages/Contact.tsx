import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              Get in Touch
            </span>
            <h1 className="font-[Cormorant_Garamond] text-4xl md:text-5xl lg:text-6xl text-[#0a0a0a] font-normal leading-[1.1] tracking-[-1px] mt-3 mb-4">
              Contact Us
            </h1>
            <p className="text-[#8a8a8a] text-base max-w-2xl">
              We would love to hear from you. Whether you have questions about
              our content, want to collaborate, or simply wish to share your
              passion for ancient Egypt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-[Cormorant_Garamond] text-2xl text-[#0a0a0a] mb-6">
                Send a Message
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 bg-[#f6f5f5]"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-[Cormorant_Garamond] text-xl text-[#0a0a0a] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-[#8a8a8a] text-sm text-center">
                    Thank you for reaching out. We will get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border border-[#e5e5e5] py-3 px-4 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#bfa374] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-[#e5e5e5] py-3 px-4 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#bfa374] transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full border border-[#e5e5e5] py-3 px-4 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#bfa374] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full border border-[#e5e5e5] py-3 px-4 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#bfa374] transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group flex items-center gap-2 bg-[#0a0a0a] text-white px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-colors"
                  >
                    Send Message
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-8"
            >
              <h2 className="font-[Cormorant_Garamond] text-2xl text-[#0a0a0a] mb-6">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-5 bg-[#f6f5f5]">
                  <div className="w-10 h-10 bg-[#bfa374]/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-[#bfa374]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#0a0a0a] mb-1">
                      Email
                    </h4>
                    <p className="text-[#8a8a8a] text-sm">
                      info@eternalegypt.com
                    </p>
                    <p className="text-[#8a8a8a] text-sm">
                      support@eternalegypt.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-[#f6f5f5]">
                  <div className="w-10 h-10 bg-[#bfa374]/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-[#bfa374]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#0a0a0a] mb-1">
                      Phone
                    </h4>
                    <p className="text-[#8a8a8a] text-sm">+20 2 1234 5678</p>
                    <p className="text-[#8a8a8a] text-sm">+20 2 8765 4321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-[#f6f5f5]">
                  <div className="w-10 h-10 bg-[#bfa374]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-[#bfa374]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#0a0a0a] mb-1">
                      Address
                    </h4>
                    <p className="text-[#8a8a8a] text-sm">
                      Tahrir Square, Downtown
                    </p>
                    <p className="text-[#8a8a8a] text-sm">Cairo, Egypt</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#8a8a8a] uppercase mb-4">
                  Follow Us
                </h4>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Facebook, label: "Facebook" },
                    { icon: Twitter, label: "Twitter" },
                    { icon: Instagram, label: "Instagram" },
                    { icon: Youtube, label: "YouTube" },
                  ].map((social) => (
                    <button
                      key={social.label}
                      className="w-10 h-10 border border-[#e5e5e5] flex items-center justify-center text-[#8a8a8a] hover:bg-[#0a0a0a] hover:text-white hover:border-[#0a0a0a] transition-all"
                      title={social.label}
                    >
                      <social.icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-[#f6f5f5] relative overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.123!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145840c000000000%3A0x0!2sTahrir%20Square!5e0!3m2!1sen!2seg!4v1600000000000!5m2!1sen!2seg"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(100%)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Eternal Egypt Location"
        />
        <div className="absolute bottom-6 left-6 bg-white px-4 py-3 shadow-lg">
          <p className="text-[#0a0a0a] text-sm font-medium">
            Eternal Egypt Headquarters
          </p>
          <p className="text-[#8a8a8a] text-xs">Tahrir Square, Cairo</p>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-[Cormorant_Garamond] text-3xl text-white mb-4">
            Stay Connected
          </h2>
          <p className="text-white/60 text-sm mb-8 max-w-md mx-auto">
            Subscribe to our newsletter for the latest articles, discoveries,
            and exclusive offers.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white/5 border border-[#bfa374]/30 py-3 px-5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#bfa374]"
            />
            <button className="group flex items-center justify-center gap-2 bg-[#bfa374] text-[#0a0a0a] px-6 py-3 text-[11px] font-semibold tracking-[0.15em] uppercase hover:bg-white transition-colors">
              Subscribe
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
