"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white overflow-x-hidden selection:bg-primary/30 selection:text-white min-h-screen flex flex-col">
      {/* Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Stripes */}
        <div className="absolute inset-0 opacity-30 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_10%,transparent_10%,transparent_50%,rgba(255,255,255,0.03)_50%,rgba(255,255,255,0.03)_60%,transparent_60%,transparent_100%)] bg-[length:20px_20px]"></div>
        {/* Gradient Orbs/Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/30 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-float"></div>
        <div
          className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="relative z-10 flex flex-col w-full">
        {/* Navigation */}
        <header className="sticky top-0 z-50 w-full glass-panel border-b-0 border-b-white/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="size-10 rounded-xl bg-gradient-to-tr from-primary to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-primary/25">
                <span className="material-symbols-outlined text-2xl">
                  smart_toy
                </span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors duration-300">
                Todo AI
              </span>
            </div>
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-10">
              {["Features", "Pricing", "About"].map((item) => (
                <a
                  key={item}
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
                  href="#"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                </a>
              ))}
            </nav>
            {/* Auth Buttons */}
            <div className="flex items-center gap-4">
              {user ? (
                <Link
                  href="/dashboard"
                  className="relative flex items-center justify-center rounded-full h-10 w-10 bg-gradient-to-tr from-primary to-cyan-400 text-white shadow-lg shadow-primary/25 hover:scale-105 transition-transform"
                  title="Go to Dashboard"
                >
                  <span className="material-symbols-outlined text-2xl">
                    person
                  </span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hidden md:block text-sm font-medium text-white hover:text-primary transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="flex items-center justify-center rounded-full h-10 px-6 bg-white text-background-dark text-sm font-bold hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
                  >
                    Sign Up
                  </Link>
                </>
              )}
              <button className="md:hidden text-white">
                <span className="material-symbols-outlined">menu</span>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex-grow flex items-center justify-center relative px-6 py-12 lg:py-20">
          <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 z-10">
              {/* Meta Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 shadow-lg shadow-primary/5 hover:shadow-primary/20 transition-all cursor-default">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs font-medium tracking-wide text-gray-300 uppercase">
                  v2.0 AI Engine Live
                </span>
              </div>
              {/* Headings */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                  <span className="block text-white">Evolution of</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#ec4899] to-[#f97316] pb-2">
                    Todo Management
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-gray-400 max-w-[600px] lg:max-w-none leading-relaxed">
                  AI-Powered task management that never sleeps. Experience the
                  future of productivity with a chatbot that anticipates your
                  needs before you do.
                </p>
              </div>
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
                <Link
                  href={user ? "/dashboard" : "/signup"}
                  className="group relative flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-gradient-to-r from-primary via-[#ec4899] to-[#f97316] text-white font-bold text-base shadow-lg shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto bg-[length:200%_200%] animate-[gradientMove_5s_ease_infinite]"
                >
                  <span>{user ? "Go to Dashboard" : "Get Started"}</span>
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </Link>
                <button className="flex items-center justify-center gap-2 h-14 px-8 rounded-full glass-panel border border-cyan-500/30 text-cyan-50 font-bold text-base transition-all duration-300 w-full sm:w-auto hover:-translate-y-1 hover:bg-cyan-500/10 hover:border-cyan-500/60 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                  <span className="material-symbols-outlined text-cyan-400">
                    play_circle
                  </span>
                  <span>Watch Demo</span>
                </button>
              </div>
              {/* Trust Elements */}
              <div className="pt-8 flex flex-col gap-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">
                  Trusted by teams at
                </p>
                <div className="flex items-center gap-6 opacity-40 grayscale justify-center lg:justify-start">
                  <span className="text-lg font-bold font-sans tracking-tight">
                    ACME
                  </span>
                  <span className="text-lg font-black font-serif italic">
                    Globex
                  </span>
                  <div className="flex items-center gap-1">
                    <div className="size-4 rounded-full bg-white"></div>
                    <span className="font-bold">Soylent</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Right Visual */}
            <div className="relative flex justify-center lg:justify-end items-center h-[500px] lg:h-[700px] w-full perspective-1000">
              {/* Abstract Background Behind Image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-cyan-500/20 rounded-full filter blur-[80px] animate-pulse"></div>
              {/* Main 3D Floating Illustration */}
              <div className="relative w-full max-w-[500px] aspect-square animate-float z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/0 rounded-3xl backdrop-blur-sm border border-white/20 transform rotate-6 shadow-2xl"></div>
                <div className="absolute inset-0 bg-[#131118]/80 rounded-3xl transform -rotate-3 border border-white/10 overflow-hidden shadow-2xl flex flex-col">
                  {/* Fake Chat UI inside the 3D card */}
                  <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-white/5">
                    <div className="size-3 rounded-full bg-red-500"></div>
                    <div className="size-3 rounded-full bg-yellow-500"></div>
                    <div className="size-3 rounded-full bg-green-500"></div>
                    <div className="ml-auto text-xs text-gray-400">
                      AI Assistant
                    </div>
                  </div>
                  <div className="p-6 space-y-4 flex-1 overflow-hidden relative">
                    {/* Chat Bubbles */}
                    <div className="flex gap-3">
                      <div className="size-8 rounded-full bg-gradient-to-br from-primary to-purple-800 flex-shrink-0"></div>
                      <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none text-sm text-gray-200 max-w-[80%]">
                        Analyzing your schedule for next week...
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="size-8 rounded-full bg-gradient-to-br from-primary to-purple-800 flex-shrink-0 animate-pulse"></div>
                      <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none text-sm text-gray-200 max-w-[80%]">
                        I found 3 conflicts. Should I reschedule your &quot;Product
                        Sync&quot;?
                      </div>
                    </div>
                    <div className="flex gap-3 justify-end mt-4">
                      <div className="bg-primary p-3 rounded-2xl rounded-tr-none text-sm text-white max-w-[80%] shadow-lg shadow-primary/20">
                        Yes, move it to Friday afternoon.
                      </div>
                    </div>
                    {/* Floating 3D Elements over UI */}
                    <img
                      className="absolute -bottom-10 -right-10 w-48 h-48 object-cover rounded-full border-4 border-[#151022] shadow-2xl animate-float-delay"
                      alt="Abstract 3D glass shape representing AI processing"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw_N8W2SeFkrUT2k72dfO1KtjwszYGFEZ4IRIonCYMly-dxeSecu1BSqma7FH9rsdqlI24_VOec0QqcMK8bX9Irp-m8q2WB_hzXlOS-PByQeybiFrDRPMMo7i7sgGprNrkTItojp99xBdqZm2KyY0CKbd46sU4Uv2BEFlTPv6POeczu3fYEIit5mcpw8h0OuqWFC85_z-I99ImQl_1k6YB4lCAdhWPfpB4MGvEHZvMaYufo8hmBwnBujiVJ54AM31BmCtQeKS81dHcxRJQz8Fa8E975uquO_1fTa9ie7VopdF4N88myh6vl-m20omCRM5ZwAFg8SoEM23643NUVakIulO"
                    />
                  </div>
                </div>
              </div>
              {/* Decorative Floating Elements */}
              <div className="absolute top-[10%] left-[10%] p-3 glass-panel rounded-2xl animate-float-delay flex items-center gap-2 shadow-xl">
                <span className="material-symbols-outlined text-green-400">
                  check_circle
                </span>
                <span className="text-sm font-bold">Task Complete</span>
              </div>
              <div className="absolute bottom-[20%] right-[-5%] lg:right-[10%] p-3 glass-panel rounded-2xl animate-float flex items-center gap-2 shadow-xl z-20">
                <span className="material-symbols-outlined text-yellow-400">
                  bolt
                </span>
                <span className="text-sm font-bold">Efficiency +240%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative pt-24 pb-20">
          {/* Background Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-[20%] left-[20%] h-[500px] w-[500px] rounded-full bg-primary/20 blur-[100px]"></div>
            <div className="absolute top-[40%] -right-[10%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px]"></div>
          </div>

          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {/* Section Header */}
            <div className="mx-auto max-w-3xl text-center mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                Version 2.0 Now Live
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                Next-Gen <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-400">
                  Task Management
                </span>
              </h1>
              <p className="text-lg leading-8 text-gray-400">
                Experience the future of productivity with our AI-driven
                features designed to streamline your workflow and adapt to your
                unique style.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Feature 1 */}
              <FeatureCard
                icon="smart_toy"
                title="AI Chatbot"
                desc="Talk to your tasks. Our advanced NLP engine understands natural language and context for seamless interaction."
                gradient="from-primary to-pink-500"
              />
              {/* Feature 2 */}
              <FeatureCard
                icon="notifications_active"
                title="Smart Reminders"
                desc="Never miss a beat. Context-aware notifications exactly when you need them, based on location and priority."
                gradient="from-blue-500 to-cyan-400"
              />
              {/* Feature 3 */}
              <FeatureCard
                icon="cloud_sync"
                title="Cloud Sync"
                desc="Always with you. Real-time synchronization across all your devices with end-to-end encryption."
                gradient="from-emerald-500 to-teal-400"
              />
              {/* Feature 4 */}
              <FeatureCard
                icon="bolt"
                title="Event-Driven"
                desc="Trigger based automations. Automatically create tasks based on calendar events, emails, or webhooks."
                gradient="from-orange-500 to-amber-500"
              />
              {/* Feature 5 */}
              <FeatureCard
                icon="update"
                title="Recurring Tasks"
                desc="Set and forget. Powerful logic for complex repeating schedules like 'Every last Friday of the month'."
                gradient="from-indigo-500 to-violet-500"
              />
              {/* Feature 6 */}
              <FeatureCard
                icon="devices"
                title="Multi-Platform"
                desc="Everywhere you are. Native apps for Mac, Windows, iOS, and Android with seamless handoff."
                gradient="from-pink-500 to-rose-500"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden py-24">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background-dark z-0"></div>
          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-purple-900/50 via-background-dark to-purple-900/50 px-6 py-24 text-center shadow-2xl ring-1 ring-white/10 sm:px-16">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/30 blur-[100px] rounded-full"></div>
              <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to organize your life?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
                Join thousands of users who have switched to the future of task
                management. Start your free trial today.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  href="/signup"
                  className="relative flex h-12 min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-8 text-base font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-primary/90 hover:shadow-primary/50"
                >
                  <span className="relative z-10">Start Free Trial</span>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-400 to-primary opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
                </Link>
                <a
                  href="#"
                  className="text-sm font-semibold leading-6 text-white transition-colors hover:text-primary"
                >
                  Learn more <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-background-dark border-t border-white/5 z-10">
          <div className="mx-auto max-w-7xl overflow-hidden px-6 py-12 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="flex gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/20 text-primary">
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>
                </div>
                <span className="text-lg font-bold text-white">TodoAI</span>
              </div>
              <div className="flex justify-center space-x-6">
                <span className="text-gray-500">
                  © 2025 TodoAI. All rights reserved.
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  gradient,
}: {
  icon: string;
  title: string;
  desc: string;
  gradient: string;
}) {
  return (
    <div className="group relative rounded-3xl p-[1px] transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(137,91,245,0.3)]">
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-purple-800 opacity-100 transition-all duration-500 group-hover:from-cyan-400 group-hover:via-blue-500 group-hover:to-cyan-400`}
      ></div>
      <div className="relative h-full flex flex-col justify-between rounded-[23px] bg-[#151022] p-8 glass-panel">
        <div className="mb-6">
          <div
            className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
          >
            <span className="material-symbols-outlined text-3xl">{icon}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-white transition-all">
            {title}
          </h3>
          <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            {desc}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
          Learn more{" "}
          <span className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </div>
      </div>
    </div>
  );
}