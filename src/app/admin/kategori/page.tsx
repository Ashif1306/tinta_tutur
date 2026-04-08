"use client";

import React, { useState, useEffect } from "react";
import { formatPrice } from "@/data/products";
import { prisma } from "@/lib/prisma";

export default function KategoriAdminPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/kategori");
      if (res.ok) {
        setCategories(await res.json());
      }
    } catch(e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openAddModal = () => {
    setModalMode("add");
    setFormName("");
    setFormDescription("");
    setFormImageUrl("");
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const openEditModal = () => {
    if (!activeCategory) return;
    setModalMode("edit");
    setFormName(activeCategory.name);
    setFormDescription(activeCategory.description || "");
    setFormImageUrl(activeCategory.imageUrl);
    setSelectedFile(null);
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) return alert("Mohon lengkapi nama kategori.");
    
    setIsSubmitting(true);
    try {
      let finalImageUrl = formImageUrl;

      // Handle file upload if a file is selected
      if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          finalImageUrl = uploadData.url;
        } else {
          alert("Gagal mengunggah gambar.");
          setIsSubmitting(false);
          return;
        }
      }

      const method = modalMode === "add" ? "POST" : "PUT";
      const body = modalMode === "add" 
        ? { name: formName, description: formDescription, imageUrl: finalImageUrl }
        : { id: activeCategory.id, name: formName, description: formDescription, imageUrl: finalImageUrl };

      const res = await fetch("/api/kategori", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setIsModalOpen(false);
        setActiveCategory(null);
        fetchCategories();
      } else {
        const errorData = await res.json();
        alert("Gagal: " + (errorData.error || "Terjadi kesalahan."));
      }
    } catch (e) {
      alert("Koneksi gagal.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!activeCategory || !confirm("Apakah Anda yakin ingin menghapus kategori ini?")) return;
    
    try {
      const res = await fetch(`/api/kategori?id=${activeCategory.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        alert("Gagal: " + (data.error || "Gagal menghapus."));
        return;
      }
      setActiveCategory(null);
      fetchCategories(); 
    } catch(e) {
      alert("Gagal menghapus.");
    }
  };

  const filteredProducts = activeCategory?.products || [];

  return (
    <div className="relative min-h-[calc(100vh-160px)]">
      
      {/* ─── HEADER ─── */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Manajemen Kategori</h1>
          <p className="text-[0.9rem] text-[#9E8070] mt-1">Pilih kategori untuk meninjau produk yang ada di dalamnya.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-[#6B7B5E] text-white px-5 py-2.5 rounded-lg text-[0.85rem] font-semibold flex items-center gap-2 hover:bg-[#58664d] transition-colors shadow-sm"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Kategori Baru
        </button>
      </div>

      {/* ─── GRID KARTU KATEGORI ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => setActiveCategory(cat)}
            className="group relative h-[320px] rounded-[18px] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <img
              src={cat.imageUrl}
              alt={cat.name}
              className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                activeCategory?.id === cat.id ? 'scale-[1.06] brightness-50' : 'brightness-[0.8]'
              }`}
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,31,20,0.85)] via-[rgba(44,31,20,0.2)] to-transparent" />
            
            {/* Content Bottom */}
            <div className="absolute bottom-0 left-0 w-full p-6 transform transition-transform duration-300 group-hover:-translate-y-2">
              <div className="flex items-center justify-between mb-2">
                <span className="font-serif text-[1.5rem] font-bold text-white tracking-wide">
                  {cat.name}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-white"><path d="m9 18 6-6-6-6"/></svg>
                </div>
              </div>
              <span className="text-[0.8rem] font-medium text-[#EDE5D8] px-3 py-1 rounded-full bg-[rgba(92,61,46,0.5)] backdrop-blur-sm border border-white/10">
                {(cat._count?.products || 0)} produk
              </span>
            </div>
            
            {/* Active Indicator Ring */}
            {activeCategory?.id === cat.id && (
              <div className="absolute inset-0 border-4 border-[#6B7B5E] rounded-[18px] z-10 pointer-events-none" />
            )}
          </div>
        ))}
      </div>

      {/* ─── SLIDE-OVER DRAWER (LACI KANAN) ─── */}
      {/* Backdrop */}
      {activeCategory && (
        <div 
          className="fixed inset-0 bg-[rgba(44,31,20,0.3)] backdrop-blur-[2px] z-[120] transition-opacity animate-in fade-in duration-300"
          onClick={() => setActiveCategory(null)}
        />
      )}

      {/* Drawer Panel */}
      <div 
        className={`fixed top-0 right-0 h-screen w-full max-w-[500px] bg-white z-[130] shadow-[-10px_0_30px_rgba(0,0,0,0.1)] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          activeCategory ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {activeCategory && (
          <>
            {/* Drawer Header with Parallax Hero Image */}
            <div className="relative h-[220px] shrink-0">
              <img 
                src={activeCategory.imageUrl} 
                className="w-full h-full object-cover brightness-[0.6]" 
                alt={activeCategory.name} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,31,20,0.9)] to-transparent" />
              
              <button 
                onClick={() => setActiveCategory(null)}
                className="absolute top-6 left-6 w-9 h-9 rounded-full bg-black/30 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/50 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><path d="m15 18-6-6 6-6"/></svg>
              </button>

              <div className="absolute bottom-6 left-8 right-8">
                <span className="text-[0.7rem] font-bold tracking-[0.2em] text-[#EDE5D8] uppercase mb-1 block">Kategori Terpilih</span>
                <div className="flex items-end justify-between">
                  <h2 className="font-serif text-[2.2rem] font-bold text-white leading-none">{activeCategory.name}</h2>
                  <span className="text-[0.85rem] font-medium text-white/80 bg-white/20 backdrop-blur px-3 py-1 rounded-full">
                    {filteredProducts.length} Produk
                  </span>
                </div>
              </div>
            </div>

            {/* List of Products area */}
            <div className="flex-1 overflow-y-auto p-8 bg-[#f8f9fa]">
              <div className="mb-8">
                <h3 className="text-[1.1rem] font-bold text-[#2C1F14] mb-2 uppercase tracking-tight">Visi & Deskripsi</h3>
                <p className="text-[0.95rem] text-[#5C3D2E] leading-relaxed italic">
                  {activeCategory.description || "Belum ada deskripsi untuk kategori ini."}
                </p>
              </div>

              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[1.1rem] font-bold text-[#2C1F14]">Daftar Karya</h3>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {filteredProducts.map((product: any) => (
                    <div key={product.id} className="bg-white rounded-[14px] p-4 border border-[#5C3D2E]/10 flex gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="w-[80px] h-[80px] rounded-[10px] overflow-hidden shrink-0 border border-warm-white">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex flex-col justify-center flex-1">
                        <span className="text-[0.7rem] font-bold text-[#9E8070] uppercase tracking-wider mb-1">{product.creator}</span>
                        <h4 className="font-semibold text-[#2C1F14] text-[0.95rem] leading-tight mb-2 line-clamp-1">{product.name}</h4>
                        <div className="flex items-center justify-between mt-auto">
                          <span className="font-serif font-bold text-[#1A1A1A] text-[0.9rem]">{formatPrice(product.price)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <span className="font-bold text-[#2C1F14] text-[1.1rem]">Belum ada produk</span>
                </div>
              )}
            </div>
            
            {/* Drawer Footer Actions */}
            <div className="p-5 border-t border-[#5C3D2E]/10 bg-white flex justify-end gap-3 shrink-0">
               <button onClick={handleDelete} className="px-5 py-2.5 rounded-lg text-[0.85rem] font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors">
                 Hapus Kategori
               </button>
               <button 
                 onClick={openEditModal}
                 className="px-6 py-2.5 rounded-lg text-[0.85rem] font-semibold text-white bg-[#2C1F14] hover:bg-black transition-colors"
                >
                 Edit Kategori
               </button>
            </div>
          </>
        )}
      </div>

      {/* ─── MODAL ADD/EDIT ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-[rgba(44,31,20,0.6)] backdrop-blur-md animate-in fade-in duration-300" 
            onClick={() => setIsModalOpen(false)}
          />
          
          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-md rounded-[24px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <h2 className="font-serif text-[1.5rem] font-bold text-[#2C1F14] mb-1">
                {modalMode === "add" ? "Tambah Kategori Baru" : "Edit Kategori"}
              </h2>
              <p className="text-[0.85rem] text-[#9E8070] mb-8">
                Lengkapi identitas klaster karya Tinta Tutur.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[0.8rem] font-bold text-[#5C4033] mb-2 uppercase tracking-wider">Nama Kategori</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Tekstil"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full border border-[#5C3D2E]/20 rounded-xl px-4 py-3 text-[0.9rem] outline-none focus:ring-2 focus:ring-[#5C3D2E]/20 transition-all font-medium" 
                  />
                </div>

                <div>
                  <label className="block text-[0.8rem] font-bold text-[#5C4033] mb-2 uppercase tracking-wider">Deskripsi Kategori</label>
                  <textarea 
                    placeholder="Jelaskan filosofi kategori ini..."
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    rows={4}
                    className="w-full border border-[#5C3D2E]/20 rounded-xl px-4 py-3 text-[0.9rem] outline-none focus:ring-2 focus:ring-[#5C3D2E]/20 transition-all font-medium resize-none text-[#5C3D2E]" 
                  />
                </div>

                <div>
                  <label className="block text-[0.8rem] font-bold text-[#5C4033] mb-2 uppercase tracking-wider">Gambar Sampul</label>
                  <div className="flex flex-col gap-3">
                    {/* File Upload Option */}
                    <div className="flex items-center gap-3">
                      <label className="flex-1 cursor-pointer bg-[#F5F0E8] border-2 border-dashed border-[#5C3D2E]/30 rounded-xl p-4 text-center hover:bg-[#EDE5D8] transition-colors">
                        <input 
                          type="file" 
                          className="hidden" 
                          accept="image/*"
                          onChange={handleFileChange}
                        />
                        <span className="text-[0.8rem] text-[#5C3D2E] font-bold">
                          {selectedFile ? `✓ ${selectedFile.name}` : "Unggah Gambar Lokal"}
                        </span>
                      </label>
                    </div>

                    <div className="relative py-2 flex items-center justify-center">
                      <div className="w-full h-px bg-[#5C3D2E]/10"></div>
                      <span className="absolute px-3 bg-white text-[0.7rem] text-[#9E8070] font-bold">ATAU</span>
                    </div>

                    {/* URL Option */}
                    <input 
                      type="text" 
                      placeholder="Gunakan URL Gambar (https://...)"
                      value={formImageUrl}
                      onChange={(e) => {
                        setFormImageUrl(e.target.value);
                        setSelectedFile(null); // Clear file if URL is typed
                      }}
                      className="w-full border border-[#5C3D2E]/20 rounded-xl px-4 py-3 text-[0.9rem] outline-none focus:ring-2 focus:ring-[#5C3D2E]/20 transition-all font-medium" 
                    />
                  </div>
                </div>

                {/* Preview */}
                {(formImageUrl || selectedFile) && (
                  <div className="w-full h-[140px] rounded-xl overflow-hidden border border-[#5C3D2E]/10">
                    <img 
                      src={selectedFile ? URL.createObjectURL(selectedFile) : formImageUrl} 
                      className="w-full h-full object-cover" 
                      alt="Preview" 
                      onError={(e) => (e.currentTarget.src = "https://placehold.co/600x400?text=Format+Gambar+Tidak+Valid")}
                    />
                  </div>
                )}

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 px-4 border border-[#5C3D2E]/20 text-[#5C3D2E] rounded-xl text-[0.9rem] font-bold hover:bg-[#F5F0E8] transition-colors"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 px-4 bg-[#6B7B5E] text-white rounded-xl text-[0.9rem] font-bold hover:bg-[#58664d] transition-all shadow-md active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? "Menyimpan..." : "Simpan Kategori"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
