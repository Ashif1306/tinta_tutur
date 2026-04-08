"use client";

import React, { useState, useEffect } from "react";

export default function AdminCeritaPage() {
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    author: "",
    excerpt: "",
    content: "",
    image: "",
    date: "",
    category: "",
  });

  const fetchStories = async () => {
    setLoading(true);
    const res = await fetch("/api/stories");
    const data = await res.json();
    setStories(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchStories();
  }, []);

  const openAddModal = () => {
    setFormData({ id: "", title: "", author: "", excerpt: "", content: "", image: "", date: new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'}), category: "Inspirasi" });
    setIsEditing(false);
    setShowModal(true);
  };

  const openEditModal = (s: any) => {
    setFormData({
      id: s.id,
      title: s.title,
      author: s.author,
      excerpt: s.excerpt,
      content: s.content,
      image: s.image,
      date: s.date,
      category: s.category,
    });
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if(!confirm("Yakin ingin menghapus cerita ini?")) return;
    await fetch(`/api/stories/${id}`, { method: "DELETE" });
    fetchStories();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(isEditing) {
      await fetch(`/api/stories/${formData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } else {
      await fetch(`/api/stories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }
    setShowModal(false);
    fetchStories();
  };

  return (
    <div className="bg-white rounded-2xl p-7 border border-[#5C3D2E]/10 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Kurasi Cerita</h1>
          <p className="text-[0.9rem] text-[#9E8070] mt-1">Kelola artikel inspiratif kehidupan mitra tunagrahita.</p>
        </div>
        <button onClick={openAddModal} className="bg-[#6B7B5E] text-white px-5 py-2.5 rounded-lg text-[0.85rem] font-bold transition-transform hover:-translate-y-0.5">
          + Tulis Cerita
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Visual</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Judul Cerita</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Penulis</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Kategori</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Tanggal</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (<tr><td colSpan={6} className="py-8 text-center text-[#9E8070]">Loading...</td></tr>) : null}
            {!loading && stories.map((s) => (
              <tr key={s.id} className="hover:bg-[#f8f9fa] border-b border-[#5C3D2E]/10 last:border-0">
                <td className="py-4 px-5"><img src={s.image} alt={s.title} className="w-16 h-10 object-cover rounded-md" /></td>
                <td className="py-4 px-5 font-semibold text-[#2C1F14]">{s.title}</td>
                <td className="py-4 px-5 text-[#5C4033]">{s.author}</td>
                <td className="py-4 px-5 text-sm"><span className="bg-[#EDE5D8] text-[#5C3D2E] px-2 py-1 rounded">{s.category}</span></td>
                <td className="py-4 px-5 text-sm">{s.date}</td>
                <td className="py-4 px-5 flex gap-3">
                  <button onClick={() => openEditModal(s)} className="text-[#3498db] text-sm font-semibold">Edit</button>
                  <button onClick={() => handleDelete(s.id)} className="text-[#e74c3c] text-sm font-semibold">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[200] bg-black/40 flex items-center justify-center backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="px-8 py-5 border-b border-[#5C3D2E]/10 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="font-serif text-[1.4rem] font-bold text-[#2C1F14]">{isEditing ? "Edit Cerita" : "Tulis Cerita Baru"}</h2>
              <button onClick={() => setShowModal(false)} className="text-[#9E8070] text-2xl leading-none">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#5C4033]">Judul Cerita</label>
                <input required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Contoh: Merangkai Asa lewat Warna..." />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Penulis</label>
                  <input required value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Tim Editor Tinta Tutur" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Kategori</label>
                  <input required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Inspirasi, Liputan..." />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Bulan & Tahun Rilis</label>
                  <input required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="12 Oktober 2026" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">URL Gambar Header</label>
                  <input required value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="https://..." />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#5C4033]">Kutipan Singkat (Excerpt)</label>
                <textarea required rows={2} value={formData.excerpt} onChange={(e) => setFormData({...formData, excerpt: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Kalimat singkat pancingan..."></textarea>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#5C4033]">Isi Cerita (Full Content)</label>
                <textarea required rows={6} value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Isi artikel secara mendalam..."></textarea>
              </div>

              <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-[#EDE5D8]">
                <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 text-sm font-bold text-[#9E8070] hover:text-[#2C1F14]">Batal</button>
                <button type="submit" className="px-5 py-2.5 bg-[#6B7B5E] text-white rounded-lg text-sm font-bold shadow-md hover:bg-[#526046]">{isEditing ? "Simpan Perubahan" : "Terbitkan Cerita"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
