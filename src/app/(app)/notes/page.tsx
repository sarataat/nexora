"use client";

import { useState } from "react";

export default function NotesPage() {
  const [note, setNote] = useState("");

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-[#2F3E2E] mb-4">
        Notes 🧠
      </h1>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your thoughts..."
        className="w-full h-60 p-4 rounded-xl border border-[#E6E2DA] bg-white/70 outline-none"
      />
    </div>
  );
}