export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  featured: boolean;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "The Mystery of Tutankhamun's Tomb",
    excerpt: "Uncovering the secrets of the most famous archaeological discovery in history and the boy king who ruled ancient Egypt.",
    content: "In November 1922, Howard Carter made the discovery that would captivate the world for generations to come. After years of searching the Valley of the Kings, Carter finally uncovered the tomb of Tutankhamun, a relatively minor pharaoh who had been lost to history for over 3,000 years. The tomb was remarkably intact, containing thousands of artifacts that provided unprecedented insight into ancient Egyptian burial practices and daily life. The discovery sparked a global fascination with ancient Egypt that continues to this day, and the legend of the Pharaoh's Curse has become one of the most enduring myths in archaeological history.",
    category: "Discoveries",
    author: "Dr. Sarah El-Masry",
    date: "2024-01-15",
    readTime: "8 min read",
    image: "/assets/4_Grand_Egyptian_Museum_The_Golden.png",
    tags: ["Tutankhamun", "Archaeology", "Valley of Kings", "Pharaohs"],
    featured: true
  },
  {
    id: "2",
    title: "Decoding the Rosetta Stone",
    excerpt: "How a single inscribed stone unlocked the secrets of hieroglyphic writing and revolutionized Egyptology forever.",
    content: "The Rosetta Stone, discovered in 1799 by French soldiers near the town of Rashid (Rosetta) in the Nile Delta, proved to be the key that unlocked the mysteries of ancient Egyptian writing. The stone contains the same decree in three scripts: hieroglyphic, Demotic, and ancient Greek. This trilingual inscription allowed scholars, most notably Jean-Francois Champollion, to finally decipher hieroglyphs after centuries of mystery. The decipherment opened up an entire civilization's records, allowing us to read the words of pharaohs, priests, and scribes who lived thousands of years ago.",
    category: "Language",
    author: "Prof. Ahmed Khalil",
    date: "2024-02-20",
    readTime: "6 min read",
    image: "/assets/6_Smarthistory_The_Rosetta_Stone.png",
    tags: ["Rosetta Stone", "Hieroglyphs", "Language", "Ptolemaic"],
    featured: true
  },
  {
    id: "3",
    title: "Queen Nefertiti: The Beautiful One Has Come",
    excerpt: "Exploring the life and legacy of ancient Egypt's most iconic queen, whose beauty transcended millennia.",
    content: "Nefertiti, whose name means 'the beautiful one has come,' remains one of the most captivating figures of ancient Egypt. As the Great Royal Wife of Pharaoh Akhenaten, she played a prominent role in the religious revolution that transformed Egypt's polytheistic worship into monotheistic devotion to the sun disk Aten. The discovery of her painted limestone bust in 1912 by Ludwig Borchardt in Amarna has made her an icon of feminine beauty worldwide. Yet beyond her famous bust lies the story of a powerful queen who may have even ruled as pharaoh in her own right.",
    category: "Royalty",
    author: "Dr. Fatima Hassan",
    date: "2024-03-10",
    readTime: "10 min read",
    image: "/assets/5_Description_of_the_bust_of_Nefertiti.png",
    tags: ["Nefertiti", "Queens", "Amarna", "Akhenaten"],
    featured: true
  },
  {
    id: "4",
    title: "The Great Pyramids: Engineering Marvels",
    excerpt: "How the ancient Egyptians built the last remaining wonder of the ancient world with astonishing precision.",
    content: "The Great Pyramid of Giza, built for Pharaoh Khufu around 2560 BCE, stood as the tallest man-made structure on Earth for over 3,800 years. Its construction involved the precise placement of approximately 2.3 million stone blocks, each weighing an average of 2.5 tons. The pyramid's base covers 13 acres, and its original height of 146.5 meters demonstrates an engineering precision that still baffles modern engineers. The alignment of the pyramid's sides to the cardinal points achieves an accuracy of within three minutes of arc, showcasing the ancient Egyptians' sophisticated understanding of astronomy and mathematics.",
    category: "Architecture",
    author: "Eng. Omar Farouk",
    date: "2024-04-05",
    readTime: "7 min read",
    image: "/assets/7_6_035_Cairo_Egypt_Pyramid_Sunset.png",
    tags: ["Pyramids", "Giza", "Engineering", "Khufu"],
    featured: true
  },
  {
    id: "5",
    title: "Hieroglyphs: Sacred Carvings",
    excerpt: "Understanding the complex writing system that adorned temple walls and papyrus scrolls for three millennia.",
    content: "Hieroglyphs, meaning 'sacred carvings' in Greek, constituted one of the world's most elaborate writing systems. Developed around 3200 BCE, this script combined logographic and alphabetic elements, using over 700 distinct signs. The writing could be read in multiple directions, with the orientation of the signs indicating the reading direction. Scribes underwent years of rigorous training to master this complex system, and literacy remained the privilege of a small elite throughout pharaonic history.",
    category: "Language",
    author: "Dr. Layla Mahmoud",
    date: "2024-05-12",
    readTime: "9 min read",
    image: "/assets/2_Ancient_Egyptian_Hieroglyphics_Stock.png",
    tags: ["Hieroglyphs", "Writing", "Scribes", "Education"],
    featured: false
  },
  {
    id: "6",
    title: "The Abu Simbel Temples: Ramses II's Legacy",
    excerpt: "The magnificent rock-cut temples that showcase the grandeur of Egypt's most celebrated pharaoh.",
    content: "The Abu Simbel temples, carved into a mountainside in Nubia during the reign of Ramses II (1279-1213 BCE), represent the pinnacle of ancient Egyptian rock-cut architecture. The Great Temple features four colossal seated statues of Ramses himself, each 20 meters tall. The Small Temple was dedicated to the goddess Hathor and Ramses' beloved wife Nefertari. In one of the greatest engineering feats of the modern era, the entire temple complex was relocated in 1968 to save it from the rising waters of Lake Nasser.",
    category: "Architecture",
    author: "Prof. Karim Nasser",
    date: "2024-06-01",
    readTime: "8 min read",
    image: "/assets/10_Interesting_Facts_About_Abu_Simbel.png",
    tags: ["Abu Simbel", "Ramses II", "Nubia", "Temples"],
    featured: false
  }
];

export const articleCategories = [
  "All",
  "Discoveries",
  "Language",
  "Royalty",
  "Architecture",
  "Daily Life",
  "Religion",
  "Warfare"
];
