"use client";

import { useEffect, useState } from "react";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

export default function FocusPage() {
  const WORK_TIME = 25 * 60;

  const [seconds, setSeconds] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // 📥 load selected task (optional)
  useEffect(() => {
    const saved = localStorage.getItem("active_task");
    if (saved) {
      setActiveTask(JSON.parse(saved));
    }
  }, []);

  // 💾 save active task
  useEffect(() => {
    if (activeTask) {
      localStorage.setItem("active_task", JSON.stringify(activeTask));
    }
  }, [activeTask]);

  // ⏱ timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
  };

  const reset = () => {
    setIsRunning(false);
    setSeconds(WORK_TIME);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F4F1EA] via-[#F7F4EE] to-[#EEF3EE] p-10">

      <div className="text-center max-w-md w-full">

        {/* TITLE */}
        <h1 className="text-3xl font-semibold text-[#2F3E2E] mb-2">
          Focus Time ⏱
        </h1>

        <p className="text-[#6B7A6B] mb-6">
          Stay calm. One task at a time.
        </p>

        {/* ACTIVE TASK */}
        <div className="mb-6 p-3 rounded-xl bg-white/60 border border-[#E6E2DA]">
          <p className="text-xs text-[#6B7A6B]">Working on</p>
          <p className="text-[#2F3E2E] font-medium">
            {activeTask?.title || "No task selected"}
          </p>
        </div>

        {/* TIMER */}
        <div className="text-6xl font-bold text-[#2F3E2E] mb-8">
          {formatTime(seconds)}
        </div>

        {/* BUTTONS */}
        <div className="flex justify-center gap-3 mb-10">

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="px-6 py-3 rounded-xl bg-[#A3B18A] text-white hover:bg-[#8FA07A] transition"
          >
            {isRunning ? "Pause" : "Start"}
          </button>

          <button
            onClick={reset}
            className="px-6 py-3 rounded-xl bg-white border border-[#E6E2DA] text-[#2F3E2E]"
          >
            Reset
          </button>

        </div>

        {/* glow */}
        <div className="w-32 h-32 mx-auto bg-[#A3B18A]/20 blur-3xl rounded-full animate-pulse" />

      </div>

    </div>
  );
}