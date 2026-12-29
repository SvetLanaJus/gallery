

import { useState } from "react"
import GalleryCard from "../components/GalleryCard"
import GalleryModal from "../components/GalleryModal"
import { galleryData } from "../data/galleryData"

const categories = ["All", "Art", "Animals", "Events", "Nature"] as const

type Category = (typeof categories)[number]

export default function ExploreGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("All")

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const filteredGallery = galleryData.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory

    const searchText = searchQuery.toLowerCase().trim()

    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText)

    return matchesCategory && matchesSearch
  })

  const selectedItem =
    selectedIndex !== null
      ? filteredGallery[selectedIndex]
      : null

  const showPrevious = () => {
    if (selectedIndex === null) return

    setSelectedIndex(
      (selectedIndex - 1 + filteredGallery.length) %
        filteredGallery.length
    )
  }

  const showNext = () => {
    if (selectedIndex === null) return

    setSelectedIndex(
      (selectedIndex + 1) % filteredGallery.length
    )
  }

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

        {/* SEARCH */}
        <div className="mb-8 max-w-md">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition focus-within:border-blue-400">
            <span className="text-gray-400">⌕</span>

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search images..."
              className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-gray-400 hover:text-white"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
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

        {/* RESULT COUNT */}
        <p className="mb-6 text-sm text-gray-400">
          Showing {filteredGallery.length} of {galleryData.length} images
        </p>

        {/* MASONRY GALLERY */}
        <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
          {filteredGallery.map((item, index) => (
            <div
              key={item.title}
              className="mb-8 break-inside-avoid"
            >
              <GalleryCard
                image={item.image}
                title={item.title}
                description={item.description}
                size={item.size}
                onOpen={() => setSelectedIndex(index)}
              />
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredGallery.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-xl font-semibold text-white">
              No images found
            </p>

            <p className="mt-2 text-gray-400">
              Try another search or select a different category.
            </p>

            <button
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
              }}
              className="mt-6 rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* MODAL */}
        {selectedItem && (
          <GalleryModal
            image={selectedItem.image}
            title={selectedItem.title}
            description={selectedItem.description}
            onClose={() => setSelectedIndex(null)}
            onPrevious={showPrevious}
            onNext={showNext}
          />
        )}

      </div>
    </main>
  )
}

