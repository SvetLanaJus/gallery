
import artwork from "../assets/kot.jpg"
import cat from "../assets/kot2.jpg"
import ballons from "../assets/shary.jpg"
import barries from "../assets/ulov.jpg"
import flowers from "../assets/veresk.jpg"

export type GalleryItem = {
  image: string
  title: string
  description: string
  size: "large" | "normal"
  category: "Art" | "Animals" | "Events" | "Nature"
}

export const galleryData: GalleryItem[] = [
  {
    image: artwork,
    title: "My Artwork",
    description: "A creative project from my gallery.",
    size: "large",
    category: "Art",
  },
  {
    image: cat,
    title: "Funny cat",
    description: "Another example of my work.",
    size: "normal",
    category: "Animals",
  },
  {
    image: ballons,
    title: "Birthday",
    description: "One of my latest creative projects.",
    size: "normal",
    category: "Events",
  },
  {
    image: barries,
    title: "Barries",
    description: "Another example of my work.",
    size: "large",
    category: "Nature",
  },
  {
    image: flowers,
    title: "Flowers",
    description: "Another example of my work.",
    size: "normal",
    category: "Nature",
  },
]
