export interface Antiquity {
  id: string;
  name: string;
  period: string;
  dynasty: string;
  date: string;
  material: string;
  description: string;
  image: string;
  category: string;
  location: string;
  dimensions: string;
}

export const antiquities: Antiquity[] = [
  {
    id: "1",
    name: "The Golden Mask of Tutankhamun",
    period: "New Kingdom",
    dynasty: "18th Dynasty",
    date: "c. 1323 BCE",
    material: "Gold, Lapis Lazuli, Obsidian, Turquoise",
    description: "The iconic death mask of the boy king Tutankhamun is one of the most recognizable artifacts from ancient Egypt. Weighing approximately 11 kilograms of solid gold, the mask features inlaid semiprecious stones and a nemes headdress with the vulture and cobra insignia representing Upper and Lower Egypt.",
    image: "/assets/4_Grand_Egyptian_Museum_The_Golden.png",
    category: "Funerary",
    location: "Grand Egyptian Museum, Cairo",
    dimensions: "54 cm x 39.3 cm"
  },
  {
    id: "2",
    name: "Bust of Queen Nefertiti",
    period: "New Kingdom",
    dynasty: "18th Dynasty (Amarna Period)",
    date: "c. 1345 BCE",
    material: "Painted Limestone",
    description: "This breathtaking bust of Queen Nefertiti, discovered in the workshop of the sculptor Thutmose in Amarna, is considered the epitome of Egyptian artistic achievement. The lifelike rendering and vibrant colors have made it a symbol of beauty for over a century.",
    image: "/assets/5_Description_of_the_bust_of_Nefertiti.png",
    category: "Sculpture",
    location: "Neues Museum, Berlin",
    dimensions: "47 cm x 26 cm"
  },
  {
    id: "3",
    name: "The Rosetta Stone",
    period: "Ptolemaic Period",
    dynasty: "Ptolemaic Dynasty",
    date: "196 BCE",
    material: "Granodiorite",
    description: "The Rosetta Stone is the key that unlocked the mysteries of ancient Egyptian hieroglyphic writing. Its trilingual inscription in hieroglyphic, Demotic, and ancient Greek allowed scholars to finally decipher the sacred script after nearly 1,400 years of silence.",
    image: "/assets/6_Smarthistory_The_Rosetta_Stone.png",
    category: "Inscription",
    location: "British Museum, London",
    dimensions: "112.3 cm x 75.7 cm"
  },
  {
    id: "4",
    name: "Canopic Jars of Tutankhamun",
    period: "New Kingdom",
    dynasty: "18th Dynasty",
    date: "c. 1323 BCE",
    material: "Alabaster, Gold, Paint",
    description: "These four canopic jars were used to store the internal organs of Tutankhamun during the mummification process. Each jar is topped with a lid representing one of the Four Sons of Horus, who protected the organs for the afterlife.",
    image: "/assets/2_Canopic_Jars_Preserving_the_Afterlife.png",
    category: "Funerary",
    location: "Grand Egyptian Museum, Cairo",
    dimensions: "39.8 cm x 21.2 cm each"
  },
  {
    id: "5",
    name: "The Great Sphinx",
    period: "Old Kingdom",
    dynasty: "4th Dynasty",
    date: "c. 2500 BCE",
    material: "Limestone",
    description: "The Great Sphinx of Giza is the oldest known monumental sculpture in Egypt. Carved from a single mass of limestone, this colossal statue with the body of a lion and the head of a pharaoh (believed to be Khafre) stands guard over the Giza plateau.",
    image: "/assets/8_Great_Sphinx_of_Giza_Photos_Nose.png",
    category: "Monument",
    location: "Giza Plateau, Egypt",
    dimensions: "73 m x 20 m x 19 m"
  },
  {
    id: "6",
    name: "The Great Pyramids of Giza",
    period: "Old Kingdom",
    dynasty: "4th Dynasty",
    date: "c. 2560-2510 BCE",
    material: "Limestone, Granite",
    description: "The last remaining wonder of the ancient world, the Great Pyramid was built for Pharaoh Khufu and remained the tallest man-made structure for over 3,800 years. Its precise construction and astronomical alignments continue to inspire awe and speculation.",
    image: "/assets/7_6_035_Cairo_Egypt_Pyramid_Sunset.png",
    category: "Monument",
    location: "Giza Plateau, Egypt",
    dimensions: "Base: 230.4 m, Height: 146.5 m"
  },
  {
    id: "7",
    name: "Abu Simbel Temples",
    period: "New Kingdom",
    dynasty: "19th Dynasty",
    date: "c. 1264 BCE",
    material: "Sandstone",
    description: "The twin temples of Abu Simbel were carved into the mountainside during the reign of Ramses II. The Great Temple features four colossal seated statues of the pharaoh, while the Small Temple is dedicated to his queen Nefertari and the goddess Hathor.",
    image: "/assets/10_Interesting_Facts_About_Abu_Simbel.png",
    category: "Monument",
    location: "Abu Simbel, Aswan",
    dimensions: "Facade: 38 m x 31 m"
  },
  {
    id: "8",
    name: "Hieroglyphic Inscriptions at Karnak",
    period: "Multiple Periods",
    dynasty: "Multiple Dynasties",
    date: "c. 2000-300 BCE",
    material: "Carved Stone",
    description: "The walls of Karnak Temple are covered with some of the most extensive hieroglyphic inscriptions in existence. These texts record the military campaigns, religious dedications, and administrative decrees of pharaohs spanning two millennia.",
    image: "/assets/2_Ancient_Egyptian_Hieroglyphics_Stock.png",
    category: "Inscription",
    location: "Karnak Temple, Luxor",
    dimensions: "Various"
  }
];

export const antiquityCategories = [
  "All",
  "Funerary",
  "Sculpture",
  "Inscription",
  "Monument",
  "Jewelry",
  "Papyrus"
];
