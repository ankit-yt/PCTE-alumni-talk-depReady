import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { addFeedback, randomFeedbacks } from "../../api/feedback.api";
import { toast, Toaster } from "sonner";

/* ── Floating glass orb ── */
function Orb({ className, size = 90, delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0], rotate: [0, 5, 0] }}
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

/* ── 3D tilt testimonial card ── */
function TestimonialCard({ t, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 24 });
  const glareX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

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
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 900 }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* Depth shadow */}
      <div
        className="absolute -inset-1 rounded-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ boxShadow: "0 24px 60px rgba(220,38,38,0.10), 0 8px 24px rgba(0,0,0,0.06)" }}
      />

      {/* Card */}
      <div
        className="relative h-full rounded-3xl overflow-hidden border border-white/90 group-hover:border-red-100 transition-all duration-400 flex flex-col"
        style={{
          background: "rgba(255,255,255,0.76)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.055), 0 1px 3px rgba(0,0,0,0.04)",
        }}
      >
        {/* Glare */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.20) 0%, transparent 65%)`
            ),
          }}
        />

        <div className="relative p-6 flex flex-col flex-1" style={{ transform: "translateZ(10px)" }}>
          {/* Quote mark */}
          <div
            className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-4 flex-shrink-0"
            style={{ transform: "translateZ(12px)" }}
          >
            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Comment */}
          <p className="text-[14px] leading-[1.8] text-gray-500 flex-1 mb-5 line-clamp-4">
            {t.comment}
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-gray-100 mb-4" />

          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-red-500 border-2 border-white" />
            </div>
            <div>
              <h4 className="text-[13.5px] font-bold text-gray-900 leading-none">{t.name}</h4>
              <p className="text-[11.5px] text-gray-400 mt-0.5">
                {t.role}
                {t.company && <span className="text-red-500"> · {t.company}</span>}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [formData, setFormData] = useState({ name: "", company: "", comment: "" });
  const [focused, setFocused] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await randomFeedbacks();
        if (response.data.status === "success") setTestimonials(response.data.feedbacks);
      } catch (err) {
        console.log(err.message);
      }
    };
    fetchTestimonials();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addFeedback(formData);
      setFormData({ name: "", company: "", comment: "" });
      toast.success("Feedback added successfully");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputBase = "w-full rounded-2xl border px-4 py-3 text-[14px] text-gray-800 bg-white/90 outline-none transition-all duration-200 placeholder:text-gray-300";
  const inputIdle = "border-gray-200 shadow-sm";
  const inputActive = "border-red-400 shadow-[0_0_0_3px_rgba(220,38,38,0.08)]";

  return (
    <section
      className="relative w-full overflow-hidden py-24 md:py-32 px-6 md:px-12 lg:px-20"
      style={{ background: "linear-gradient(150deg, #ffffff 0%, #fafafa 55%, #fff5f5 100%)" }}
    >
      <Toaster richColors position="top-right" />

      {/* Floating orbs */}
      <Orb className="top-10 left-[5%]"    size={85}  delay={0}   />
      <Orb className="top-24 right-[6%]"   size={115} delay={1.7} />
      <Orb className="bottom-20 left-[8%]" size={65}  delay={1.0} />
      <Orb className="bottom-8 right-[14%]" size={72} delay={2.3} />

      {/* Ambient glows */}
      <div className="absolute -top-32 -left-24 w-[380px] h-[380px] bg-red-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-[360px] h-[360px] bg-rose-100/35 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.020]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px,transparent 1px),
                            linear-gradient(90deg,rgba(0,0,0,1) 1px,transparent 1px)`,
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
          className="text-center mb-16 space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full text-[12px] font-semibold text-red-600 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Community Voices
          </span>

          <h2 className="text-[clamp(32px,4.5vw,58px)] font-extrabold tracking-tight text-gray-900 leading-[1.08]">
            Voices That{" "}
            <span className="bg-gradient-to-r from-red-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
              Inspire
            </span>
          </h2>

          <p className="text-[15.5px] text-gray-500 max-w-md mx-auto leading-[1.75]">
            Real words from the people who've lived the experience.
          </p>
        </motion.div>

        {/* ── Testimonial cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} index={i} />
          ))}
        </div>

        {/* ── Feedback form ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mt-20 max-w-lg mx-auto"
          style={{ perspective: 900 }}
        >
          <div
            className="relative rounded-3xl overflow-hidden border border-white/90"
            style={{
              background: "rgba(255,255,255,0.80)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.07), 0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            {/* Top red accent line */}
            <div className="h-[3px] w-full bg-gradient-to-r from-red-500 via-rose-400 to-orange-400" />

            {/* Inner glow */}
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-red-100/40 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-rose-100/30 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 p-7 md:p-9">
              {/* Form header */}
              <div className="flex items-center gap-3 mb-7">
                <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-gray-900">Share Your Feedback</h3>
                  <p className="text-[12px] text-gray-400">Your voice shapes our community</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name + Company row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      placeholder="Your name"
                      className={`${inputBase} ${focused === "name" ? inputActive : inputIdle}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Company</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      onFocus={() => setFocused("company")}
                      onBlur={() => setFocused(null)}
                      placeholder="Organization"
                      className={`${inputBase} ${focused === "company" ? inputActive : inputIdle}`}
                    />
                  </div>
                </div>

                {/* Comment */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Comment</label>
                  <textarea
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    onFocus={() => setFocused("comment")}
                    onBlur={() => setFocused(null)}
                    placeholder="Write your thoughts..."
                    rows={4}
                    className={`${inputBase} resize-none ${focused === "comment" ? inputActive : inputIdle}`}
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ y: -1, boxShadow: "0 8px 24px rgba(220,38,38,0.22)" }}
                  whileTap={{ y: 0, scale: 0.99 }}
                  className="w-full py-3 rounded-2xl text-[14px] font-semibold text-white
                    bg-gradient-to-r from-red-600 to-rose-500
                    disabled:opacity-60 disabled:cursor-not-allowed
                    transition-all duration-200 flex items-center justify-center gap-2"
                  style={{ boxShadow: "0 4px 16px rgba(220,38,38,0.18)" }}
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Feedback
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Testimonials;