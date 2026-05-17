import React from 'react'
import { CiEdit } from 'react-icons/ci'
import { MdOutlineDeleteOutline } from 'react-icons/md'
import { IoAddOutline, IoEllipsisHorizontal } from 'react-icons/io5'

function Desktop({ props }) {
  const {
    section, list, setClickedItem, clickedItem, isAction, setIsAction,
    setters, setRpProfile, setRpAchievement, setRpBatch, setRpCareerTimeline,
    setRpCurrentCompany, setRpCurrentRole, setRpEmail, setIsAdding,
    setIsRightPanelOpen, setRpLinkedIn, setRpName, setRpQuote,
    setSearch, isAdding, search, setShowDeleteConfirm, setDeletingAlumniId,
    setStep, Step, setImageIds,
  } = props

  const filtered = list.filter(a => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      a.name.toLowerCase().includes(q) ||
      a.batch.toLowerCase().includes(q) ||
      a.currentCompany.toLowerCase().includes(q) ||
      a.currentRole.toLowerCase().includes(q)
    )
  })

  if (list.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-400">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      </div>
      <div className="text-center">
        <p className="text-[13px] font-semibold text-neutral-700">No alumni yet</p>
        <p className="text-[11.5px] text-neutral-400 mt-0.5">Add the first profile to get started</p>
      </div>
      <button
        onClick={() => setIsAdding(true)}
        className="flex items-center gap-1.5 bg-neutral-900 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-[12px] font-semibold transition-all mt-1"
      >
        <IoAddOutline size={13} /> Add Alumni
      </button>
    </div>
  )

  return (
    <table className="w-full table-fixed text-[12.5px] text-neutral-700">
      <thead>
        <tr className="border-b border-neutral-100 bg-neutral-50/60">
          <th className="px-4 py-2.5 text-left w-[5%] text-[10px] font-semibold uppercase tracking-widest text-neutral-400">#</th>
          <th className="px-4 py-2.5 text-left w-[10%] text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Photo</th>
          <th className="px-4 py-2.5 text-left w-[22%] text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Name</th>
          <th className="px-4 py-2.5 text-left w-[11%] text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Batch</th>
          <th className="px-4 py-2.5 text-left w-[22%] text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Company</th>
          <th className="px-4 py-2.5 text-left w-[20%] text-[10px] font-semibold uppercase tracking-widest text-neutral-400">Role</th>
          <th className="px-4 py-2.5 w-[10%]" />
        </tr>
      </thead>
      <tbody>
        {filtered.map((alumni, index) => (
          <tr
            key={index}
            onClick={() => {
              setRpProfile(alumni.profilePic)
              setRpName(alumni.name)
              setRpQuote(alumni.quote)
              setRpBatch(alumni.batch)
              setRpCurrentRole(alumni.currentRole)
              setRpCurrentCompany(alumni.currentCompany)
              setRpEmail(alumni.email)
              setRpLinkedIn(alumni.linkedIn)
              setRpAchievement(alumni.achievements)
              setRpCareerTimeline(alumni.careerTimeline)
              if (section === 'planMeet') setImageIds([])
              setClickedItem(-1)
              setIsAction(false)
              setIsRightPanelOpen(true)
            }}
            className="border-b border-neutral-100 hover:bg-neutral-50 cursor-pointer transition-colors group"
          >
            <td className="px-4 py-2.5 text-neutral-400 font-mono text-[11px]">
              {String(index + 1).padStart(2, '0')}
            </td>
            <td className="px-4 py-2.5">
              <div className="w-7 h-7 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100 flex-shrink-0">
                <img
                  src={alumni.profilePic}
                  alt={alumni.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </td>
            <td className="px-4 py-2.5 font-medium text-neutral-800">{alumni.name}</td>
            <td className="px-4 py-2.5">
              <span className="font-mono text-[10.5px] bg-neutral-100 border border-neutral-200 rounded px-1.5 py-0.5 text-neutral-500">
                {alumni.batch}
              </span>
            </td>
            <td className="px-4 py-2.5 text-neutral-600 truncate">{alumni.currentCompany}</td>
            <td className="px-4 py-2.5 text-neutral-500 truncate">{alumni.currentRole}</td>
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
                      setters.setname(alumni.name)
                      setters.setBatch(alumni.batch)
                      setters.setCurrentCompany(alumni.currentCompany)
                      setters.setCurrentRole(alumni.currentRole)
                      setters.setLinkedIn(alumni.linkedIn)
                      setters.setEmail(alumni.email || '')
                      setters.setQuote(alumni.quote)
                      setters.setCareerTimeline(alumni.careerTimeline)
                      setters.setAchievement(alumni.achievements)
                      setters.setUpdatingAlumniId(alumni._id)
                      setters.setIsEditing(true)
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
                      setDeletingAlumniId(alumni._id)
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