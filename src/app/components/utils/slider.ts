interface SlideItem {
  id: number;
  image: string;
  badge?: string;
  title?: string;
  alt: string;
}

export const SLIDES: SlideItem[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1000&auto=format&fit=crop",
    badge: "TEXT TO ANIMATION",
    title: "Fox Character Concept",
    alt: "Fox drinking coffee cartoon style",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000&auto=format&fit=crop",
    badge: "IMAGE TO ANIMATION",
    title: "Cozy Coffee Scene",
    alt: "Warm coffee shop exterior",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
    badge: "3D STYLE",
    title: "Corporate Dynamic Motion",
    alt: "Man running through corporate office cubicles",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1000&auto=format&fit=crop",
    badge: "ANIME STYLE",
    title: "Vibrant Anime World",
    alt: "Kids watching TV playing games",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1000&auto=format&fit=crop",
    badge: "CINEMATIC 3D",
    title: "Orchard Macro Render",
    alt: "Bee flying near red apple in orchard",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
    badge: "2D VECTOR",
    title: "Clean Business Vector",
    alt: "Character standing in front of desk presenting charts",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
    badge: "FLAT ILLUSTRATION",
    title: "Podcast Studio Vibe",
    alt: "Character with camera podcast setup",
  },
];