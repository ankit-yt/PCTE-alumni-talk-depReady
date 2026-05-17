import React from 'react'

function ImageField({ previewURL, onMobileImageChange }) {
  return (
    <div className="md:hidden">
      <label
        htmlFor="mobileProfile"
        className="block text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2"
      >
        Profile Photo
      </label>

      <div className="flex items-center gap-3">
        {/* Avatar preview */}
        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-red-200 bg-gray-100 shrink-0 shadow-sm">
          <img
            src={previewURL || "https://www.gravatar.com/avatar/?d=mp&s=200"}
            alt="profile preview"
            className="w-full h-full object-cover"
          />
        </div>

        {/* File input */}
        <input
          id="mobileProfile"
          type="file"
          accept="image/*"
          onChange={onMobileImageChange}
          className="
            w-full rounded-xl bg-white border border-gray-200
            px-3 py-2 text-xs text-gray-600
            focus:outline-none focus:ring-2 focus:ring-red-300
            file:mr-2 file:py-1 file:px-2.5 file:rounded-lg
            file:border-0 file:text-xs file:font-semibold
            file:bg-red-50 file:text-red-600 hover:file:bg-red-100
            transition-all
          "
        />
      </div>

      <p className="text-[10px] text-gray-400 mt-1.5 tracking-wide">
        JPG · PNG · SVG &nbsp;·&nbsp; Max 2MB
      </p>
    </div>
  );
}

export default ImageField;