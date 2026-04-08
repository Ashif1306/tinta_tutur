"use client";

import React, { useState, useEffect } from "react";
import AccountLayout from "@/components/account/AccountLayout";
import { useWilayah } from "@/hooks/useWilayah";
import KodePosInput from "@/components/ui/KodePosInput";

export default function AkunAlamatPage() {
  const { provinces, cities, districts, subdistricts, getCities, getDistricts, getSubdistricts } = useWilayah();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [kodePosError, setKodePosError] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);

  const validateKodePos = (val: string): string => {
    if (!val.trim()) return "Kode pos wajib diisi.";
    if (!/^\d{5}$/.test(val.trim())) return "Kode pos harus 5 digit angka (contoh: 90111).";
    return "";
  };

  const fetchAddresses = async () => {
    try {
      const res = await fetch('/api/addresses');
      if (res.ok) {
        const data = await res.json();
        setSavedAddresses(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);
  
  const [formData, setFormData] = useState({
    recipientName: "",
    phone: "",
    address: "",
    kelurahan: "",
    kelurahanId: "",
    kecamatan: "",
    kecamatanId: "",
    kota: "",
    kotaId: "",
    provinsi: "",
    provinsiId: "",
    kodePos: "",
    isDefault: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Validasi real-time kode pos
    if (name === "kodePos") {
      setKodePosError(validateKodePos(value));
    }

    setFormData(prev => {
      const newData = { ...prev };

      if (name === "provinsi") {
        const [id, val] = value.split('|');
        newData.provinsiId = id || "";
        newData.provinsi = val || "";
        newData.kota = ""; newData.kotaId = "";
        newData.kecamatan = ""; newData.kecamatanId = "";
        newData.kelurahan = ""; newData.kelurahanId = "";
        if (id) getCities(id);
      } else if (name === "kota") {
        const [id, val] = value.split('|');
        newData.kotaId = id || "";
        newData.kota = val || "";
        newData.kecamatan = ""; newData.kecamatanId = "";
        newData.kelurahan = ""; newData.kelurahanId = "";
        if (id) getDistricts(id);
      } else if (name === "kecamatan") {
        const [id, val] = value.split('|');
        newData.kecamatanId = id || "";
        newData.kecamatan = val || "";
        newData.kelurahan = ""; newData.kelurahanId = "";
        if (id) getSubdistricts(id);
      } else if (name === "kelurahan") {
        const [id, val] = value.split('|');
        newData.kelurahanId = id || "";
        newData.kelurahan = val || "";
      } else {
        (newData as any)[name] = value;
      }

      return newData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi kode pos sebelum submit
    const kodePosErr = validateKodePos(formData.kodePos);
    if (kodePosErr) {
      setKodePosError(kodePosErr);
      return;
    }

    setIsSaving(true);
    try {
      const url = editingAddressId ? `/api/addresses/${editingAddressId}` : '/api/addresses';
      const method = editingAddressId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        fetchAddresses();
        setIsModalOpen(false);
        setEditingAddressId(null);
        setKodePosError("");
        setFormData({
          recipientName: "",
          phone: "",
          address: "",
          kelurahan: "",
          kelurahanId: "",
          kecamatan: "",
          kecamatanId: "",
          kota: "",
          kotaId: "",
          provinsi: "",
          provinsiId: "",
          kodePos: "",
          isDefault: false
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditClick = (addr: any) => {
    setKodePosError("");
    setFormData({
      recipientName: addr.recipientName || "",
      phone: addr.phone || "",
      address: addr.address || "",
      kelurahan: addr.kelurahan || "",
      kelurahanId: addr.kelurahanId || "",
      kecamatan: addr.kecamatan || "",
      kecamatanId: addr.kecamatanId || "",
      kota: addr.kota || "",
      kotaId: addr.kotaId || "",
      provinsi: addr.provinsi || "",
      provinsiId: addr.provinsiId || "",
      kodePos: addr.kodePos || "",
      isDefault: addr.isDefault || false
    });
    setEditingAddressId(addr.id);
    setIsModalOpen(true);

    if (addr.provinsiId) getCities(addr.provinsiId);
    if (addr.kotaId) getDistricts(addr.kotaId);
    if (addr.kecamatanId) getSubdistricts(addr.kecamatanId);
  };

  const openNewModal = () => {
    setEditingAddressId(null);
    setKodePosError("");
    setFormData({
      recipientName: "", phone: "", address: "",
      kelurahan: "", kelurahanId: "",
      kecamatan: "", kecamatanId: "",
      kota: "", kotaId: "",
      provinsi: "", provinsiId: "",
      kodePos: "",
      isDefault: false
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus alamat ini?')) return;
    try {
      const res = await fetch(`/api/addresses/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setSavedAddresses(prev => prev.filter(a => a.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AccountLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-cream-dark">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-text-dark">
            Alamat Pribadi
          </h1>
          <p className="text-[0.87rem] text-text-light font-light mt-1">
            Kelola daftar alamat pengiriman untuk mempermudah proses checkout Anda.
          </p>
        </div>
        <button onClick={openNewModal} className="inline-flex items-center justify-center gap-2 bg-brown text-cream px-6 py-2.5 rounded-full text-[0.82rem] font-semibold tracking-[0.03em] hover:bg-brown-mid hover:-translate-y-px transition-all">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Tambah Alamat Baru
        </button>
      </div>

      {!isLoaded ? (
        <div className="flex justify-center p-10"><span className="text-text-light">Memuat alamat...</span></div>
      ) : savedAddresses.length === 0 ? (
        <div className="bg-cream rounded-[24px] p-8 md:p-14 text-center mt-6">
          <div className="w-20 h-20 bg-warm-white border border-cream-dark rounded-full flex items-center justify-center mx-auto mb-5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10 text-text-light/50">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <h3 className="font-serif text-[1.2rem] font-bold text-text-dark mb-2">Buku Alamat Kosong</h3>
          <p className="text-[0.9rem] text-text-light max-w-sm mx-auto">
            Anda belum menyimpan alamat pengiriman. Silakan tambah alamat untuk mempercepat pesanan berikutnya.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {savedAddresses.map((addr, idx) => (
            <div key={addr.id} className="bg-white border-[1.5px] border-cream-dark rounded-2xl p-6 relative">
              {addr.isDefault && <span className="inline-block bg-cream text-brown text-[0.7rem] font-bold px-2.5 py-1 rounded-full mb-3">Utama</span>}
              <h3 className="font-serif text-[1.1rem] font-bold text-text-dark">{addr.recipientName}</h3>
              <p className="text-[0.9rem] text-text-mid font-semibold mb-2">{addr.phone}</p>
              <p className="text-[0.88rem] text-text-light leading-[1.6]">
                {addr.address}<br />
                {addr.kelurahan && `${addr.kelurahan}, `}{addr.kecamatan && `${addr.kecamatan}, `}<br />
                {addr.kota}, {addr.provinsi} {addr.kodePos}
              </p>
              <div className="flex gap-4 mt-5 pt-4 border-t border-cream-dark">
                <button 
                  className="text-[0.85rem] font-semibold text-brown hover:text-brown-mid transition-colors"
                  onClick={() => handleEditClick(addr)}
                >
                  Ubah
                </button>
                <button 
                  className="text-[0.85rem] font-semibold text-text-light hover:text-[#D11A2A] transition-colors"
                  onClick={() => handleDelete(addr.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Popup */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-warm-white w-full max-w-3xl rounded-[24px] border-[1.5px] border-cream-dark shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 md:px-8 border-b border-cream-dark bg-white">
              <h2 className="font-serif text-[1.3rem] font-bold text-text-dark">{editingAddressId ? "Ubah Alamat" : "Tambah Alamat Baru"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream hover:bg-cream-dark text-text-mid transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 md:p-8 flex flex-col gap-6">
              
              <div className="flex flex-col gap-4">
                <h3 className="text-[0.95rem] font-bold text-text-dark tracking-wide pb-2 border-b border-cream-dark flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-cream-dark flex items-center justify-center text-[0.7rem] font-bold text-brown">1</div>
                  Informasi Kontak Penerima
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Nama Lengkap</label>
                    <input required name="recipientName" value={formData.recipientName} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]" type="text" placeholder="Nama Penerima" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Nomor Telepon</label>
                    <input required name="phone" value={formData.phone} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]" type="tel" placeholder="08xx-xxxx-xxxx" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-[0.95rem] font-bold text-text-dark tracking-wide pb-2 border-b border-cream-dark flex items-center gap-2 mt-2">
                  <div className="w-6 h-6 rounded-full bg-cream-dark flex items-center justify-center text-[0.7rem] font-bold text-brown">2</div>
                  Detail Alamat
                </h3>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Alamat Lengkap</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]" type="text" placeholder="Nama jalan, gedung, nomor rumah, RT/RW" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Provinsi</label>
                    <select required name="provinsi" value={`${formData.provinsiId}|${formData.provinsi}`} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
                      <option value="|">Pilih Provinsi</option>
                      {provinces.map(prov => (
                        <option key={prov.id} value={`${prov.id}|${prov.name}`}>{prov.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Kota / Kabupaten</label>
                    <select required name="kota" value={`${formData.kotaId}|${formData.kota}`} onChange={handleInputChange} disabled={!formData.provinsiId} className="disabled:opacity-60 bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
                      <option value="|">Pilih Kota/Kabupaten</option>
                      {cities.map(city => (
                        <option key={city.id} value={`${city.id}|${city.name}`}>{city.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5 md:col-span-1">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Kecamatan</label>
                    <select required name="kecamatan" value={`${formData.kecamatanId}|${formData.kecamatan}`} onChange={handleInputChange} disabled={!formData.kotaId} className="disabled:opacity-60 bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
                      <option value="|">Pilih Kecamatan</option>
                      {districts.map(dist => (
                        <option key={dist.id} value={`${dist.id}|${dist.name}`}>{dist.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5 md:col-span-1">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Kelurahan / Desa</label>
                    <select required name="kelurahan" value={`${formData.kelurahanId}|${formData.kelurahan}`} onChange={handleInputChange} disabled={!formData.kecamatanId} className="disabled:opacity-60 bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
                      <option value="|">Pilih Kelurahan</option>
                      {subdistricts.map(sub => (
                        <option key={sub.id} value={`${sub.id}|${sub.name}`}>{sub.name}</option>
                      ))}
                    </select>
                  </div>
                  <KodePosInput
                    value={formData.kodePos}
                    onChange={(val) =>
                      setFormData((prev) => ({ ...prev, kodePos: val }))
                    }
                    searchQuery={formData.kelurahan || formData.kecamatan}
                    provinsi={formData.provinsi}
                    error={kodePosError}
                  />
                </div>
                
                <div className="flex items-center gap-3 mt-2 bg-cream/50 p-3.5 rounded-xl border border-cream-dark mx-0 cursor-pointer" onClick={(e) => {
                  e.stopPropagation();
                  setFormData(prev => ({...prev, isDefault: !prev.isDefault}))
                }}>
                  <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all shrink-0 ${formData.isDefault ? 'bg-brown border-brown' : 'bg-white border-cream-dark'}`}>
                    {formData.isDefault && <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" className="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12"/></svg>}
                  </div>
                  <div>
                    <span className="text-[0.88rem] font-bold text-text-dark block cursor-pointer select-none">Jadikan Alamat Utama</span>
                    <span className="text-[0.74rem] text-text-light">Alamat ini akan otomatis terpilih saat Anda melakukan checkout di masa depan.</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-cream-dark mt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3.5 bg-cream hover:bg-cream-dark text-text-dark rounded-full text-[0.9rem] font-semibold transition-all text-center">
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSaving || !!kodePosError}
                  className="flex-1 px-4 py-3.5 bg-brown hover:bg-brown-mid disabled:opacity-60 disabled:cursor-not-allowed text-cream rounded-full text-[0.9rem] font-semibold transition-all shadow-[0_4px_14px_rgba(92,61,46,0.2)] text-center cursor-pointer"
                >
                  {isSaving ? "Menyimpan..." : "Simpan Alamat"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </AccountLayout>
  );
}
