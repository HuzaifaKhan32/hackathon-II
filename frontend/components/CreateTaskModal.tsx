"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: (taskData: { title: string; description?: string }) => void;
}

export default function CreateTaskModal({
  isOpen,
  onClose,
  onCreateTask,
}: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [dueDate, setDueDate] = useState("Tomorrow, 10:00 AM"); // Mock state for now
  const [remindMe, setRemindMe] = useState(false);
  const [recurring, setRecurring] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSuccessMessage("");
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setRemindMe(false);
      setRecurring(false);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Pass extended data even if backend doesn't support it all yet (frontend state readiness)
    onCreateTask({ title, description });
    setSuccessMessage("Task created successfully!");
    
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleAIGenerate = async () => {
    setIsGenerating(true);
    // Simulate AI generation delay
    setTimeout(() => {
        setDescription(`AI Generated Task Plan for: ${title || "New Task"}
- [ ] Research phase
- [ ] Implementation
- [ ] Testing
- [ ] Deployment`);
        setIsGenerating(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:pl-[280px]"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="group relative w-full max-w-2xl transform transition-all duration-300"
          >
            {/* Glow Effect behind */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-600 to-pink-500 rounded-[2.2rem] opacity-30 blur-xl group-hover:opacity-50 transition duration-1000"></div>

            {/* Main Card */}
            <div className="relative flex flex-col w-full bg-[#131118]/90 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden">
              
              {successMessage ? (
                <div className="flex flex-col items-center justify-center p-12 space-y-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className="flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 text-green-500"
                  >
                    <span className="material-symbols-outlined text-4xl">check</span>
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white">{successMessage}</h2>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between px-8 py-6 border-b border-white/5 bg-gradient-to-r from-white/5 to-transparent">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center size-10 rounded-full bg-primary/20 text-primary">
                        <span className="material-symbols-outlined filled">
                          add_task
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold text-white tracking-tight">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-[#a59cba]">
                          Create New Task
                        </span>
                      </h2>
                    </div>
                    <button
                      onClick={onClose}
                      className="flex items-center justify-center size-10 rounded-full hover:bg-white/10 text-[#a59cba] hover:text-white transition-colors"
                    >
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
                    <form onSubmit={handleSubmit} className="space-y-8">
                      {/* Title */}
                      <div className="space-y-3">
                        <label
                          htmlFor="task-title"
                          className="block text-sm font-medium text-[#a59cba] ml-1"
                        >
                          Task Title
                        </label>
                        <div className="relative group/input">
                          <input
                            id="task-title"
                            className="w-full bg-[#1e1a29] text-white placeholder-[#585366] text-lg px-6 py-4 rounded-2xl border border-[#2d2839] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all shadow-inner"
                            placeholder="What needs to be done?"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                          />
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-primary opacity-0 group-focus-within/input:opacity-100 transition-opacity pointer-events-none">
                            <span className="material-symbols-outlined text-[20px]">
                              edit
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Meta Row (Date & Priority) - Simplified for now */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Date Picker */}
                        <div className="space-y-3">
                          <label className="block text-sm font-medium text-[#a59cba] ml-1">
                            Due Date
                          </label>
                          <button
                            type="button"
                            className="flex items-center w-full bg-[#1e1a29] hover:bg-[#252033] text-white px-5 py-3.5 rounded-xl border border-[#2d2839] transition-colors text-left group"
                          >
                            <span className="material-symbols-outlined text-[#a59cba] mr-3 group-hover:text-primary transition-colors">
                              calendar_today
                            </span>
                            <span className="text-base">{dueDate}</span>
                            <span className="material-symbols-outlined text-[#a59cba] ml-auto text-sm">
                              expand_more
                            </span>
                          </button>
                        </div>
                        {/* Priority Selector */}
                        <div className="space-y-3">
                          <label className="block text-sm font-medium text-[#a59cba] ml-1">
                            Priority
                          </label>
                          <div className="flex bg-[#1e1a29] p-1.5 rounded-xl border border-[#2d2839]">
                            {["Low", "Medium", "High"].map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => setPriority(p as any)}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                                        priority === p 
                                        ? p === "High" 
                                            ? "text-white bg-gradient-to-r from-orange-600 to-red-500 shadow-lg shadow-orange-900/20 font-bold"
                                            : "text-white bg-white/10"
                                        : "text-[#a59cba] hover:text-white hover:bg-white/5"
                                    }`}
                                >
                                    {p === "High" && (
                                        <span className="material-symbols-outlined text-[18px] filled">
                                            flag
                                        </span>
                                    )}
                                    {p}
                                </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-end">
                          <label
                            htmlFor="task-description"
                            className="block text-sm font-medium text-[#a59cba] ml-1"
                          >
                            Description
                          </label>
                          <button
                            type="button"
                            onClick={handleAIGenerate}
                            disabled={isGenerating}
                            className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-light transition-colors px-2 py-1 rounded-full hover:bg-primary/10 disabled:opacity-50"
                          >
                            <span className={`material-symbols-outlined text-[16px] ${isGenerating ? 'animate-spin' : ''}`}>
                              auto_awesome
                            </span>{" "}
                            {isGenerating ? "Generating..." : "AI Generate"}
                          </button>
                        </div>
                        <textarea
                          id="task-description"
                          className="w-full bg-[#1e1a29] text-white placeholder-[#585366] text-base px-6 py-4 rounded-2xl border border-[#2d2839] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-none transition-all"
                          placeholder="Add details, subtasks, or paste links..."
                          rows={4}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                        ></textarea>
                      </div>

                      {/* Tags & Options - Simplified for now */}
                      <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
                        <div className="flex-1 space-y-3">
                          <label className="block text-sm font-medium text-[#a59cba] ml-1">
                            Tags
                          </label>
                          <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl border border-[#2d2839] bg-[#1e1a29] min-h-[56px]">
                            <div className="flex items-center gap-1 pl-3 pr-2 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium">
                              <span>Product</span>
                              <button
                                type="button"
                                className="hover:text-white transition-colors"
                              >
                                <span className="material-symbols-outlined text-[14px]">
                                  close
                                </span>
                              </button>
                            </div>
                            <div className="flex items-center gap-1 pl-3 pr-2 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium">
                              <span>Urgent</span>
                              <button
                                type="button"
                                className="hover:text-white transition-colors"
                              >
                                <span className="material-symbols-outlined text-[14px]">
                                  close
                                </span>
                              </button>
                            </div>
                            <input
                              className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder-[#585366] min-w-[80px] p-0 ml-1 focus:outline-none"
                              placeholder="+ Add tag"
                              type="text"
                            />
                          </div>
                        </div>
                        <div className="md:w-auto w-full space-y-3">
                          <label className="block text-sm font-medium text-[#a59cba] ml-1 md:text-right">
                            Options
                          </label>
                          <div className="flex flex-col gap-3">
                            <label className="flex items-center gap-3 cursor-pointer group" onClick={() => setRemindMe(!remindMe)}>
                              <div className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${remindMe ? 'bg-primary' : 'bg-[#2d2839] group-hover:bg-[#383247]'}`}>
                                <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${remindMe ? 'translate-x-6 bg-white' : 'translate-x-1 bg-[#a59cba]'}`}></span>
                              </div>
                              <span className={`text-sm group-hover:text-white/80 ${remindMe ? 'text-white' : 'text-[#a59cba]'}`}>
                                Remind me
                              </span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group" onClick={() => setRecurring(!recurring)}>
                              <div className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${recurring ? 'bg-primary' : 'bg-[#2d2839] group-hover:bg-[#383247]'}`}>
                                <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${recurring ? 'translate-x-6 bg-white' : 'translate-x-1 bg-[#a59cba]'}`}></span>
                              </div>
                              <span className={`text-sm group-hover:text-white/80 ${recurring ? 'text-white' : 'text-[#a59cba]'}`}>
                                Recurring
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-end gap-4 px-8 py-6 bg-[#1e1a29]/50 border-t border-white/5 backdrop-blur-md -mx-8 -mb-8 mt-8 rounded-b-[2rem]">
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-6 py-2.5 rounded-full text-sm font-bold text-white hover:bg-white/5 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="group relative px-8 py-2.5 rounded-full text-sm font-bold text-white overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-600 to-pink-500 transition-transform group-hover:scale-110"></div>
                          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          <span className="relative flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">
                              check
                            </span>{" "}
                            Create Task
                          </span>
                        </button>
                      </div>
                    </form>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}