import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon,
  UserPlusIcon,
  CalendarDaysIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import React from "react";

const navItems = [
  { icon: HomeIcon,         href: "/admin",            label: "Dashboard" },
  { icon: UserPlusIcon,     href: "/admin/add-alumni", label: "Add Alumni" },
  { icon: CalendarDaysIcon, href: "/admin/plan-meet",  label: "Plan Talk"  },
  { icon: ChartBarIcon,     href: "/admin/stats",      label: "Reports"    },
];

const SidebarItem = ({ setSidebarOpen }) => {
  const { pathname } = useLocation();

  return (
    <div className="w-full flex flex-col gap-0.5">
      {navItems.map(({ icon: Icon, href, label }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={href}
            to={href}
            onClick={() => setSidebarOpen(false)}
            className={`
              relative flex items-center gap-3 px-3 py-2.5 rounded-lg
              transition-all duration-150 group
              ${isActive
                ? "bg-red-50 text-red-600"
                : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"
              }
            `}
          >
            {/* Active left pill */}
            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r-full bg-red-500" />
            )}

            <Icon
              className={`w-4 h-4 shrink-0 transition-colors
                ${isActive
                  ? "text-red-500"
                  : "text-gray-400 group-hover:text-gray-600"
                }`}
            />

            <span className={`text-[12.5px] transition-colors
              ${isActive ? "font-medium text-red-600" : "font-normal"}`}>
              {label}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export default SidebarItem;