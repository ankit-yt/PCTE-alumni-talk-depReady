import React from 'react'
import { IoMdArrowRoundBack, IoMdTime } from 'react-icons/io'
import { IoClose, IoPerson } from 'react-icons/io5'
import InfoItem from './InfoItem'
import { FaLocationDot, FaUsers } from 'react-icons/fa6'
import { MdDateRange } from "react-icons/md"

function Meet({ values, setters }) {
  const { isTimelineOpen, selectedMeetArray } = values
  const { setIsGalleryOpen, setIsRightPanelOpen, setIsTimelineOpen } = setters

  const statusConfig = {
    Upcoming:  { bg: 'bg-yellow-50',  text: 'text-yellow-700', border: 'border-yellow-200' },
    Ongoing:   { bg: 'bg-blue-50',    text: 'text-blue-700',   border: 'border-blue-200'   },
    Completed: { bg: 'bg-green-50',   text: 'text-green-700',  border: 'border-green-200'  },
    Cancelled: { bg: 'bg-red-50',     text: 'text-red-600',    border: 'border-red-200'    },
  }
  const status = statusConfig[selectedMeetArray.status] || statusConfig.Upcoming

  return (
    <>
      {/* Header row */}
      <div className="flex items-center mb-5">
        {isTimelineOpen && (
          <button
            onClick={() => setIsTimelineOpen(false)}
            className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
          >
            <IoMdArrowRoundBack size={14} />
          </button>
        )}
        <button
          onClick={() => setIsRightPanelOpen(false)}
          className="ml-auto w-7 h-7 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
        >
          <IoClose size={14} />
        </button>
      </div>

      {/* Profile block */}
      <div className="flex flex-col items-center text-center gap-2 pb-5 border-b border-red-50">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-[3px] border-red-200 overflow-hidden shadow-md">
            <img
              src={selectedMeetArray._id ? selectedMeetArray?.alumni[0].profilePic : null}
              alt={selectedMeetArray.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
          {/* Red glow ring */}
          <div className="absolute -inset-1 rounded-full bg-red-100 -z-10 blur-sm opacity-60" />
        </div>

        <div>
          <h1 className="text-sm font-bold text-gray-800 leading-snug mt-1">
            {selectedMeetArray.title}
          </h1>
          <span className={`inline-flex items-center mt-1.5 px-2.5 py-0.5 text-[10.5px] font-semibold rounded-full border ${status.bg} ${status.text} ${status.border}`}>
            <span className="w-1 h-1 rounded-full bg-current mr-1.5 opacity-70" />
            {selectedMeetArray.status}
          </span>
        </div>
      </div>

      {/* Info grid */}
      <div className="mt-4 flex flex-col gap-1 flex-1 overflow-y-auto no-scrollbar pr-0.5">

        {/* Info items */}
        <div className="flex flex-col divide-y divide-gray-50">
          <InfoItem
            icon={<FaLocationDot className="text-red-400" size={12} />}
            label="Venue"
            value={selectedMeetArray.location}
          />
          <InfoItem
            icon={<MdDateRange className="text-blue-400" size={13} />}
            label="Date"
            value={new Date(selectedMeetArray.time).toLocaleDateString("en-US", {
              day: "numeric", month: "short", year: "numeric",
            })}
          />
          <InfoItem
            icon={<IoMdTime className="text-green-500" size={13} />}
            label="Time"
            value={new Date(selectedMeetArray.time).toLocaleTimeString("en-US", {
              hour: "2-digit", minute: "2-digit",
            })}
          />
          <InfoItem
            icon={<IoPerson className="text-purple-400" size={12} />}
            label="Organized By"
            value={selectedMeetArray.organizedBy}
          />
          <InfoItem
            icon={<FaUsers className="text-orange-400" size={12} />}
            label="Classes"
            value={selectedMeetArray.classJoined?.join(", ")}
          />
        </div>

        {/* Media button */}
        {(selectedMeetArray.media?.videoLink || selectedMeetArray.media?.images?.length > 0) && (
          <button
            onClick={() => setIsGalleryOpen(true)}
            className="mt-4 w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50/60 border border-red-100 hover:bg-red-50 hover:border-red-200 transition-all duration-200 group text-left"
          >
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-[9.5px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                Media Collection
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {selectedMeetArray.media?.images?.length > 0 && (
                  <span className="flex items-center gap-1 text-red-600 font-semibold text-[11.5px]">
                    📸 {selectedMeetArray.media.images.length} Images
                  </span>
                )}
                {selectedMeetArray.media?.images?.length > 0 && selectedMeetArray.media?.videoLink && (
                  <span className="w-1 h-1 bg-gray-300 rounded-full" />
                )}
                {selectedMeetArray.media?.videoLink && (
                  <span className="flex items-center gap-1 text-red-600 font-semibold text-[11.5px]">
                    🎥 1 Video
                  </span>
                )}
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-white border border-red-100 group-hover:border-red-300 group-hover:shadow-md flex items-center justify-center text-sm transition-all duration-200 shrink-0">
              📂
            </div>
          </button>
        )}

        {/* Description */}
        {selectedMeetArray.description && (
          <div className="mt-3 bg-white border border-red-100/60 rounded-xl p-3.5 shadow-sm">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-red-400" />
              About This Meet
            </h2>
            <p className="text-[11.5px] text-gray-600 leading-relaxed line-clamp-4">
              {selectedMeetArray.description}
            </p>
          </div>
        )}
      </div>
    </>
  )
}

export default Meet