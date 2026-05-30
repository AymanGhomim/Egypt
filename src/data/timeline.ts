export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  period: string;
  image: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: "t1",
    year: "c. 3100 BCE",
    title: "Unification of Egypt",
    description: "King Narmer (Menes) unites Upper and Lower Egypt, establishing the First Dynasty and beginning the Early Dynastic Period. Hieroglyphic writing emerges.",
    period: "Early Dynastic",
    image: "/assets/2_Ancient_Egyptian_Hieroglyphics_Stock.png"
  },
  {
    id: "t2",
    year: "c. 2630 BCE",
    title: "Step Pyramid of Djoser",
    description: "Imhotep designs the Step Pyramid at Saqqara for Pharaoh Djoser, the first monumental stone building in history and precursor to all pyramids.",
    period: "Old Kingdom",
    image: "/assets/7_6_035_Cairo_Egypt_Pyramid_Sunset.png"
  },
  {
    id: "t3",
    year: "c. 2560 BCE",
    title: "Great Pyramid of Giza",
    description: "Pharaoh Khufu builds the Great Pyramid, the largest and oldest of the Seven Wonders of the Ancient World. It remains the tallest structure for 3,800 years.",
    period: "Old Kingdom",
    image: "/assets/9_Pyramids_Sunset_Images_Browse_82.png"
  },
  {
    id: "t4",
    year: "c. 1479 BCE",
    title: "Reign of Hatshepsut",
    description: "Queen Hatshepsut becomes one of the few female pharaohs, ruling for 22 years and commissioning magnificent building projects including her temple at Deir el-Bahari.",
    period: "New Kingdom",
    image: "/assets/8_Great_Sphinx_of_Giza_Photos_Nose.png"
  },
  {
    id: "t5",
    year: "c. 1353 BCE",
    title: "Amarna Period",
    description: "Akhenaten introduces monotheistic worship of Aten, the sun disk. His wife Nefertiti plays a prominent role. The art of the period becomes more naturalistic.",
    period: "New Kingdom",
    image: "/assets/5_Description_of_the_bust_of_Nefertiti.png"
  },
  {
    id: "t6",
    year: "c. 1279 BCE",
    title: "Ramses the Great",
    description: "Ramses II begins his 66-year reign, the longest of any pharaoh. He builds Abu Simbel, expands Egypt's empire, and fathers over 100 children.",
    period: "New Kingdom",
    image: "/assets/10_Interesting_Facts_About_Abu_Simbel.png"
  },
  {
    id: "t7",
    year: "c. 1323 BCE",
    title: "Tutankhamun's Tomb",
    description: "The boy king Tutankhamun dies young and is buried in the Valley of the Kings. His intact tomb, discovered in 1922, becomes the most famous archaeological find.",
    period: "New Kingdom",
    image: "/assets/4_Grand_Egyptian_Museum_The_Golden.png"
  },
  {
    id: "t8",
    year: "196 BCE",
    title: "The Rosetta Stone",
    description: "The Rosetta Stone is carved during the reign of Ptolemy V, containing the same decree in three scripts that would later enable the decipherment of hieroglyphs.",
    period: "Ptolemaic",
    image: "/assets/6_Smarthistory_The_Rosetta_Stone.png"
  }
];
