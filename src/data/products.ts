export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Ankh of Life Pendant",
    price: 149.99,
    originalPrice: 199.99,
    description: "Handcrafted 18K gold-plated ankh pendant adorned with ruby and diamond accents. The ankh, ancient Egyptian symbol of eternal life, is meticulously reproduced with museum-quality detail.",
    image: "/assets/product-ankh.jpg",
    category: "Jewelry",
    rating: 4.9,
    reviews: 128,
    inStock: true,
    badge: "Best Seller"
  },
  {
    id: "p2",
    name: "Scarab of Khepri Ring",
    price: 189.99,
    description: "Majestic scarab beetle ring in 18K gold with genuine lapis lazuli center stone and diamond-encrusted wings. The scarab symbolizes rebirth and the rising sun.",
    image: "/assets/product-scarab.jpg",
    category: "Jewelry",
    rating: 4.8,
    reviews: 96,
    inStock: true
  },
  {
    id: "p3",
    name: "Eye of Horus Amulet",
    price: 129.99,
    originalPrice: 159.99,
    description: "Sacred Eye of Horus pendant in gold with turquoise inlay. Known as the Wedjat, this ancient protective symbol wards off evil and ensures good health.",
    image: "/assets/product-eye-horus.jpg",
    category: "Jewelry",
    rating: 4.7,
    reviews: 84,
    inStock: true,
    badge: "Popular"
  },
  {
    id: "p4",
    name: "Sacred Lotus Cuff",
    price: 249.99,
    description: "Exquisite lotus flower bracelet in gold with emerald gemstones. The lotus, which rises pure from muddy waters, symbolizes creation, rebirth, and the sun in ancient Egyptian mythology.",
    image: "/assets/product-lotus.jpg",
    category: "Jewelry",
    rating: 4.9,
    reviews: 67,
    inStock: true
  },
  {
    id: "p5",
    name: "Pharaoh Bust Replica",
    price: 299.99,
    originalPrice: 349.99,
    description: "Museum-quality Tutankhamun bust replica in gold and bronze finish on genuine marble pedestal. Each piece is individually hand-finished by master artisans.",
    image: "/assets/product-pharaoh.jpg",
    category: "Sculptures",
    rating: 4.8,
    reviews: 45,
    inStock: true,
    badge: "Limited"
  },
  {
    id: "p6",
    name: "Golden Papyrus Scroll",
    price: 79.99,
    description: "Luxurious decorative papyrus scroll featuring golden hieroglyphic inscriptions on aged parchment texture. Framed in ornate gold-plated wooden rollers.",
    image: "/assets/product-papyrus.jpg",
    category: "Home Decor",
    rating: 4.6,
    reviews: 112,
    inStock: true
  },
  {
    id: "p7",
    name: "Hieroglyphic Silk Pillow",
    price: 59.99,
    originalPrice: 79.99,
    description: "Opulent black silk throw pillow embroidered with golden hieroglyphic patterns and pharaoh figures. Finished with gold tassels for authentic museum aesthetic.",
    image: "/assets/product-pillow.jpg",
    category: "Home Decor",
    rating: 4.7,
    reviews: 203,
    inStock: true,
    badge: "Sale"
  },
  {
    id: "p8",
    name: "Queen Nefertiti Bust",
    price: 179.99,
    description: "Beautifully hand-painted Nefertiti queen bust replica on dark wood display base. Faithfully recreated from the original in the Neues Museum, Berlin.",
    image: "/assets/product-nefertiti.jpg",
    category: "Sculptures",
    rating: 4.8,
    reviews: 78,
    inStock: true
  },
  {
    id: "p9",
    name: "Bastet Goddess Statue",
    price: 219.99,
    description: "Stunning golden Bastet statue, the cat goddess of home, fertility, and protection. Handcrafted with intricate hieroglyphic engravings and ankh symbol.",
    image: "/assets/product-bastet.jpg",
    category: "Sculptures",
    rating: 4.9,
    reviews: 54,
    inStock: true
  }
];

export const productCategories = [
  "All",
  "Jewelry",
  "Sculptures",
  "Home Decor",
  "Papyrus",
  "Accessories"
];
