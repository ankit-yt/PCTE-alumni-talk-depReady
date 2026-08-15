import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import SidebarItem from "../components/SideBarItems";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDispatch } from "react-redux";
import { setScreenWidth } from "../redux/slices/uiSlice";
import { getAllAlumni } from "../api/alumni.api";
import { addAlumni } from "../redux/slices/alumniSlice";
import { getAllMeets } from "../api/meet.api";
import { addMeets } from "../redux/slices/meetSlice";
import { CiLogout } from "react-icons/ci";
import { logout } from "../api/auth.api";
import { toast, Toaster } from "sonner";

function AdminPanel() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [reFetch, setReFetch] = useState(false);

  /* ── Resize listener ── */
  useEffect(() => {
    const handleResize = () => dispatch(setScreenWidth(window.innerWidth));
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  /* ── Data fetch ── */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alumniRes, meetsRes] = await Promise.all([
          getAllAlumni(),
          getAllMeets(),
        ]);
        dispatch(addAlumni(alumniRes.data));
        dispatch(addMeets(meetsRes.data.data));
      } catch (err) {
        console.error(err);
        toast.error("Something went wrong while fetching data.");
      }
    };
    fetchData();
  }, [dispatch, reFetch]);

  /* ── Logout ── */
  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully.");
      navigate("/auth");
    } catch (err) {
      console.error(err);
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <div className="flex w-full h-screen bg-gray-50/50 relative overflow-hidden">
      <Toaster richColors position="top-right" />

      {/* ── Mobile top bar ── */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 flex items-center gap-3 px-4 py-3 bg-white border-b border-red-100/60 shadow-sm">
        <button
          onClick={() => setSidebarOpen(true)}
          className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200
                     text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
        >
          <Bars3Icon className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          <img
            src="https://pcte.edu.in/assets/png/logo_new-ENJS16dS.png"
            alt="Logo"
            className="h-7 w-auto object-contain"
          />
          <h1 className="text-sm font-extrabold text-gray-800">
            Alumni<span className="text-red-600"> Talk's</span>
          </h1>
        </div>
      </div>

      {/* ── Mobile sidebar overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`
          fixed lg:static top-0 left-0 h-screen z-40
          w-60 flex flex-col
          bg-white border-r border-red-100/60
          shadow-[4px_0_20px_rgba(0,0,0,0.06)]
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        `}
      >
        {/* Brand */}
        <div className="flex flex-col items-center gap-2 px-5 pt-6 pb-5 border-b border-red-50 shrink-0">
          <img
            src="https://pcte.edu.in/assets/png/logo_new-ENJS16dS.png"
            alt="Logo"
            className="h-12 w-auto object-contain"
          />
          <h1 className="text-[13px] font-extrabold text-gray-800 tracking-tight">
            Alumni<span className="text-red-600"> Talk's</span>
          </h1>
        </div>

        {/* Nav */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-4">
          <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 px-1 mb-2">
            Navigation
          </p>
          <SidebarItem setSidebarOpen={setSidebarOpen} />
        </div>

        {/* Logout */}
        <div className="shrink-0 px-3 pb-5 border-t border-red-50 pt-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-transparent
                       text-gray-500 hover:text-red-600 hover:bg-red-50 hover:border-red-100
                       transition-all duration-200 group"
          >
            <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-red-100 flex items-center justify-center transition-all">
              <CiLogout size={15} className="group-hover:text-red-600 transition-colors" />
            </div>
            <span className="text-[12.5px] font-semibold">Logout</span>
          </button>
        </div>

        {/* Mobile close button */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full
                     border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200
                     hover:bg-red-50 transition-all lg:hidden"
        >
          <XMarkIcon className="w-4 h-4" />
        </button>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 overflow-y-auto pt-14 lg:pt-0 min-w-0">
        <Outlet context={{ reFetch, setReFetch }} />
      </main>
    </div>
  );
}

export default AdminPanel;
