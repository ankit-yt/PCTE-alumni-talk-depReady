import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

function Hero({ values }) {
  const navigate = useNavigate();
  const { meet, timeLeft } = values;
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const bgImageY       = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const leftColY       = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const rightColY      = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const glowTopLeftY   = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const glowTopRightY  = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacityFade    = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-gradient-to-br from-white via-gray-50 to-rose-50/40 text-gray-900 flex flex-col lg:flex-row items-center px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* ── Background image with parallax ── */}
      <motion.img
        style={{ y: bgImageY }}
        className="absolute -bottom-10 md:-bottom-20 w-[120%] md:w-full opacity-40 md:opacity-50 left-0 pointer-events-none select-none"
        src="/28468.png"
        alt=""
      />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/60 to-transparent pointer-events-none" />

      {/* Glow — top left with parallax */}
      <motion.div
        style={{ y: glowTopLeftY }}
        className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-red-100 opacity-50 blur-3xl pointer-events-none"
      />

      {/* Glow — top right with parallax */}
      <motion.div
        style={{ y: glowTopRightY }}
        className="absolute top-10 right-0 w-[320px] h-[320px] rounded-full bg-rose-50 opacity-60 blur-2xl pointer-events-none"
      />

      {/* ── LEFT COLUMN ── */}
      <motion.div
        style={{ y: leftColY, opacity: opacityFade }}
        className="w-full lg:w-1/2 flex flex-col text-center lg:text-left pt-28 lg:pt-0 z-10 space-y-7 lg:pr-12"
      >
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center lg:justify-start"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full text-[12px] font-semibold text-red-600 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            PCTE Alumni Network
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="text-[clamp(40px,5vw,68px)] font-extrabold leading-[1.08] tracking-tight text-gray-900"
        >
          Connect.{" "}
          <span className="text-red-600">Inspire.</span>
          <br />
          <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
            Grow Together
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="text-[16px] leading-[1.8] text-gray-500 max-w-[420px] mx-auto lg:mx-0 font-normal"
        >
          A next-generation alumni platform where connections turn into
          opportunities. Learn from mentors, explore global networks, and
          be part of something bigger.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
        >
          <Link
            to="/talks"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full
            bg-red-600 text-white text-[14px] font-semibold
            hover:bg-red-700 hover:shadow-lg hover:shadow-red-200 hover:-translate-y-px
            transition-all duration-200 active:translate-y-0"
          >
            Explore Talks
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full
            border border-gray-200 bg-white/80 text-gray-700 text-[14px] font-medium
            hover:bg-white hover:border-gray-300 hover:shadow-md hover:-translate-y-px
            transition-all duration-200 active:translate-y-0 backdrop-blur-sm"
          >
            View Network
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex gap-8 pt-6 border-t border-gray-100 justify-center lg:justify-start"
        >
          {[
            { num: "2,400+", label: "Alumni" },
            { num: "180+", label: "Talks" },
            { num: "40+", label: "Countries" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center lg:text-left">
              <div className="text-[26px] font-bold text-gray-900 leading-none tracking-tight">{num}</div>
              <div className="text-[11.5px] font-medium text-gray-400 uppercase tracking-widest mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── RIGHT COLUMN ── */}
      <motion.div
        style={{ y: rightColY, opacity: opacityFade }}
        className="w-full lg:w-1/2 relative flex justify-center items-center mt-15 lg:mt-0"
      >
        <motion.div
          onClick={() => {
            timeLeft === null && navigate("/talkInsight", { state: { talk: meet } });
          }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-yellow-500 blur-2xl opacity-50 animate-pulse" />
          <div className="w-52 h-52 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden relative shadow-2xl border-[6px] border-white">
            <img
              src={meet?.alumni[0]?.profilePic}
              alt={meet?.alumni?.name || "Alumni"}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute bottom-6 md:bottom-10 -left-6 md:-left-14 bg-white/30 backdrop-blur-xl px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-xl border border-white/40"
          >
            <p className="font-bold text-gray-900 text-sm md:text-lg drop-shadow">
              {meet?.alumni[0]?.name || "Alumni Name"}
            </p>
          </motion.div>

          <motion.div className="absolute top-6 md:top-16 -right-4 md:-right-10 bg-white/30 backdrop-blur-xl px-4 md:px-6 py-1.5 md:py-2 rounded-xl shadow-xl border border-white/40">
            <p className="text-xs md:text-sm text-gray-800 font-medium">
              {meet?.alumni[0]?.currentCompany || "Company"}
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-8 md:-top-10 -rotate-6 md:-rotate-10 bg-white px-4 md:px-5 py-2 md:py-3
             rounded-xl md:rounded-2xl shadow-2xl border-2 border-red-500 font-semibold
             text-red-600 text-xs md:text-sm"
          >
            {timeLeft === null ? "Past Talk" : "🌟 Upcoming Talk"}
          </motion.div>
        </motion.div>

        {!(timeLeft === null) && (
          <motion.div
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -bottom-22 md:-bottom-28 px-6 md:px-10 py-4 md:py-6 rounded-2xl text-center"
          >
            <p className="text-3xl md:text-4xl lg:text-5xl font-mono text-black tracking-widest">
              {timeLeft || "--:--:--"}
            </p>
            <hr className="my-1" />
            <p className="text-[10px] md:text-xs text-gray-400 text-center mt-1 uppercase tracking-widest">
              Until Event Starts
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default Hero;