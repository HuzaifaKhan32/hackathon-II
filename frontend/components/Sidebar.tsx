"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (path: string) => pathname === path;

  const displayName = user?.name || user?.email?.split('@')[0] || "Guest User";
  const displayEmail = user?.email || "guest@example.com";
  const userInitials = displayName.substring(0, 2).toUpperCase();

  return (
    <aside className="hidden lg:flex flex-col w-[280px] h-full bg-[#15121e] dark:bg-[#15121e] bg-slate-50 border-r border-white/5 dark:border-white/5 border-slate-200 relative z-20 shrink-0 transition-colors duration-300">
      {/* Glass/Gradient Overlay - Dark mode only */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none dark:block hidden"></div>

      {/* Header / Logo */}
      <div className="px-6 py-8 flex items-center gap-3">
        <div className="relative flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-[#895bf5] to-[#a27bfc] shadow-[0_0_15px_rgba(137,91,245,0.4)]">
          <span className="material-symbols-outlined text-white text-[24px]">
            smart_toy
          </span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-none">
            AI Tasker
          </h1>
          <span className="text-xs text-primary font-medium tracking-widest uppercase mt-1">
            Pro
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-2">
        <p className="px-4 text-xs font-semibold text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-2 mt-2">
          Main Menu
        </p>

        {/* Dashboard */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all group ${isActive("/dashboard") ? "text-white bg-gradient-to-br from-[#895bf5] to-[#a27bfc] shadow-[0_4px_20px_rgba(137,91,245,0.3)]" : "text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"}`}
        >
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

        {/* All Tasks */}
        <Link
          href="/dashboard/tasks"
          className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all group ${isActive("/dashboard/tasks") ? "text-white bg-gradient-to-br from-[#895bf5] to-[#a27bfc] shadow-[0_4px_20px_rgba(137,91,245,0.3)]" : "text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"}`}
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

        <p className="px-4 text-xs font-semibold text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-2 mt-6">
          Intelligence
        </p>

        <Link
          href="/dashboard/chat"
          className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all group w-full text-left ${isActive("/dashboard/chat") ? "text-slate-900 dark:text-white bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5" : "text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"}`}
        >
          <span
            className={`material-symbols-outlined ${isActive("/dashboard/chat") ? "text-primary dark:text-cyan-300" : "text-primary dark:text-[#00d4ff] group-hover:text-primary dark:group-hover:text-cyan-300"} transition-colors`}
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
        {/* Decorative Blur - Dark mode only */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#15121e] to-transparent pointer-events-none dark:block hidden"></div>

        {/* Glass Stats Card */}
        <div className="bg-white/50 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-4 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-20 h-20 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-colors"></div>
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div className="p-2 bg-white/50 dark:bg-white/5 rounded-lg">
              <span className="material-symbols-outlined text-primary text-xl">
                bolt
              </span>
            </div>
            <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-400/10 px-2 py-1 rounded-full">
              +12%
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-slate-500 dark:text-gray-400 text-xs mb-1">Productivity Score</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">85%</p>
          </div>
        </div>

        {/* User Profile & Actions */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-3 pt-2"
        >
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 group hover:bg-white/80 dark:hover:bg-white/10 transition-colors">
                <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-secondary animate-pulse opacity-70"></div>
                    <div
                        className="bg-center bg-no-repeat bg-cover rounded-full size-10 relative border-2 border-white dark:border-[#151022] flex items-center justify-center bg-slate-200 dark:bg-transparent"
                        style={user?.picture ? { backgroundImage: `url(${user.picture})` } : {}}
                    >
                        {!user?.picture && (
                            <span className="text-xs font-bold text-slate-700 dark:text-white">
                                {userInitials}
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex flex-col overflow-hidden">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {displayName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-gray-400 truncate">
                        {displayEmail}
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <button 
                    onClick={logout}
                    className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors px-2"
                >
                    <span className="material-symbols-outlined text-[18px]">
                        logout
                    </span>
                    Logout
                </button>
                
                <button 
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="size-8 rounded-full bg-slate-200 dark:bg-white/10 flex items-center justify-center text-slate-700 dark:text-white shadow-sm hover:scale-110 transition-transform"
                >
                    <span className="material-symbols-outlined text-[16px]">
                        {mounted && theme === "dark" ? "light_mode" : "dark_mode"}
                    </span>
                </button>
            </div>
        </motion.div>
      </div>
    </aside>
  );
}
