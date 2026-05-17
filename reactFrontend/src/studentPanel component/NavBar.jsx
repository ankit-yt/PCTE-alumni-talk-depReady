import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-2xl shadow-sm border-b border-gray-100/80"
          : "bg-white/50 backdrop-blur-lg border-b border-white/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <div
          onClick={() => (window.location.href = "/")}
          className="cursor-pointer text-[21px] font-bold tracking-tight text-gray-900 select-none"
        >
          Alumni<span className="text-red-600">Talks</span>
        </div>

        {/* Center Nav Links */}
        <ul className="hidden md:flex items-center gap-1 bg-gray-100/70 rounded-full px-2 py-1.5">
          {[
            { label: "Home", to: "/" },
            { label: "Talks", to: "/talks" },
            { label: "Admin", to: "/admin" },
          ].map(({ label, to }) => (
            <li key={label}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `px-5 py-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200 block
                  ${
                    isActive
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-[13.5px] font-semibold
          bg-red-600 text-white hover:bg-red-700
          transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-red-200
          active:translate-y-0 active:shadow-none"
        >
          Join Network
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

export default NavBar;