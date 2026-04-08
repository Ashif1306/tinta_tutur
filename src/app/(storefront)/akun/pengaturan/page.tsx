"use client";

import AccountLayout from "@/components/account/AccountLayout";
import { useSession } from "next-auth/react";
import { useState, useRef, useEffect } from "react";

export default function AkunPengaturanPage() {
  const { data: session, update } = useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    if (session?.user?.image) {
      setProfileImage(session.user.image);
    }
  }, [session]);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Basic validation
    if (!file.type.startsWith("image/")) {
      alert("Tahap pilih file gambar saja (JPG, PNG, dll).");
      return;
    }
    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      alert("Ukuran file terlalu besar. Maksimal 2MB.");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // 1. Upload to server
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();

      if (uploadData.url) {
        // 2. Update user profile in DB
        const updateRes = await fetch("/api/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: uploadData.url }),
        });
        const updateData = await updateRes.json();

        if (updateData.success) {
          setProfileImage(uploadData.url);
          // 3. Update session to reflect in sidebar
          await update({
            ...session,
            user: { ...session?.user, image: uploadData.url }
          });
          alert("Foto profil berhasil diperbarui!");
        } else {
          alert("Gagal memperbarui profil di database.");
        }
      } else {
        alert("Gagal mengunggah gambar.");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Terjadi kesalahan saat mengunggah foto.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AccountLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-text-dark">
            Pengaturan Akun
          </h1>
          <p className="text-[0.87rem] text-text-light font-light mt-1">
            Kelola foto profil dan preferensi notifikasi Anda.
          </p>
        </div>
      </div>

      {/* Profil Picture Section */}
      <div className="bg-cream rounded-[24px] p-8 md:p-10 mb-6 max-w-2xl shadow-sm border border-cream-dark/50">
        <h3 className="font-serif text-[1.2rem] font-bold text-text-dark mb-6">Foto Profil</h3>
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <div className="relative group">
            <div className={`w-32 h-32 rounded-full overflow-hidden border-4 border-brown shadow-md ${isUploading ? "opacity-50" : ""}`}>
              <img 
                src={profileImage || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop"} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
              {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-brown/30 border-t-brown rounded-full animate-spin"></div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col items-center sm:items-start gap-4">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange}
            />
            <button 
              onClick={handleImageClick}
              disabled={isUploading}
              className="bg-brown text-cream px-6 py-2.5 rounded-full text-[0.82rem] font-semibold tracking-[0.03em] hover:bg-brown-mid transition-all shadow-sm hover:shadow-md disabled:opacity-70"
            >
              {isUploading ? "Mengunggah..." : "Ubah Foto Profil"}
            </button>
            <p className="text-[0.75rem] text-text-light max-w-[240px] text-center sm:text-left leading-relaxed">
              Disarankan foto persegi dengan ukuran minimal 400x400px. Maksimal 2MB.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-cream rounded-[24px] p-8 md:p-10 mt-6 max-w-2xl border border-cream-dark/50">
        <h3 className="font-serif text-[1.2rem] font-bold text-text-dark mb-6">Preferensi Komunikasi</h3>
        
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <input type="checkbox" id="promo" className="w-4 h-4 accent-brown" defaultChecked />
            </div>
            <div>
              <label htmlFor="promo" className="font-semibold text-[0.9rem] text-text-dark cursor-pointer block mb-1">Promo & Diskon Eksklusif</label>
              <p className="text-[0.8rem] text-text-light font-light">Info mengenai penawaran spesial, diskon, dan voucher khusus untuk pendukung setia.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <input type="checkbox" id="kabar" className="w-4 h-4 accent-brown" defaultChecked />
            </div>
            <div>
              <label htmlFor="kabar" className="font-semibold text-[0.9rem] text-text-dark cursor-pointer block mb-1">Kabar Komunitas Pengrajin</label>
              <p className="text-[0.8rem] text-text-light font-light">Newsletter bulanan berisi perkembangan karya dan cerita inspiratif dari ekosistem Tinta Tutur.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="mt-1">
              <input type="checkbox" id="status" className="w-4 h-4 accent-brown" defaultChecked />
            </div>
            <div>
              <label htmlFor="status" className="font-semibold text-[0.9rem] text-text-dark cursor-pointer block mb-1">Status Pesanan via Email</label>
              <p className="text-[0.8rem] text-text-light font-light">Terima pembaruan otomatis terkait pengiriman dan status pembelian Anda.</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-cream-dark mt-8">
          <button type="button" className="inline-flex items-center justify-center gap-2 bg-brown text-cream px-6 py-2.5 rounded-full text-[0.82rem] font-semibold tracking-[0.03em] hover:bg-brown-mid transition-all">
            Simpan Pengaturan
          </button>
        </div>
      </div>

    </AccountLayout>
  );
}
