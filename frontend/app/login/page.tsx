"use client";

import { useState, useEffect, Suspense } from "react";
import { useAuth } from "@/context/AuthContext";
import { fetchAPI } from "@/lib/api";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      login(token);
    }
  }, [searchParams, login]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetchAPI("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          username: email,
          password: password,
        }),
      });
      login(response.access_token);
    } catch (err: unknown) {
      setError((err as Error).message || "Login failed");
    }
  };

  return (
    <div className="flex w-full h-screen relative bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white selection:bg-primary selection:text-white overflow-y-auto overflow-x-hidden">
      {/* Background Gradients (Global Ambient) */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Left Panel: Visuals & Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-center items-center p-12 overflow-hidden bg-[#0d0915]">
        {/* Decorative Background Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#4a4458 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        ></div>
        {/* Glowing Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-primary via-accent to-secondary opacity-30 blur-[80px] rounded-full"></div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-lg">
          {/* 3D Floating Elements Simulation */}
          <div className="relative h-[500px] w-full">
            {/* Card 1 */}
            <div className="absolute top-10 left-0 w-64 p-5 rounded-2xl bg-gradient-to-br from-[#2a2438] to-[#151022] border border-white/10 shadow-2xl animate-float backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-green-400 text-sm">
                    check
                  </span>
                </div>
                <div className="h-2 w-24 bg-white/10 rounded-full"></div>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-white/5 rounded-full"></div>
                <div className="h-2 w-2/3 bg-white/5 rounded-full"></div>
              </div>
            </div>

            {/* Card 2 (Main Focus) */}
            <div className="absolute top-32 right-0 w-72 p-6 rounded-2xl bg-gradient-to-br from-[#362e4a] to-[#1e182d] border border-primary/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-float-delay z-20">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">smart_toy</span>
                  </div>
                  <div>
                    <h3 className="text-white text-lg font-bold">
                      AI Assistant
                    </h3>
                    <p className="text-xs text-slate-400">
                      Suggesting tasks...
                    </p>
                  </div>
                </div>
                <span className="px-2 py-1 rounded-md bg-white/5 text-[10px] text-slate-400 font-mono">
                  NOW
                </span>
              </div>
              <div className="bg-black/20 rounded-xl p-3 mb-3 border border-white/5">
                <p className="text-sm text-slate-300 leading-relaxed">
                  &quot;Based on your email, I&apos;ve scheduled the meeting for 2 PM and
                  prepared the agenda.&quot;
                </p>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors">
                  Approve
                </button>
                <button className="flex-1 py-2 rounded-lg bg-white/5 text-slate-300 text-xs font-bold hover:bg-white/10 transition-colors">
                  Edit
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="absolute bottom-20 left-10 w-56 p-4 rounded-2xl bg-gradient-to-tr from-[#2a2438] to-[#151022] border border-white/5 shadow-xl animate-float"
              style={{ animationDelay: "2s" }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-blue-400 text-xs">
                    calendar_today
                  </span>
                </div>
                <div className="h-2 w-20 bg-white/10 rounded-full"></div>
              </div>
              <div className="h-16 w-full bg-gradient-to-r from-blue-500/10 to-transparent rounded-lg"></div>
            </div>
          </div>

          <div className="mt-8">
            <h1 className="text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
              Organize chaos <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                with AI Intelligence
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-md">
              Experience the future of productivity. Let our AI handle the noise
              while you focus on what matters.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-20 min-h-full">
        <div className="w-full max-w-[480px] flex flex-col py-10 my-auto">
          {/* Logo & Header */}
          <div className="mb-8 text-center sm:text-left">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent mb-6 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-white text-2xl">
                bolt
              </span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-slate-400 text-base">
              Enter your details to access your workspace.
            </p>
          </div>

          {/* Glass Card Form */}
          <div className="glass-panel p-8 rounded-[2rem] w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}
              {/* Email Field */}
              <div className="group">
                <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-slate-400 material-symbols-outlined pointer-events-none group-focus-within:text-primary transition-colors">
                    mail
                  </span>
                  <input
                    className="w-full h-14 pl-12 pr-4 bg-[#131118]/50 border border-slate-700 rounded-full text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
                    placeholder="name@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="group">
                <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">
                  Password
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-slate-400 material-symbols-outlined pointer-events-none group-focus-within:text-primary transition-colors">
                    lock
                  </span>
                  <input
                    className="w-full h-14 pl-12 pr-12 bg-[#131118]/50 border border-slate-700 rounded-full text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
                    placeholder="Enter your password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    className="absolute right-4 text-slate-400 hover:text-white transition-colors flex items-center justify-center"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      visibility_off
                    </span>
                  </button>
                </div>
                <div className="flex justify-end mt-2 mr-1">
                  <a
                    className="text-sm text-slate-400 hover:text-primary transition-colors"
                    href="#"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-2 w-full h-14 rounded-full bg-gradient-to-r from-primary to-[#7042d2] text-white font-bold text-lg shadow-[0_0_20px_rgba(137,91,245,0.4)] hover:shadow-[0_0_30px_rgba(137,91,245,0.6)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Sign In
                <span className="material-symbols-outlined text-sm font-bold">
                  arrow_forward
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex py-8 items-center">
              <div className="flex-grow border-t border-slate-700"></div>
              <span className="flex-shrink-0 mx-4 text-slate-500 text-sm">
                Or continue with
              </span>
              <div className="flex-grow border-t border-slate-700"></div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4">
              <a 
                href="http://localhost:8000/api/auth/login/google"
                className="flex items-center justify-center gap-3 h-12 rounded-full border border-slate-700 bg-white/5 hover:bg-white/10 hover:border-slate-500 transition-all duration-300 group"
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 text-white group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.347.533 12S5.867 24 12.48 24c3.44 0 6.147-1.133 7.947-3.067 1.947-2.027 2.453-5.227 2.453-6.96 0-.613-.053-1.067-.16-1.067h-10.24z"
                    fill="currentColor"
                  ></path>
                </svg>
                <span className="text-white text-sm font-medium">Google</span>
              </a>
              <a 
                href="http://localhost:8000/api/auth/login/github"
                className="flex items-center justify-center gap-3 h-12 rounded-full border border-slate-700 bg-white/5 hover:bg-white/10 hover:border-slate-500 transition-all duration-300 group"
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 text-white group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    fillRule="evenodd"
                  ></path>
                </svg>
                <span className="text-white text-sm font-medium">GitHub</span>
              </a>
            </div>

            <div className="mt-8 text-center">
              <p className="text-slate-400 text-sm">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-primary font-semibold hover:text-white transition-colors"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
