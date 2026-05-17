import React from 'react'
import { IoMdArrowRoundBack } from 'react-icons/io'
import { IoClose } from 'react-icons/io5'
import InfoItem from './InfoItem'
import { FaGraduationCap, FaTimeline } from 'react-icons/fa6'
import { GoBriefcase } from 'react-icons/go'
import { RiBuilding2Line } from 'react-icons/ri'
import { MdAlternateEmail } from 'react-icons/md'
import { ImLinkedin2 } from 'react-icons/im'
import Timeline from './Timeline'

function Alumni({ values, setters }) {
  const {
    isTimelineOpen, RpEmail, RpName, RpProfile, Rpachievement,
    Rpbatch, RpcareerTimeline, RpcurrentCompany, RpcurrentRole,
    RplinkedIn, Rpquote,
  } = values
  const { setIsTimelineOpen, setIsRightPanelOpen } = setters

  return (
    <>
      {/* ── Header row ── */}
      <div className="flex items-center mb-5">
        {isTimelineOpen && (
          <button
            onClick={() => setIsTimelineOpen(false)}
            className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-200
                       text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
          >
            <IoMdArrowRoundBack size={14} />
          </button>
        )}
        <button
          onClick={() => setIsRightPanelOpen(false)}
          className="ml-auto w-7 h-7 flex items-center justify-center rounded-full border border-gray-200
                     text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
        >
          <IoClose size={14} />
        </button>
      </div>

      {/* ── Profile block ── */}
      <div className="flex flex-col items-center text-center gap-2 pb-5 border-b border-red-50">
        <div className="relative">
          {/* Glow ring */}
          <div className="absolute -inset-1 rounded-full bg-red-100 -z-10 blur-sm opacity-60" />
          <div className="w-16 h-16 rounded-full border-[3px] border-red-200 overflow-hidden shadow-md">
            <img
              src={RpProfile}
              alt={RpName}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div>
          <h1 className="text-sm font-bold text-gray-800 leading-snug mt-1">{RpName}</h1>
          {Rpquote && (
            <p className="text-[11px] italic text-gray-400 mt-1 leading-relaxed max-w-[90%] mx-auto line-clamp-2">
              "{Rpquote}"
            </p>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      {!isTimelineOpen ? (
        <div className="mt-4 flex flex-col gap-1 flex-1 overflow-y-auto no-scrollbar pr-0.5">

          {/* Info rows */}
          <div className="flex flex-col divide-y divide-gray-50">
            <InfoItem
              icon={<FaGraduationCap className="text-indigo-400" size={12} />}
              label="Batch"
              value={Rpbatch}
            />
            <InfoItem
              icon={<GoBriefcase className="text-amber-500" size={12} />}
              label="Current Role"
              value={RpcurrentRole}
            />
            <InfoItem
              icon={<RiBuilding2Line className="text-green-500" size={12} />}
              label="Current Company"
              value={RpcurrentCompany}
            />
            <InfoItem
              icon={<MdAlternateEmail className="text-blue-400" size={13} />}
              label="Email"
              value={RpEmail}
            />
            {RplinkedIn && (
              <InfoItem
                icon={<ImLinkedin2 className="text-sky-500" size={12} />}
                label="LinkedIn"
                value={
                  <a
                    href={RplinkedIn}
                    target="_blank"
                    rel="noreferrer"
                    className="text-red-500 font-semibold text-[11.5px] hover:text-red-700 underline underline-offset-2 transition-colors"
                  >
                    View Profile
                  </a>
                }
              />
            )}
          </div>

          {/* Achievements */}
          {Rpachievement?.length > 0 && (
            <div className="mt-3 bg-white border border-red-100/60 rounded-xl p-3.5 shadow-sm">
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2.5 flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-red-400" />
                Achievements
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {Rpachievement.map((achieve, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full
                               bg-red-50 text-red-600 border border-red-100"
                  >
                    {achieve}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Career Timeline trigger */}
          <button
            onClick={() => setIsTimelineOpen(true)}
            className="mt-4 w-full flex items-center gap-3 px-4 py-3 rounded-xl
                       bg-red-50/60 border border-red-100
                       hover:bg-red-50 hover:border-red-200
                       transition-all duration-200 group text-left"
          >
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-[9.5px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">
                Work History
              </span>
              <span className="text-[11.5px] font-semibold text-red-600">
                Career Timeline
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white border border-red-100
                            group-hover:border-red-300 group-hover:shadow-md
                            flex items-center justify-center transition-all duration-200 shrink-0">
              <FaTimeline className="text-red-400" size={13} />
            </div>
          </button>

        </div>
      ) : (
        /* ── Timeline view ── */
        <div className="mt-4 flex-1 overflow-y-auto no-scrollbar">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-red-400" />
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Career Timeline
            </h2>
            <div className="flex-1 h-px bg-red-50" />
          </div>
          <Timeline careerTimeline={RpcareerTimeline} />
        </div>
      )}
    </>
  )
}

export default Alumni