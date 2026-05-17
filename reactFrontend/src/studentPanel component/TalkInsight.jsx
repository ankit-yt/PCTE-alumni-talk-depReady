import React, { useEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { setScreenWidth } from "../redux/slices/uiSlice"
import { motion, AnimatePresence } from "framer-motion"
import { BsChevronLeft, BsChevronRight } from "react-icons/bs"
import { FaTimes } from "react-icons/fa"
import NavBar from "./NavBar"

/* ─── Fade-up on scroll ─── */
function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── Eyebrow pill ─── */
function Eyebrow({ label }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 border border-red-100 rounded-full text-[11px] font-bold text-red-600 tracking-widest uppercase w-fit mb-2">
      <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
      {label}
    </span>
  )
}

/* ─── Section title ─── */
function SectionTitle({ eyebrow, title, gradient }) {
  const words  = title.trim().split(" ")
  const plain  = words.slice(0, -1).join(" ")
  const accent = gradient || words[words.length - 1]
  return (
    <div className="mb-7">
      <Eyebrow label={eyebrow} />
      <h2 className="text-[clamp(20px,2.5vw,32px)] font-extrabold tracking-tight text-gray-900 leading-tight">
        {plain}{" "}
        <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
          {accent}
        </span>
      </h2>
    </div>
  )
}

/* ─── Field row ─── */
function Field({ label, value, mono = false }) {
  return (
    <div className="flex flex-col gap-0.5 py-3 border-b border-gray-100/80 last:border-0">
      <span className="text-[10px] font-bold uppercase tracking-[1.2px] text-gray-400">
        {label}
      </span>
      <span className={`text-[13px] leading-relaxed break-words ${mono ? "font-bold text-gray-900" : "text-gray-600 font-normal"}`}>
        {value || "—"}
      </span>
    </div>
  )
}

