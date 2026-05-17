import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { getSomeRandomAlumni } from "../../api/alumni.api";

/* ── 3D tilt card ── */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 25 });
  const glareX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      className={`relative ${className}`}
    >
      {/* Glare layer */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) =>
              `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.18) 0%, transparent 65%)`
          ),
        }}
      />
      {children}
    </motion.div>
  );
}

/* ── Floating 3D orb ── */
function Orb({ className, delay = 0, size = 120 }) {
  return (
    <motion.div
      animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
      transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.85), rgba(255,200,200,0.3))",
        boxShadow: "inset 0 0 30px rgba(255,255,255,0.6), 0 8px 32px rgba(220,38,38,0.12)",
        backdropFilter: "blur(2px)",
        border: "1px solid rgba(255,255,255,0.7)",
      }}
    />
  );
}

function Speaker() {
  const [alumnis, setAlumnis] = useState([]);

  useEffect(() => {
    const fetchAlumnis = async () => {
      try {
        const data = await getSomeRandomAlumni();
        setAlumnis(data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchAlumnis();
  }, []);

  const displayed = alumnis.filter((_, idx) => idx <= 2);

  return (
    <section  className="relative w-full overflow-hidden py-24 md:py-32 px-6 md:px-12 lg:px-20"
      style={{ background: "linear-gradient(135deg, #ffffff 0%, #faf9f8 40%, #fff1f1 100%)" }}
    >

      {/* ── 3D floating orbs ── */}
      <Orb className="top-10 left-[8%]" size={90} delay={0} />
      <Orb className="top-32 right-[6%]" size={130} delay={1.5} />
      <Orb className="bottom-16 left-[14%]" size={70} delay={0.8} />
      <Orb className="bottom-10 right-[18%]" size={55} delay={2.2} />

      {/* Soft ambient blobs */}
      <div className="absolute -top-24 -right-24 w-[400px] h-[400px] bg-red-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-16 w-[360px] h-[360px] bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">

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
            Our Community
          </span>

          <h2 className="text-[clamp(32px,4.5vw,58px)] font-extrabold tracking-tight text-gray-900 leading-[1.08]">
            Meet Our{" "}
            <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
              Alumni
            </span>
          </h2>

          <p className="text-[15.5px] text-gray-500 max-w-md mx-auto leading-[1.75]">
            Visionaries and changemakers who inspire our community every day.
          </p>
        </motion.div>

        {/* ── 3D Cards ── */}
        <div  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
          {displayed.map((sp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="group w-full max-w-[280px]"
              style={{ perspective: 1000 }}
            >
              <TiltCard className="w-full">
                {/* Card shell */}
                <div
                  className="relative w-full rounded-3xl overflow-hidden border border-white/80
                    transition-all duration-400 group-hover:border-red-100"
                  style={{
                    background: "rgba(255,255,255,0.75)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
                    transform: "translateZ(0)",
                  }}
                >
                  {/* Lifted shadow layer (3D depth effect) */}
                  <div
                    className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 -z-10"
                    style={{
                      background: "rgba(255,255,255,0.5)",
                      boxShadow: "0 20px 60px rgba(220,38,38,0.12), 0 8px 24px rgba(0,0,0,0.08)",
                      filter: "blur(1px)",
                    }}
                  />

                  {/* Image */}
                  <div  className="relative w-full h-[230px] overflow-hidden bg-gray-50">
                    <img
                    
                      src={sp.profilePic}
                      alt={sp.name}
                      className="w-full h-full object-cover object-top
                         transition-transform duration-600"
                      style={{ transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)" }}
                    />
                    {/* Image gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                    {/* 3D floating company tag */}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 3.5 + i, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-3 right-3"
                      style={{ transform: "translateZ(20px)" }}
                    >
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full
                        text-[10.5px] font-bold text-red-600 border border-red-100/80
                        shadow-[0_4px_12px_rgba(220,38,38,0.15)] tracking-wide uppercase block">
                        {sp.currentCompany}
                      </span>
                    </motion.div>
                  </div>

                  {/* Info */}
                  <div className="px-5 py-4" style={{ transform: "translateZ(10px)" }}>
                    <h3 className="text-[15.5px] font-bold text-gray-900 leading-snug">{sp.name}</h3>
                    <p className="text-[13px] text-gray-400 mt-0.5">{sp.currentRole}</p>

                    <div className="mt-4 pt-3.5 border-t border-gray-100/80 flex items-center justify-between">
                      <span className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wider">
                        PCTE Alumni
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className="w-7 h-7 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center
                          group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-300
                          shadow-sm group-hover:shadow-[0_4px_12px_rgba(220,38,38,0.3)]"
                      >
                        <svg className="w-3 h-3 text-gray-400 group-hover:text-white transition-colors duration-300"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* ── View all ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          viewport={{ once: true }}
          className="mt-14 flex justify-center"
        >
          <motion.buatton
            whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.10)" }}
            whileTap={{ y: 0 }}
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full
              border border-gray-200 bg-white text-[13.5px] font-semibold text-gray-700
              transition-colors duration-200 hover:border-gray-300"
          >
            View All Alumni
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.buatton>
        </motion.div>

      </div>
    </section>
  );
}

export default Speaker;