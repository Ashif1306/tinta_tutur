"use client";

import Link from "next/link";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const passwordStrength = (() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  })();

  const strengthLabel = ["", "Lemah", "Cukup", "Baik", "Kuat", "Sangat Kuat"][passwordStrength];
  const strengthColor = ["", "#EF4444", "#F59E0B", "#84CC16", "#22C55E", "#10B981"][passwordStrength];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    if (!agreed) {
      setError("Kamu harus menyetujui syarat & ketentuan terlebih dahulu.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Terjadi kesalahan. Coba lagi.");
        return;
      }

      setSuccess("Akun berhasil dibuat! Mengalihkan ke halaman login...");
      setTimeout(() => {
        router.push("/login?registered=true");
      }, 1500);
    } catch {
      setError("Gagal terhubung ke server. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    if (!process.env.GOOGLE_CLIENT_ID && !process.env.NEXT_PUBLIC_HAS_GOOGLE) {
      alert("Login Google belum dikonfigurasi. Silakan isi GOOGLE_CLIENT_ID di file .env.local");
      return;
    }
    signIn("google", { callbackUrl: "/" });
  };

  const handleFacebookSignIn = () => {
    if (!process.env.FACEBOOK_CLIENT_ID && !process.env.NEXT_PUBLIC_HAS_FACEBOOK) {
      alert("Login Facebook belum dikonfigurasi. Silakan isi FACEBOOK_CLIENT_ID di file .env.local");
      return;
    }
    signIn("facebook", { callbackUrl: "/" });
  };

  const eyeIcon = (
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
  );

  return (
    <>
      <div className="mb-8">
        <span className="text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-sage block mb-2.5">
          Akun Tinta Tutur
        </span>
        <h1 className="font-serif text-[2.2rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.15] mb-2.5">
          Bergabung &<br />Mulai Bercerita
        </h1>
        <p className="text-[0.84rem] text-text-light font-light leading-[1.6]">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-brown border-b border-brown/25 pb-px transition-colors hover:border-brown">
            Masuk di sini
          </Link>
        </p>
      </div>

      {/* Social Sign Up */}
      <div className="grid grid-cols-2 gap-3 mb-2">
        <button
          onClick={handleGoogleSignIn}
          type="button"
          className="flex items-center justify-center gap-2.5 py-[11px] px-4 rounded-xl border-[1.5px] border-cream-dark bg-cream text-[0.82rem] font-semibold text-text-dark tracking-[0.01em] transition-all hover:border-brown-light hover:bg-warm-white hover:shadow-[0_2px_12px_rgba(92,61,46,0.08)]"
        >
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Google
        </button>
        <button
          onClick={handleFacebookSignIn}
          type="button"
          className="flex items-center justify-center gap-2.5 py-[11px] px-4 rounded-xl border-[1.5px] border-cream-dark bg-cream text-[0.82rem] font-semibold text-text-dark tracking-[0.01em] transition-all hover:border-brown-light hover:bg-warm-white hover:shadow-[0_2px_12px_rgba(92,61,46,0.08)]"
        >
          <svg viewBox="0 0 24 24" fill="#1877F2" className="w-[18px] h-[18px] shrink-0">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Facebook
        </button>
      </div>

      <div className="flex items-center gap-3.5 my-6">
        <div className="flex-1 h-px bg-cream-dark" />
        <span className="text-[0.73rem] font-medium text-text-light tracking-[0.08em] whitespace-nowrap">atau daftar dengan email</span>
        <div className="flex-1 h-px bg-cream-dark" />
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 flex items-start gap-2">
          <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 text-sm text-green-700 bg-green-50 p-3 rounded-lg border border-green-200 flex items-start gap-2">
          <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
          </svg>
          {success}
        </div>
      )}

      <form className="flex flex-col" onSubmit={handleSubmit}>
        {/* Name */}
        <div className="flex flex-col gap-1.5 mb-[16px]">
          <label className="text-[0.78rem] font-semibold text-text-mid tracking-[0.03em]">Nama Lengkap</label>
          <div className="relative">
            <svg className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-text-light pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama lengkap kamu"
              className="w-full bg-cream border-[1.5px] border-cream-dark rounded-xl py-3.5 px-4 pl-[44px] text-[0.9rem] text-text-dark outline-none transition-all placeholder:text-text-light placeholder:font-light focus:bg-white focus:border-brown-light focus:shadow-[0_0_0_3px_rgba(92,61,46,0.08)]"
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5 mb-[16px]">
          <label className="text-[0.78rem] font-semibold text-text-mid tracking-[0.03em]">Alamat Email</label>
          <div className="relative">
            <svg className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-text-light pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full bg-cream border-[1.5px] border-cream-dark rounded-xl py-3.5 px-4 pl-[44px] text-[0.9rem] text-text-dark outline-none transition-all placeholder:text-text-light placeholder:font-light focus:bg-white focus:border-brown-light focus:shadow-[0_0_0_3px_rgba(92,61,46,0.08)]"
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5 mb-2">
          <label className="text-[0.78rem] font-semibold text-text-mid tracking-[0.03em]">Kata Sandi</label>
          <div className="relative">
            <svg className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-text-light pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full bg-cream border-[1.5px] border-cream-dark rounded-xl py-3.5 px-4 pl-[44px] pr-[44px] text-[0.9rem] text-text-dark outline-none transition-all placeholder:text-text-light placeholder:font-light focus:bg-white focus:border-brown-light focus:shadow-[0_0_0_3px_rgba(92,61,46,0.08)]"
            />
            <svg className="absolute right-[14px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-text-light cursor-pointer hover:text-brown-light transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" onClick={() => setShowPassword(!showPassword)}>
              {eyeIcon}<circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          {/* Password strength bar */}
          {password.length > 0 && (
            <div className="mt-1.5">
              <div className="flex gap-1 mb-1">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="h-[3px] flex-1 rounded-full transition-all duration-300" style={{ background: i <= passwordStrength ? strengthColor : "#E5DDD3" }} />
                ))}
              </div>
              <span className="text-[0.72rem] font-medium" style={{ color: strengthColor }}>{strengthLabel}</span>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1.5 mb-[18px] mt-2">
          <label className="text-[0.78rem] font-semibold text-text-mid tracking-[0.03em]">Konfirmasi Kata Sandi</label>
          <div className="relative">
            <svg className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-text-light pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input
              type={showConfirm ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi kata sandi"
              className={`w-full bg-cream border-[1.5px] rounded-xl py-3.5 px-4 pl-[44px] pr-[44px] text-[0.9rem] text-text-dark outline-none transition-all placeholder:text-text-light placeholder:font-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.08)] ${
                confirmPassword && confirmPassword !== password
                  ? "border-red-300 focus:border-red-400"
                  : confirmPassword && confirmPassword === password
                  ? "border-green-400 focus:border-green-500"
                  : "border-cream-dark focus:border-brown-light"
              }`}
            />
            <svg className="absolute right-[14px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-text-light cursor-pointer hover:text-brown-light transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" onClick={() => setShowConfirm(!showConfirm)}>
              {eyeIcon}<circle cx="12" cy="12" r="3"/>
            </svg>
            {confirmPassword && confirmPassword === password && (
              <svg className="absolute right-[42px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
            )}
          </div>
        </div>

        {/* Terms Agreement */}
        <label className="flex items-start gap-2.5 cursor-pointer mb-7" onClick={() => setAgreed(!agreed)}>
          <div className={`w-[18px] h-[18px] border-[1.5px] rounded-[5px] flex items-center justify-center shrink-0 mt-0.5 transition-all ${agreed ? "bg-sage border-sage" : "bg-cream border-cream-dark"}`}>
            {agreed && <div className="w-[4px] h-[8px] border-2 border-white border-t-0 border-l-0 rotate-[40deg] -translate-y-[1px]" />}
          </div>
          <span className="text-[0.81rem] text-text-mid font-normal leading-[1.55]">
            Saya menyetujui{" "}
            <Link href="#" className="font-semibold text-brown hover:opacity-70">Syarat & Ketentuan</Link>
            {" "}dan{" "}
            <Link href="#" className="font-semibold text-brown hover:opacity-70">Kebijakan Privasi</Link>
            {" "}Tinta Tutur.
          </span>
        </label>

        <button
          disabled={loading}
          type="submit"
          className="w-full relative overflow-hidden bg-brown text-cream rounded-full py-[15px] px-8 text-[0.92rem] font-bold tracking-[0.04em] transition-all flex items-center justify-center gap-2.5 group hover:bg-brown-mid hover:-translate-y-[2px] hover:shadow-[0_8px_28px_rgba(92,61,46,0.28)] active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent w-[60%]" />
          {loading ? "Membuat akun..." : "Buat Akun Gratis"}
          {!loading && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-[17px] h-[17px] transition-transform group-hover:translate-x-[3px] z-10">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          )}
        </button>
      </form>
    </>
  );
}
