"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
const router = useRouter();
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    await new Promise((r) => setTimeout(r, 1200));

    router.push("/dashboard"); // 👈 این خط مهمه
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#F4F1EA] via-[#F7F4EE] to-[#EEF3EE] relative overflow-hidden">

      {/* VERY subtle center divider */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#A3B18A]/30 to-transparent"></div>

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 items-center justify-center p-10 relative overflow-hidden">

        {/* soft green glow */}
        <div className="absolute w-[600px] h-[600px] bg-[#A3B18A]/25 rounded-full blur-3xl top-[-150px] left-[-150px]"></div>

        {/* cream glow */}
        <div className="absolute w-[400px] h-[400px] bg-[#FAF7F0]/60 rounded-full blur-2xl bottom-[-120px] right-[-120px]"></div>

        <div className="relative text-center flex flex-col items-center">

          <img
            src="/images/leaf.jpg"
            alt="leaf"
            className="w-52 h-52 object-cover rounded-2xl shadow-lg mb-6 opacity-95"
          />

          <h1 className="text-5xl font-bold text-[#2F3E2E] mb-4 tracking-tight">
            Nexora
          </h1>

          <p className="text-[#5C6B5C] text-lg">
            Calm workspace for modern teams
          </p>

          <div className="mt-8 text-sm text-[#6B7A6B] space-y-1">
            <p>● Nature-inspired UI</p>
            <p>● Minimal experience</p>
            <p>● Focus & clarity</p>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center relative bg-[#F6F5F3] overflow-hidden shadow-[-25px_0_60px_rgba(163,177,138,0.08)]">

        {/* subtle green overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#A3B18A]/5 via-transparent to-[#EEF3EE]/40"></div>

        {/* VINE DECOR */}
        <div className="absolute top-0 right-0 w-[420px] opacity-40 pointer-events-none z-0">
          <img
            src="/images/vine1.png"
            alt="vine"
            className="w-full h-full object-contain vine-motion"
          />
        </div>

        {/* FORM */}
        <div className="w-full max-w-md relative z-10">

          <h2 className="text-3xl font-semibold text-[#2F3E2E] mb-2">
            Welcome back
          </h2>

          <p className="text-[#6B7A6B] mb-6">
            Sign in to continue to Nexora
          </p>

          <form onSubmit={handleLogin} className="space-y-4">

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/90 border border-[#E6E2DA] text-[#2F3E2E] outline-none focus:border-[#A3B18A]"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/90 border border-[#E6E2DA] text-[#2F3E2E] outline-none focus:border-[#A3B18A]"
            />

            <div className="flex justify-between items-center text-sm text-[#6B7A6B]">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#" className="hover:text-[#2F3E2E]">
                Forgot password?
              </a>
            </div>

      <button
  disabled={loading}
  className="w-full p-3 rounded-xl bg-[#A3B18A] hover:bg-[#8FA07A] transition text-white font-medium shadow-sm"
>
  {loading ? "Signing in..." : "Sign in"}
</button>

          </form>

        </div>
      </div>
    </div>
  );
}