/* ─── Glass card ─── */
function Card({ children, className = "", padding = "p-6" }) {
  return (
    <div
      className={`relative rounded-2xl border border-white/70 ${padding} ${className}`}
      style={{
        background: "rgba(255,255,255,0.80)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0 4px_20px rgba(220,38,38,0.06), 0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      {/* top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-red-500 via-rose-400 to-orange-400" />
      {children}
    </div>
  )
}

/* ─── Chip ─── */
function Chip({ children, color = "red" }) {
  const palettes = {
    red:   { bg: "#fef2f2", text: "#dc2626", border: "rgba(220,38,38,0.18)" },
    green: { bg: "#f0fdf4", text: "#16a34a", border: "rgba(22,163,74,0.20)"  },
    gray:  { bg: "#f9fafb", text: "#6b7280", border: "rgba(107,114,128,0.18)"},
  }
  const { bg, text, border } = palettes[color] || palettes.red
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
      style={{ background: bg, color: text, border: `1px solid ${border}` }}
    >
      {children}
    </span>
  )
}

/* ═══════════════════════════════════════════════════════════
   MAIN
═══════════════════════════════════════════════════════════ */
function TalkInsight() {
  const location              = useLocation()
  const { talk }              = location.state || {}
  const [tab, setTab]         = useState("talk")
  const [selected, setSelected] = useState(null)
  const scrollRef             = useRef(null)
  const navigate              = useNavigate()
  const dispatch              = useDispatch()
  const { isMobile }          = useSelector((s) => s.ui)

  useEffect(() => {
    const fn = () => dispatch(setScreenWidth(window.innerWidth))
    fn()
    window.addEventListener("resize", fn)
    return () => window.removeEventListener("resize", fn)
  }, [dispatch])
useEffect(() => {
  window.scrollTo(0, 0)
}, [])
  const scroll = (dir) =>
    scrollRef.current?.scrollBy({ left: dir === "left" ? -680 : 680, behavior: "smooth" })

  if (!talk) return null

  const alumni      = talk.alumni[0]
  const hasVideo    = !!talk.media?.videoLink
  const hasImages   = talk.media?.images?.length > 0
  const hasTimeline = alumni.careerTimeline?.length >= 2

  const talkDate = new Date(talk.time).toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long",
    day: "numeric", hour: "numeric", minute: "2-digit", hour12: true,
  })

  return (
   <>
   <NavBar/>
    <div
      className="w-full min-h-screen overflow-x-hidden "
      style={{ background: "linear-gradient(160deg,#ffffff 0%,#fafafa 55%,#fff5f5 100%)" }}
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-red-100 opacity-40 blur-3xl" />
        <div className="absolute top-10 right-0 w-72 h-72 rounded-full bg-rose-50 opacity-50 blur-2xl" />
        <div className="absolute bottom-0 right-0 w-60 h-60 rounded-full bg-orange-50 opacity-30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "radial-gradient(circle,rgba(0,0,0,1) 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* ── Sticky nav ── */}
      <div
        className="sticky top-0 z-30 w-full border-b border-red-100/50"
        style={{
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 h-14 mt-20 flex items-center gap-3">
          <motion.button
            onClick={() => navigate(-1)}
            whileHover={{ x: -2 }}
            className="flex items-center gap-2 text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors group"
          >
            <span className="w-7 h-7 rounded-full border border-gray-200 bg-white/80 flex items-center justify-center group-hover:border-red-300 group-hover:shadow-sm transition-all">
              <BsChevronLeft size={12} />
            </span>
            <span className="hidden sm:inline text-sm">Back</span>
          </motion.button>

          <div className="h-4 w-px bg-gray-200" />

          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[13px] font-semibold text-gray-800 truncate">{talk.title}</span>
            <Chip color="gray">Talk</Chip>
          </div>
        </div>
      </div>

      {/* ── Hero ── */}
      <div className="w-full border-b border-red-100/30" style={{ background: "rgba(255,255,255,0.55)" }}>
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Eyebrow label="Talk Insights" />
            <h1 className="text-[clamp(28px,4vw,52px)] font-extrabold text-gray-900 tracking-tight leading-[1.08] mb-3 max-w-2xl">
              {talk.title}{" "}
              <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
                Overview
              </span>
            </h1>
            <p className="text-[14.5px] text-gray-500 max-w-lg leading-relaxed">
              {talk.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 py-9 space-y-14">

        {/* Profile + Details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5">

          {/* Profile card */}
          <FadeUp delay={0.05}>
            <Card className="flex flex-col items-center text-center">
              <div className="relative w-20 h-20 mb-4 mt-1">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-1.5 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg,#ef4444,#f97316,#f43f5e,#ef4444)",
                    opacity: 0.45,
                    filter: "blur(4px)",
                  }}
                />
                <img
                  src={alumni.profilePic}
                  alt={alumni.name}
                  className="relative w-full h-full rounded-full object-cover object-top z-10"
                  style={{ border: "3px solid white" }}
                />
                <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-white z-20" />
              </div>

              <h3 className="text-[15px] font-extrabold text-gray-900 mb-0.5">{alumni.name}</h3>
              <p className="text-[12.5px] text-gray-500 mb-3">{alumni.currentRole}</p>

              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block px-3.5 py-1 rounded-full text-[10.5px] font-bold text-red-600 uppercase tracking-wide"
                style={{
                  background: "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(220,38,38,0.18)",
                  boxShadow: "0 3px 10px rgba(220,38,38,0.10)",
                }}
              >
                @ {alumni.currentCompany}
              </motion.span>

              <div className="w-full h-px bg-red-50 my-4" />

              <div className="w-full grid grid-cols-2 gap-2.5">
                {[
                  { label: "Batch",   value: alumni.batch           },
                  { label: "Company", value: alumni.currentCompany  },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="bg-red-50/50 rounded-xl px-3 py-2 text-center border border-red-100/60"
                  >
                    <div className="text-[9.5px] font-bold uppercase tracking-wider text-gray-400 mb-0.5">{label}</div>
                    <div className="text-[12px] font-bold text-gray-800 truncate">{value}</div>
                  </div>
                ))}
              </div>
            </Card>
          </FadeUp>

          {/* Details card with tabs */}
          <FadeUp delay={0.1}>
            <Card padding="p-0" className="overflow-hidden">
              {/* Tab row */}
              <div className="flex border-b border-red-50 px-2 pt-3">
                {[
                  { key: "talk",   label: "Talk Info"  },
                  { key: "alumni", label: "Alumni Info" },
                ].map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setTab(key)}
                    className={`relative px-4 py-2.5 text-[12.5px] font-semibold transition-colors duration-150 rounded-t-xl
                      ${tab === key ? "text-red-600" : "text-gray-400 hover:text-gray-700"}`}
                  >
                    {label}
                    {tab === key && (
                      <motion.div
                        layoutId="underline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-t-full bg-gradient-to-r from-red-500 to-orange-400"
                      />
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                  className="px-6 pb-3 pt-1"
                >
                  {tab === "talk" ? (
                    <>
                      <Field label="Title"        value={talk.title}                    mono />
                      <Field label="Organized by" value={talk.organizedBy} />
                      <Field label="Date & time"  value={talkDate} />
                      <Field label="Venue"        value={talk.location} />
                      <Field label="Classes"      value={talk.classJoined?.join(", ")} />
                      <Field label="Description"  value={talk.description} />
                    </>
                  ) : (
                    <>
                      <Field label="Name"       value={alumni.name}           mono />
                      <Field label="Profession" value={alumni.currentRole} />
                      <Field label="Company"    value={alumni.currentCompany} />
                      <Field label="Batch"      value={alumni.batch} />
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </Card>
          </FadeUp>
        </div>

        {/* ── Career Timeline ── */}
        {hasTimeline && (
          <FadeUp>
            <SectionTitle eyebrow="Professional Journey" title="Career Timeline" />

            <div className="relative">
              {["left", "right"].map((dir) => (
                <button
                  key={dir}
                  onClick={() => scroll(dir)}
                  className={`hidden md:flex absolute ${dir === "left" ? "-left-4" : "-right-4"}
                    top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-gray-200
                    items-center justify-center hover:border-red-300 hover:shadow-md transition-all duration-200`}
                >
                  {dir === "left"
                    ? <BsChevronLeft  size={12} className="text-gray-500" />
                    : <BsChevronRight size={12} className="text-gray-500" />}
                </button>
              ))}

              <div ref={scrollRef} className="overflow-x-auto no-scrollbar py-28">
                <div className="relative flex w-max mx-auto px-8 md:px-12">

                  {/* Track */}
                  <div
                    className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2"
                    style={{
                      background: "linear-gradient(90deg,transparent,rgba(220,38,38,0.22) 8%,rgba(220,38,38,0.22) 92%,transparent)",
                    }}
                  />

                  {alumni.careerTimeline.map((item, i) => {
                    const isCurrent = i === alumni.careerTimeline.length - 1
                    const isTop     = i % 2 === 0

                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.38, delay: i * 0.07 }}
                        className="relative shrink-0 flex flex-col items-center w-44 md:w-52 mx-4 md:mx-7 group"
                      >
                        {/* Node */}
                        <div
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10
                            w-2.5 h-2.5 rounded-full border-2 border-white transition-transform duration-300 group-hover:scale-150"
                          style={{
                            background: isCurrent
                              ? "linear-gradient(135deg,#22c55e,#16a34a)"
                              : "linear-gradient(135deg,#ef4444,#f97316)",
                            boxShadow: isCurrent
                              ? "0 0 0 4px rgba(34,197,94,0.18)"
                              : "0 0 0 4px rgba(239,68,68,0.15)",
                          }}
                        />

                        {/* Tick connector */}
                        <div
                          className={`absolute left-1/2 -translate-x-1/2 w-px bg-red-100
                            ${isTop ? "bottom-1/2 h-9" : "top-1/2 h-9"}`}
                        />

                        {/* Card */}
                        <div className={`w-full ${isTop ? "md:-translate-y-24 -translate-y-[80px]" : "md:translate-y-24 translate-y-[80px]"}`}>
                          <motion.div
                            whileHover={{
                              y: isTop ? -3 : 3,
                              boxShadow: "0 8px_24px rgba(220,38,38,0.12), 0 2px 6px rgba(0,0,0,0.05)",
                            }}
                            className="relative rounded-xl overflow-hidden border border-white/80 group-hover:border-red-100 transition-all duration-300"
                            style={{
                              background: "rgba(255,255,255,0.84)",
                              backdropFilter: "blur(18px)",
                              boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                            }}
                          >
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-500 via-rose-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="p-3.5">
                              <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                                <span
                                  className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                                  style={{
                                    background: isCurrent
                                      ? "linear-gradient(135deg,#22c55e,#16a34a)"
                                      : "linear-gradient(135deg,#ef4444,#f97316)",
                                  }}
                                >
                                  {item.year}
                                </span>
                                {isCurrent && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-green-600 border border-green-200 bg-green-50">
                                    Current
                                  </span>
                                )}
                              </div>
                              <h3 className="text-[13px] font-bold text-gray-900 leading-snug">{item.company}</h3>
                              <p className="text-[11.5px] text-gray-500 mt-0.5 leading-relaxed">{item.role}</p>
                            </div>
                          </motion.div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          </FadeUp>
        )}

        {/* ── Video ── */}
        {hasVideo && (
          <FadeUp>
            <SectionTitle eyebrow="Session Recording" title="Relive the Talk" gradient="in Motion" />
            <Card padding="p-0" className="overflow-hidden">
              <div className="relative">
                <video
                  className="w-full md:h-[420px] object-cover bg-black"
                  src={talk.media.videoLink}
                  controls
                />
                {!isMobile && (
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold text-white"
                    style={{
                      background: "rgba(220,38,38,0.88)",
                      backdropFilter: "blur(10px)",
                      boxShadow: "0 4px 14px rgba(220,38,38,0.28)",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    Alumni Talk
                  </motion.div>
                )}
              </div>
            </Card>
          </FadeUp>
        )}

        {/* ── Gallery ── */}
        {hasImages && (
          <FadeUp>
            <SectionTitle eyebrow="Gallery" title="Memories from the Talk" />
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {talk.media.images.map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{ y: -3 }}
                  onClick={() => setSelected(src.image)}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group border border-white/70"
                  style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.07)" }}
                >
                  <img
                    src={src.image}
                    alt={`Memory ${i + 1}`}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3.5"
                    style={{ background: "linear-gradient(to top,rgba(20,20,40,0.55),transparent)" }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[12px] font-semibold text-white">Memory {i + 1}</span>
                      <span className="w-6 h-6 rounded-full flex items-center justify-center bg-white/20 border border-white/30 backdrop-blur-sm">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeUp>
        )}

        <div className="h-8" />
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.84)", backdropFilter: "blur(16px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelected(null)}
            >
              <FaTimes size={12} />
            </motion.button>

            <motion.img
              key={selected}
              src={selected}
              alt="Memory"
              initial={{ opacity: 0, scale: 0.9, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[85vh] max-w-[88vw] rounded-2xl"
              style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.55)" }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
   </>
  )
}

export default TalkInsight