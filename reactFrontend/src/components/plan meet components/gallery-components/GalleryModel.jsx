import React, { useEffect, useRef, useState, useMemo } from "react"
import { FastAverageColor } from "fast-average-color"
import Header from "./Header"
import Video from "./Video"
import Images from "./Images"
import { useSelector } from "react-redux"
import { IoMdImages } from "react-icons/io"
import { FaVideo } from "react-icons/fa6"

function GalleryModel({ values, setters }) {
  const {
    mediaInputFields, imageIds, isGalleryOpen,
    mobileViewImages, mobileViewVideo, isVideoSelected, isImagesSelected,
    isMediaUploadModelOpen, meetId, allMeets,
  } = values

  const {
    setIsGalleryOpen, handleMediaUpdate, setImageIds, handleMobileMediaChange,
    setIsMediaUploadModelOpen, setMobileViewImages, setMobileViewVideo,
    setIsVideoSelected, setIsImagesSelected, handleMobileViewMediaSubmit,
  } = setters

  const { isTablet, isDesktop, isMobile } = useSelector(state => state.ui)

  const selectedMeetArray = useMemo(
    () => allMeets.find(meet => String(meet._id) === String(meetId)) || null,
    [allMeets, meetId]
  )

  const [bgcolor, setBgcolor] = useState("#ffffff")
  const [toggle, setToggle] = useState(false)
  const [video, setVideo] = useState(null)
  const [images, setImages] = useState([])
  const mediaRef = useRef(null)
  const videoRef = useRef(null)
  const fac = useMemo(() => new FastAverageColor(), [])

  useEffect(() => {
    const videoEl = videoRef.current
    if (!videoEl) return
    let interval
    const updateColor = () => {
      if (videoEl.paused || videoEl.ended) return
      setBgcolor(fac.getColor(videoEl).hex)
    }
    const onPlay = () => { interval = setInterval(updateColor, 1000) }
    const onPause = () => { clearInterval(interval); setBgcolor("#ffffff") }
    const onEnded = () => clearInterval(interval)
    videoEl.addEventListener("play", onPlay)
    videoEl.addEventListener("pause", onPause)
    videoEl.addEventListener("ended", onEnded)
    return () => {
      clearInterval(interval)
      videoEl.removeEventListener("play", onPlay)
      videoEl.removeEventListener("pause", onPause)
      videoEl.removeEventListener("ended", onEnded)
    }
  }, [fac])

  useEffect(() => {
    if (selectedMeetArray?._id) {
      setVideo(prev => prev !== selectedMeetArray.media.videoLink ? selectedMeetArray.media.videoLink : prev)
      setImages(prev => prev !== selectedMeetArray.media.images ? selectedMeetArray.media.images : prev)
    } else {
      setVideo(null)
      setImages([])
    }
  }, [selectedMeetArray])

  return (
    <div className="relative h-screen overflow-auto no-scrollbar flex flex-col bg-neutral-50">

      {/* ── File type modal ── */}
      <div
        onClick={() => setIsMediaUploadModelOpen(false)}
        className={`absolute inset-0 z-20 flex items-center justify-center bg-black/20 backdrop-blur-[2px] transition-all duration-300
          ${isMediaUploadModelOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        <div
          onClick={e => e.stopPropagation()}
          className={`w-72 bg-white border border-neutral-200 rounded-xl shadow-xl p-6 flex flex-col items-center gap-5
            transition-all duration-300 ${isMediaUploadModelOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
        >
          {!isVideoSelected && !isImagesSelected && (
            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Upload</p>
              <p className="text-[13.5px] font-semibold text-neutral-800 mt-0.5">Choose file type</p>
            </div>
          )}

          <div className="flex items-center gap-6">
            {((!isImagesSelected && !isVideoSelected) || (isImagesSelected && !isVideoSelected)) && (
              <button
                onClick={e => {
                  e.stopPropagation()
                  mediaRef.current.accept = "image/*"
                  mediaRef.current.multiple = true
                  mediaRef.current.click()
                }}
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all
                  ${mobileViewImages.length > 0
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                    : 'bg-neutral-100 border-neutral-200 text-neutral-500 group-hover:border-neutral-400 group-hover:text-neutral-700'
                  }`}>
                  <IoMdImages size={22} />
                </div>
                <span className={`text-[11px] font-semibold ${mobileViewImages.length > 0 ? 'text-emerald-600' : 'text-neutral-500'}`}>
                  {mobileViewImages.length > 0 ? `${mobileViewImages.length} images` : 'Images'}
                </span>
              </button>
            )}

            {((!isImagesSelected && !isVideoSelected) || (isVideoSelected && !isImagesSelected)) && (
              <button
                onClick={e => {
                  e.stopPropagation()
                  mediaRef.current.accept = "video/*"
                  mediaRef.current.multiple = false
                  mediaRef.current.click()
                }}
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all
                  ${isVideoSelected
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                    : 'bg-neutral-100 border-neutral-200 text-neutral-500 group-hover:border-neutral-400 group-hover:text-neutral-700'
                  }`}>
                  <FaVideo size={18} />
                </div>
                <span className={`text-[11px] font-semibold ${isVideoSelected ? 'text-emerald-600' : 'text-neutral-500'}`}>
                  Video
                </span>
              </button>
            )}
          </div>

          {(isVideoSelected || isImagesSelected) && (
            <div className="flex items-center gap-2 w-full pt-1 border-t border-neutral-100">
              <button
                onClick={e => {
                  e.stopPropagation()
                  setMobileViewImages([])
                  setMobileViewVideo(null)
                  setIsVideoSelected(false)
                  setIsImagesSelected(false)
                }}
                className="flex-1 py-1.5 text-[11.5px] font-semibold text-neutral-500 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-all"
              >
                Reset
              </button>
              <button
                onClick={handleMobileViewMediaSubmit}
                className="flex-1 py-1.5 text-[11.5px] font-semibold text-white bg-neutral-900 hover:bg-red-600 rounded-lg transition-all"
              >
                Submit
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Header ── */}
      <Header
        values={{
          toggle, mediaInputFields, isDesktop, isMobile, mediaRef,
          video, mobileViewImages, mobileViewVideo, isVideoSelected, isImagesSelected,
        }}
        setters={{
          setToggle, setIsGalleryOpen, handleMediaUpdate,
          setIsMediaUploadModelOpen, setVideo, handleMobileMediaChange,
        }}
      />

      {/* ── Content ── */}
      <div className="flex-1 overflow-auto no-scrollbar px-4 sm:px-8 lg:px-16 pb-10">
        {isDesktop ? (
          !toggle
            ? isGalleryOpen && <Video key={video} values={{ videoLink: video, bgcolor, toggle, videoRef }} />
            : <Images key={images} values={{ images, imageIds }} setters={{ setImageIds }} />
        ) : (
          <div className="flex flex-col gap-6">
            {isGalleryOpen && <Video key={video} values={{ videoLink: video, bgcolor, toggle, videoRef }} />}
            <Images key={images} values={{ images, imageIds }} setters={{ setImageIds }} />
          </div>
        )}
      </div>
    </div>
  )
}

export default GalleryModel