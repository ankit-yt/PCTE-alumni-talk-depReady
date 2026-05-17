import React, { useState } from "react"
import { useSelector } from "react-redux"

function Video({ values }) {
  const { bgcolor, videoLink, videoRef } = values
  const [isPaused, setIsPaused] = useState(true)
  const { isDesktop } = useSelector(state => state.ui)

  return (
    <div className="w-full mt-6 sm:mt-10">
      <div
        className="relative w-full rounded-xl overflow-hidden border border-neutral-200 transition-all duration-700"
        style={{
          boxShadow: isPaused
            ? '0 1px 3px rgba(0,0,0,0.08)'
            : `0 8px 40px -8px ${bgcolor}60`
        }}
      >
        {videoLink ? (
          <video
            ref={videoRef}
            crossOrigin="anonymous"
            className="w-full object-cover"
            style={{ maxHeight: '480px' }}
            controls
            onPause={() => setIsPaused(true)}
            onPlay={() => setIsPaused(false)}
          >
            <source src={videoLink} type="video/mp4" />
          </video>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-20 bg-neutral-50">
            <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-400">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </div>
            <p className="text-[12.5px] text-neutral-500">No video uploaded yet</p>
          </div>
        )}

        {/* Playing indicator — desktop only */}
        {isDesktop && !isPaused && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm
            rounded-md px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-semibold text-white uppercase tracking-wider">Live</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default Video