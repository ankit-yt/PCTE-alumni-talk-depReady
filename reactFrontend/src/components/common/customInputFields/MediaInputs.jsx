import React from 'react'
import { IoCheckmarkCircle } from "react-icons/io5"
import { MdOutlineDeleteOutline } from 'react-icons/md'

function MediaInputs({ mediaInputFields, setters, values }) {
  const {
    isImagesSelected, isVideoSelected,
    isVideoUploaded, isImagesUploaded,
    videoRef, imageRef,
  } = values
  const { setIsImagesSelected, setIsVideoSelected } = setters

  const isFieldSelected = label =>
    (label === 'Images' && isImagesSelected) || (label === 'Video' && isVideoSelected)

  const isFieldUploaded = label =>
    (label === 'Images' && isImagesUploaded) || (label === 'Video' && isVideoUploaded)

  return (
    <div className="flex flex-col gap-3">

      {/* Section label */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Media Upload</span>
        <div className="flex-1 h-px bg-red-50" />
      </div>

      <div className="flex flex-col gap-3">
        {mediaInputFields.map((field, index) => {
          const uploaded = isFieldUploaded(field.label)
          const selected = isFieldSelected(field.label)
          if (uploaded) return null

          return (
            <div
              key={index}
              ref={field.label === 'Video' ? videoRef : imageRef}
              className="flex flex-col gap-2"
            >
              {/* Field header */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-gray-500">{field.label}</span>
                <button
                  type="button"
                  onClick={field.reset}
                  className="flex items-center gap-1 text-[10.5px] text-gray-400 hover:text-red-500 transition-colors"
                >
                  <MdOutlineDeleteOutline size={13} />
                  Clear
                </button>
              </div>

              {/* Drop zone */}
              <div
                onClick={() => document.getElementById(`media-${field.label}`).click()}
                onDragOver={e => e.preventDefault()}
                onDragLeave={() => {}}
                onDrop={e => {
                  e.preventDefault()
                  const files = e.dataTransfer.files
                  if (field.multiple) {
                    field.change({ target: { files } })
                    setIsImagesSelected(true)
                  } else {
                    field.change({ target: { files: [files[0]] } })
                    setIsVideoSelected(true)
                  }
                }}
                className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 cursor-pointer transition-all
                  ${selected
                    ? 'border-green-300 bg-green-50'
                    : 'border-red-200 bg-red-50/40 hover:border-red-300 hover:bg-red-50'
                  }`}
              >
                {selected ? (
                  <>
                    <IoCheckmarkCircle size={22} className="text-green-500" />
                    <div className="text-center">
                      <p className="text-[12px] font-semibold text-green-600">{field.label} ready</p>
                      <p className="text-[10.5px] text-gray-400 mt-0.5">Click to replace</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-8 h-8 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center text-red-400">
                      {field.label === 'Images'
                        ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                        : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                      }
                    </div>
                    <div className="text-center">
                      <p className="text-[12px] font-medium text-gray-600">
                        Drop {field.label.toLowerCase()} or <span className="text-red-600 underline underline-offset-2">browse</span>
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{field.accept.replace('/*', '')} files</p>
                    </div>
                  </>
                )}

                <input
                  id={`media-${field.label}`}
                  type="file"
                  multiple={field.multiple}
                  accept={field.accept}
                  onChange={field.change}
                  className="hidden"
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MediaInputs