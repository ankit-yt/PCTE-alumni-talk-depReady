import React from "react"
import { IoAdd, IoClose } from "react-icons/io5"

function CareerTimelineInput({ careerTimeline, setCareerTimeline }) {
  return (
    <div className="flex flex-col gap-3">

      {/* Section label */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Career Timeline</span>
        <div className="flex-1 h-px bg-red-50" />
        <span className="text-[10px] font-mono text-gray-400">{careerTimeline.length} entries</span>
      </div>

      {/* Entries */}
      <div className="flex flex-col">
        {(careerTimeline || []).map((entry, index) => (
          <div key={index} className="flex items-start gap-3 py-2.5 border-b border-gray-100 last:border-b-0 group">

            {/* Dot + line */}
            <div className="flex flex-col items-center flex-shrink-0 mt-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              {index < careerTimeline.length - 1 && (
                <div className="w-px bg-red-100 mt-1" style={{ height: 28 }} />
              )}
            </div>

            {/* Fields */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2">
              {['year', 'role', 'company', 'location'].map(field => (
                <input
                  key={field}
                  type={field === 'year' ? 'number' : 'text'}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={entry[field]}
                  onChange={e => {
                    const updated = [...careerTimeline]
                    updated[index][field] = e.target.value
                    setCareerTimeline(updated)
                  }}
                  className={`text-[11.5px] bg-gray-50 border border-gray-200 rounded-xl px-2.5 py-1.5 text-gray-800 placeholder-gray-400 outline-none focus:border-red-300 focus:ring-2 focus:ring-red-100 focus:bg-white transition-all w-full ${field === 'year' ? 'font-mono' : ''}`}
                />
              ))}
            </div>

            {/* Remove */}
            <button
              type="button"
              onClick={() => setCareerTimeline(careerTimeline.filter((_, i) => i !== index))}
              className="mt-1.5 p-1 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
            >
              <IoClose size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Add row */}
      <button
        type="button"
        onClick={() => setCareerTimeline([...careerTimeline, { year: '', role: '', company: '', location: '' }])}
        className="flex items-center gap-1.5 text-[11.5px] font-semibold text-red-500 hover:text-red-700 transition-colors self-start py-1"
      >
        <IoAdd size={15} />
        Add entry
      </button>
    </div>
  )
}

export default CareerTimelineInput