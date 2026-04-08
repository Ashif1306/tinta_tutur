"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import AccountLayout from "@/components/account/AccountLayout";

export default function ProfilPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // state for user profile
  const [profile, setProfile] = useState<{
    name: string;
    email: string;
    phone: string;
    birthDate: string;
    address: string;
  } | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    birthDate: "",
    address: ""
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  useEffect(() => {
    if (session && !profile) {
      // fetch extended profile from API
      fetch("/api/me")
        .then(res => res.json())
        .then(data => {
          if (!data.error) {
            setProfile({
              name: data.name || session.user?.name || "",
              email: data.email || session.user?.email || "",
              phone: data.phone || "",
              birthDate: data.birthDate || "",
              address: data.address || ""
            });
            setFormData({
              name: data.name || session.user?.name || "",
              phone: data.phone || "",
              birthDate: data.birthDate || "",
              address: data.address || ""
            });
          }
        });
    }
  }, [profile, session]);

  if (!profile) {
    return (
      <AccountLayout>
        <div className="py-20 flex justify-center items-center">
          <p className="text-text-mid font-medium italic">Menyiapkan profil Anda...</p>
        </div>
      </AccountLayout>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setProfile(prev => ({
          ...prev!,
          ...formData
        }));
        setIsEditing(false);
      } else {
        alert(data.error || "Gagal menyimpan profil");
      }
    } catch {
      alert("Terjadi kesalahan sistem saat menyimpan profil.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AccountLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-9">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-text-dark">
            Selamat Datang, {profile.name.split(" ")[0]}!
          </h1>
          <p className="text-[0.87rem] text-text-light font-light mt-1">
            Kelola profil dan pantau dampak kontribusimu di Tinta Tutur.
          </p>
        </div>
      </div>

      {/* STATS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        <div className="bg-cream rounded-[20px] p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(92,61,46,0.08)]">
          <div className="w-[42px] h-[42px] rounded-xl flex items-center justify-center mb-3.5 bg-brown/10 text-brown">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <div className="font-serif text-[1.8rem] font-bold text-text-dark leading-none pb-1">12</div>
          <div className="text-[0.78rem] text-text-light">Total Pesanan</div>
        </div>
        
        <div className="bg-cream rounded-[20px] p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(92,61,46,0.08)]">
          <div className="w-[42px] h-[42px] rounded-xl flex items-center justify-center mb-3.5 bg-sage/15 text-sage">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </div>
          <div className="font-serif text-[1.8rem] font-bold text-text-dark leading-none pb-1">8</div>
          <div className="text-[0.78rem] text-text-light">Wishlist</div>
        </div>

        <div className="bg-cream rounded-[20px] p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(92,61,46,0.08)]">
          <div className="w-[42px] h-[42px] rounded-xl flex items-center justify-center mb-3.5 bg-[#C49A5A]/20 text-[#C49A5A]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          <div className="font-serif text-[1.8rem] font-bold text-text-dark leading-none pb-1">7</div>
          <div className="text-[0.78rem] text-text-light">Kreator Didukung</div>
        </div>

        <div className="bg-cream rounded-[20px] p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(92,61,46,0.08)]">
          <div className="w-[42px] h-[42px] rounded-xl flex items-center justify-center mb-3.5 bg-sage/15 text-sage">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div className="font-serif text-[1.8rem] font-bold text-text-dark leading-none pb-1">5</div>
          <div className="text-[0.78rem] text-text-light">Ulasan Diberikan</div>
        </div>
      </div>

      {/* IMPACT BANNER */}
      <div className="bg-gradient-to-br from-sage to-[#4a6040] rounded-[24px] p-9 text-white flex flex-col md:flex-row items-center gap-7 mb-7 shadow-sm">
        <div className="w-16 h-16 bg-white/20 rounded-[18px] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7 text-white">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/>
          </svg>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="font-serif text-[1.15rem] font-bold mb-1.5">Dampak Kontribusimu</h3>
          <p className="text-[0.87rem] font-light leading-[1.6] opacity-90 max-w-lg">
            Terima kasih telah menjadi bagian dari ekosistem inklusif Tinta Tutur. Setiap pembelianmu mendukung kemandirian ekonomi penyandang tunagrahita.
          </p>
        </div>
        <div className="flex gap-8 shrink-0 mt-4 md:mt-0">
          <div className="text-center">
            <span className="font-serif text-[1.5rem] font-bold block pb-1">Rp 2.4jt</span>
            <span className="text-[0.7rem] font-normal opacity-70 tracking-[0.04em]">Total Belanja</span>
          </div>
          <div className="text-center">
            <span className="font-serif text-[1.5rem] font-bold block pb-1">3</span>
            <span className="text-[0.7rem] font-normal opacity-70 tracking-[0.04em]">Kota Terjangkau</span>
          </div>
        </div>
      </div>

      {/* PROFILE INFO */}
      <div className="bg-cream rounded-[24px] p-8 mb-7">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-serif text-[1.2rem] font-bold text-text-dark">Informasi Pribadi</h3>
          {!isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="group flex items-center gap-2 text-[0.85rem] font-semibold text-brown hover:text-brown-mid transition-colors bg-brown/10 px-4 py-2 rounded-full hover:bg-brown/15"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 transition-transform group-hover:scale-110">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              Edit Profil
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Nama Lengkap</span>
            {isEditing ? (
              <input 
                type="text" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                className="text-[0.92rem] font-medium text-text-dark bg-white border border-brown/30 outline-none px-4 py-3 rounded-xl focus:border-brown focus:ring-1 focus:ring-brown transition-all" 
              />
            ) : (
              <span className="text-[0.92rem] font-medium text-text-dark bg-warm-white px-4 py-3 rounded-xl">{profile.name}</span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <span className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Email (Tidak bisa diubah)</span>
            {isEditing ? (
              <input 
                type="email" 
                value={profile.email} 
                disabled 
                className="text-[0.92rem] font-medium text-text-light bg-warm-white border border-transparent outline-none px-4 py-3 rounded-xl cursor-not-allowed opacity-70" 
              />
            ) : (
              <span className="text-[0.92rem] font-medium text-text-dark bg-warm-white px-4 py-3 rounded-xl">{profile.email}</span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <span className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Nomor Telepon</span>
            {isEditing ? (
              <input 
                type="tel" 
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})} 
                placeholder="Contoh: 08123456789"
                className="text-[0.92rem] font-medium text-text-dark bg-white border border-brown/30 outline-none px-4 py-3 rounded-xl focus:border-brown focus:ring-1 focus:ring-brown transition-all" 
              />
            ) : (
              <span className="text-[0.92rem] font-medium text-text-dark bg-warm-white px-4 py-3 rounded-xl">{profile.phone || "Belum ada nomor telepon"}</span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <span className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Tanggal Lahir</span>
            {isEditing ? (
              <input 
                type="date" 
                value={formData.birthDate} 
                onChange={e => setFormData({...formData, birthDate: e.target.value})} 
                className="text-[0.92rem] font-medium text-text-dark bg-white border border-brown/30 outline-none px-4 py-3 rounded-xl focus:border-brown focus:ring-1 focus:ring-brown transition-all" 
              />
            ) : (
              <span className="text-[0.92rem] font-medium text-text-dark bg-warm-white px-4 py-3 rounded-xl">{profile.birthDate || "Belum diatur"}</span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <span className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-text-light">Alamat Utama</span>
            {isEditing ? (
              <textarea 
                rows={2}
                value={formData.address} 
                placeholder="Masukkan alamat pengiriman..."
                onChange={e => setFormData({...formData, address: e.target.value})} 
                className="text-[0.92rem] font-medium text-text-dark bg-white border border-brown/30 outline-none px-4 py-3 rounded-xl focus:border-brown focus:ring-1 focus:ring-brown transition-all resize-y" 
              />
            ) : (
              <span className="text-[0.92rem] font-medium text-text-dark bg-warm-white px-4 py-3 rounded-xl whitespace-pre-wrap">{profile.address || "Belum ada alamat tersimpan"}</span>
            )}
          </div>
          
          {isEditing && (
            <div className="flex items-center gap-3 mt-4 md:col-span-2">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="bg-brown text-cream px-6 py-2.5 rounded-full text-[0.82rem] font-semibold tracking-[0.03em] hover:bg-brown-mid transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSaving ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
              <button 
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: profile.name,
                    phone: profile.phone,
                    birthDate: profile.birthDate,
                    address: profile.address
                  });
                }}
                disabled={isSaving}
                className="bg-transparent text-text-mid px-6 py-2.5 rounded-full text-[0.82rem] font-semibold tracking-[0.03em] hover:bg-cream-dark transition-all"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>

    </AccountLayout>
  );
}
