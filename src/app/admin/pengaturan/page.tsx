"use client";

import React, { useState, useEffect } from 'react';
import ImageCropModal from '@/components/ui/ImageCropModal';
import { useSettings } from '@/contexts/SettingsContext';

type TabType = 'umum' | 'pengiriman' | 'pembayaran' | 'keamanan' | 'tampilan';

export default function PengaturanPage() {
  const [activeTab, setActiveTab] = useState<TabType>('umum');
  const { settings, refreshSettings } = useSettings();
  
  // States for Home Content CMS
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [aboutUs, setAboutUs] = useState<any>({ row1: {}, row2: {} });
  const [featuredStoryId, setFeaturedStoryId] = useState<string | null>(null);
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [showCropModal, setShowCropModal] = useState(false);
  const [tempImage, setTempImage] = useState<string | null>(null);
  
  // States for Site Identity
  const [siteSettings, setSiteSettings] = useState({
    siteName: "Tinta Tutur",
    slogan: "Karya Nusantara yang Bercerita",
    logo: "",
    description: "",
    email: "halo@tintatutur.com",
    phone: "+62 811-2233-4455"
  });
  
  // Local states for UI modes
  const [isEditingUmum, setIsEditingUmum] = useState(false);
  const [isEditingPengiriman, setIsEditingPengiriman] = useState(false);
  const [isEditingTampilan, setIsEditingTampilan] = useState(false);

  const [hasSynced, setHasSynced] = useState(false);

  useEffect(() => {
    if (activeTab === 'tampilan') {
      fetchCmsData();
      fetchStories();
    }
    if (activeTab === 'umum' && settings && !isEditingUmum && !hasSynced) {
      setSiteSettings(settings);
      setHasSynced(true);
    }
  }, [activeTab, settings, isEditingUmum, hasSynced]);

  const getAdminHeaders = (): Record<string, string> => {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user.email) headers["x-admin-email"] = user.email;
      }
    } catch {}
    return headers;
  };

  const handleSaveSettings = async () => {
    setSaveLoading(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: getAdminHeaders(),
        body: JSON.stringify(siteSettings)
      });
      
      if (res.ok) {
        await refreshSettings();
        alert("Pengaturan umum berhasil disimpan!");
        setIsEditingUmum(false);
      } else {
        const errData = await res.json();
        console.error("Save failed:", errData);
        alert(`Gagal menyimpan: ${errData.details || errData.error || 'Terjadi kesalahan'}`);
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Gagal menyimpan pengaturan. Cek koneksi internet.");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setTempImage(reader.result as string);
      setShowCropModal(true);
    };
    reader.readAsDataURL(file);
  };

  const onCropComplete = async (croppedBlob: Blob) => {
    setShowCropModal(false);
    setIsUploadingLogo(true);
    
    const formData = new FormData();
    formData.append("file", new File([croppedBlob], "logo.png", { type: "image/png" }));

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setSiteSettings({ ...siteSettings, logo: data.url });
      }
    } catch (error) {
      alert("Gagal mengupload logo.");
    } finally {
      setIsUploadingLogo(false);
      setTempImage(null);
    }
  };

  const fetchCmsData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/cms");
      if (res.ok) {
        const data = await res.json();
        setHeroSlides(data.hero || []);
        setAboutUs(data.about || { row1: {}, row2: {} });
        setFeaturedStoryId(data.featuredStoryId || null);
      }
    } catch (error) {
      console.error("Failed to fetch CMS data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStories = async () => {
    try {
      const res = await fetch("/api/stories");
      if (res.ok) {
        setStories(await res.json());
      }
    } catch (error) {
      console.error("Failed to fetch stories:", error);
    }
  };

  const handleSaveCms = async () => {
    setSaveLoading(true);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: getAdminHeaders(),
        body: JSON.stringify({
          hero: heroSlides,
          about: aboutUs,
          featuredStoryId
        })
      });
      if (res.ok) {
        alert("Konfigurasi beranda berhasil disimpan!");
      }
    } catch (error) {
      alert("Gagal menyimpan konfigurasi.");
    } finally {
      setSaveLoading(false);
    }
  };

  const addSlide = () => {
    setHeroSlides([...heroSlides, { image: "", title: "", subtitle: "", ctaText: "Jelajahi Produk", ctaLink: "/produk" }]);
  };

  const updateSlide = (index: number, field: string, value: string) => {
    const newSlides = [...heroSlides];
    newSlides[index][field] = value;
    setHeroSlides(newSlides);
  };

  const removeSlide = (index: number) => {
    setHeroSlides(heroSlides.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Pengaturan Sistem</h1>
        <p className="text-[0.9rem] text-[#9E8070] mt-1">Kelola konfigurasi inti platform, informasi, logistik, dan keamanan Tinta Tutur.</p>
      </div>

      {/* Tabs Layout */}
      <div className="flex flex-col gap-6">
        
        {/* Horizontal Nav (Tabs) */}
        <div className="bg-white rounded-xl border border-[#5C3D2E]/10 shadow-sm p-2">
          <ul className="flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
            <li>
              <button 
                onClick={() => setActiveTab('umum')}
                className={`px-5 py-2.5 rounded-lg flex items-center gap-2.5 text-[0.85rem] font-medium transition-all ${activeTab === 'umum' ? 'bg-[#5C3D2E] text-white shadow-md' : 'text-[#5C4033] hover:bg-[#F5F0E8]'}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] opacity-90"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                Pengaturan Umum
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('pengiriman')}
                className={`px-5 py-2.5 rounded-lg flex items-center gap-2.5 text-[0.85rem] font-medium transition-all ${activeTab === 'pengiriman' ? 'bg-[#5C3D2E] text-white shadow-md' : 'text-[#5C4033] hover:bg-[#F5F0E8]'}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] opacity-90"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                Pengiriman & Lokasi
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('pembayaran')}
                className={`px-5 py-2.5 rounded-lg flex items-center gap-2.5 text-[0.85rem] font-medium transition-all ${activeTab === 'pembayaran' ? 'bg-[#5C3D2E] text-white shadow-md' : 'text-[#5C4033] hover:bg-[#F5F0E8]'}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] opacity-90"><rect x="2" y="5" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
                Pembayaran
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('keamanan')}
                className={`px-5 py-2.5 rounded-lg flex items-center gap-2.5 text-[0.85rem] font-medium transition-all ${activeTab === 'keamanan' ? 'bg-[#5C3D2E] text-white shadow-md' : 'text-[#5C4033] hover:bg-[#F5F0E8]'}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] opacity-90"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Keamanan Sistem
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('tampilan')}
                className={`px-5 py-2.5 rounded-lg flex items-center gap-2.5 text-[0.85rem] font-medium transition-all ${activeTab === 'tampilan' ? 'bg-[#5C3D2E] text-white shadow-md' : 'text-[#5C4033] hover:bg-[#F5F0E8]'}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] opacity-90"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                Tampilan Beranda
              </button>
            </li>
          </ul>
        </div>

        {/* Tab Content Area */}
        <div className="flex-1 bg-white rounded-2xl border border-[#5C3D2E]/10 shadow-sm min-h-[500px]">
          
          {/* TAB 1: UMUM */}
          {activeTab === 'umum' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-7 border-b border-[#5C3D2E]/10 flex justify-between items-center bg-white">
                <div>
                  <h2 className="text-[1.2rem] font-bold text-[#2C1F14] mb-1">Identitas Jaringan</h2>
                  <p className="text-[0.85rem] text-[#9E8070]">Perbarui nama, slogan, dan logo merek platform.</p>
                </div>
                {!isEditingUmum && (
                  <button 
                    onClick={() => setIsEditingUmum(true)}
                    className="bg-white border border-[#5C3D2E]/20 text-[#5C3D2E] px-5 py-2.5 rounded-lg text-[0.85rem] font-bold hover:bg-[#F5F0E8] transition-all flex items-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-[16px] h-[16px]"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    Ubah Informasi
                  </button>
                )}
              </div>
              <div className="p-7">
                {loading ? (
                   <div className="py-10 text-center text-[#9E8070]">Memuat identitas...</div>
                ) : (
                <div className="animate-in fade-in zoom-in-95 duration-200">
                  
                  {/* Logo Section */}
                  <div className="mb-8 p-6 bg-[#fcfbf9] rounded-2xl border border-[#5C3D2E]/10 flex flex-col md:flex-row items-center gap-8">
                    <div className="w-48 h-24 rounded-xl border border-[#5C3D2E]/10 flex items-center justify-center p-3 overflow-hidden shrink-0 shadow-sm relative group" style={{ background: 'repeating-conic-gradient(#e8e8e8 0% 25%, white 0% 50%) 50% / 16px 16px' }}>
                      {siteSettings.logo ? (
                        <img src={siteSettings.logo} alt="Logo Preview" className="max-w-full max-h-full object-contain" />
                      ) : (
                        <div className="text-center">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-[#9E8070] mx-auto mb-1"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                          <span className="text-[0.65rem] text-[#9E8070] font-medium">Belum Ada Logo</span>
                        </div>
                      )}
                      
                      {isEditingUmum && (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <input type="file" accept="image/*" onChange={handleLogoUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                           <span className="text-white text-[0.7rem] font-bold bg-[#5C3D2E] px-3 py-1.5 rounded-lg shadow-lg">Ganti Logo</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                       <h3 className="font-bold text-[#2C1F14] mb-1">Logo Platform</h3>
                       <p className="text-[0.8rem] text-[#9E8070] mb-4">Upload logo resmi Tinta Tutur. Logo ini akan tampil di Navbar, Footer, Email, dan juga Invoice pesanan pelanggan.</p>
                       <div className="flex items-center gap-3">
                          <input 
                            type="text" 
                            placeholder="Link Gambar atau klik ganti" 
                            value={siteSettings.logo}
                            onChange={(e) => setSiteSettings({...siteSettings, logo: e.target.value})}
                            readOnly={!isEditingUmum}
                            className={`flex-1 border border-[#5C3D2E]/20 rounded-lg px-4 py-2 text-[0.85rem] outline-none transition-all ${isEditingUmum ? 'bg-white' : 'bg-transparent opacity-70'}`}
                          />
                          {isUploadingLogo && (
                             <span className="text-xs text-[#5C3D2E] animate-pulse font-bold">Mengupload...</span>
                          )}
                       </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Nama Platform</label>
                      <input 
                        type="text" 
                        value={siteSettings.siteName} 
                        onChange={(e) => setSiteSettings({...siteSettings, siteName: e.target.value})}
                        readOnly={!isEditingUmum} 
                        className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none transition-all ${isEditingUmum ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 cursor-default'}`} 
                      />
                    </div>
                    <div>
                      <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Slogan</label>
                      <input 
                        type="text" 
                        value={siteSettings.slogan} 
                        onChange={(e) => setSiteSettings({...siteSettings, slogan: e.target.value})}
                        readOnly={!isEditingUmum} 
                        className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none transition-all ${isEditingUmum ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 cursor-default'}`} 
                      />
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Deskripsi Tentang platform</label>
                    <textarea 
                      rows={4} 
                      value={siteSettings.description}
                      onChange={(e) => setSiteSettings({...siteSettings, description: e.target.value})}
                      readOnly={!isEditingUmum} 
                      className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-3 text-[0.9rem] outline-none transition-all ${isEditingUmum ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 cursor-default'}`}
                    ></textarea>
                  </div>

                  <h3 className="text-[1rem] font-bold text-[#2C1F14] mb-4 border-b border-[#5C3D2E]/10 pb-2">Layanan Pengguna (CS)</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Email Layanan</label>
                      <input 
                        type="email" 
                        value={siteSettings.email} 
                        onChange={(e) => setSiteSettings({...siteSettings, email: e.target.value})}
                        readOnly={!isEditingUmum} 
                        className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none transition-all ${isEditingUmum ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 cursor-default'}`} 
                      />
                    </div>
                    <div>
                      <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Nomor Telepon / WhatsApp</label>
                      <input 
                        type="text" 
                        value={siteSettings.phone} 
                        onChange={(e) => setSiteSettings({...siteSettings, phone: e.target.value})}
                        readOnly={!isEditingUmum} 
                        className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none transition-all ${isEditingUmum ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 cursor-default'}`} 
                      />
                    </div>
                  </div>

                  {isEditingUmum && (
                    <div className="animate-in fade-in slide-in-from-bottom-2 mt-8 flex justify-end gap-3 pt-6 border-t border-[#5C3D2E]/10">
                      <button 
                        onClick={() => {
                          if (settings) setSiteSettings(settings);
                          setIsEditingUmum(false);
                        }}
                        className="bg-white border border-[#5C3D2E]/20 text-[#5C4033] px-6 py-2.5 rounded-lg text-[0.9rem] font-bold hover:bg-[#F5F0E8] transition-colors"
                      >
                        Batal
                      </button>
                      <button 
                        onClick={handleSaveSettings}
                        disabled={saveLoading}
                        className="bg-[#5C3D2E] text-white px-6 py-2.5 rounded-lg text-[0.9rem] font-bold hover:bg-[#4A3125] transition-colors flex items-center gap-2 disabled:opacity-50"
                      >
                         {saveLoading && (
                           <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                           </svg>
                         )}
                        Simpan Perubahan
                      </button>
                    </div>
                  )}
                </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PENGIRIMAN */}
          {activeTab === 'pengiriman' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-7 border-b border-[#5C3D2E]/10 flex justify-between items-center bg-white">
                <div>
                  <h2 className="text-[1.2rem] font-bold text-[#2C1F14] mb-1">Logistik Titik Kurir</h2>
                  <p className="text-[0.85rem] text-[#9E8070]">Tentukan pin asal pengiriman untuk memfasilitasi perhitungan tarif kurir otomatis.</p>
                </div>
                {!isEditingPengiriman && (
                  <button 
                    onClick={() => setIsEditingPengiriman(true)}
                    className="bg-white border border-[#5C3D2E]/20 text-[#5C3D2E] px-5 py-2.5 rounded-lg text-[0.85rem] font-bold hover:bg-[#F5F0E8] transition-all flex items-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-[16px] h-[16px]"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    Ubah Pengaturan
                  </button>
                )}
              </div>
              <div className="p-7">
                <div className="animate-in fade-in zoom-in-95 duration-200">
                  <div className="grid grid-cols-3 gap-6 mb-8">
                    <div>
                      <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Provinsi Asal</label>
                      <select disabled={!isEditingPengiriman} className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none transition-all ${isEditingPengiriman ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 appearance-none'}`}>
                        <option>Jawa Barat</option>
                        <option>DKI Jakarta</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Kota/Kabupaten</label>
                      <select disabled={!isEditingPengiriman} className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none transition-all ${isEditingPengiriman ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 appearance-none'}`}>
                        <option>Kota Bandung</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-2">Kode Pos Gudang</label>
                      <input type="text" defaultValue="40115" readOnly={!isEditingPengiriman} className={`w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none transition-all ${isEditingPengiriman ? 'focus:border-[#5C3D2E] focus:ring-2 focus:ring-[#5C3D2E]/10 bg-white' : 'focus:ring-0 bg-transparent opacity-90 cursor-default'}`} />
                    </div>
                  </div>

                  <h3 className="text-[1rem] font-bold text-[#2C1F14] mb-4 border-b border-[#5C3D2E]/10 pb-2">Kurir Bawaan Aktif</h3>
                  
                  <div className="space-y-4">
                    {/* Courier Item */}
                    <div className="flex items-center justify-between p-4 border border-[#5C3D2E]/10 rounded-xl bg-[#f8f9fa]">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-[#5C3D2E]/10 shadow-sm text-blue-800 font-bold text-[1.2rem]">
                          JNE
                        </div>
                        <div>
                          <span className="font-semibold text-[#2C1F14] block">Jalur Nugraha Ekakurir</span>
                          <span className="text-[0.75rem] text-[#9E8070]">Reguler, YES, OKE</span>
                        </div>
                      </div>
                      <label className={`relative inline-flex items-center ${isEditingPengiriman ? 'cursor-pointer' : 'cursor-default opacity-80'}`}>
                        <input type="checkbox" disabled={!isEditingPengiriman} className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6B7B5E]"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-[#5C3D2E]/10 rounded-xl bg-[#f8f9fa]">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-[#5C3D2E]/10 shadow-sm text-red-600 font-bold text-center leading-tight">
                          SiCepat
                        </div>
                        <div>
                          <span className="font-semibold text-[#2C1F14] block">SiCepat Ekspres</span>
                          <span className="text-[0.75rem] text-[#9E8070]">Biasa, BEST, GOKIL</span>
                        </div>
                      </div>
                      <label className={`relative inline-flex items-center ${isEditingPengiriman ? 'cursor-pointer' : 'cursor-default opacity-80'}`}>
                        <input type="checkbox" disabled={!isEditingPengiriman} className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6B7B5E]"></div>
                      </label>
                    </div>
                  </div>

                  {isEditingPengiriman && (
                    <div className="animate-in fade-in slide-in-from-bottom-2 mt-8 flex justify-end gap-3 pt-6 border-t border-[#5C3D2E]/10">
                      <button 
                        onClick={() => setIsEditingPengiriman(false)}
                        className="bg-white border border-[#5C3D2E]/20 text-[#5C4033] px-6 py-2.5 rounded-lg text-[0.9rem] font-bold hover:bg-[#F5F0E8] transition-colors"
                      >
                        Batal
                      </button>
                      <button 
                        onClick={() => {
                          alert("Pengaturan logistik disimpan!");
                          setIsEditingPengiriman(false);
                        }}
                        className="bg-[#5C3D2E] text-white px-6 py-2.5 rounded-lg text-[0.9rem] font-bold hover:bg-[#4A3125] transition-colors"
                      >
                        Simpan Logistik
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PEMBAYARAN */}
          {activeTab === 'pembayaran' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-7 border-b border-[#5C3D2E]/10">
                <h2 className="text-[1.2rem] font-bold text-[#2C1F14] mb-1">Rekening Pembayaran Bank</h2>
                <p className="text-[0.85rem] text-[#9E8070]">Rekening ini akan ditampilkan sebagai instruksi transfer manual pembeli.</p>
              </div>
              <div className="p-7">
                
                <div className="space-y-4 mb-6">
                  <div className="border border-[#5C3D2E]/20 rounded-xl p-4 flex justify-between items-center bg-white shadow-sm">
                    <div>
                      <span className="font-bold text-[#142A5C] text-[1.1rem]">BCA</span>
                      <p className="text-[0.9rem] font-mono text-[#2C1F14] mt-1 space-x-2">
                        <span>731 029 384</span>
                        <span>-</span>
                        <span className="font-semibold">PT Tinta Tutur Nusantara</span>
                      </p>
                    </div>
                    <button className="text-red-500 hover:bg-red-50 p-2 rounded-md transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                  
                  <div className="border border-[#5C3D2E]/20 rounded-xl p-4 flex justify-between items-center bg-white shadow-sm">
                    <div>
                      <span className="font-bold text-[#003C8F] text-[1.1rem]">Mandiri</span>
                      <p className="text-[0.9rem] font-mono text-[#2C1F14] mt-1 space-x-2">
                        <span>130 00 123456</span>
                        <span>-</span>
                        <span className="font-semibold">Tinta Tutur Official</span>
                      </p>
                    </div>
                    <button className="text-red-500 hover:bg-red-50 p-2 rounded-md transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                </div>

                <button className="w-full border-2 border-dashed border-[#5C3D2E]/30 rounded-xl py-4 font-semibold text-[#5C4033] hover:bg-[#F5F0E8] transition-colors flex items-center justify-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  Tambah Rekening Baru
                </button>

                <h3 className="text-[1rem] font-bold text-[#2C1F14] mb-4 border-b border-[#5C3D2E]/10 pb-2 mt-8">Gateway Otomatis (E-Wallet)</h3>
                
                <div className="flex items-center justify-between p-4 border border-[#5C3D2E]/10 rounded-xl bg-[#f8f9fa]">
                  <div>
                    <span className="font-semibold text-[#2C1F14] block">Pembayaran QRIS Terintegrasi</span>
                    <span className="text-[0.75rem] text-[#9E8070]">Midtrans Payment Gateway</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6B7B5E]"></div>
                  </label>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: KEAMANAN */}
          {activeTab === 'keamanan' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-7 border-b border-[#5C3D2E]/10">
                <h2 className="text-[1.2rem] font-bold text-[#e74c3c] mb-1">Kredensial Otorisasi Sitem</h2>
                <p className="text-[0.85rem] text-[#9E8070]">Jangan berikan sandi admin kepada siapapun. Perbarui sandi Anda secara berkala.</p>
              </div>
              <div className="p-7">
                
                <div className="bg-[#f8f9fa] border border-[#5C3D2E]/10 p-5 rounded-xl mb-6 flex justify-between items-center">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-[#EDE5D8] rounded-full flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[20px] h-[20px] text-[#5C3D2E]"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </div>
                    <div>
                      <span className="font-bold text-[#2C1F14] block text-[1rem]">Budi Santoso</span>
                      <span className="text-[0.8rem] text-[#9E8070]">Super Administrator Utama</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 font-bold text-[0.7rem] rounded-full uppercase tracking-wider">Aktif</span>
                </div>

                <div className="max-w-[400px]">
                  <h3 className="text-[0.95rem] font-bold text-[#2C1F14] mb-4">Ubah Kata Sandi</h3>
                  <div className="space-y-4">
                    <div>
                      <input type="password" placeholder="Kata Sandi Saat Ini" className="w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none focus:border-[#5C3D2E]" />
                    </div>
                    <div>
                      <input type="password" placeholder="Kata Sandi Baru" className="w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none focus:border-[#5C3D2E]" />
                    </div>
                    <div>
                      <input type="password" placeholder="Konfirmasi Kata Sandi Baru" className="w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none focus:border-[#5C3D2E]" />
                    </div>
                    <button className="w-full bg-[#1A1A1A] text-white py-2.5 rounded-lg text-[0.9rem] font-semibold hover:bg-black transition-colors mt-2">
                      Perbarui Kredensial
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: TAMPILAN BERANDA */}
          {activeTab === 'tampilan' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-7 border-b border-[#5C3D2E]/10 flex justify-between items-center bg-[#fcfbf9]/50">
                <div>
                  <h2 className="text-[1.2rem] font-bold text-[#2C1F14] mb-1">Kurasi Beranda</h2>
                  <p className="text-[0.85rem] text-[#9E8070]">Kelola slider hero, cerita utama, dan konten "Tentang Kami" yang tampil di halaman depan.</p>
                </div>
                {!isEditingTampilan && (
                  <button 
                    onClick={() => setIsEditingTampilan(true)}
                    className="bg-[#white] border border-[#5C3D2E]/20 text-[#5C3D2E] px-5 py-2.5 rounded-lg text-[0.85rem] font-bold hover:bg-[#F5F0E8] transition-all flex items-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-[16px] h-[16px]"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    Ubah Tampilan
                  </button>
                )}
              </div>

              {loading ? (
                <div className="p-20 text-center text-[#9E8070]">Memuat konfigurasi...</div>
              ) : (
                <div className="p-7">
                  {!isEditingTampilan ? (
                    <div className="animate-in fade-in zoom-in-95 duration-200 space-y-6">
                      
                      <div className="bg-white border border-[#5C3D2E]/10 rounded-xl overflow-hidden shadow-sm">
                        <div className="bg-[#fcfbf9]/50 px-6 py-4 border-b border-[#5C3D2E]/5 font-semibold text-[#5C4033] flex justify-between items-center">
                          <span>Hero Slider</span>
                          <span className="text-[0.75rem] bg-[#EDE5D8] px-2.5 py-1 rounded-full text-[#5C3D2E]">{heroSlides.length} Slide</span>
                        </div>
                        <div className="p-6">
                          {heroSlides.length > 0 ? (
                            <ul className="space-y-4">
                              {heroSlides.map((slide, idx) => (
                                <li key={idx} className="flex gap-4 items-center">
                                  <div className="w-16 h-12 rounded bg-gray-100 overflow-hidden shrink-0 border border-[#5C3D2E]/10">
                                    <img src={slide.image} className="w-full h-full object-cover" />
                                  </div>
                                  <div>
                                    <span className="font-semibold text-[#2C1F14] text-[0.9rem] line-clamp-1">{slide.title}</span>
                                    <span className="text-[#9E8070] text-[0.8rem] line-clamp-1">{slide.subtitle}</span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-[#9E8070] text-[0.85rem] italic">Belum ada slide.</p>
                          )}
                        </div>
                      </div>

                      <div className="bg-white border border-[#5C3D2E]/10 rounded-xl overflow-hidden shadow-sm">
                        <div className="bg-[#fcfbf9]/50 px-6 py-4 border-b border-[#5C3D2E]/5 font-semibold text-[#5C4033]">
                          Cerita Pengrajin Unggulan
                        </div>
                        <div className="p-6">
                          {featuredStoryId ? (
                            <div className="flex items-center gap-4">
                              <img src={stories.find(s => s.id === featuredStoryId)?.image} className="w-16 h-16 rounded-full object-cover border-2 border-[#EDE5D8]" />
                              <div>
                                <h4 className="font-serif text-[1.1rem] font-bold text-[#2C1F14]">{stories.find(s => s.id === featuredStoryId)?.title}</h4>
                                <span className="text-[0.85rem] text-[#9E8070]">Oleh: {stories.find(s => s.id === featuredStoryId)?.author}</span>
                              </div>
                            </div>
                          ) : (
                            <p className="text-[#9E8070] text-[0.85rem] italic">Belum ada cerita yang dipilih.</p>
                          )}
                        </div>
                      </div>

                      <div className="bg-white border border-[#5C3D2E]/10 rounded-xl overflow-hidden shadow-sm">
                        <div className="bg-[#fcfbf9]/50 px-6 py-4 border-b border-[#5C3D2E]/5 font-semibold text-[#5C4033]">
                          Tentang Kami
                        </div>
                        <div className="p-6 grid grid-cols-2 gap-8 divide-x divide-[#5C3D2E]/10">
                          <div>
                            <span className="text-[0.7rem] font-bold uppercase text-[#9E8070] block mb-2">Blok 1 (Atas)</span>
                            <span className="font-bold text-[#2C1F14] text-[0.95rem] block mb-1">{aboutUs.row1?.title || "-"}</span>
                            <p className="text-[#5C4033] text-[0.85rem] line-clamp-2">{aboutUs.row1?.content || "-"}</p>
                          </div>
                          <div className="pl-8">
                            <span className="text-[0.7rem] font-bold uppercase text-[#9E8070] block mb-2">Blok 2 (Bawah)</span>
                            <span className="font-bold text-[#2C1F14] text-[0.95rem] block mb-1">{aboutUs.row2?.title || "-"}</span>
                            <p className="text-[#5C4033] text-[0.85rem] line-clamp-2">{aboutUs.row2?.content || "-"}</p>
                          </div>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="animate-in fade-in zoom-in-95 duration-200">
                      <div className="space-y-12">
                        {/* --- Hero Slider --- */}
                        <section>
                          <div className="flex items-center justify-between mb-6">
                            <h3 className="text-[1.05rem] font-bold text-[#2C1F14] flex items-center gap-2">
                              <span className="w-8 h-8 rounded-lg bg-[#5C3D2E]/10 flex items-center justify-center text-[#5C3D2E] text-[0.9rem]">01</span>
                              Hero Slider Section
                            </h3>
                            <button 
                              onClick={addSlide}
                              className="text-[0.8rem] font-bold text-[#5C3D2E] flex items-center gap-1.5 hover:opacity-70"
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                              Tambah Slide
                            </button>
                          </div>

                          <div className="space-y-6">
                            {heroSlides.map((slide, idx) => (
                              <div key={idx} className="bg-[#f8f9fa] border border-[#5C3D2E]/10 rounded-2xl p-6 relative group overflow-hidden">
                                <button 
                                  onClick={() => removeSlide(idx)}
                                  className="absolute top-4 right-4 text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors z-10"
                                >
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                </button>
                                
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                  <div className="lg:col-span-1">
                                    <label className="block text-[0.75rem] font-bold text-[#5C4033] mb-2 uppercase tracking-wide">Gambar Hero (URL)</label>
                                    <div className="w-full h-[200px] bg-[#EDE5D8] rounded-xl overflow-hidden mb-3 border border-[#5C3D2E]/10 flex items-center justify-center text-[#9E8070] italic">
                                      {slide.image ? <img src={slide.image} className="w-full h-full object-cover" /> : "Belum ada gambar"}
                                    </div>
                                    <input 
                                      type="text" 
                                      value={slide.image}
                                      onChange={(e) => updateSlide(idx, 'image', e.target.value)}
                                      placeholder="https://..." 
                                      className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none focus:border-[#5C3D2E]" 
                                    />
                                  </div>
                                  <div className="lg:col-span-2 grid grid-cols-1 gap-4">
                                    <div>
                                      <label className="block text-[0.75rem] font-bold text-[#5C4033] mb-2 uppercase tracking-wide">Judul Slide (Gunakan \n untuk baris baru)</label>
                                      <textarea 
                                        value={slide.title}
                                        onChange={(e) => updateSlide(idx, 'title', e.target.value)}
                                        rows={2}
                                        className="w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.9rem] outline-none focus:border-[#5C3D2E] font-medium" 
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[0.75rem] font-bold text-[#5C4033] mb-2 uppercase tracking-wide">Subjudul / Deskripsi</label>
                                      <textarea 
                                        value={slide.subtitle}
                                        onChange={(e) => updateSlide(idx, 'subtitle', e.target.value)}
                                        rows={2}
                                        className="w-full border border-[#5C3D2E]/20 rounded-lg px-4 py-2.5 text-[0.85rem] outline-none focus:border-[#5C3D2E]" 
                                      />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <label className="block text-[0.75rem] font-bold text-[#5C4033] mb-1 uppercase">Teks Tombol</label>
                                        <input 
                                          type="text" 
                                          value={slide.ctaText}
                                          onChange={(e) => updateSlide(idx, 'ctaText', e.target.value)}
                                          className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none focus:border-[#5C3D2E]" 
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[0.75rem] font-bold text-[#5C4033] mb-1 uppercase">Link Tujuan</label>
                                        <input 
                                          type="text" 
                                          value={slide.ctaLink}
                                          onChange={(e) => updateSlide(idx, 'ctaLink', e.target.value)}
                                          className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none focus:border-[#5C3D2E]" 
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                            {heroSlides.length === 0 && (
                              <div className="text-center py-12 border-2 border-dashed border-[#5C3D2E]/10 rounded-2xl">
                                <p className="text-[#9E8070] text-[0.9rem] italic mb-4">Belum ada slide hero yang diatur.</p>
                                <button onClick={addSlide} className="text-[#5C3D2E] font-bold flex items-center gap-2 mx-auto hover:opacity-70">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                  Mulai Tambah Slide
                                </button>
                              </div>
                            )}
                          </div>
                        </section>

                        {/* --- Featured Story --- */}
                        <section>
                          <h3 className="text-[1.05rem] font-bold text-[#2C1F14] flex items-center gap-2 mb-6">
                            <span className="w-8 h-8 rounded-lg bg-[#5C3D2E]/10 flex items-center justify-center text-[#5C3D2E] text-[0.9rem]">02</span>
                            Kisah Pengrajin (Featured Story)
                          </h3>
                          <div className="bg-[#fcfbf9] border border-[#5C3D2E]/10 rounded-2xl p-7">
                            <label className="block text-[0.8rem] font-semibold text-[#5C4033] mb-3">Pilih Cerita yang Ingin Ditampilkan</label>
                            <select 
                              value={featuredStoryId || ""} 
                              onChange={(e) => setFeaturedStoryId(e.target.value || null)}
                              className="w-full bg-white border border-[#5C3D2E]/20 rounded-xl px-4 py-3 text-[0.9rem] outline-none mb-6 focus:border-[#5C3D2E]"
                            >
                              <option value="">-- Pilih Cerita --</option>
                              {stories.map(s => (
                                <option key={s.id} value={s.id}>{s.title} (Oleh: {s.author})</option>
                              ))}
                            </select>
                            
                            {featuredStoryId && (
                              <div className="flex items-center gap-5 p-4 bg-white rounded-xl border border-[#5C3D2E]/10">
                                <img src={stories.find(s => s.id === featuredStoryId)?.image} className="w-24 h-24 rounded-lg object-cover" />
                                <div>
                                  <span className="text-[0.7rem] font-bold text-sage uppercase tracking-wider block mb-1">Pratinjau Cerita Unggulan</span>
                                  <h4 className="font-serif text-[1.1rem] font-bold text-[#2C1F14]">{stories.find(s => s.id === featuredStoryId)?.title}</h4>
                                  <p className="text-[0.8rem] text-[#9E8070] mt-1 line-clamp-1">{stories.find(s => s.id === featuredStoryId)?.excerpt}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </section>

                        {/* --- About Us --- */}
                        <section>
                          <h3 className="text-[1.05rem] font-bold text-[#2C1F14] flex items-center gap-2 mb-6">
                            <span className="w-8 h-8 rounded-lg bg-[#5C3D2E]/10 flex items-center justify-center text-[#5C3D2E] text-[0.9rem]">03</span>
                            Tentang Kami (Home Values)
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Row 1 */}
                            <div className="space-y-4">
                              <span className="text-[0.75rem] font-bold text-[#5C4033] uppercase border-b border-[#5C3D2E]/10 pb-2 flex items-center gap-2">
                                <span className="w-5 h-5 rounded-full bg-[#EDE5D8] flex items-center justify-center text-[0.7rem]">1</span>
                                Blok Atas (Row 1)
                              </span>
                              <div>
                                <label className="block text-[0.8rem] text-[#9E8070] mb-1">Gambar</label>
                                <input 
                                  type="text" 
                                  className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none mb-3" 
                                  value={aboutUs.row1?.image || ""} 
                                  onChange={(e) => setAboutUs({...aboutUs, row1: {...aboutUs.row1, image: e.target.value}})}
                                />
                                <label className="block text-[0.8rem] text-[#9E8070] mb-1">Judul</label>
                                <input 
                                  type="text" 
                                  className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none mb-3 font-semibold" 
                                  value={aboutUs.row1?.title || ""} 
                                  onChange={(e) => setAboutUs({...aboutUs, row1: {...aboutUs.row1, title: e.target.value}})}
                                />
                                <label className="block text-[0.8rem] text-[#9E8070] mb-1">Isi Konten</label>
                                <textarea 
                                  rows={4} 
                                  className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none" 
                                  value={aboutUs.row1?.content || ""} 
                                  onChange={(e) => setAboutUs({...aboutUs, row1: {...aboutUs.row1, content: e.target.value}})}
                                />
                              </div>
                            </div>

                            {/* Row 2 */}
                            <div className="space-y-4">
                              <span className="text-[0.75rem] font-bold text-[#5C4033] uppercase border-b border-[#5C3D2E]/10 pb-2 flex items-center gap-2">
                                <span className="w-5 h-5 rounded-full bg-[#EDE5D8] flex items-center justify-center text-[0.7rem]">2</span>
                                Blok Bawah (Row 2)
                              </span>
                              <div>
                              <label className="block text-[0.8rem] text-[#9E8070] mb-1">Gambar</label>
                                <input 
                                  type="text" 
                                  className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none mb-3" 
                                  value={aboutUs.row2?.image || ""} 
                                  onChange={(e) => setAboutUs({...aboutUs, row2: {...aboutUs.row2, image: e.target.value}})}
                                />
                                <label className="block text-[0.8rem] text-[#9E8070] mb-1">Judul</label>
                                <input 
                                  type="text" 
                                  className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none mb-3 font-semibold" 
                                  value={aboutUs.row2?.title || ""} 
                                  onChange={(e) => setAboutUs({...aboutUs, row2: {...aboutUs.row2, title: e.target.value}})}
                                />
                                <label className="block text-[0.8rem] text-[#9E8070] mb-1">Isi Konten</label>
                                <textarea 
                                  rows={4} 
                                  className="w-full border border-[#5C3D2E]/20 rounded-lg px-3 py-2 text-[0.85rem] outline-none" 
                                  value={aboutUs.row2?.content || ""} 
                                  onChange={(e) => setAboutUs({...aboutUs, row2: {...aboutUs.row2, content: e.target.value}})}
                                />
                              </div>
                            </div>
                          </div>
                        </section>

                        <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-[#5C3D2E]/10">
                          <button 
                            onClick={() => setIsEditingTampilan(false)}
                            className="bg-white border border-[#5C3D2E]/20 text-[#5C4033] px-6 py-2.5 rounded-lg text-[0.9rem] font-bold hover:bg-[#F5F0E8] transition-colors"
                          >
                            Batal
                          </button>
                          <button 
                            onClick={async () => {
                              await handleSaveCms();
                              setIsEditingTampilan(false);
                            }}
                            disabled={saveLoading}
                            className="bg-[#5C3D2E] text-white px-6 py-2.5 rounded-lg text-[0.9rem] font-bold hover:bg-[#4A3125] transition-colors flex items-center gap-2 disabled:opacity-50"
                          >
                            {saveLoading ? (
                              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                            ) : "Simpan Perubahan Tampilan"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {showCropModal && tempImage && (
        <ImageCropModal 
          image={tempImage} 
          onCropComplete={onCropComplete} 
          onCancel={() => setShowCropModal(false)} 
        />
      )}
    </>
  );
}
