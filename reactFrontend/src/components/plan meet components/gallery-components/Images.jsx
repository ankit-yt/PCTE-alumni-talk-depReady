import React from "react"
import { IoCheckmark } from "react-icons/io5"

function Images({ values, setters }) {
  const { images, imageIds } = values
  const { setImageIds } = setters

  const toggleSelect = imageId => {
    setImageIds(
      imageIds.includes(imageId)
        ? imageIds.filter(id => id !== imageId)
        : [...imageIds, imageId]
    )
  }

  if (!images.length) return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-400">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <path d="M21 15l-5-5L5 21"/>
        </svg>
      </div>
      <div className="text-center">
        <p className="text-[13px] font-semibold text-neutral-700">No photos yet</p>
        <p className="text-[11.5px] text-neutral-400 mt-0.5">Upload images to fill the gallery</p>
      </div>
    </div>
  )

  return (
    <div className="w-full mt-6">

      {/* Selection count bar */}
      {imageIds.length > 0 && (
        <div className="flex items-center justify-between mb-4 px-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10.5px] text-neutral-400">{imageIds.length} selected</span>
            <div className="h-3 w-px bg-neutral-200" />
            <button
              onClick={() => setImageIds([])}
              className="text-[10.5px] text-neutral-400 hover:text-red-500 transition-colors"
            >
              Clear all
            </button>
          </div>
          <button
            onClick={() => setImageIds(images.map(img => img.imageId))}
            className="text-[10.5px] font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Select all
          </button>
        </div>
      )}

      {/* Masonry grid */}
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-3">
        {images.map((image, index) => {
          const isSelected = imageIds.includes(image.imageId)
          return (
            <div
              key={index}
              onClick={() => toggleSelect(image.imageId)}
              className={`mb-3 break-inside-avoid relative overflow-hidden rounded-lg cursor-pointer
                group transition-all duration-200
                ${isSelected ? 'ring-2 ring-offset-1 ring-neutral-900' : 'hover:ring-1 hover:ring-neutral-300'}`}
            >
              <img
                src={image.image}
                alt={`Memory ${index + 1}`}
                className="w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />

              {/* Overlay on hover */}
              <div className={`absolute inset-0 rounded-lg transition-opacity duration-200
                ${isSelected ? 'bg-black/20 opacity-100' : 'bg-black/0 group-hover:bg-black/10 opacity-100'}`}
              />

              {/* Check mark */}
              <div className={`absolute top-2 right-2 w-5 h-5 rounded flex items-center justify-center
                transition-all duration-150
                ${isSelected
                  ? 'bg-neutral-900 text-white opacity-100 scale-100'
                  : 'bg-white/80 text-transparent border border-neutral-300 opacity-0 group-hover:opacity-100 scale-90'
                }`}>
                <IoCheckmark size={11} />
              </div>

              {/* Index label */}
              <div className="absolute bottom-1.5 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="text-[9px] font-mono text-white/70">{String(index + 1).padStart(2, '0')}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Images