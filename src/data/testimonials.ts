export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Elizabeth Carter",
    role: "Egyptologist, Cambridge University",
    content: "Eternal Egypt is a remarkable digital museum that brings the wonders of ancient Egyptian civilization to life. The attention to historical accuracy and the stunning presentation make it an invaluable educational resource.",
    avatar: "/assets/4_Grand_Egyptian_Museum_The_Golden.png",
    rating: 5
  },
  {
    id: "2",
    name: "Prof. Amr Khalil",
    role: "Archaeologist, Cairo University",
    content: "As an Egyptian archaeologist, I am deeply impressed by the authenticity and depth of content on this platform. It represents our heritage with the respect and grandeur it deserves.",
    avatar: "/assets/8_Great_Sphinx_of_Giza_Photos_Nose.png",
    rating: 5
  },
  {
    id: "3",
    name: "Sarah Mitchell",
    role: "Museum Curator, Metropolitan Museum",
    content: "The quality of information and the immersive experience offered by Eternal Egypt rivals that of many physical museums. A truly groundbreaking digital cultural platform.",
    avatar: "/assets/5_Description_of_the_bust_of_Nefertiti.png",
    rating: 5
  }
];
