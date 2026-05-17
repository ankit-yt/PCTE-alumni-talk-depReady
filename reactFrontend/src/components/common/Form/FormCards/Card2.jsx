import React from "react"
import MobileHeader from "./../MobileHeader"
import ImageField from "./../ImageField"
import { IoArrowBack, IoChevronBackOutline } from "react-icons/io5"
import CareerTimelineInput from "./../../customInputFields/CareerTimelineInput"
import AchievementInput from "../../customInputFields/AchievementInput"
import MediaInputs from "../../customInputFields/MediaInputs"

function Card2({ values, setters, handleSubmit, handleUpdate, handleImageChange }) {
  const {
    section, Step, careerTimeline, achievement, newAch,
    isEditing, previewURL, inputFields, mediaInputFields,
    isVideoSelected, isImagesSelected, newClass, classJoined,
    isVideoUploaded, isImagesUploaded, videoRef, imageRef,
  } = values

  const {
    setStep, setAchievement, setNewAch, setProfilePic,
    setIsImagesSelected, setIsVideoSelected, setNewClass,
    setClassJoined, setCareerTimeline,
  } = setters

  const onMobileImageChange = e => {
    if (handleImageChange) return handleImageChange(e)
    const file = e.target.files?.[0]
    if (file && setProfilePic) setProfilePic(file)
  }

  const progressWidth = Step === 1 ? "50%" : "100%"
  const submitReady = isImagesUploaded && isVideoUploaded

  return (
    <div className="w-full md:w-3/5 h-full overflow-auto no-scrollbar flex flex-col bg-white border border-red-100/70 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.07)]">

      {/* Mobile header */}
      <MobileHeader props={{ previewURL, section, isEditing, Step, setStep, progressWidth }} />

      {/* Desktop header */}
      <div className="hidden md:flex items-center justify-between px-5 pt-5 pb-4 border-b border-red-50">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">
            {isEditing ? 'Editing Record' : 'New Record'}
          </p>
          <h2 className="text-sm font-semibold text-gray-800">
            Bio & Details
          </h2>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-1.5">
          {['Basic Info', 'Career & Achievements'].map((label, i) => {
            const num = i + 1
            const isActive = Step === num
            const isDone = Step > num
            return (
              <React.Fragment key={num}>
                {i > 0 && (
                  <div className={`w-6 h-px transition-colors ${isDone ? 'bg-red-400' : 'bg-gray-200'}`} />
                )}
                <button
                  type="button"
                  onClick={() => isDone && setStep(num)}
                  className="flex items-center gap-1.5"
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-semibold transition-all
                    ${isActive ? 'bg-red-600 text-white' : isDone ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {isDone ? '✓' : num}
                  </span>
                  <span className={`text-[11px] font-medium transition-colors
                    ${isActive ? 'text-gray-800' : isDone ? 'text-red-600' : 'text-gray-400'}`}>
                    {label}
                  </span>
                </button>
              </React.Fragment>
            )
          })}
        </div>
      </div>

      {/* Form */}
      <form
        id="alumniForm"
        onSubmit={isEditing ? handleUpdate : handleSubmit}
        className="flex-1 overflow-auto no-scrollbar px-5 py-4 space-y-5"
      >
        {/* ── STEP 1 ── */}
        {Step === 1 && (
          <div className="space-y-5">
            {section === 'AddAlumni' && (
              <ImageField previewURL={previewURL} onMobileImageChange={onMobileImageChange} />
            )}

            {/* Section label */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Basic Information</span>
              <div className="flex-1 h-px bg-red-50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {inputFields.map(({ label, type, value, setter, required, options }, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <label className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    {label}
                    {required && <span className="text-red-500 text-[9px]">●</span>}
                  </label>
                  {type === 'select' ? (
                    <select
                      value={value}
                      required={required}
                      onChange={e => setter(e.target.value)}
                      className="text-[12.5px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 outline-none focus:border-red-300 focus:ring-2 focus:ring-red-200 focus:bg-white transition-all"
                    >
                      <option value="">Select {label}</option>
                      {options?.map((opt, idx) => <option key={idx} value={opt}>{opt}</option>)}
                    </select>
                  ) : (
                    <input
                      type={type}
                      value={value}
                      required={required}
                      onChange={e => setter(e.target.value)}
                      placeholder={`${label}…`}
                      className="text-[12.5px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 placeholder-gray-400 outline-none focus:border-red-300 focus:ring-2 focus:ring-red-200 focus:bg-white transition-all"
                    />
                  )}
                </div>
              ))}
            </div>

            {section === 'planMeet' && (
              <AchievementInput
                values={{ newAch: newClass, achievement: classJoined, title: 'Classes Joined', placeholder: 'Add class' }}
                setters={{ setNewAch: setNewClass, setAchievement: setClassJoined }}
              />
            )}

            <div className="hidden md:flex justify-end pt-1">
              <button
                type="button"
                onClick={() => { if (!submitReady) setStep(2) }}
                className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-400 hover:from-red-700 hover:to-red-500 text-white px-4 py-2 rounded-full text-[12px] font-semibold shadow-md transition-all"
              >
                {submitReady ? 'Submit' : 'Continue'}
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 2 ── */}
        {!submitReady && Step === 2 && (
          <div className="space-y-5">
            {section === 'AddAlumni' && (
              <CareerTimelineInput careerTimeline={careerTimeline} setCareerTimeline={setCareerTimeline} />
            )}
            {section === 'AddAlumni' && (
              <AchievementInput
                values={{ newAch, achievement, title: 'Achievements', placeholder: 'New achievement…' }}
                setters={{ setNewAch, setAchievement }}
              />
            )}
            {section === 'planMeet' && (
              <MediaInputs
                mediaInputFields={mediaInputFields}
                setters={{ setIsImagesSelected, setIsVideoSelected }}
                values={{ isImagesSelected, isVideoSelected, isImagesUploaded, isVideoUploaded, videoRef, imageRef }}
              />
            )}

            <div className="hidden md:flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5 text-[12px] font-medium text-gray-500 hover:text-gray-800 px-3 py-2 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
              >
                <IoChevronBackOutline size={13} /> Back
              </button>
              <button
                type="submit"
                onClick={isEditing ? handleUpdate : handleSubmit}
                className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-400 hover:from-green-600 hover:to-emerald-500 text-white px-5 py-2 rounded-full text-[12px] font-semibold shadow-md transition-all"
              >
                Save Alumni
              </button>
            </div>
          </div>
        )}
      </form>

      {/* ── Mobile footer bar ── */}
      <div className="md:hidden border-t border-red-50 bg-white px-4 py-3 flex items-center justify-between">
        {Step === 1 ? (
          <>
            <span className="text-[11px] text-gray-400 font-mono">Step 1 / 2</span>
            <button
              type="submit"
              form="alumniForm"
              onClick={e => { if (!submitReady) { e.preventDefault(); setStep(2) } }}
              className="flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-red-400 hover:from-red-700 hover:to-red-500 text-white px-4 py-2 rounded-xl text-[12px] font-semibold shadow-md transition-all"
            >
              {submitReady ? 'Submit' : 'Continue'}
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-xl text-[12px] font-medium transition-all"
            >
              <IoArrowBack size={13} /> Back
            </button>
            <button
              type="submit"
              form="alumniForm"
              onClick={isEditing ? handleUpdate : handleSubmit}
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-400 hover:from-green-600 hover:to-emerald-500 text-white px-4 py-2 rounded-xl text-[12px] font-semibold shadow-md transition-all"
            >
              Save Alumni
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Card2