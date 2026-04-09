"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // First check if this email belongs to an admin
      const checkRes = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const checkData = await checkRes.json();

      if (!checkRes.ok) {
        throw new Error(checkData.error || "Login gagal");
      }

      if (checkData.role !== "admin") {
        throw new Error("Akses ditolak. Anda bukan admin.");
      }

      // Now create a proper NextAuth session via credentials provider
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        throw new Error("Gagal membuat sesi. Coba lagi.");
      }

      // Also store in localStorage for AdminGuard compatibility
      localStorage.setItem("user", JSON.stringify(checkData));
      router.push("/admin");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] font-sans">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-[#5C3D2E]/10 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-bold text-[#5C3D2E] uppercase tracking-widest mb-2">Tinta Tutur</h1>
          <span className="text-xs font-bold bg-[#6B7B5E] text-white py-1 px-2 rounded uppercase tracking-widest">Admin Portal</span>
        </div>

        {error && (
          <div className="mb-6 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#5C4033]">Email Admin</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#f8f9fa] border border-[#EDE5D8] rounded-xl py-3 px-4 text-sm text-[#2C1F14] outline-none focus:border-[#8B6347] focus:bg-white transition-all"
              placeholder="admin@tintatutur.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#5C4033]">Kata Sandi</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#f8f9fa] border border-[#EDE5D8] rounded-xl py-3 px-4 text-sm text-[#2C1F14] outline-none focus:border-[#8B6347] focus:bg-white transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-4 bg-[#5C3D2E] text-white py-3 rounded-xl font-bold tracking-wide hover:bg-[#7A4F3A] transition-colors disabled:opacity-70"
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>
        
        <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-[#9E8070] hover:text-[#5C3D2E]">Kembali ke Utama</Link>
        </div>
      </div>
    </div>
  );
}
