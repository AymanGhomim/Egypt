import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  Gem,
  ShoppingBag,
  Plus,
  Edit3,
  Trash2,
  X,
  Save,
  Search,
  Eye,
  LogOut,
  ArrowLeft,
  Crown,
  Lock,
  AlertTriangle,
  Menu,
} from "lucide-react";
import { articles as initialArticles, type Article } from "@/data/articles";
import { antiquities as initialAntiquities, type Antiquity } from "@/data/antiquities";
import { products as initialProducts, type Product } from "@/data/products";
import { Link } from "react-router-dom";

// ─── Auth ──────────────────────────────────────────────────────────────────
const ADMIN_CREDENTIALS = { username: "admin", password: "egypt2024" };

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (
        username === ADMIN_CREDENTIALS.username &&
        password === ADMIN_CREDENTIALS.password
      ) {
        sessionStorage.setItem("eternal-egypt-admin", "true");
        onLogin();
      } else {
        setError("Invalid username or password.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <Crown className="w-8 h-8 text-[#bfa374] mx-auto mb-4" />
          <h1 className="text-sm font-semibold tracking-[0.3em] text-white uppercase">
            Eternal Egypt
          </h1>
          <p className="text-[#bfa374] text-[10px] tracking-[0.2em] uppercase mt-1">
            Admin Access
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/5 border border-white/10 py-3 px-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#bfa374] transition-colors"
              placeholder="admin"
              required
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 py-3 px-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#bfa374] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-red-400 text-sm"
            >
              <AlertTriangle className="w-4 h-4" />
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[#bfa374] text-[#0a0a0a] py-3 text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-white transition-colors disabled:opacity-60"
          >
            <Lock className="w-4 h-4" />
            {loading ? "Verifying..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/40 text-xs hover:text-[#bfa374] transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to website
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Types ─────────────────────────────────────────────────────────────────
type Tab = "dashboard" | "articles" | "antiquities" | "products";
type ModalType = "add" | "edit" | null;

interface DeleteConfirm {
  type: "article" | "antiquity" | "product";
  id: string;
  name: string;
}

const tabs = [
  { id: "dashboard" as Tab, label: "Dashboard", icon: LayoutDashboard },
  { id: "articles" as Tab, label: "Articles", icon: FileText },
  { id: "antiquities" as Tab, label: "Antiquities", icon: Gem },
  { id: "products" as Tab, label: "Products", icon: ShoppingBag },
];

// ─── Main Admin Component ───────────────────────────────────────────────────
export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem("eternal-egypt-admin") === "true";
  });

  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [modal, setModal] = useState<ModalType>(null);
  const [modalItem, setModalItem] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<DeleteConfirm | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Local state for data (CRUD)
  const [articleData, setArticleData] = useState<Article[]>(initialArticles);
  const [antiquityData, setAntiquityData] = useState<Antiquity[]>(initialAntiquities);
  const [productData, setProductData] = useState<Product[]>(initialProducts);

  // Form state
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const handleLogout = () => {
    sessionStorage.removeItem("eternal-egypt-admin");
    setIsAuthenticated(false);
  };

  const openAdd = () => {
    setFormValues({});
    setModal("add");
    setModalItem(null);
  };

  const openEdit = (id: string) => {
    // Pre-fill form with existing data
    if (activeTab === "articles") {
      const item = articleData.find((a) => a.id === id);
      if (item) setFormValues({ title: item.title, content: item.content, category: item.category, image: item.image });
    } else if (activeTab === "antiquities") {
      const item = antiquityData.find((a) => a.id === id);
      if (item) setFormValues({ name: item.name, description: item.description, category: item.category, image: item.image, period: item.period ?? "", dynasty: item.dynasty ?? "", location: item.location ?? "" });
    } else if (activeTab === "products") {
      const item = productData.find((p) => p.id === id);
      if (item) setFormValues({ name: item.name, description: item.description, category: item.category, image: item.image, price: String(item.price) });
    }
    setModal("edit");
    setModalItem(id);
  };

  const closeModal = () => {
    setModal(null);
    setModalItem(null);
    setFormValues({});
  };

  const handleSave = () => {
    const nameField = activeTab === "articles" ? formValues.title : formValues.name;
    if (!nameField?.trim()) return;

    if (modal === "add") {
      const newId = `new-${Date.now()}`;
      if (activeTab === "articles") {
        const newArticle: Article = {
          id: newId,
          title: formValues.title || "",
          excerpt: formValues.content?.slice(0, 120) + "..." || "",
          content: formValues.content || "",
          category: formValues.category || "General",
          image: formValues.image || "/assets/4_Grand_Egyptian_Museum_The_Golden.png",
          author: "Admin",
          date: new Date().toISOString().split("T")[0],
          readTime: "5 min read",
          tags: [],
          featured: false,
        };
        setArticleData((prev) => [newArticle, ...prev]);
      } else if (activeTab === "antiquities") {
        const newAntiquity: Antiquity = {
          id: newId,
          name: formValues.name || "",
          description: formValues.description || "",
          category: formValues.category || "General",
          image: formValues.image || "/assets/10_Golden_Mask_Tutankhamun_Grand_Egyptian.png",
          period: formValues.period || "",
          dynasty: formValues.dynasty || "",
          location: formValues.location || "",
          material: "",
          dimensions: "",
          date: "Unknown",
        };
        setAntiquityData((prev) => [newAntiquity, ...prev]);
      } else if (activeTab === "products") {
        const newProduct: Product = {
          id: newId,
          name: formValues.name || "",
          description: formValues.description || "",
          category: formValues.category || "General",
          image: formValues.image || "/assets/product-ankh.jpg",
          price: parseFloat(formValues.price) || 0,
          rating: 4.5,
          reviews: 0,
          inStock: true,
        };
        setProductData((prev) => [newProduct, ...prev]);
      }
    } else if (modal === "edit" && modalItem) {
      if (activeTab === "articles") {
        setArticleData((prev) =>
          prev.map((a) =>
            a.id === modalItem
              ? { ...a, title: formValues.title || a.title, content: formValues.content || a.content, category: formValues.category || a.category, image: formValues.image || a.image }
              : a
          )
        );
      } else if (activeTab === "antiquities") {
        setAntiquityData((prev) =>
          prev.map((a) =>
            a.id === modalItem
              ? { ...a, name: formValues.name || a.name, description: formValues.description || a.description, category: formValues.category || a.category, image: formValues.image || a.image, period: formValues.period || a.period, dynasty: formValues.dynasty || a.dynasty, location: formValues.location || a.location }
              : a
          )
        );
      } else if (activeTab === "products") {
        setProductData((prev) =>
          prev.map((p) =>
            p.id === modalItem
              ? { ...p, name: formValues.name || p.name, description: formValues.description || p.description, category: formValues.category || p.category, image: formValues.image || p.image, price: parseFloat(formValues.price) || p.price }
              : p
          )
        );
      }
    }
    closeModal();
  };

  const confirmDelete = (type: DeleteConfirm["type"], id: string, name: string) => {
    setDeleteConfirm({ type, id, name });
  };

  const executeDelete = () => {
    if (!deleteConfirm) return;
    if (deleteConfirm.type === "article") {
      setArticleData((prev) => prev.filter((a) => a.id !== deleteConfirm.id));
    } else if (deleteConfirm.type === "antiquity") {
      setAntiquityData((prev) => prev.filter((a) => a.id !== deleteConfirm.id));
    } else if (deleteConfirm.type === "product") {
      setProductData((prev) => prev.filter((p) => p.id !== deleteConfirm.id));
    }
    setDeleteConfirm(null);
  };

  useEffect(() => {
    setSidebarOpen(false);
  }, [activeTab]);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  const titleField =
    activeTab === "articles" ? "Title" :
    activeTab === "products" ? "Product Name" : "Name";

  return (
    <div className="min-h-screen bg-[#f6f5f5] flex">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`w-64 bg-[#0a0a0a] fixed h-full flex flex-col z-40 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <Crown className="w-4 h-4 text-[#bfa374]" />
            <h1 className="text-sm font-semibold tracking-[0.2em] text-white uppercase">
              Eternal Egypt
            </h1>
          </div>
          <p className="text-[#bfa374] text-[10px] tracking-[0.15em] uppercase">
            Admin Dashboard
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                activeTab === tab.id
                  ? "bg-[#bfa374]/20 text-[#bfa374]"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors w-full"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Website
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 hover:text-red-400 hover:bg-red-400/5 transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#f0e6d2] px-4 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#8a8a8a] hover:text-[#0a0a0a]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="font-[Cormorant_Garamond] text-2xl text-[#0a0a0a]">
              {tabs.find((t) => t.id === activeTab)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {activeTab !== "dashboard" && (
              <>
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a8a8a]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="bg-[#f6f5f5] border-none py-2 pl-10 pr-4 text-sm w-48 lg:w-64 focus:outline-none focus:ring-1 focus:ring-[#bfa374]"
                  />
                </div>
                <button
                  onClick={openAdd}
                  className="flex items-center gap-2 bg-[#bfa374] text-[#0a0a0a] px-4 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-[#0a0a0a] hover:text-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Add New</span>
                </button>
              </>
            )}
          </div>
        </header>

        {/* Content */}
        <div className="p-4 lg:p-8">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <DashboardContent
                key="dashboard"
                articles={articleData}
                products={productData}
                antiquities={antiquityData}
              />
            )}
            {activeTab === "articles" && (
              <ArticlesContent
                key="articles"
                data={articleData}
                searchQuery={searchQuery}
                onEdit={openEdit}
                onDelete={(id, name) => confirmDelete("article", id, name)}
              />
            )}
            {activeTab === "antiquities" && (
              <AntiquitiesContent
                key="antiquities"
                data={antiquityData}
                searchQuery={searchQuery}
                onEdit={openEdit}
                onDelete={(id, name) => confirmDelete("antiquity", id, name)}
              />
            )}
            {activeTab === "products" && (
              <ProductsContent
                key="products"
                data={productData}
                searchQuery={searchQuery}
                onEdit={openEdit}
                onDelete={(id, name) => confirmDelete("product", id, name)}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="bg-white max-w-lg w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-[#f0e6d2]">
                <h3 className="font-[Cormorant_Garamond] text-xl text-[#0a0a0a]">
                  {modal === "add" ? "Add New" : "Edit"}{" "}
                  {activeTab === "articles"
                    ? "Article"
                    : activeTab === "antiquities"
                      ? "Antiquity"
                      : "Product"}
                </h3>
                <button onClick={closeModal} className="text-[#8a8a8a] hover:text-[#0a0a0a]">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                    {titleField} *
                  </label>
                  <input
                    type="text"
                    value={formValues.title ?? formValues.name ?? ""}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        [activeTab === "articles" ? "title" : "name"]: e.target.value,
                      }))
                    }
                    className="w-full border border-[#e5e5e5] py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                    {activeTab === "articles" ? "Content" : "Description"}
                  </label>
                  <textarea
                    rows={4}
                    value={formValues.content ?? formValues.description ?? ""}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        [activeTab === "articles" ? "content" : "description"]: e.target.value,
                      }))
                    }
                    className="w-full border border-[#e5e5e5] py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374] resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                      Category
                    </label>
                    <input
                      type="text"
                      value={formValues.category ?? ""}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, category: e.target.value }))
                      }
                      className="w-full border border-[#e5e5e5] py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                      Image URL
                    </label>
                    <input
                      type="text"
                      value={formValues.image ?? ""}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, image: e.target.value }))
                      }
                      className="w-full border border-[#e5e5e5] py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374]"
                    />
                  </div>
                </div>
                {activeTab === "antiquities" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                        Period
                      </label>
                      <input
                        type="text"
                        value={formValues.period ?? ""}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, period: e.target.value }))
                        }
                        className="w-full border border-[#e5e5e5] py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                        Dynasty
                      </label>
                      <input
                        type="text"
                        value={formValues.dynasty ?? ""}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, dynasty: e.target.value }))
                        }
                        className="w-full border border-[#e5e5e5] py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374]"
                      />
                    </div>
                  </div>
                )}
                {activeTab === "products" && (
                  <div>
                    <label className="block text-[11px] font-semibold tracking-[0.15em] text-[#8a8a8a] uppercase mb-2">
                      Price ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formValues.price ?? ""}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, price: e.target.value }))
                      }
                      className="w-full border border-[#e5e5e5] py-2.5 px-4 text-sm focus:outline-none focus:border-[#bfa374]"
                    />
                  </div>
                )}
              </div>
              <div className="p-6 border-t border-[#f0e6d2] flex items-center justify-end gap-3">
                <button
                  onClick={closeModal}
                  className="px-6 py-2.5 text-sm text-[#8a8a8a] hover:text-[#0a0a0a] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-[#0a0a0a] text-white px-6 py-2.5 text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-[#bfa374] hover:text-[#0a0a0a] transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="bg-white max-w-sm w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-50 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0a0a0a]">Confirm Delete</h3>
                  <p className="text-[#8a8a8a] text-sm">This action cannot be undone.</p>
                </div>
              </div>
              <p className="text-sm text-[#8a8a8a] mb-6">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-[#0a0a0a]">"{deleteConfirm.name}"</span>?
              </p>
              <div className="flex items-center gap-3 justify-end">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="px-5 py-2 text-sm text-[#8a8a8a] hover:text-[#0a0a0a]"
                >
                  Cancel
                </button>
                <button
                  onClick={executeDelete}
                  className="px-5 py-2 bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Sub-Components ─────────────────────────────────────────────────────────
function DashboardContent({
  articles,
  products,
  antiquities,
}: {
  articles: Article[];
  products: Product[];
  antiquities: Antiquity[];
}) {
  const stats = [
    { label: "Total Articles", value: articles.length, icon: FileText, color: "bg-blue-50 text-blue-600" },
    { label: "Antiquities", value: antiquities.length, icon: Gem, color: "bg-amber-50 text-amber-600" },
    { label: "Products", value: products.length, icon: ShoppingBag, color: "bg-green-50 text-green-600" },
    { label: "Total Views", value: "12.5K", icon: Eye, color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[#8a8a8a] text-xs mb-2">{stat.label}</p>
                <p className="text-2xl font-semibold text-[#0a0a0a]">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow-sm">
          <div className="p-6 border-b border-[#f0e6d2]">
            <h3 className="font-[Cormorant_Garamond] text-xl text-[#0a0a0a]">Recent Articles</h3>
          </div>
          <div className="divide-y divide-[#f0e6d2]">
            {articles.slice(0, 5).map((article) => (
              <div key={article.id} className="flex items-center gap-4 p-4 hover:bg-[#f6f5f5] transition-colors">
                <img src={article.image} alt={article.title} className="w-10 h-10 object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#0a0a0a] truncate">{article.title}</p>
                  <p className="text-[10px] text-[#8a8a8a] uppercase tracking-wider">{article.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white shadow-sm">
          <div className="p-6 border-b border-[#f0e6d2]">
            <h3 className="font-[Cormorant_Garamond] text-xl text-[#0a0a0a]">Popular Products</h3>
          </div>
          <div className="divide-y divide-[#f0e6d2]">
            {[...products].sort((a, b) => b.reviews - a.reviews).slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center gap-4 p-4 hover:bg-[#f6f5f5] transition-colors">
                <img src={product.image} alt={product.name} className="w-10 h-10 object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#0a0a0a] truncate">{product.name}</p>
                  <p className="text-[10px] text-[#8a8a8a]">${product.price.toFixed(2)} | {product.reviews} reviews</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ArticlesContent({ data, searchQuery, onEdit, onDelete }: { data: Article[]; searchQuery: string; onEdit: (id: string) => void; onDelete: (id: string, name: string) => void }) {
  const filtered = data.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <div className="bg-white shadow-sm overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-[#f6f5f5]">
            <tr>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Article</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Category</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Author</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Date</th>
              <th className="text-right px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0e6d2]">
            {filtered.map((article) => (
              <tr key={article.id} className="hover:bg-[#f6f5f5] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={article.image} alt="" className="w-8 h-8 object-cover" />
                    <span className="text-sm text-[#0a0a0a]">{article.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="text-xs bg-[#f0e6d2] px-2 py-1">{article.category}</span></td>
                <td className="px-6 py-4 text-sm text-[#8a8a8a]">{article.author}</td>
                <td className="px-6 py-4 text-sm text-[#8a8a8a]">{article.date}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => onEdit(article.id)} className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-[#bfa374] hover:bg-[#bfa374]/10 transition-colors"><Edit3 className="w-4 h-4" /></button>
                    <button onClick={() => onDelete(article.id, article.title)} className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-red-500 hover:bg-red-50 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center py-12 text-[#8a8a8a]">No articles found.</div>}
      </div>
    </motion.div>
  );
}

function AntiquitiesContent({ data, searchQuery, onEdit, onDelete }: { data: Antiquity[]; searchQuery: string; onEdit: (id: string) => void; onDelete: (id: string, name: string) => void }) {
  const filtered = data.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <div className="bg-white shadow-sm overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-[#f6f5f5]">
            <tr>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Artifact</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Period</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Dynasty</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Location</th>
              <th className="text-right px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0e6d2]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#f6f5f5] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt="" className="w-8 h-8 object-cover" />
                    <span className="text-sm text-[#0a0a0a]">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="text-xs bg-[#f0e6d2] px-2 py-1">{item.period}</span></td>
                <td className="px-6 py-4 text-sm text-[#8a8a8a]">{item.dynasty}</td>
                <td className="px-6 py-4 text-sm text-[#8a8a8a]">{item.location}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => onEdit(item.id)} className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-[#bfa374] hover:bg-[#bfa374]/10 transition-colors"><Edit3 className="w-4 h-4" /></button>
                    <button onClick={() => onDelete(item.id, item.name)} className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-red-500 hover:bg-red-50 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center py-12 text-[#8a8a8a]">No antiquities found.</div>}
      </div>
    </motion.div>
  );
}

function ProductsContent({ data, searchQuery, onEdit, onDelete }: { data: Product[]; searchQuery: string; onEdit: (id: string) => void; onDelete: (id: string, name: string) => void }) {
  const filtered = data.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <div className="bg-white shadow-sm overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-[#f6f5f5]">
            <tr>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Product</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Category</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Price</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Stock</th>
              <th className="text-right px-6 py-3 text-[11px] font-semibold tracking-[0.1em] text-[#8a8a8a] uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0e6d2]">
            {filtered.map((product) => (
              <tr key={product.id} className="hover:bg-[#f6f5f5] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt="" className="w-8 h-8 object-cover" />
                    <div>
                      <span className="text-sm text-[#0a0a0a] block">{product.name}</span>
                      <span className="text-[10px] text-[#8a8a8a]">{product.reviews} reviews</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="text-xs bg-[#f0e6d2] px-2 py-1">{product.category}</span></td>
                <td className="px-6 py-4 text-sm text-[#bfa374] font-semibold">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4"><span className={`text-xs px-2 py-1 ${product.inStock ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>{product.inStock ? "In Stock" : "Out of Stock"}</span></td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => onEdit(product.id)} className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-[#bfa374] hover:bg-[#bfa374]/10 transition-colors"><Edit3 className="w-4 h-4" /></button>
                    <button onClick={() => onDelete(product.id, product.name)} className="w-8 h-8 flex items-center justify-center text-[#8a8a8a] hover:text-red-500 hover:bg-red-50 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center py-12 text-[#8a8a8a]">No products found.</div>}
      </div>
    </motion.div>
  );
}
