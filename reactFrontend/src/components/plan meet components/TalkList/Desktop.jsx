import React from 'react'
import { CiEdit } from 'react-icons/ci'
import { MdOutlineDeleteOutline } from 'react-icons/md'
import { IoAddOutline, IoEllipsisHorizontal } from 'react-icons/io5'

const STATUS = {
  Upcoming:  'bg-amber-50  border-amber-200  text-amber-700',
  Ongoing:   'bg-blue-50   border-blue-200   text-blue-700',
  Completed: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  Cancelled: 'bg-red-50    border-red-200    text-red-600',
}

function Desktop({ props }) {
  const {
    list, setSelectedMeetArray, setClickedItem, clickedItem,
    isAction, setIsAction, setters, setIsAdding, setIsRightPanelOpen,
    setSearch, isAdding, search, setShowDeleteConfirm,
    setDeletingMeetId, setStep,
  } = props

  const filtered = list.filter(meet => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      meet.title.toLowerCase().includes(q) ||
      meet.location.toLowerCase().includes(q) ||
      meet.organizedBy.toLowerCase().includes(q)
    )
  })

  if (list.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-400">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <path d="M16 2v4M8 2v4M3 10h18"/>
        </svg>
      </div>
      <div className="text-center">
        <p className="text-[13px] font-semibold text-neutral-700">No talks scheduled</p>
        <p className="text-[11.5px] text-neutral-400 mt-0.5">Schedule the first alumni talk to get started</p>
      </div>
      <button
        onClick={() => setIsAdding(true)}
        className="flex items-center gap-1.5 bg-neutral-900 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-[12px] font-semibold transition-all mt-1"
      >
        <IoAddOutline size={13} /> New Talk
      </button>
    </div>
  )

  const COLS = [
    { label: '#',            w: 'w-[4%]'  },
    { label: 'Photo',        w: 'w-[7%]'  },
    { label: 'Alumni',       w: 'w-[18%]' },
    { label: 'Date',         w: 'w-[11%]' },
    { label: 'Location',     w: 'w-[15%]' },
    { label: 'Organized By', w: 'w-[15%]' },
    { label: 'Status',       w: 'w-[13%]' },
    { label: '',             w: 'w-[7%]'  },
  ]

  return (
    <table className="w-full table-fixed text-[12.5px] text-neutral-700">
      <thead>
        <tr className="border-b border-neutral-100 bg-neutral-50/60">
          {COLS.map((col, i) => (
            <th
              key={i}
              className={`px-4 py-2.5 text-left text-[10px] font-semibold uppercase tracking-widest text-neutral-400 ${col.w}`}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {filtered.map((meet, index) => (
          <tr
            key={index}
            onClick={() => {
              setters.setMeetId(meet._id)
              setSelectedMeetArray(meet)
              setIsRightPanelOpen(true)
              setClickedItem(-1)
              setIsAction(false)
            }}
            className="border-b border-neutral-100 hover:bg-neutral-50 cursor-pointer transition-colors group"
          >
            <td className="px-4 py-2.5 text-neutral-400 font-mono text-[11px]">
              {String(index + 1).padStart(2, '0')}
            </td>
            <td className="px-4 py-2.5">
              <div className="w-7 h-7 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100">
                <img
                  src={meet.alumni[0]?.profilePic || ''}
                  alt=""
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </td>
            <td className="px-4 py-2.5 font-medium text-neutral-800 truncate">
              {meet.alumni[0]?.name}
            </td>
            <td className="px-4 py-2.5 font-mono text-[11px] text-neutral-500">
              {new Date(meet.time).toLocaleDateString('en-US', {
                month: 'short', day: '2-digit', year: '2-digit',
              })}
            </td>
            <td className="px-4 py-2.5 truncate text-neutral-600">{meet.location}</td>
            <td className="px-4 py-2.5 truncate text-neutral-600">{meet.organizedBy}</td>
            <td className="px-4 py-2.5">
              <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded border leading-tight ${STATUS[meet.status] || ''}`}>
                {meet.status}
              </span>
            </td>
            <td className="px-4 py-2.5 relative">
              <button
                onClick={e => {
                  e.stopPropagation()
                  if (clickedItem === index && isAction) {
                    setIsAction(false)
                    setClickedItem(-1)
                  } else {
                    setIsAction(true)
                    setClickedItem(index)
                  }
                }}
                className="w-6 h-6 flex items-center justify-center rounded border border-transparent
                  hover:border-neutral-200 hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700
                  opacity-0 group-hover:opacity-100 transition-all"
              >
                <IoEllipsisHorizontal size={13} />
              </button>

              {isAction && clickedItem === index && (
                <div className="absolute right-3 top-8 w-28 bg-white border border-neutral-200 rounded-lg shadow-md z-50 overflow-hidden py-0.5">
                  <button
                    onClick={e => {
                      e.stopPropagation()
                      setStep(1)
                      setters.setTitle(meet.title)
                      setters.setAlumniName(meet.alumni[0].name)
                      setters.setDate(new Date(meet.time).toISOString().slice(0, 16))
                      setters.setLocation(meet.location)
                      setters.setMeetId(meet._id)
                      setters.setClassJoined(meet.classJoined)
                      setters.setOrganizedBy(meet.organizedBy)
                      setters.setDescription(meet.description)
                      setters.setAlumni(meet.alumni[0]._id)
                      setters.setPreviewURL(meet.alumni[0].profilePic)
                      setters.setUpdatingMeetId(meet._id)
                      setters.setIsEditing(true)
                      setters.setIsImagesUploaded(meet.media.images.length !== 0)
                      setters.setIsVideoUploaded(!!meet.media.videoLink)
                      setClickedItem(-1)
                      setIsAction(false)
                      setIsAdding(!isAdding)
                      setSearch('')
                    }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-[11.5px] text-neutral-700 hover:bg-neutral-50 transition-colors"
                  >
                    <CiEdit size={13} className="text-neutral-500 flex-shrink-0" />
                    Edit
                  </button>
                  <div className="h-px bg-neutral-100 mx-2" />
                  <button
                    onClick={e => {
                      e.stopPropagation()
                      setShowDeleteConfirm(true)
                      setDeletingMeetId(meet._id)
                      setClickedItem(-1)
                      setIsAction(false)
                    }}
                    className="flex items-center gap-2 w-full px-3 py-2 text-[11.5px] text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <MdOutlineDeleteOutline size={13} className="flex-shrink-0" />
                    Delete
                  </button>
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Desktop