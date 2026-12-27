
import { useState } from "react"
import GalleryCard from "../components/GalleryCard"
import { galleryData } from "../data/galleryData"

const categories = ["All", "Art", "Animals", "Events", "Nature"] as const

type Category = (typeof categories)[number]

export default function ExploreGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("All")

  const filteredGallery =
    selectedCategory === "All"
      ? galleryData
      : galleryData.filter(
          (item) => item.category === selectedCategory
        )

  return (
    <main className="min-h-screen px-6 py-24">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-blue-400">
            EXPLORE
          </p>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            My Gallery
          </h1>

          <p className="mt-4 max-w-2xl text-gray-400">
            Explore my collection of creative ideas, beautiful artwork
            and inspiring projects.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`
                rounded-full
                px-6
                py-2.5
                text-sm
                font-semibold
                transition-all
                duration-300
                ${
                  selectedCategory === category
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                    : "bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* GALLERY GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item) => (
            <div
              key={item.title}
              className={
                selectedCategory === "All" && item.size === "large"
                  ? "lg:col-span-2 lg:row-span-2"
                  : ""
              }
            >
              <GalleryCard
                image={item.image}
                title={item.title}
                description={item.description}
                size={item.size}
              />
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredGallery.length === 0 && (
          <p className="py-12 text-center text-gray-400">
            No images found in this category.
          </p>
        )}

      </div>
    </main>
  )
}
