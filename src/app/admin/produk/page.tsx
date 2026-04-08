"use client";

import React, { useState, useEffect } from "react";

export default function AdminProdukPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    price: "",
    image: "",
    description: "",
    categoryId: "",
    creator: "",
    isBestseller: false,
    makerQuote: "",
    makerImage: "",
    technicalSpecs: "",
    allImages: "", // Gabungan image utama dan gallery (\n)
    variantGroups: [] as {title: string, options: string}[],
    benefits: "",
    shareText: "",
    socialPlatforms: ["facebook", "twitter", "whatsapp"],
    weight: "",
    length: "",
    width: "",
    height: "",
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
      
      // Fetch categories from the NEW API
      const catRes = await fetch("/api/kategori");
      if (catRes.ok) {
        setCategories(await catRes.json());
      }
    } catch(e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openAddModal = () => {
    setFormData({ 
      id: "", 
      name: "", 
      price: "", 
      image: "", 
      description: "", 
      categoryId: "", 
      creator: "", 
      isBestseller: false, 
      makerQuote: "", 
      makerImage: "", 
      technicalSpecs: "", 
      allImages: "", 
      variantGroups: [], 
      benefits: "", 
      shareText: "", 
      socialPlatforms: ["facebook", "twitter", "whatsapp"],
      weight: "",
      length: "",
      width: "",
      height: "",
    });
    setIsEditing(false);
    setShowModal(true);
  };

  const openEditModal = (p: any) => {
    setFormData({
      id: p.id,
      name: p.name,
      price: p.price.toString(),
      image: p.image || p.imageUrl,
      description: p.description,
      categoryId: p.categoryId || "",
      creator: p.creator,
      isBestseller: p.isBestseller,
      makerQuote: p.makerQuote || "",
      makerImage: p.makerImage || "",
      technicalSpecs: p.technicalSpecs || "",
      allImages: [p.image, ...(p.gallery || [])].filter(Boolean).join("\n"),
      variantGroups: p.variantGroups ? p.variantGroups.map((vg: any) => ({ title: vg.title, options: vg.options.join(", ") })) : [],
      benefits: p.benefits ? p.benefits.join("\n") : "",
      shareText: p.shareText || "",
      socialPlatforms: p.socialPlatforms || ["facebook", "twitter", "whatsapp"],
      weight: p.weight?.toString() || "",
      length: p.dimensions?.length?.toString() || "",
      width: p.dimensions?.width?.toString() || "",
      height: p.dimensions?.height?.toString() || "",
    });
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if(!confirm("Yakin ingin menghapus produk ini?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  const handleUploadClick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const uData = new FormData();
    uData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: uData,
      });
      const json = await res.json();
      if (json.url) {
        setFormData(prev => ({
          ...prev,
          allImages: prev.allImages ? `${prev.allImages}\n${json.url}` : json.url
        }));
      }
    } catch (err) {
      alert("Gagal mengupload file.");
    }
    setIsUploading(false);
  };

  const addVariantGroup = () => {
    setFormData(prev => ({
      ...prev,
      variantGroups: [...prev.variantGroups, { title: "", options: "" }]
    }));
  };

  const updateVariantGroup = (index: number, field: string, value: string) => {
    const newGroups = [...formData.variantGroups];
    newGroups[index] = { ...newGroups[index], [field]: value };
    setFormData({ ...formData, variantGroups: newGroups });
  };

  const removeVariantGroup = (index: number) => {
    const newGroups = [...formData.variantGroups];
    newGroups.splice(index, 1);
    setFormData({ ...formData, variantGroups: newGroups });
  };

  const toggleSocial = (platform: string) => {
    const socials = [...formData.socialPlatforms];
    if (socials.includes(platform)) {
      setFormData({ ...formData, socialPlatforms: socials.filter(s => s !== platform) });
    } else {
      socials.push(platform);
      setFormData({ ...formData, socialPlatforms: socials });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Parse the lists
    const imageLines = formData.allImages.split("\n").map(s => s.trim()).filter(Boolean);
    const mainImage = imageLines.length > 0 ? imageLines[0] : "";
    const galleryImages = imageLines.slice(1);

    const parsedData = {
      ...formData,
      image: mainImage,
      gallery: galleryImages,
      variantGroups: formData.variantGroups.map((vg) => ({
        title: vg.title,
        options: vg.options.split(",").map(s => s.trim()).filter(Boolean)
      })),
      benefits: formData.benefits.split("\n").map(s => s.trim()).filter(Boolean),
      weight: formData.weight ? Number(formData.weight) : null,
      dimensions: {
        length: formData.length ? Number(formData.length) : 0,
        width: formData.width ? Number(formData.width) : 0,
        height: formData.height ? Number(formData.height) : 0,
      },
    };

    if(isEditing) {
      await fetch(`/api/products/${formData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedData),
      });
    } else {
      await fetch(`/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedData),
      });
    }
    setShowModal(false);
    fetchProducts();
  };

  return (
    <div className="bg-white rounded-2xl p-7 border border-[#5C3D2E]/10 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Katalog Karya</h1>
          <p className="text-[0.9rem] text-[#9E8070] mt-1">Kelola data produk dan inventaris dengan mudah.</p>
        </div>
        <button onClick={openAddModal} className="bg-[#5C3D2E] text-white px-5 py-2.5 rounded-lg text-[0.85rem] font-bold transition-transform hover:-translate-y-0.5">
          + Tambah Produk
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Foto</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Nama Produk</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Kategori</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Harga</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Bestseller</th>
              <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (<tr><td colSpan={6} className="py-8 text-center text-[#9E8070]">Loading...</td></tr>) : null}
            {!loading && products.map((p) => (
              <tr key={p.id} className="hover:bg-[#f8f9fa] border-b border-[#5C3D2E]/10 last:border-0">
                <td className="py-4 px-5"><img src={p.imageUrl || p.image} alt={p.name} className="w-12 h-12 object-cover rounded-md" /></td>
                <td className="py-4 px-5 font-semibold text-[#2C1F14]">{p.name}</td>
                <td className="py-4 px-5 text-[#5C4033]">
                   {p.category?.name || "Tanpa Kategori"}
                </td>
                <td className="py-4 px-5 font-medium">Rp {p.price.toLocaleString("id-ID")}</td>
                <td className="py-4 px-5">{p.isBestseller ? "🌟 Ya" : "-"}</td>
                <td className="py-4 px-5 flex gap-3">
                  <button onClick={() => openEditModal(p)} className="text-[#3498db] text-sm font-semibold">Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="text-[#e74c3c] text-sm font-semibold">Hapus</button>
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
              <h2 className="font-serif text-[1.4rem] font-bold text-[#2C1F14]">{isEditing ? "Edit Produk" : "Tambah Produk"}</h2>
              <button onClick={() => setShowModal(false)} className="text-[#9E8070] text-2xl leading-none">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Nama Produk</label>
                  <input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Contoh: Tas Rajut" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Harga (Rp)</label>
                  <input type="number" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="150000" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Kategori</label>
                  <select 
                    required 
                    value={formData.categoryId} 
                    onChange={(e) => setFormData({...formData, categoryId: e.target.value})} 
                    className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]"
                  >
                    <option value="" disabled>-- Pilih Kategori --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Pembuat (Mitra)</label>
                  <input required value={formData.creator} onChange={(e) => setFormData({...formData, creator: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Nama mitra..." />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Berat (gram)</label>
                  <input type="number" value={formData.weight} onChange={(e) => setFormData({...formData, weight: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="500" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Panjang (cm)</label>
                  <input type="number" value={formData.length} onChange={(e) => setFormData({...formData, length: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="0" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Lebar (cm)</label>
                  <input type="number" value={formData.width} onChange={(e) => setFormData({...formData, width: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="0" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Tinggi (cm)</label>
                  <input type="number" value={formData.height} onChange={(e) => setFormData({...formData, height: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="0" />
                </div>
              </div>

              <div className="flex flex-col gap-2 bg-[#fdfbf9] p-4 rounded-xl border border-[#EDE5D8]">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-semibold text-[#5C4033]">Daftar Gambar Produk (1 Gambar Per Baris)</label>
                  <div className="relative">
                    <input type="file" accept="image/*" onChange={handleUploadClick} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" />
                    <button type="button" className="text-sm font-semibold bg-[#EDE5D8] text-[#5C4033] px-3 py-1.5 rounded disabled:opacity-50" disabled={isUploading}>
                      {isUploading ? "Mengunggah..." : "+ Upload File"}
                    </button>
                  </div>
                </div>
                <p className="text-[0.8rem] text-[#9E8070] mb-2 leading-relaxed">
                  Semua gambar dijadikan satu. Gambar paling atas otomatis menjadi <strong>Gambar Utama</strong> (Thumbnail), dan sisanya menjadi <strong>Galeri</strong> tambahan. Bisa ketik URL gambar dan/atau gunakan tombol upload di atas.
                </p>
                <textarea required rows={4} value={formData.allImages} onChange={(e) => setFormData({...formData, allImages: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="https://...\nhttps://..."></textarea>
              </div>

              <div className="flex flex-col gap-3 py-2 border-y border-[#EDE5D8]">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-semibold text-[#5C4033]">Grup Variasi Produk</label>
                  <button type="button" onClick={addVariantGroup} className="text-sm font-semibold text-[#3498db]">
                    + Tambah Variasi
                  </button>
                </div>
                {formData.variantGroups.length === 0 && (
                   <p className="text-[0.85rem] text-[#9E8070] italic">Tidak ada variasi. Klik tambah untuk menambah Warna/Ukuran/Dll.</p>
                )}
                {formData.variantGroups.map((vg, idx) => (
                   <div key={idx} className="flex items-start gap-3 bg-[#f8f9fa] p-3 rounded border border-[#EDE5D8]">
                     <div className="flex-1 flex flex-col gap-2">
                       <input value={vg.title} onChange={(e) => updateVariantGroup(idx, "title", e.target.value)} className="border border-[#EDE5D8] rounded p-2 text-sm outline-none focus:border-[#8B6347]" placeholder="Judul Variasi (Misal: Ukuran)" />
                       <input value={vg.options} onChange={(e) => updateVariantGroup(idx, "options", e.target.value)} className="border border-[#EDE5D8] rounded p-2 text-sm outline-none focus:border-[#8B6347]" placeholder="Opsi (Pisahkan dg koma: S, M, L)" />
                     </div>
                     <button type="button" onClick={() => removeVariantGroup(idx)} className="text-[#e74c3c] text-lg font-bold leading-none p-2 hover:bg-[#ffebee] rounded">&times;</button>
                   </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#5C4033]">Keunggulan Produk Singkat (Pisahkan dg Enter)</label>
                <textarea rows={3} value={formData.benefits} onChange={(e) => setFormData({...formData, benefits: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="100% Buatan Tangan\nMaterial Premium"></textarea>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#5C4033]">Bagikan Tautan Produk</label>
                <input value={formData.shareText} onChange={(e) => setFormData({...formData, shareText: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Teks Bagikan (Misal: Check this out!)..." />
                
                <div className="flex gap-4 mt-2">
                  <span className="text-[0.85rem] font-semibold text-[#9E8070]">Terapkan Ikon:</span>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-[#2C1F14]">
                    <input type="checkbox" checked={formData.socialPlatforms.includes("whatsapp")} onChange={() => toggleSocial("whatsapp")} className="accent-[#5C3D2E]" /> WhatsApp
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-[#2C1F14]">
                    <input type="checkbox" checked={formData.socialPlatforms.includes("facebook")} onChange={() => toggleSocial("facebook")} className="accent-[#5C3D2E]" /> Facebook
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-[#2C1F14]">
                    <input type="checkbox" checked={formData.socialPlatforms.includes("twitter")} onChange={() => toggleSocial("twitter")} className="accent-[#5C3D2E]" /> Twitter
                  </label>
                </div>
                <p className="text-[0.75rem] text-[#9E8070] italic">Ikon standar "Copy Link" akan otomatis terpasang bersama ikon yang dicentang di atas.</p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#5C4033]">Deskripsi Lengkap</label>
                <textarea required rows={4} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Ceritakan tentang produk ini..."></textarea>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#5C4033]">Spesifikasi & Detail Teknis</label>
                <textarea rows={4} value={formData.technicalSpecs} onChange={(e) => setFormData({...formData, technicalSpecs: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Material, dimensi, cara perawatan..."></textarea>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">Kutipan Pembuat</label>
                  <input value={formData.makerQuote} onChange={(e) => setFormData({...formData, makerQuote: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="Setiap helai yang saya rajut..." />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#5C4033]">URL Gambar Profil Pembuat</label>
                  <input value={formData.makerImage} onChange={(e) => setFormData({...formData, makerImage: e.target.value})} className="border border-[#EDE5D8] bg-[#f8f9fa] rounded-lg p-3 text-sm outline-none focus:border-[#8B6347]" placeholder="https://..." />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input type="checkbox" id="isBestseller" checked={formData.isBestseller} onChange={(e) => setFormData({...formData, isBestseller: e.target.checked})} className="w-5 h-5 accent-[#6B7B5E]" />
                <label htmlFor="isBestseller" className="text-sm font-semibold text-[#5C4033] cursor-pointer">Jadikan sebagai Bestseller</label>
              </div>

              <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-[#EDE5D8]">
                <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 text-sm font-bold text-[#9E8070] hover:text-[#2C1F14]">Batal</button>
                <button type="submit" className="px-5 py-2.5 bg-[#5C3D2E] text-white rounded-lg text-sm font-bold shadow-md hover:bg-[#432A1F]">{isEditing ? "Simpan Perubahan" : "Simpan Produk Baru"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
