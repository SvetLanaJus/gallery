
import { useState } from "react"
import GalleryCard from "./GalleryCard"
import GalleryModal from "./GalleryModal"
import { galleryData } from "../data/galleryData"

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const selectedItem =
    selectedIndex !== null ? galleryData[selectedIndex] : null

  const showPrevious = () => {
    if (selectedIndex === null) return

    setSelectedIndex(
      (selectedIndex - 1 + galleryData.length) % galleryData.length
    )
  }

  const showNext = () => {
    if (selectedIndex === null) return

    setSelectedIndex((selectedIndex + 1) % galleryData.length)
  }

  return (
    <section className="px-6 py-24">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-blue-400">
            MY WORK
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Featured Gallery
          </h2>

          <p className="mt-4 max-w-2xl text-gray-400">
            Explore some of my latest creative work.
          </p>
        </div>

        {/* GALLERY GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {galleryData.map((item, index) => (
            <div
              key={item.title}
              className={
                item.size === "large"
                  ? "lg:col-span-2 lg:row-span-2"
                  : ""
              }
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
    </section>
  )
}
