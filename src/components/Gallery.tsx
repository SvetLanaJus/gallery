import GalleryCard from "./GalleryCard"
import { galleryData } from "../data/galleryData"

export default function Gallery() {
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

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
  {galleryData.map((item) => (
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
      />
    </div>
  ))}
</div>

      </div>
    </section>
  )
}