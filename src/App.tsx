import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { StoreProvider } from "@/context/StoreContext";
import Home from "@/pages/Home";
import Articles from "@/pages/Articles";
import Antiquities from "@/pages/Antiquities";
import Store from "@/pages/Store";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Delay to ensure DOM is ready
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <StoreProvider>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <Layout>
                <PageWrapper>
                  <Home />
                </PageWrapper>
              </Layout>
            }
          />
          <Route
            path="/articles"
            element={
              <Layout>
                <PageWrapper>
                  <Articles />
                </PageWrapper>
              </Layout>
            }
          />
          <Route
            path="/antiquities"
            element={
              <Layout>
                <PageWrapper>
                  <Antiquities />
                </PageWrapper>
              </Layout>
            }
          />
          <Route
            path="/store"
            element={
              <Layout>
                <PageWrapper>
                  <Store />
                </PageWrapper>
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <PageWrapper>
                  <About />
                </PageWrapper>
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <PageWrapper>
                  <Contact />
                </PageWrapper>
              </Layout>
            }
          />
          <Route
            path="/admin"
            element={
              <PageWrapper>
                <Admin />
              </PageWrapper>
            }
          />
          {/* 404 Fallback */}
          <Route
            path="*"
            element={
              <Layout>
                <PageWrapper>
                  <NotFound />
                </PageWrapper>
              </Layout>
            }
          />
        </Routes>
      </AnimatePresence>
    </StoreProvider>
  );
}
