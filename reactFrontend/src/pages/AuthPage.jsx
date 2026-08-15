import React, { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { HiMoon, HiSun } from "react-icons/hi2";
import { login } from "../api/auth.api";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from 'sonner';

function AuthPage() {
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(true);
  const [loading, setLoading] = useState(false);
  const [bgUrl, setBgUrl] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const fetchRandom = async () => {
      const accessKey = "97CAwvVvmKDsARa0jKfFtDI7JdYyNqyl3_KyG9QmazY";
      const response = await fetch(
        `https://api.unsplash.com/photos/random?query=graduation,university,students,alumni&orientation=landscape&client_id=${accessKey}`
      );
      const data = await response.json();
      setBgUrl(data.urls.full);
    };
    fetchRandom();
  }, []);

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await login(email, password);
      setErrorMessage("");
      if (response.status === 200) {
        toast.success("Login Successful! Redirecting...");
        setTimeout(() => navigate("/admin"), 100);
      }
    } catch (error) {
      setErrorMessage(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col lg:flex-row transition-all duration-500">
      <Toaster richColors position="top-right" />

      {/* ── Left: image (unchanged) ── */}
      <div className="hidden lg:flex w-4/5 items-center justify-center relative overflow-hidden">
        <img
          src={bgUrl}
          alt="Illustration"
          className="absolute w-full top-0 left-0 object-cover h-full mx-auto opacity-90 drop-shadow-2xl"
        />
      </div>

      {/* ══════════════════════════════════════
          RIGHT PANEL — transitions between modes
      ══════════════════════════════════════ */}
      <div
        className="w-full lg:w-1/2 relative flex flex-col justify-center px-8 sm:px-16 lg:px-20 py-12 overflow-hidden transition-colors duration-500"
        style={{ background: isDark ? '#0a0a0f' : '#fff5f5' }}
      >

        {/* ══ LIGHT MODE DECORATIONS ══ */}
        {!isDark && (
          <>
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #f87171 1.2px, transparent 1.2px)', backgroundSize: '22px 22px', opacity: 0.2 }} />
            <div className="absolute pointer-events-none" style={{ top: '-60px', right: '-60px', width: '340px', height: '340px', borderRadius: '50%', background: 'radial-gradient(circle, #fca5a5 0%, #fecaca 55%, transparent 100%)', filter: 'blur(50px)', opacity: 1 }} />
            <div className="absolute pointer-events-none" style={{ bottom: '-50px', left: '-50px', width: '280px', height: '280px', borderRadius: '50%', background: 'radial-gradient(circle, #f87171 0%, #fca5a5 55%, transparent 100%)', filter: 'blur(45px)', opacity: 0.85 }} />
            <div className="absolute pointer-events-none" style={{ top: '40%', right: '-10px', width: '180px', height: '180px', borderRadius: '50%', background: 'radial-gradient(circle, #fecaca 0%, transparent 80%)', filter: 'blur(32px)', opacity: 0.9 }} />
            <div className="absolute pointer-events-none" style={{ top: '40px', left: '-20px', width: '160px', height: '160px', borderRadius: '50%', background: 'radial-gradient(circle, #fecaca 0%, transparent 80%)', filter: 'blur(30px)', opacity: 0.8 }} />
            <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: '3px', background: 'linear-gradient(to right, transparent, #f87171, #fca5a5, #f87171, transparent)', opacity: 1 }} />
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: '2px', background: 'linear-gradient(to right, transparent, #fca5a5, transparent)', opacity: 0.9 }} />
          </>
        )}

        {/* ══ DARK MODE DECORATIONS ══ */}
        {isDark && (
          <>
            {/* Fine grid lines */}
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage: 'linear-gradient(rgba(220,38,38,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,0.07) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }} />

            {/* Corner glow — top right */}
            <div className="absolute pointer-events-none" style={{ top: '-120px', right: '-120px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(239,68,68,0.25) 0%, rgba(220,38,38,0.12) 40%, transparent 70%)', filter: 'blur(1px)' }} />

            {/* Corner glow — bottom left */}
            <div className="absolute pointer-events-none" style={{ bottom: '-100px', left: '-100px', width: '360px', height: '360px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(239,68,68,0.18) 0%, rgba(185,28,28,0.08) 40%, transparent 70%)', filter: 'blur(1px)' }} />

            {/* Mid floating orb */}
            <div className="absolute pointer-events-none" style={{ top: '35%', right: '5%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(239,68,68,0.1) 0%, transparent 70%)', filter: 'blur(20px)' }} />

            {/* Scan line — animated horizontal shimmer */}
            <div className="absolute left-0 right-0 pointer-events-none overflow-hidden" style={{ top: 0, bottom: 0 }}>
              <div style={{
                position: 'absolute',
                left: 0,
                right: 0,
                height: '1px',
                background: 'linear-gradient(to right, transparent, rgba(239,68,68,0.4), transparent)',
                animation: 'scanline 6s linear infinite',
                top: 0,
              }} />
            </div>

            {/* Top neon line */}
            <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: '2px', background: 'linear-gradient(to right, transparent, #ef4444, #dc2626, #ef4444, transparent)', opacity: 0.9, boxShadow: '0 0 12px rgba(239,68,68,0.8)' }} />

            {/* Bottom neon line */}
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(239,68,68,0.5), transparent)' }} />

            {/* Left edge vertical accent */}
            <div className="absolute top-0 left-0 bottom-0 pointer-events-none" style={{ width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(239,68,68,0.3), transparent)' }} />

            {/* Noise texture */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '128px 128px',
            }} />

            <style>{`
              @keyframes scanline {
                0%   { top: -2px; }
                100% { top: 100%; }
              }
              @keyframes pulse-glow {
                0%, 100% { opacity: 0.6; }
                50%       { opacity: 1;   }
              }
            `}</style>
          </>
        )}

        {/* ══ TOGGLE BUTTON ══ */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="absolute top-5 right-5 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300"
          style={isDark ? {
            background: 'rgba(255,255,255,0.05)',
            borderColor: 'rgba(239,68,68,0.3)',
            color: '#f87171',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 0 12px rgba(239,68,68,0.2)',
          } : {
            background: 'rgba(255,255,255,0.7)',
            borderColor: '#fca5a5',
            color: '#ef4444',
            backdropFilter: 'blur(8px)',
          }}
        >
          {isDark
            ? <><HiSun size={13} /><span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Light</span></>
            : <><HiMoon size={13} /><span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Dark</span></>
          }
        </button>

        {/* ══ CONTENT ══ */}
        <div className="relative z-10 flex flex-col gap-6">

          {/* Badge */}
          <div className="flex justify-center">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9.5px] font-bold uppercase tracking-widest transition-all duration-300"
              style={isDark ? {
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.25)',
                color: '#f87171',
                boxShadow: '0 0 16px rgba(239,68,68,0.15)',
              } : {
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid #fca5a5',
                color: '#ef4444',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: isDark ? '#f87171' : '#ef4444', boxShadow: isDark ? '0 0 6px #f87171' : 'none' }} />
              Admin Portal
            </span>
          </div>

          {/* Logo + Headline */}
          <div className="flex flex-col items-center text-center gap-3">
            <img
              onClick={() => navigate("/")}
              src="https://pcte.edu.in/assets/png/logo_new-ENJS16dS.png"
              alt="Logo"
              className="w-24 cursor-pointer transition-all duration-300"
              style={isDark ? { filter: 'brightness(0) invert(1) sepia(1) saturate(2) hue-rotate(310deg)', opacity: 0.9 } : {}}
            />

            <div>
              <h1
                className="text-[34px] font-extrabold leading-tight tracking-tight transition-all duration-300"
                style={isDark ? {
                  background: 'linear-gradient(135deg, #ffffff 0%, #fca5a5 50%, #ef4444 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                } : { color: '#111827' }}
              >
                Welcome <span style={isDark ? {} : { color: '#dc2626' }}>Back.</span>
              </h1>

              {isDark && (
                <p className="text-[10px] font-mono mt-1 tracking-[0.25em] uppercase" style={{ color: 'rgba(239,68,68,0.5)' }}>
                  ── AUTHENTICATED ACCESS ──
                </p>
              )}

              <p
                className="text-[12.5px] mt-2 leading-relaxed max-w-xs mx-auto transition-colors duration-300"
                style={{ color: isDark ? 'rgba(255,255,255,0.35)' : '#6b7280' }}
              >
                Sign in to manage alumni records, plan talks, and track engagement.
              </p>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 w-full mt-1">
              <div className="flex-1 h-px" style={{ background: isDark ? 'rgba(239,68,68,0.2)' : '#fecaca' }} />
              <span
                className="text-[9px] font-bold uppercase tracking-[0.18em]"
                style={{ color: isDark ? 'rgba(239,68,68,0.4)' : '#fca5a5' }}
              >
                Secure Access
              </span>
              <div className="flex-1 h-px" style={{ background: isDark ? 'rgba(239,68,68,0.2)' : '#fecaca' }} />
            </div>
          </div>

          {/* Error */}
          {errorMessage && (
            <div
              className="text-[12px] px-3 py-2 rounded-xl flex items-center justify-between gap-2"
              style={isDark ? {
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#f87171',
              } : {
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
              }}
            >
              <div className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z" />
                </svg>
                <span>{errorMessage}</span>
              </div>
              <button onClick={() => setErrorMessage("")} className="transition-colors shrink-0 hover:opacity-70">
                <IoClose size={14} />
              </button>
            </div>
          )}

          {/* Form */}
          <form className="flex flex-col gap-4" onSubmit={handlesubmit}>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-[9.5px] font-bold uppercase tracking-widest transition-colors duration-300"
                style={{ color: isDark ? 'rgba(239,68,68,0.6)' : '#f87171' }}
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@college.edu"
                className="w-full text-[13px] rounded-xl px-4 py-2.5 outline-none transition-all duration-300"
                style={isDark ? {
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  color: '#fff',
                  caretColor: '#ef4444',
                } : {
                  background: 'rgba(255,255,255,0.8)',
                  border: '1px solid #fecaca',
                  color: '#111827',
                }}
                onFocus={e => {
                  e.target.style.border = isDark ? '1px solid rgba(239,68,68,0.6)' : '1px solid #f87171';
                  if (isDark) e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.08), 0 0 16px rgba(239,68,68,0.1)';
                }}
                onBlur={e => {
                  e.target.style.border = isDark ? '1px solid rgba(239,68,68,0.2)' : '1px solid #fecaca';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-[9.5px] font-bold uppercase tracking-widest transition-colors duration-300"
                style={{ color: isDark ? 'rgba(239,68,68,0.6)' : '#f87171' }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  type={hidden ? "password" : "text"}
                  placeholder="••••••••"
                  className="w-full text-[13px] rounded-xl px-4 py-2.5 pr-10 outline-none transition-all duration-300"
                  style={isDark ? {
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(239,68,68,0.2)',
                    color: '#fff',
                    caretColor: '#ef4444',
                  } : {
                    background: 'rgba(255,255,255,0.8)',
                    border: '1px solid #fecaca',
                    color: '#111827',
                  }}
                  onFocus={e => {
                    e.target.style.border = isDark ? '1px solid rgba(239,68,68,0.6)' : '1px solid #f87171';
                    if (isDark) e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.08), 0 0 16px rgba(239,68,68,0.1)';
                  }}
                  onBlur={e => {
                    e.target.style.border = isDark ? '1px solid rgba(239,68,68,0.2)' : '1px solid #fecaca';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setHidden(!hidden)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: isDark ? 'rgba(239,68,68,0.5)' : '#fca5a5' }}
                >
                  {hidden ? <FaEye size={14} /> : <FaEyeSlash size={14} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-1 flex items-center justify-center gap-2 text-[13px] font-semibold py-2.5 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              style={isDark ? {
                background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #f87171 100%)',
                color: '#fff',
                boxShadow: '0 0 20px rgba(239,68,68,0.35), 0 4px 15px rgba(220,38,38,0.3)',
              } : {
                background: 'linear-gradient(to right, #dc2626, #ef4444)',
                color: '#fff',
                boxShadow: '0 4px 14px rgba(220,38,38,0.25)',
              }}
            >
              {loading ? (
                <>
                  <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Signing in…
                </>
              ) : "Sign In →"}
            </button>
          </form>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-5 pt-1">
            {[
              { icon: "🔒", label: "SSL Encrypted" },
              { icon: "🛡️", label: "Secure Login"  },
              { icon: "✦",  label: "PCTE Verified"  },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className="text-[10px]">{icon}</span>
                <span
                  className="text-[9.5px] font-semibold uppercase tracking-wider"
                  style={{ color: isDark ? 'rgba(239,68,68,0.35)' : '#fca5a5' }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div
            className="flex items-center justify-between pt-2 border-t"
            style={{ borderColor: isDark ? 'rgba(239,68,68,0.1)' : '#fde8e8' }}
          >
            <p className="text-[10px]" style={{ color: isDark ? 'rgba(255,255,255,0.15)' : '#fca5a5' }}>
              © {new Date().getFullYear()} PCTE AlumniTalks
            </p>
            {isDark && (
              <p className="text-[9px] font-mono tracking-widest" style={{ color: 'rgba(239,68,68,0.25)' }}>
                v2.0.0 ■ SECURE
              </p>
            )}
            <p className="text-[10px]" style={{ color: isDark ? 'rgba(255,255,255,0.15)' : '#fca5a5' }}>
              All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AuthPage;
