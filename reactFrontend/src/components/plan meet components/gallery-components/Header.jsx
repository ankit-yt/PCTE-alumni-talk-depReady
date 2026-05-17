import React from "react"
import { IoClose, IoAdd } from "react-icons/io5"

function Header({ values, setters }) {
  const {
    toggle, mediaInputFields, isDesktop, isMobile, mediaRef,
    mobileViewImages, isVideoSelected, isImagesSelected,
  } = values
  const {
    setToggle, setIsGalleryOpen, handleMediaUpdate,
    setIsMediaUploadModelOpen, handleMobileMediaChange,
  } = setters

  return (
    <div className="flex-shrink-0 border-b border-neutral-200 bg-white px-5 sm:px-8 py-3 flex items-center justify-between gap-4">

      {/* Left: title */}
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 leading-none">
          Gallery
        </p>
        <h2 className="text-[13.5px] font-semibold text-neutral-800 leading-snug mt-0.5">
          {toggle ? 'Photo Memories' : 'Video Highlights'}
        </h2>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-2 flex-shrink-0">

        {/* Upload button */}
        <label
          htmlFor={
            isDesktop
              ? (toggle ? mediaInputFields[0].label : mediaInputFields[1].label)
              : ""
          }
          onClick={() => { if (isMobile) setIsMediaUploadModelOpen(true) }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold
            bg-neutral-900 hover:bg-red-600 text-white rounded-lg cursor-pointer transition-all"
        >
          <IoAdd size={14} />
          Upload
        </label>

        {/* Toggle: video ↔ photos (desktop only) */}
        {isDesktop && (
          <button
            onClick={() => setToggle(!toggle)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold
              bg-neutral-100 hover:bg-neutral-200 text-neutral-700 border border-neutral-200
              rounded-lg transition-all"
          >
            <span className="text-[11px]">{toggle ? '🎥' : '📸'}</span>
            {toggle ? 'Video' : 'Photos'}
          </button>
        )}

        {/* Close */}
        <button
          onClick={() => setIsGalleryOpen(false)}
          className="w-7 h-7 flex items-center justify-center rounded-md border border-neutral-200
            text-neutral-400 hover:text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300
            transition-all"
        >
          <IoClose size={14} />
        </button>
      </div>

      {/* Hidden file input */}
      <input
        ref={mediaRef}
        type="file"
        className="hidden"
        id={toggle ? mediaInputFields[0].label : mediaInputFields[1].label}
        multiple={toggle ? mediaInputFields[0].multiple : mediaInputFields[1].multiple}
        accept={toggle ? mediaInputFields[0].accept : mediaInputFields[1].accept}
        onChange={isMobile ? e => handleMobileMediaChange(e) : e => handleMediaUpdate(e, toggle)}
      />
    </div>
  )
}

export default Header