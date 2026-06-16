"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  // 📥 Load
  useEffect(() => {
    const saved = localStorage.getItem("nexora_tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  // 💾 Save
  useEffect(() => {
    localStorage.setItem("nexora_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;

    const task: Task = {
      id: crypto.randomUUID(),
      title: newTask,
      done: false,
    };

    setTasks((prev) => [task, ...prev]);
    setNewTask("");
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-[#F4F1EA] via-[#F7F4EE] to-[#EEF3EE]">

      {/* 🌿 HERO */}
      <div className="mb-10">

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-semibold text-[#2F3E2E]"
        >
          Your Focus Space 🌿
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-[#6B7A6B] mt-2"
        >
          Build clarity through your daily tasks.
        </motion.p>

        {/* floating glow */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-24 h-24 bg-[#A3B18A]/20 rounded-full blur-2xl mt-6"
        />
      </div>

      {/* ➕ ADD TASK */}
      <div className="flex gap-3 mb-8 max-w-xl">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 p-3 rounded-xl bg-white/80 border border-[#E6E2DA] outline-none focus:border-[#A3B18A]"
        />

        <button
          onClick={addTask}
          className="px-5 rounded-xl bg-[#A3B18A] text-white hover:bg-[#8FA07A] transition"
        >
          Add
        </button>
      </div>

      {/* 📝 TASKS */}
      <div className="space-y-3 max-w-xl">

        {tasks.length === 0 && (
          <p className="text-[#6B7A6B]">No tasks yet 🌱</p>
        )}

        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-4 rounded-xl bg-white/70 border border-[#E6E2DA]"
          >

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />

              <p
                className={`text-[#2F3E2E] ${
                  task.done ? "line-through opacity-50" : ""
                }`}
              >
                {task.title}
              </p>

            </div>

            <button
              onClick={() => removeTask(task.id)}
              className="text-sm text-red-400 hover:text-red-600"
            >
              Delete
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}