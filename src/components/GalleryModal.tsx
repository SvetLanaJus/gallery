

type GalleryModalProps = {
  image: string
  title: string
  description: string
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}

export default function GalleryModal({
  image,
  title,
  description,
  onClose,
  onPrevious,
  onNext,
}: GalleryModalProps) {
  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/90
        p-6
        animate-fade-in
      "
    >
      <div className="relative w-full max-w-7xl animate-modal-in">

        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          className="
            absolute
            top-0
            right-0
            z-30
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-black/80
            text-2xl
            font-bold
            text-white
            shadow-lg
            transition
            hover:bg-blue-500
            hover:scale-110
          "
          aria-label="Close"
        >
          ✕
        </button>

        {/* IMAGE AND NAVIGATION */}
        <div className="relative mx-auto flex w-fit max-w-full justify-center">

          {/* IMAGE */}
          <img
            src={image}
            alt={title}
            className="
              block
              max-h-[75vh]
              max-w-full
              w-auto
              object-contain
              rounded-2xl
            "
          />

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={onPrevious}
            className="
              absolute
              left-[-60px]
              top-1/2
              z-20
              flex
              h-12
              w-12
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              border
              border-white/30
              bg-black/75
              text-4xl
              font-light
              text-white
              shadow-xl
              transition-all
              duration-300
              hover:scale-110
              hover:bg-blue-500
            "
            aria-label="Previous image"
          >
            ‹
          </button>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={onNext}
            className="
              absolute
              right-[-60px]
              top-1/2
              z-20
              flex
              h-12
              w-12
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              border
              border-white/30
              bg-black/75
              text-4xl
              font-light
              text-white
              shadow-xl
              transition-all
              duration-300
              hover:scale-110
              hover:bg-blue-500
            "
            aria-label="Next image"
          >
            ›
          </button>

        </div>

        {/* TEXT */}
        <div className="mt-4 text-center text-white">
          <h2 className="text-2xl font-bold">
            {title}
          </h2>

          <p className="mt-2 text-gray-300">
            {description}
          </p>
        </div>

      </div>
    </div>
  )
}
