import { useEffect, useRef, useState } from "react";
import { FaPlay, FaVideoSlash } from "react-icons/fa";
import { talkPagination } from "../api/meet.api";
import { useNavigate } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { setScreenWidth } from "../redux/slices/uiSlice";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { BsChevronLeft } from "react-icons/bs";
import NavBar from "./NavBar";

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

function Talks() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [index, setIndex] = useState(-1);
  const videoRef = useRef(null);
  const navigate = useNavigate();
  const { isMobile } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleResize = () => dispatch(setScreenWidth(window.innerWidth));
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["talks"],
    queryFn: ({ pageParam = 1 }) => talkPagination(pageParam, 3),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.data.hasMore ? allPages.length + 1 : undefined,
    staleTime: 1000 * 60 * 5,
  });

  const talksArray = data?.pages.flatMap((p) => p.data.talks) || [];

  return (
 <>
 <NavBar/>
    <section
      className="relative w-full min-h-screen overflow-hidden py-24 md:py-28"
      style={{ background: "linear-gradient(155deg, #ffffff 0%, #fafafa 55%, #fff5f5 100%)" }}
    >
      {/* Floating orbs */}
      <Orb className="top-14 left-[4%]"      size={85}  delay={0}   />
      <Orb className="top-28 right-[5%]"     size={110} delay={1.7} />
      <Orb className="bottom-28 left-[7%]"   size={65}  delay={1.0} />
      <Orb className="bottom-12 right-[10%]" size={78}  delay={2.3} />

      {/* Ambient glows */}
      <div className="absolute -top-32 -right-20 w-[400px] h-[400px] bg-red-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-16 w-[380px] h-[380px] bg-rose-100/35 rounded-full blur-3xl pointer-events-none" />

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.020]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px,transparent 1px),
                            linear-gradient(90deg,rgba(0,0,0,1) 1px,transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Header ── */}
        <div className="relative text-center mb-16">
          {/* Back button */}
          <motion.button
            onClick={() => navigate("/")}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="hidden md:inline-flex items-center gap-2 absolute left-0 top-1/2 -translate-y-1/2
              text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors duration-200 group"
          >
            <span className="w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center
              group-hover:border-gray-400 group-hover:shadow-sm transition-all duration-200">
              <BsChevronLeft size={11} />
            </span>
            Back
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full text-[12px] font-semibold text-red-600 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              All Sessions
            </span>

            <h1 className="text-[clamp(32px,5vw,62px)] font-extrabold tracking-tight text-gray-900 leading-[1.08]">
              Alumni{" "}
              <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
                Talks
              </span>
            </h1>

            <p className="text-[15.5px] text-gray-500 max-w-lg mx-auto leading-[1.75]">
              Watch inspiring sessions from alumni across industries. Learn from
              their journeys, mistakes, and successes.
            </p>
          </motion.div>
        </div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {talksArray.map((talk, i) => (
            <motion.div
              key={talk._id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
            >
              <TiltCard className="h-full">
                {/* Depth shadow */}
                <div
                  className="absolute -inset-1 rounded-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ boxShadow: "0 24px 60px rgba(220,38,38,0.10), 0 8px 24px rgba(0,0,0,0.06)" }}
                />

                <div
                  className="relative h-full rounded-3xl overflow-hidden border border-white/90 group-hover:border-red-100 transition-all duration-300 flex flex-col"
                  style={{
                    background: "rgba(255,255,255,0.80)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)",
                  }}
                >
                  {/* Top accent */}
                  <div className="h-[3px] w-full bg-gradient-to-r from-red-500 via-rose-400 to-orange-400 flex-shrink-0" />

                  {/* Media area */}
                  <div className="relative w-full h-52 overflow-hidden flex items-center justify-center bg-gray-50 flex-shrink-0">
                    <img
                      className={`transition-transform duration-500 group-hover:scale-105
                        ${talk.media.images[0] ? "w-full h-full object-cover object-top" : "w-28 grayscale"}`}
                      src={talk.media.images[0]?.image || "https://pcte.edu.in/assets/logo_new-ENJS16dS.png"}
                      alt={talk.title}
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                    {/* Video playing */}
                    {index === i && isPlaying && (
                      <>
                        {talk.media.videoLink ? (
                          <video
                            ref={videoRef}
                            controls
                            className="absolute inset-0 w-full h-full object-cover z-20"
                            src={talk.media.videoLink}
                          />
                        ) : (
                          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm">
                            <FaVideoSlash className="text-3xl text-red-400 mb-2" />
                            <span className="text-[13px] font-medium text-gray-500">No video available</span>
                          </div>
                        )}
                      </>
                    )}

                    {/* Play button overlay */}
                    {index !== i && (
                      <button
                        onClick={() => {
                          setIsPlaying(true);
                          setIndex(i);
                          setTimeout(() => videoRef.current?.play(), 100);
                        }}
                        className="absolute inset-0 flex items-center justify-center z-10
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative"
                        >
                          {/* Pulse rings */}
                          <motion.span
                            className="absolute inset-0 rounded-full border-2 border-white/60"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                          />
                          <motion.span
                            className="absolute inset-0 rounded-full border border-red-400/50"
                            animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                            transition={{ repeat: Infinity, duration: 2, delay: 0.4 }}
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
                      </button>
                    )}

                    {/* Floating date tag */}
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-3 right-3 z-10"
                      style={{ transform: "translateZ(16px)" }}
                    >
                      <span
                        className="px-3 py-1 rounded-full text-[10.5px] font-bold text-gray-700 block"
                        style={{
                          background: "rgba(255,255,255,0.92)",
                          backdropFilter: "blur(10px)",
                          border: "1px solid rgba(255,255,255,0.6)",
                          boxShadow: "0 3px 10px rgba(0,0,0,0.10)",
                        }}
                      >
                        {new Date(talk.time).toLocaleDateString("en-US", {
                          month: "short", day: "numeric", year: "numeric",
                        })}
                      </span>
                    </motion.div>
                  </div>

                  {/* Card body */}
                  <div
                    onClick={() => navigate("/talkInsight", { state: { talk } })}
                    className="flex-1 p-5 cursor-pointer"
                    style={{ transform: "translateZ(8px)" }}
                  >
                    {/* Alumni row */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="relative flex-shrink-0">
                        <img
                          src={talk.alumni[0].profilePic}
                          alt={talk.alumni[0].name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-bold text-gray-900 truncate">{talk.alumni[0].name}</div>
                        <div className="text-[11.5px] text-red-500 font-medium truncate">{talk.alumni[0].currentCompany}</div>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-[14.5px] font-bold text-gray-900 leading-snug line-clamp-2 mb-3">
                      {talk.title}
                    </h3>

                    {/* Divider + CTA */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wider">
                        View Details
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className="w-7 h-7 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center
                          group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-300
                          group-hover:shadow-[0_4px_12px_rgba(220,38,38,0.28)]"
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

        {/* ── Load more ── */}
        <div className="mt-14 flex justify-center">
          <motion.button
            onClick={() => fetchNextPage()}
            disabled={!hasNextPage || isFetchingNextPage}
            whileHover={hasNextPage ? { y: -2, boxShadow: "0 8px 24px rgba(220,38,38,0.20)" } : {}}
            whileTap={{ y: 0 }}
            className={`inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-[13.5px] font-semibold
              transition-all duration-200
              ${hasNextPage && !isFetchingNextPage
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
              }`}
          >
            {isFetchingNextPage ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Loading...
              </>
            ) : hasNextPage ? (
              <>
                Load More Talks
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </>
            ) : (
              "All Talks Loaded"
            )}
          </motion.button>
        </div>

      </div>
    </section>
 </>
  );
}

export default Talks;