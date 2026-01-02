"use client";

import { useState, useEffect } from "react";
import { fetchAPI } from "@/lib/api";
import { Task } from "@/types";
import Link from "next/link";
import CreateTaskModal from "@/components/CreateTaskModal"; // Ensure this path is correct

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const fetchedTasks = await fetchAPI("/api/tasks");
      setTasks(fetchedTasks);
    } catch (err: any) {
      setError(err.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDeleteTask = async (taskId: number) => {
    setError("");
    try {
      await fetchAPI(`/api/tasks/${taskId}`, { method: "DELETE" });
      setTasks(tasks.filter((task) => task.id !== taskId));
    } catch (err: any) {
      setError(err.message || "Failed to delete task");
    }
  };

  const handleCreateTask = async (taskData: { title: string; description?: string }) => {
    setError("");
    try {
      const newTask = await fetchAPI("/api/tasks", {
        method: "POST",
        body: JSON.stringify(taskData),
      });
      setTasks([...tasks, newTask]);
      setIsModalOpen(false); // Close modal after successful creation
    } catch (err: any) {
      setError(err.message || "Failed to create task");
    }
  };

  const handleToggleComplete = async (task: Task) => {
    setError("");
    try {
      const updatedTask = await fetchAPI(`/api/tasks/${task.id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: !task.completed }),
      });
      setTasks(tasks.map((t) => (t.id === task.id ? updatedTask : t)));
    } catch (err: any) {
      setError(err.message || "Failed to update task");
    }
  };

  // Helper to determine priority classes - needs to be aligned with backend if priorities are stored
  const getPriorityClasses = (priority?: string) => {
    switch (priority) {
      case "High":
        return "bg-gradient-card-high shadow-[0_0_10px_rgba(255,75,145,0.5)]";
      case "Medium":
        return "bg-gradient-card-med";
      case "Low":
        return "bg-gradient-card-low";
      default:
        return "bg-gray-600"; // For completed or unknown
    }
  };

  return (
    <div className="flex w-full min-h-screen relative font-display text-white selection:bg-primary/30 selection:text-white overflow-x-hidden">
      {/* Main Container - Adjusted to simulate dashboard layout */}
      <main className="flex-1 px-4 sm:px-6 py-10 lg:ml-[280px]"> {/* Adjusted for sidebar */}
        {/* Header Section */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent drop-shadow-sm">
              All Tasks
            </h1>
            <p className="text-gray-400 text-base font-normal flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">auto_awesome</span>
              Your daily priorities, organized by AI
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="relative group overflow-hidden rounded-full bg-gradient-primary px-6 py-3 text-white shadow-lg transition-transform active:scale-95 hover:shadow-primary/40 hover:shadow-xl"
          >
            <span className="relative z-10 flex items-center gap-2 font-medium text-sm">
              <span className="material-symbols-outlined text-[20px]">add</span>
              New Task
            </span>
            <div className="absolute inset-0 bg-white/20 group-hover:opacity-100 opacity-0 transition-opacity"></div>
          </button>
        </header>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        {loading ? (
          <p className="text-center text-gray-400">Loading tasks...</p>
        ) : (
          <div className="glass-panel rounded-2xl p-6 min-h-[600px] flex flex-col gap-6">
            {/* Toolbar & Search */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-2/3 group">
                <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 opacity-30 group-focus-within:opacity-100 transition duration-500 blur-sm"></div>
                <div className="relative flex h-12 w-full items-center rounded-full bg-[#181524] px-4 shadow-inner">
                  <span className="material-symbols-outlined text-gray-400 mr-3">temp_preferences_custom</span>
                  <input className="w-full bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-sm font-medium h-full" placeholder="Ask AI to find a task or analyze priorities..." type="text"/>
                  <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded bg-white/5 border border-white/5">
                    <span className="text-[10px] text-gray-400 font-bold tracking-wider">CMD+K</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                <button aria-label="Filter" className="flex items-center justify-center size-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[20px]">filter_list</span>
                </button>
                <button aria-label="Sort" className="flex items-center justify-center size-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[20px]">sort</span>
                </button>
              </div>
            </div>

            {/* AI Suggestion Pill - Static for now */}
            <div className="flex items-center gap-3 py-2 px-4 rounded-xl bg-primary/10 border border-primary/20 self-start animate-pulse">
              <span className="material-symbols-outlined text-primary text-[18px]">lightbulb</span>
              <p className="text-sm text-primary/90 font-medium">Suggestion: Focus on <span className="text-white underline decoration-primary/50 underline-offset-2">Review Q3 Analytics</span> first based on your deadline patterns.</p>
            </div>

            {/* Tasks List */}
            <div className="flex flex-col gap-3 mt-2">
              {tasks.length === 0 ? (
                <p className="text-center text-gray-400 mt-10">No tasks found. Create a new one!</p>
              ) : (
                tasks.map((task) => (
                  <div key={task.id} className={`glass-item group relative flex items-center gap-4 p-4 rounded-2xl ${task.completed ? 'opacity-50' : ''}`}>
                    {/* Priority Strip */}
                    <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full ${getPriorityClasses(task.description?.includes("High Priority") ? "High" : task.description?.includes("Medium Priority") ? "Medium" : "Low")}`}></div>
                    <div className="pl-3 flex items-center">
                      <input
                        className="custom-checkbox size-6 rounded-full border-2 border-gray-600 bg-transparent text-primary focus:ring-0 focus:ring-offset-0 transition-colors cursor-pointer"
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleComplete(task)}
                      />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <h3 className={`text-base font-medium text-white truncate group-hover:text-primary transition-colors ${task.completed ? 'line-through text-gray-400' : ''}`}>
                        {task.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        {/* Placeholder for due date/project from description or new fields */}
                        {task.description && <span className="hidden sm:inline">{task.description.split('\n')[0]}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 pl-2 border-l border-white/10">
                        <button className="size-8 flex items-center justify-center rounded-full hover:bg-white/10 text-gray-400 hover:text-white">
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="size-8 flex items-center justify-center rounded-full hover:bg-red-500/20 text-gray-400 hover:text-red-400"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateTask={handleCreateTask}
      />
    </div>
  );
}
