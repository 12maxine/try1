
import { ProfileData } from './types';

export const USER_PROFILE: ProfileData = {
  name: "Alexander Vance",
  title: "Principal Digital Architect & Visual Storyteller",
  bio: "Crafting digital experiences that balance brutalist simplicity with poetic functionality. With a decade of experience in high-end design systems and interactive technology, I bridge the gap between human emotion and silicon precision.",
  skills: [
    "Digital Strategy",
    "Interface Design",
    "Generative AI",
    "React / TypeScript",
    "Visual Identity",
    "3D Rendering"
  ],
  projects: [
    {
      id: "1",
      title: "Lumina Archive",
      category: "Interactive Design",
      description: "A digital sanctuary for minimalist photography.",
      imageUrl: "https://picsum.photos/800/600?random=1"
    },
    {
      id: "2",
      title: "Ethereal Core",
      category: "Branding",
      description: "Identity system for an AI-driven biotech firm.",
      imageUrl: "https://picsum.photos/800/600?random=2"
    },
    {
      id: "3",
      title: "Onyx Protocol",
      category: "Web Engineering",
      description: "High-performance financial dashboard for crypto-assets.",
      imageUrl: "https://picsum.photos/800/600?random=3"
    }
  ]
};
