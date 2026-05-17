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

  useEffect(() => {
    const handleResize = () => dispatch(setScreenWidth(window.innerWidth));
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alumniRes, meetsRes] = await Promise.all([getAllAlumni(), getAllMeets()]);
        dispatch(addAlumni(alumniRes.data));
        dispatch(addMeets(meetsRes.data.data));
      } catch (err) {
        console.error(err);
        toast.error("Something went wrong while fetching data.");
      }
    };
    fetchData();
  }, [dispatch, reFetch]);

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
    <div className="flex w-full h-screen bg-gray-50 overflow-hidden">
      <Toaster richColors position="top-right" />

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 flex items-center gap-3 h-12 px-4 bg-white border-b border-gray-100">
        <button
          onClick={() => setSidebarOpen(true)}
          className="w-7 h-7 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all"
        >
          <Bars3Icon className="w-4 h-4" />
        </button>
        <span className="text-[13px] font-semibold text-gray-800">
          Alumni<span className="text-red-600"> Talk's</span>
        </span>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static top-0 left-0 h-screen z-40
          w-52 flex flex-col shrink-0
          bg-white border-r border-gray-100
          transition-transform duration-200 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        `}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-4 h-14 border-b border-gray-100 shrink-0">
          <img
            src="https://pcte.edu.in/assets/logo_new-ENJS16dS.png"
            alt="Logo"
            className="h-7 w-auto object-contain"
          />
          <span className="text-[13px] font-bold text-gray-800 tracking-tight">
            Alumni<span className="text-red-600"> Talk's</span>
          </span>
        </div>

        {/* Nav */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-2 py-3">
          {/* Section label */}
          <p className="text-[9.5px] font-semibold uppercase tracking-widest text-gray-300 px-3 mb-2">
            Menu
          </p>
          <SidebarItem setSidebarOpen={setSidebarOpen} />
        </div>

        {/* Logout */}
        <div className="px-2 pb-4 shrink-0 border-t border-gray-100 pt-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                       text-gray-400 hover:text-red-500 hover:bg-red-50
                       transition-all duration-150 group"
          >
            <CiLogout size={16} className="shrink-0" />
            <span className="text-[12.5px] font-medium">Logout</span>
          </button>
        </div>

        {/* Mobile close */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-3.5 right-3.5 w-6 h-6 flex items-center justify-center
                     rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100
                     transition-all lg:hidden"
        >
          <XMarkIcon className="w-3.5 h-3.5" />
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto pt-12 lg:pt-0 min-w-0">
        <Outlet context={{ reFetch, setReFetch }} />
      </main>
    </div>
  );
}

export default AdminPanel;