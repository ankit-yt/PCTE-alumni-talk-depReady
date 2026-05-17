import React from "react"
import { useSelector } from "react-redux"
import { IoClose } from "react-icons/io5"

function Card1({ handleImageChange, values, setters }) {
  const {
    title, inputType, isSeaching, query,
    previewURL, alumniName, isEditing,
  } = values
  const {
    setIsSeaching, setQuery, setAlumniId,
    setPreviewURL, setAlumniName, setTitle,
  } = setters

  const allAlumni = useSelector(state => state.alumni)

  let filteredQuery
  if (query) {
    filteredQuery = query.trim().length === 0
      ? allAlumni
      : allAlumni.filter(a => {
          const q = query.toLowerCase()
          return (
            (a.name || '').toLowerCase().includes(q) ||
            (a.batch || '').toLowerCase().includes(q) ||
            (a.currentCompany || '').toLowerCase().includes(q) ||
            (a.currentRole || '').toLowerCase().includes(q)
          )
        })
  }

  const initials = alumniName
    ? alumniName.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : null

  return (
    <div className="w-full md:w-2/5 flex flex-col gap-3 p-5 rounded-2xl bg-white border border-red-100/70 shadow-[0_4px_20px_rgba(0,0,0,0.07)] h-full overflow-hidden">

      {/* ── Label row ── */}
      <div className="flex items-center justify-between shrink-0">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {inputType === 'file' ? 'Profile Photo' : 'Select Alumni'}
        </span>
        {inputType !== 'file' && isSeaching && (
          <button
            type="button"
            onClick={() => { setIsSeaching(false); setQuery("") }}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <IoClose size={14} />
          </button>
        )}
      </div>

      {/* ── Input ── */}
      <div className="relative shrink-0">
        <input
          onFocus={() => {
            if (!isEditing && inputType !== 'file') {
              setQuery("")
              setIsSeaching(true)
            }
          }}
          value={inputType === 'file' ? "" : query}
          type={inputType}
          name="profilePic"
          id="profilePic"
          accept="image/*"
          placeholder={inputType === 'file' ? '' : 'Search alumni…'}
          onChange={
            inputType === 'file'
              ? handleImageChange
              : isEditing
              ? () => setQuery(alumniName)
              : e => setQuery(e.target.value)
          }
          className="w-full text-[12.5px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-700 placeholder-gray-400 outline-none focus:border-red-300 focus:ring-2 focus:ring-red-200 focus:bg-white transition-all
            file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-red-50 file:text-red-600 hover:file:bg-red-100 file:transition-all file:cursor-pointer"
        />
      </div>

      {/* ── Animated body: list + avatar share the same relative container ── */}
      <div className="relative flex-1 overflow-hidden">

        {/* ── Alumni dropdown list
              Slides UP into view (top-0) when searching,
              slides DOWN out of view (top-full) when closed ── */}
        <div
          className={`
            absolute left-0 right-0
            transition-all duration-500 ease-in-out
            ${isSeaching && inputType !== 'file'
              ? 'top-0 opacity-100 z-10'
              : 'top-full opacity-0 pointer-events-none z-0'
            }
            overflow-y-auto no-scrollbar h-full
          `}
        >
          <div className="border border-gray-100 rounded-xl overflow-hidden divide-y divide-gray-50 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
            {(filteredQuery || allAlumni).map(a => (
              <div
                key={a._id}
                onClick={() => {
                  setAlumniId(a._id)
                  setPreviewURL(a.profilePic)
                  setAlumniName(a.name)
                  setTitle(`${a.name} — ${a.currentCompany}`)
                  setIsSeaching(false)
                }}
                className="flex items-center gap-3 px-3 py-2.5 hover:bg-red-50/60 cursor-pointer transition-colors duration-150 bg-white"
              >
                <img
                  src={a.profilePic}
                  alt={a.name}
                  className="w-8 h-8 rounded-full object-cover object-top border border-red-100 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold text-gray-800 truncate">{a.name}</p>
                  <p className="text-[11px] text-gray-400 truncate">{a.currentRole} · {a.currentCompany}</p>
                </div>
                <span className="ml-auto text-[10px] font-mono text-gray-400 shrink-0">{a.batch}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Avatar preview
              Slides DOWN out of view when list opens,
              slides back UP into view when list closes ── */}
        <div
          className={`
            absolute inset-0
            flex flex-col items-center justify-center gap-3
            transition-all duration-500 ease-in-out
            ${isSeaching && inputType !== 'file'
              ? 'translate-y-full opacity-0 pointer-events-none'
              : 'translate-y-0 opacity-100'
            }
          `}
        >
          {/* Avatar ring */}
          <div className="relative">
            {/* Glow ring — matches app profile pattern */}
            <div className="absolute -inset-1 rounded-full bg-red-100 -z-10 blur-sm opacity-50" />
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-full border-[3px] border-red-200 hover:border-red-400 overflow-hidden bg-gray-50 group shadow-sm transition-all duration-300 cursor-default">
              {previewURL ? (
                <img
                  src={previewURL}
                  alt="Preview"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xl font-semibold text-red-200">
                  {initials || (
                    <img
                      src="https://www.gravatar.com/avatar/?d=mp&s=200"
                      alt="Default"
                      className="w-full h-full object-cover animate-pulse"
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Name + underline — only when alumni selected */}
          {previewURL && alumniName && (
            <div className="flex flex-col items-center gap-1.5">
              <p className="text-sm font-bold text-gray-800 tracking-tight">
                {alumniName.trim().charAt(0).toUpperCase() + alumniName.trim().slice(1)}
              </p>
              <span className="block w-6 h-0.5 bg-red-400 rounded-full" />
            </div>
          )}

          {/* Placeholder hint */}
          {!previewURL && (
            <p className="text-[11px] text-gray-400 italic text-center leading-relaxed px-4">
              {title === 'Choose Alumni'
                ? 'Search and select an alumni to preview'
                : 'Upload a profile picture'}
            </p>
          )}
        </div>

      </div>
    </div>
  )
}

export default Card1