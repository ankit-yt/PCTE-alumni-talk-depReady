import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaMicrophoneAlt, FaBriefcase, FaRocket } from "react-icons/fa";

function WhyTalks({ isMobile }) {
  const benefits = [
    {
      icon: <FaMicrophoneAlt size={20} className="text-red-500" />,
      iconBg: "bg-red-50",
      title: "Real Stories, Real Impact",
      desc: "Hear authentic experiences from alumni who've walked the path before you.",
      tag: "Inspiration",
    },
    {
      icon: <FaBriefcase size={20} className="text-amber-500" />,
      iconBg: "bg-amber-50",
      title: "Career Guidance",
      desc: "Get practical advice on job markets, interviews, and career growth.",
      tag: "Career",
    },
    {
      icon: <FaRocket size={20} className="text-pink-500" />,
      iconBg: "bg-pink-50",
      title: "Industry Insights",
      desc: "Stay updated with cutting-edge knowledge directly from professionals.",
      tag: "Growth",
    },
  ];

  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax layers
  const glowTopY    = useTransform(scrollYProgress, [0, 1], ["-15%", "20%"]);
  const glowBottomY = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);
  const leftColY    = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const rightColY   = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={containerRef}
      className="w-full relative bg-gradient-to-br from-white via-gray-50/60 to-rose-50/30 py-20 md:py-28 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient glow — top left */}
      <motion.div
        style={{ y: glowTopY }}
        className="absolute top-0 left-0 w-[400px] h-[400px] bg-red-100/40 rounded-full blur-3xl pointer-events-none"
      />

      {/* Ambient glow — bottom */}
      <motion.div
        style={{ y: glowBottomY }}
        className={`absolute -bottom-32 w-[380px] h-[380px] bg-rose-100/50 rounded-full blur-3xl pointer-events-none
          ${isMobile ? "-left-10" : "-right-20"}`}
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* ── LEFT ── */}
        <motion.div
          style={{ y: leftColY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
          className="w-full lg:w-5/12 space-y-6 text-center lg:text-left"
        >
          {/* Eyebrow */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full text-[12px] font-semibold text-red-600 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            Why It Matters
          </span>

          <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-tight text-gray-900">
            Why{" "}
            <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
              Alumni Talks
            </span>{" "}
            Matter
          </h2>

          <p className="text-[15.5px] leading-[1.8] text-gray-500 max-w-sm mx-auto lg:mx-0">
            Alumni talks bridge the gap between classrooms and real-world
            challenges. They inspire, guide, and equip students with knowledge
            that textbooks can't provide.
          </p>

          {/* Stat pills */}
          <div className="flex gap-3 flex-wrap justify-center lg:justify-start pt-2">
            {[
              { num: "180+", label: "Talks held" },
              { num: "98%", label: "Found it useful" },
            ].map(({ num, label }) => (
              <div
                key={label}
                className="flex flex-col px-5 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm"
              >
                <span className="text-[22px] font-bold text-gray-900 leading-none">{num}</span>
                <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider mt-1">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── RIGHT ── */}
        <motion.div
          style={{ y: rightColY }}
          className="w-full lg:w-7/12 flex flex-col gap-4"
        >
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="group flex items-start gap-5 p-5 md:p-6
                bg-white border border-gray-100 rounded-2xl
                shadow-[0_2px_16px_rgba(0,0,0,0.05)]
                hover:shadow-[0_6px_28px_rgba(0,0,0,0.09)]
                hover:-translate-y-1 hover:border-gray-200
                transition-all duration-300 cursor-pointer"
            >
              {/* Icon bubble */}
              <div className={`flex-shrink-0 w-12 h-12 ${b.iconBg} rounded-xl flex items-center justify-center`}>
                {b.icon}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                  <h3 className="text-[15.5px] font-bold text-gray-900">{b.title}</h3>
                  <span className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wider
                    px-2.5 py-0.5 bg-gray-50 border border-gray-100 rounded-full">
                    {b.tag}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.7] text-gray-500">{b.desc}</p>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 self-center">
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default WhyTalks;