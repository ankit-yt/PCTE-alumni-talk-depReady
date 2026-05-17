import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fetchTalksOnFrontend } from "../../api/meet.api";
import { FaPlay } from "react-icons/fa6";

/* ── Floating glass orb ── */
function Orb({ className, size = 100, delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: size, height: size,
        background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(255,200,200,0.25))",
        boxShadow: "inset 0 0 28px rgba(255,255,255,0.6), 0 8px 32px rgba(220,38,38,0.10)",
        border: "1px solid rgba(255,255,255,0.75)",
      }}
    />
  );
}

/* ── 3D tilt wrapper ── */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 24 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PastHighlights({ timeLeft }) {
  const [talks, setTalks] = useState([]);
  const [index, setIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const fetchPastMeets = async () => {
      try {
        const data = await fetchTalksOnFrontend("randomPast");
        setTalks(data.data);
      } catch (err) {
        console.error("err in fetching random past meets:", err.message);
      }
    };
    fetchPastMeets();
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden py-24 md:py-32 px-6 md:px-12 lg:px-20"
      style={{ background: "linear-gradient(145deg, #ffffff 0%, #fafafa 50%, #fff5f5 100%)" }}
    >

      {/* 3D floating orbs */}
      <Orb className="top-12 left-[5%]" size={80} delay={0} />
      <Orb className="top-20 right-[7%]" size={110} delay={1.8} />
      <Orb className="bottom-20 left-[12%]" size={60} delay={0.9} />
      <Orb className="bottom-12 right-[15%]" size={75} delay={2.4} />

      {/* Ambient blobs */}
      <div
        className={`absolute -top-36 w-[380px] h-[380px] bg-red-100/45 rounded-full blur-3xl pointer-events-none
          ${timeLeft === null ? "-left-20" : "-right-32"}`}
      />
      <div
        className={`absolute -bottom-36 w-[360px] h-[360px] bg-rose-100/40 rounded-full blur-3xl pointer-events-none
          ${timeLeft === null ? "-right-20" : "-left-20"}`}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.022]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px,transparent 1px),
                            linear-gradient(90deg,rgba(0,0,0,1) 1px,transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          viewport={{ once: true }}
          className="text-center mb-20 space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full text-[12px] font-semibold text-red-600 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Recorded Sessions
          </span>

          <h2 className="text-[clamp(32px,4.5vw,58px)] font-extrabold tracking-tight text-gray-900 leading-[1.08]">
            Past{" "}
            <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>

          <p className="text-[15.5px] text-gray-500 max-w-md mx-auto leading-[1.75]">
            Revisit the sessions that sparked ideas and shaped careers.
          </p>
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {talks.map((h, i) => (
            <motion.div
              key={i}
              transition={{ duration: 0.6, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
           
              className="group"
              style={{ perspective: 900 }}
            >
              <TiltCard className="w-full">
                <div
                  onClick={() => {
                    if (index !== i) {
                      setIsPlaying(true);
                      setIndex(i);
                      setTimeout(() => videoRef.current?.play(), 100);
                    }
                  }}
                  className="relative w-full rounded-3xl overflow-hidden cursor-pointer
                    border border-white/90 transition-all duration-400
                    group-hover:border-red-100"
                  style={{
                    background: "rgba(255,255,255,0.72)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)",
                  }}
                >
                  {/* Depth shadow on hover */}
                  <div
                    className="absolute -inset-1 rounded-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{
                      boxShadow: "0 24px 64px rgba(220,38,38,0.11), 0 8px 24px rgba(0,0,0,0.07)",
                    }}
                  />

                  {/* Image */}
                  <div className="relative w-full h-[200px] overflow-hidden">
                    <img
                      src={h.media.images[0]?.image || "https://pcte.edu.in/assets/logo_new-ENJS16dS.png"}
                      alt={h.alumni[0]?.name}
                      className={`w-full h-full object-top transition-transform duration-600 hover:scale-105
                        ${h.media.images[0] ? "object-cover" : "object-contain grayscale-[30%]"}`}
                      style={{ transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                    {/* 3D floating play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative w-13 h-13 flex items-center justify-center"
                        style={{ transform: "translateZ(24px)" }}
                      >
                        {/* Pulse ring */}
                        <motion.span
                          className="absolute inset-0 rounded-full border-2 border-white/60"
                          animate={{ scale: [1, 1.45, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ repeat: Infinity, duration: 2.2 }}
                        />
                        <motion.span
                          className="absolute inset-0 rounded-full border border-red-400/50"
                          animate={{ scale: [1, 1.7, 1], opacity: [0.3, 0, 0.3] }}
                          transition={{ repeat: Infinity, duration: 2.2, delay: 0.4 }}
                        />
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center"
                          style={{
                            background: "rgba(255,255,255,0.18)",
                            backdropFilter: "blur(12px)",
                            border: "1.5px solid rgba(255,255,255,0.35)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
                          }}
                        >
                          <FaPlay className="text-white text-sm ml-0.5" />
                        </div>
                      </motion.div>
                    </div>

                    {/* Floating company tag */}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-3 right-3"
                      style={{ transform: "translateZ(16px)" }}
                    >
                      <span
                        className="px-3 py-1 rounded-full text-[10.5px] font-bold text-red-600 tracking-wide uppercase block"
                        style={{
                          background: "rgba(255,255,255,0.9)",
                          backdropFilter: "blur(10px)",
                          border: "1px solid rgba(220,38,38,0.15)",
                          boxShadow: "0 4px 12px rgba(220,38,38,0.12)",
                        }}
                      >
                        {h.alumni[0]?.currentCompany}
                      </span>
                    </motion.div>
                  </div>

                  {/* Card body */}
                  <div className="px-5 py-4" style={{ transform: "translateZ(8px)" }}>
                    <h3 className="text-[14.5px] font-bold text-gray-900 leading-snug line-clamp-2">
                      {h.topic}
                    </h3>
                    <p className="text-[12.5px] text-gray-400 mt-1">
                      <span className="font-semibold text-gray-600">{h.alumni[0]?.name}</span>
                      {" · "}
                      <span className="italic">{h.alumni[0]?.currentCompany}</span>
                    </p>

                    <div className="mt-3.5 pt-3.5 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wider">
                        Past Talk
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className="w-7 h-7 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center
                          group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-300
                          group-hover:shadow-[0_4px_12px_rgba(220,38,38,0.30)]"
                      >
                        <FaPlay className="text-gray-400 group-hover:text-white transition-colors duration-300 text-[9px] ml-px" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Video overlay */}
                  {index === i && isPlaying && (
                    <video
                      ref={videoRef}
                      className="absolute inset-0 w-full h-full object-cover rounded-3xl z-30"
                      controls
                      src={h.media.videoLink || ""}
                    />
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PastHighlights;