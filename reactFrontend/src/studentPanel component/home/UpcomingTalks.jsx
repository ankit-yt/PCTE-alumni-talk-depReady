import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fetchTalksOnFrontend } from "../../api/meet.api";
import { IoPinSharp } from "react-icons/io5";

/* ── Floating glass orb ── */
function Orb({ className, size = 90, delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: size, height: size,
        background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(255,200,200,0.25))",
        boxShadow: "inset 0 0 28px rgba(255,255,255,0.6), 0 8px 32px rgba(220,38,38,0.09)",
        border: "1px solid rgba(255,255,255,0.75)",
      }}
    />
  );
}

/* ── 3D tilt card ── */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 26 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 180, damping: 26 });
  const glareX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 900 }}
      className={`group relative ${className}`}
    >
      {/* Glare */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.18) 0%, transparent 65%)`
          ),
        }}
      />
      {children}
    </motion.div>
  );
}

/* ── Alumni avatar with spinning ring ── */
function AlumniAvatar({ alumni, index = 0 }) {
  if (!alumni) return null;
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4 + index * 0.5, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex-shrink-0"
    >
      {/* Spinning glow ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-1.5 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, #ef4444, #f97316, transparent, #ef4444)",
          opacity: 0.55,
          filter: "blur(3px)",
        }}
      />
      <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-white z-10"
        style={{ boxShadow: "0 6px 24px rgba(220,38,38,0.18)" }}>
        <img
          src={alumni.profilePic}
          alt={alumni.name}
          className="w-full h-full object-cover object-top"
        />
      </div>
      {/* Online dot */}
      <div className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-white z-20" />
    </motion.div>
  );
}

function UpcomingTalks() {
  const [talks, setTalks] = useState([]);

  useEffect(() => {
    const fetchMeet = async () => {
      try {
        const data = await fetchTalksOnFrontend("allUpcomings");
        setTalks(data.data || []);
      } catch (err) {
        console.error("Failed to fetch talks:", err.message);
      }
    };
    fetchMeet();
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden py-24 md:py-32 px-4 md:px-12 lg:px-20"
      style={{ background: "linear-gradient(150deg, #ffffff 0%, #fafafa 55%, #fff5f5 100%)" }}
    >
      {/* Floating orbs */}
      <Orb className="top-12 left-[4%]"     size={85}  delay={0}   />
      <Orb className="top-24 right-[5%]"    size={115} delay={1.7} />
      <Orb className="bottom-24 left-[7%]"  size={65}  delay={1.0} />
      <Orb className="bottom-10 right-[9%]" size={78}  delay={2.3} />

      {/* Ambient glows */}
      <div className="absolute -top-36 -left-20 w-[400px] h-[400px] bg-red-100/45 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-36 -right-20 w-[380px] h-[380px] bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.020]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px,transparent 1px),
                            linear-gradient(90deg,rgba(0,0,0,1) 1px,transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
          className="text-center mb-20 space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full text-[12px] font-semibold text-red-600 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            What's Coming
          </span>

          <h2 className="text-[clamp(32px,4.5vw,58px)] font-extrabold tracking-tight text-gray-900 leading-[1.08]">
            Upcoming{" "}
            <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
              Talks
            </span>
          </h2>

          <p className="text-[15.5px] text-gray-500 max-w-md mx-auto leading-[1.75]">
            Visionaries and changemakers ready to inspire our community.
          </p>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="relative">

          {/* Central spine */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(220,38,38,0.20) 10%, rgba(220,38,38,0.20) 90%, transparent)" }}
          />

          <div className="space-y-10 md:space-y-0">
            {talks.map((talk, i) => {
              const alumni = talk.alumni?.[0];
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={talk._id || i}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true }}
                  className={`relative md:flex md:items-center md:mb-14
                    ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* ── Timeline dot (desktop) ── */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                      className="w-3 h-3 rounded-full border-2 border-white"
                      style={{
                        background: "linear-gradient(135deg, #ef4444, #f97316)",
                        boxShadow: "0 0 0 4px rgba(220,38,38,0.12), 0 0 12px rgba(220,38,38,0.4)",
                      }}
                    />
                  </div>

                  {/* ── Card side ── */}
                  <div className={`w-full md:w-[45%] ${isEven ? "md:pr-10" : "md:pl-10"}`}>
                    <TiltCard>
                      {/* Depth shadow */}
                      <div
                        className="absolute -inset-1 rounded-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                        style={{ boxShadow: "0 20px 56px rgba(220,38,38,0.10), 0 6px 20px rgba(0,0,0,0.06)" }}
                      />

                      <div
                        className="relative rounded-3xl overflow-hidden border border-white/90 group-hover:border-red-100 transition-all duration-300"
                        style={{
                          background: "rgba(255,255,255,0.80)",
                          backdropFilter: "blur(20px)",
                          boxShadow: "0 4px 24px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)",
                        }}
                      >
                        {/* Top red accent */}
                        <div className="h-[3px] w-full bg-gradient-to-r from-red-500 via-rose-400 to-orange-400" />

                        <div className="p-5 md:p-6" style={{ transform: "translateZ(8px)" }}>

                          {/* Meta row */}
                          <div className="flex items-center gap-2 flex-wrap mb-3">
                            {/* Date pill */}
                            <span
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white"
                              style={{ background: "linear-gradient(135deg, #ef4444, #f97316)" }}
                            >
                              {new Date(talk.time).toLocaleDateString("en-US", {
                                month: "short", day: "numeric", year: "numeric",
                              })}
                            </span>

                            {/* Time pill */}
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-gray-600 bg-gray-100 border border-gray-200">
                              {new Date(talk.time).toLocaleTimeString("en-US", {
                                hour: "2-digit", minute: "2-digit",
                              })}
                            </span>

                            {/* Upcoming badge */}
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-bold text-red-600 bg-red-50 border border-red-100 ml-auto">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                              Upcoming
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-[15.5px] font-bold text-gray-900 leading-snug mb-2">
                            {talk.title || talk.description}
                          </h3>

                          {/* Alumni name */}
                          {alumni && (
                            <p className="text-[13px] text-gray-500 mb-3">
                              <span className="font-semibold text-gray-800">{alumni.name}</span>
                              {" · "}
                              <span className="text-red-500 font-medium">{alumni.currentCompany || "Independent"}</span>
                            </p>
                          )}

                          {/* Divider */}
                          <div className="w-full h-px bg-gray-100 mb-3" />

                          {/* Location row */}
                          <div className="flex items-center gap-1.5">
                            <IoPinSharp className="text-red-500 flex-shrink-0" size={13} />
                            <span className="text-[12.5px] text-gray-500 font-medium">{talk.location}</span>
                          </div>

                          {/* Mobile avatar */}
                          <div className="md:hidden mt-4 flex items-center gap-3">
                            <AlumniAvatar alumni={alumni} index={i} />
                            {alumni && (
                              <div>
                                <div className="text-[13px] font-bold text-gray-900">{alumni.name}</div>
                                <div className="text-[11.5px] text-gray-400">{alumni.currentRole}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </div>

                  {/* ── Avatar side (desktop) ── */}
                  <div className={`hidden md:flex w-[10%] justify-center`} />
                  <div className={`hidden md:flex w-[45%] ${isEven ? "justify-start pl-10" : "justify-end pr-10"} items-center gap-4`}>
                    <AlumniAvatar alumni={alumni} index={i} />
                    {alumni && (
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? -10 : 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.12 + 0.2 }}
                        viewport={{ once: true }}
                      >
                        <div className="text-[14px] font-bold text-gray-900">{alumni.name}</div>
                        <div className="text-[12px] text-gray-500">{alumni.currentRole}</div>
                        <div
                          className="mt-1.5 inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold text-red-600"
                          style={{
                            background: "rgba(255,255,255,0.9)",
                            border: "1px solid rgba(220,38,38,0.18)",
                            boxShadow: "0 2px 8px rgba(220,38,38,0.10)",
                          }}
                        >
                          {alumni.currentCompany}
                        </div>
                      </motion.div>
                    )}
                  </div>

                </motion.div>
              );
            })}
          </div>

          {/* Timeline end dot */}
          {talks.length > 0 && (
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bottom-0 z-20
              w-2 h-2 rounded-full bg-red-200 border border-white" />
          )}
        </div>

        {/* Empty state */}
        {talks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-full bg-red-50 border border-red-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <p className="text-[15px] font-semibold text-gray-500">No upcoming talks scheduled.</p>
            <p className="text-[13px] text-gray-400 mt-1">Check back soon!</p>
          </motion.div>
        )}

      </div>
    </section>
  );
}

export default UpcomingTalks;