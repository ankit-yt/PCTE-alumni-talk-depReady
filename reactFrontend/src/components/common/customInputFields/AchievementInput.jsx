import React from 'react'
import { IoClose } from "react-icons/io5"

function AchievementInput({ values, setters }) {
  const { newAch, achievement, title, placeholder } = values
  const { setAchievement, setNewAch } = setters

  return (
    <div className="flex flex-col gap-3">

      {/* Section label */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{title}</span>
        <div className="flex-1 h-px bg-red-50" />
        <span className="text-[10px] font-mono text-gray-400">{(achievement || []).length} added</span>
      </div>

      {/* Tags */}
      {(achievement || []).length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {achievement.map((ach, index) => (
            <div
              key={index}
              className="flex items-center gap-1.5 bg-red-50 border border-red-100 rounded-full px-2.5 py-1 text-[11.5px] text-red-700 group"
            >
              <span>{ach}</span>
              <button
                type="button"
                onClick={() => setAchievement(achievement.filter((_, i) => i !== index))}
                className="text-red-300 hover:text-red-600 transition-colors flex items-center"
              >
                <IoClose size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input row */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newAch}
          onChange={e => setNewAch(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault()
              if (newAch.trim()) { setAchievement([...achievement, newAch.trim()]); setNewAch('') }
            }
          }}
          placeholder={placeholder}
          className="flex-1 text-[12px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 placeholder-gray-400 outline-none focus:border-red-300 focus:ring-2 focus:ring-red-200 focus:bg-white transition-all"
        />
        <button
          type="button"
          onClick={() => {
            if (newAch.trim()) { setAchievement([...achievement, newAch.trim()]); setNewAch('') }
          }}
          className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-400 hover:from-red-700 hover:to-red-500 text-white text-[11.5px] font-semibold rounded-full shadow-md transition-all whitespace-nowrap"
        >
          Add
        </button>
      </div>

      <p className="text-[10px] text-gray-400">Press Enter or click Add</p>
    </div>
  )
}

export default AchievementInput