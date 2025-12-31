"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="hidden lg:flex flex-col w-[280px] h-full bg-[#15121e] border-r border-white/5 relative z-20 shrink-0">
      {/* Glass/Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>

      {/* Header / Logo */}
      <div className="px-6 py-8 flex items-center gap-3">
        <div className="relative flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-[#895bf5] to-[#a27bfc] shadow-[0_0_15px_rgba(137,91,245,0.4)]">
          <span className="material-symbols-outlined text-white text-[24px]">
            smart_toy
          </span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-white leading-none">
            AI Tasker
          </h1>
          <span className="text-xs text-primary font-medium tracking-widest uppercase mt-1">
            Pro
          </span>
        </div>
      </div>

      {/* User Profile Widget */}
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 group cursor-pointer hover:bg-white/10 transition-colors">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary animate-pulse opacity-70"></div>
            <div
              className="bg-center bg-no-repeat bg-cover rounded-full size-10 relative border-2 border-[#151022]"
              style={{ backgroundImage: user?.picture ? `url(${user.picture})` : 'none' }}
            >
              {!user?.picture && (
                <span className="flex items-center justify-center h-full w-full text-xs font-bold text-white">
                  {user?.name
                    ? user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                    : "GU"}
                </span>
              )}
            </div>
            <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-[#151022] rounded-full"></div>
          </div>
          <div className="flex flex-col overflow-hidden">
            <p className="text-sm font-bold text-white truncate">
              {user?.name || "Guest User"}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {user?.email || "guest@example.com"}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-2">
        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-2">
          Main Menu
        </p>

        {/* Dashboard */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all group ${isActive("/dashboard") ? "text-white bg-gradient-to-br from-[#895bf5] to-[#a27bfc] shadow-[0_4px_20px_rgba(137,91,245,0.3)]" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
        >
          {isActive("/dashboard") && (
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 rounded-full pointer-events-none"></div>
          )}
          <span
            className={`material-symbols-outlined ${!isActive("/dashboard") && "group-hover:scale-110 transition-transform"}`}
          >
            grid_view
          </span>
          <span
            className={`text-sm ${isActive("/dashboard") ? "font-bold" : "font-medium"}`}
          >
            Dashboard
          </span>
        </Link>

        {/* All Tasks (Using same link for now, maybe query param later) */}
        <Link
          href="/dashboard/tasks"
          className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all group ${isActive("/dashboard/tasks") ? "text-white bg-gradient-to-br from-[#895bf5] to-[#a27bfc] shadow-[0_4px_20px_rgba(137,91,245,0.3)]" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
        >
          <span
            className="material-symbols-outlined"
            style={
              isActive("/dashboard/tasks")
                ? { fontVariationSettings: "'FILL' 1" }
                : {}
            }
          >
            list_alt
          </span>
          <span
            className={`text-sm ${isActive("/dashboard/tasks") ? "font-bold" : "font-medium"}`}
          >
            All Tasks
          </span>
          {isActive("/dashboard/tasks") && (
            <span className="ml-auto bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              8
            </span>
          )}
        </Link>

        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6">
          Intelligence
        </p>

        <Link
          href="/dashboard/chat"
          className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all group w-full text-left ${isActive("/dashboard/chat") ? "text-white bg-white/5 border border-white/5" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
        >
          <span
            className={`material-symbols-outlined ${isActive("/dashboard/chat") ? "text-cyan-300" : "text-[#00d4ff] group-hover:text-cyan-300"} transition-colors`}
          >
            colors_spark
          </span>
          <span
            className={`text-sm ${isActive("/dashboard/chat") ? "font-bold" : "font-medium"}`}
          >
            AI Chat
          </span>
        </Link>
      </div>

      {/* Bottom Stats & Actions */}
      <div className="p-6 mt-auto flex flex-col gap-4 relative">
        {/* Decorative Blur */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#15121e] to-transparent pointer-events-none"></div>

        {/* Glass Stats Card */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-20 h-20 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-colors"></div>
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div className="p-2 bg-white/5 rounded-lg">
              <span className="material-symbols-outlined text-primary text-xl">
                bolt
              </span>
            </div>
            <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
              +12%
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-gray-400 text-xs mb-1">Productivity Score</p>
            <p className="text-2xl font-bold text-white">85%</p>
          </div>
        </div>

        {/* Footer Tools */}
        <div className="flex items-center justify-between pt-2">
          <button className="flex items-center gap-2 text-xs font-medium text-gray-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined text-[18px]">
              settings
            </span>
            Settings
          </button>
          <div className="flex items-center bg-black/40 rounded-full p-1 border border-white/5">
            <button className="size-6 rounded-full bg-white/10 flex items-center justify-center text-white shadow-sm">
              <span className="material-symbols-outlined text-[14px]">
                dark_mode
              </span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
