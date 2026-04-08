"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useWilayah } from "@/hooks/useWilayah";
import { useCart } from "@/contexts/CartContext";
import KodePosInput from "@/components/ui/KodePosInput";

// -----------------------------------------------------------------------
// Tipe data untuk opsi pengiriman (mapping dari response Biteship)
// -----------------------------------------------------------------------
type ShippingOption = {
  courier: string;       // Nama kurir, e.g. "JNE", "SICEPAT"
  courier_code: string;  // Kode kurir, e.g. "jne"
  service: string;       // Kode layanan, e.g. "REG"
  service_name: string;  // Nama layanan lengkap, e.g. "Reguler"
  price: number;         // Biaya pengiriman dalam rupiah
  etd: string;           // Estimasi tiba, e.g. "2-3 hari"
};

export default function PembayaranPage() {
  const { provinces, cities, districts, subdistricts, getCities, getDistricts, getSubdistricts } = useWilayah();
  const { items, selectedCartCount, selectedCartTotal } = useCart();
  const { data: session, status } = useSession();

  const selectedItems = items.filter(i => i.isSelected !== false);
  const isAuthenticated = status === "authenticated";

  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<any>(null);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddressSelectorOpen, setIsAddressSelectorOpen] = useState(false);
  const [addressKodePosError, setAddressKodePosError] = useState("");
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  // Validasi kode pos: wajib 5 digit angka
  const validateKodePos = (val: string): string => {
    if (!val.trim()) return "Kode pos wajib diisi.";
    if (!/^\d{5}$/.test(val.trim())) return "Kode pos harus 5 digit angka (contoh: 90111).";
    return "";
  };

  // Formulir penerima & catatan
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    notes: ""
  });

  // Formulir Alamat Modal
  const [addressForm, setAddressForm] = useState({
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
    kodePos: ""
  });

  const [paymentTab, setPaymentTab] = useState("Transfer Bank");
  const [selectedMethod, setSelectedMethod] = useState({ name: "Bank BCA", code: "BC" });

  // Shipping state — Biteship integration
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [selectedShipping, setSelectedShipping] = useState<ShippingOption | null>(null);
  const [isLoadingShipping, setIsLoadingShipping] = useState(false);
  const [shippingError, setShippingError] = useState<string | null>(null);

  const shippingCost = selectedShipping?.price ?? 0;
  const serviceFee = selectedCartCount > 0 ? 5000 : 0;
  const total = selectedCartTotal + shippingCost + serviceFee;

  const fetchAddresses = async () => {
    try {
      const res = await fetch("/api/addresses");
      if (res.ok) {
        const data = await res.json();
        setAddresses(data);
        const defaultAddr = data.find((a: any) => a.isDefault) || data[0];
        setSelectedAddress(defaultAddr || null);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingAddresses(false);
    }
  };

  // Hitung total berat dari produk terpilih di keranjang (fallback 200g/produk jika tidak ada weight)
  const calculateTotalWeight = useCallback(async (): Promise<number> => {
    const selectedItems = items.filter(i => i.isSelected !== false);
    if (selectedItems.length === 0) return 1000;

    try {
      // Fetch berat produk dari API secara paralel
      const productIds = [...new Set(selectedItems.map(i => i.productId))];
      const productWeights: Record<string, number> = {};

      await Promise.all(
        productIds.map(async (pid) => {
          try {
            const res = await fetch(`/api/products/${pid}`);
            if (res.ok) {
              const p = await res.json();
              productWeights[pid] = p.weight || 200; // fallback 200g
            }
          } catch {
            productWeights[pid] = 200;
          }
        })
      );

      const totalGrams = selectedItems.reduce((acc, item) => {
        return acc + (productWeights[item.productId] || 200) * item.quantity;
      }, 0);

      return Math.max(totalGrams, 1); // minimal 1 gram
    } catch {
      return 1000; // default 1kg jika gagal
    }
  }, [items]);

  // -----------------------------------------------------------------------
  // fetchShippingCost — Biteship via /api/ongkir
  // Menggunakan kodePos dari alamat user sebagai destination postal code.
  // Origin sudah di-hardcode di server (Makassar 90111).
  // -----------------------------------------------------------------------
  const fetchShippingCost = useCallback(async (address: any) => {
    const postalCode = String(address?.kodePos ?? "").trim();

    if (!postalCode || isNaN(Number(postalCode)) || postalCode.length < 4) {
      setShippingError(
        `Kode pos "${postalCode || "(kosong)"}" tidak valid. Perbarui alamat dan pastikan kode pos sudah diisi dengan benar (5 digit).`
      );
      return;
    }

    setIsLoadingShipping(true);
    setShippingError(null);
    setShippingOptions([]);
    setSelectedShipping(null);

    try {
      const totalWeight = await calculateTotalWeight();
      console.log(`[Ongkir] dest=${postalCode} weight=${totalWeight}g`);

      const res = await fetch("/api/ongkir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destinationPostalCode: Number(postalCode),
          totalWeightGram: totalWeight,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setShippingError(
          json.error ||
          "Tidak dapat mengambil data ongkir. Pastikan kode pos alamat sudah benar."
        );
        return;
      }

      const results: ShippingOption[] = Array.isArray(json.data) ? json.data : [];

      if (results.length === 0) {
        setShippingError(
          "Tidak ada layanan pengiriman tersedia untuk rute ini. Pastikan kode pos tujuan valid."
        );
      } else {
        setShippingOptions(results);
        setSelectedShipping(results[0]); // otomatis pilih yang termurah
      }
    } catch (err) {
      console.error("[Ongkir] fetchShippingCost error:", err);
      setShippingError("Gagal menghitung ongkir. Silakan coba lagi.");
    } finally {
      setIsLoadingShipping(false);
    }
  }, [calculateTotalWeight]);

  useEffect(() => {
    if (isAuthenticated) {
      if (session.user) {
        const nameParts = session.user.name?.split(" ") || [""];
        setFormData(prev => ({
          ...prev,
          firstName: nameParts[0] || "",
          lastName: nameParts.slice(1).join(" ") || "",
          email: session.user?.email || ""
        }));
      }

      fetch("/api/me")
        .then(res => res.json())
        .then(data => {
          if (data && !data.error) {
            setFormData(prev => ({
              ...prev,
              phone: data.phone || prev.phone
            }));
          }
        })
        .catch(console.error);

      fetchAddresses();
    } else {
      setIsLoadingAddresses(false);
    }
  }, [isAuthenticated, session]);

  // Fetch ongkir otomatis saat alamat terpilih berubah
  useEffect(() => {
    if (selectedAddress) {
      fetchShippingCost(selectedAddress);
    }
  }, [selectedAddress, fetchShippingCost]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Validasi real-time kode pos
    if (name === "kodePos") {
      setAddressKodePosError(validateKodePos(value));
    }

    setAddressForm(prev => {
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

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi kode pos sebelum simpan
    const kodePosErr = validateKodePos(addressForm.kodePos);
    if (kodePosErr) {
      setAddressKodePosError(kodePosErr);
      return;
    }

    setIsSavingAddress(true);
    try {
      const res = await fetch('/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addressForm)
      });
      if (res.ok) {
        fetchAddresses();
        setIsModalOpen(false);
        setAddressKodePosError("");
        setAddressForm({
          recipientName: "", phone: "", address: "",
          kelurahan: "", kelurahanId: "",
          kecamatan: "", kecamatanId: "",
          kota: "", kotaId: "",
          provinsi: "", provinsiId: "",
          kodePos: ""
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSavingAddress(false);
    }
  };

  const handlePayment = async () => {
    if (!selectedAddress) {
      alert("Silakan pilih alamat pengiriman terlebih dahulu.");
      return;
    }
    if (!selectedShipping) {
      alert("Silakan pilih opsi pengiriman terlebih dahulu.");
      return;
    }
    if (!formData.firstName || !formData.email || !formData.phone) {
      alert("Silakan lengkapi informasi penerima (Nama, Email, Telepon).");
      return;
    }

    setIsProcessingPayment(true);
    setPaymentError(null);

    try {
      const payload = {
        items: selectedItems,
        total: total,
        shippingCost: shippingCost,
        serviceFee: serviceFee,
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
        },
        address: selectedAddress,
        notes: formData.notes,
        paymentMethod: selectedMethod.code,
      };

      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Terjadi kesalahan saat memproses pembayaran.");
      }

      if (json.paymentUrl) {
        window.location.href = json.paymentUrl;
      } else {
        throw new Error("Gagal mendapatkan URL pembayaran dari Duitku.");
      }
    } catch (err: any) {
      console.error("[Payment] handlePayment error:", err);
      setPaymentError(err.message || "Gagal menghubungi sistem pembayaran.");
      setIsProcessingPayment(false);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full bg-warm-white min-h-screen text-text-dark font-sans pt-[68px]">
      {/* PAGE HEADER */}
      <div className="px-6 md:px-[72px] pt-12 pb-4 bg-warm-white">
        <div className="flex items-center gap-2 mb-3.5">
          <Link href="/" className="text-[0.78rem] font-normal text-text-light hover:text-brown tracking-[0.04em]">Home</Link>
          <span className="text-cream-dark text-[0.7rem]">&rsaquo;</span>
          <Link href="/keranjang" className="text-[0.78rem] font-normal text-text-light hover:text-brown tracking-[0.04em]">Keranjang</Link>
          <span className="text-cream-dark text-[0.7rem]">&rsaquo;</span>
          <span className="text-[0.78rem] font-medium text-text-dark tracking-[0.04em]">Pembayaran</span>
        </div>
        <h1 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark mb-1.5">
          Pembayaran
        </h1>
        <span className="text-[0.9rem] text-text-light font-light">
          Lengkapi informasi untuk menyelesaikan pesananmu
        </span>
      </div>

      {/* CHECKOUT STEPS */}
      <div className="flex items-center gap-0 px-6 md:px-[72px] pt-8">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[0.78rem] font-bold shrink-0 transition-all bg-sage text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
          <span className="text-[0.82rem] font-semibold text-sage">Keranjang</span>
        </div>
        <div className="flex-1 h-[1.5px] bg-sage mx-3 min-w-[48px]"></div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[0.78rem] font-bold shrink-0 transition-all bg-brown text-cream shadow-[0_0_0_4px_rgba(92,61,46,0.14)]">2</div>
          <span className="text-[0.82rem] font-semibold text-brown">Pembayaran</span>
        </div>
        <div className="flex-1 h-[1.5px] bg-cream-dark mx-3 min-w-[48px]"></div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[0.78rem] font-bold shrink-0 transition-all bg-cream-dark text-text-light">3</div>
          <span className="text-[0.82rem] font-normal text-text-light">Konfirmasi</span>
        </div>
      </div>

      {/* MAIN CHECKOUT LAYOUT */}
      <div className="px-6 md:px-[72px] py-10 pb-24 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">

        {/* LEFT: FORMS */}
        <div className="flex flex-col gap-6">

          {/* ① INFORMASI PENERIMA */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-3.5 p-6 md:px-7 md:py-6 border-b border-cream-dark bg-warm-white">
              <div className="w-7 h-7 rounded-full bg-brown text-cream flex items-center justify-center text-[0.78rem] font-bold shrink-0">1</div>
              <span className="font-serif text-[1.05rem] font-bold text-text-dark flex-1">Informasi Penerima</span>
            </div>
            <div className="p-6 md:p-7 flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Nama Depan</label>
                  <input name="firstName" value={formData.firstName} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]" type="text" placeholder="Nama depan" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Nama Belakang</label>
                  <input name="lastName" value={formData.lastName} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]" type="text" placeholder="Nama belakang" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Nomor Telepon</label>
                  <input name="phone" value={formData.phone} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]" type="tel" placeholder="08xx-xxxx-xxxx" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Email</label>
                  <input name="email" value={formData.email} onChange={handleInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]" type="email" placeholder="nama@email.com" />
                </div>
              </div>
            </div>
          </div>

          {/* ② ALAMAT PENGIRIMAN */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center justify-between p-6 md:px-7 md:py-6 border-b border-cream-dark bg-warm-white">
              <div className="flex items-center gap-3.5">
                <div className="w-7 h-7 rounded-full bg-brown text-cream flex items-center justify-center text-[0.78rem] font-bold shrink-0">2</div>
                <span className="font-serif text-[1.05rem] font-bold text-text-dark">Alamat Pengiriman</span>
              </div>
              {selectedAddress && addresses.length > 0 && (
                <button type="button" onClick={() => setIsAddressSelectorOpen(true)} className="text-[0.78rem] font-semibold text-brown hover:text-brown-mid transition-all hover:underline">
                  Pilih / Ubah Alamat
                </button>
              )}
            </div>

            <div className="p-6 md:p-7">
              {isLoadingAddresses ? (
                <div className="flex justify-center p-4">
                  <span className="text-[0.85rem] text-text-light animate-pulse">Memuat alamat pengiriman Anda...</span>
                </div>
              ) : selectedAddress ? (
                <div className="bg-cream/50 border-[1.5px] border-cream-dark rounded-xl p-5 flex flex-col gap-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-bold text-text-dark block leading-snug">{selectedAddress.recipientName}</span>
                      <span className="text-[0.85rem] text-text-mid font-medium">{selectedAddress.phone}</span>
                    </div>
                    {selectedAddress.isDefault && (
                      <span className="bg-sage text-white text-[0.62rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">UTAMA</span>
                    )}
                  </div>
                  <div className="w-full h-px bg-cream-dark my-1"></div>
                  <p className="text-[0.85rem] text-text-light leading-[1.6]">
                    {selectedAddress.address}<br />
                    {selectedAddress.kelurahan && `${selectedAddress.kelurahan}, `}{selectedAddress.kecamatan && `${selectedAddress.kecamatan}, `}<br />
                    {selectedAddress.kota}, {selectedAddress.provinsi} {selectedAddress.kodePos}
                  </p>
                </div>
              ) : (
                <div className="text-center py-6 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-cream-dark flex items-center justify-center mb-4 text-brown">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  </div>
                  <span className="text-[0.95rem] font-semibold text-text-dark mb-1">Pilih Alamat Pengiriman</span>
                  <span className="text-[0.82rem] text-text-light mb-5 max-w-xs text-center leading-relaxed">Anda belum memiliki alamat yang tersimpan. Tambahkan alamat baru untuk melanjutkan.</span>
                  <button type="button" onClick={() => setIsModalOpen(true)} className="inline-flex items-center gap-2 px-5 py-2.5 bg-brown text-cream rounded-full text-[0.82rem] font-semibold hover:bg-brown-mid transition-all">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                    Tambah Alamat Baru
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ③ OPSI PENGIRIMAN */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-3.5 p-6 md:px-7 md:py-6 border-b border-cream-dark bg-warm-white">
              <div className="w-7 h-7 rounded-full bg-brown text-cream flex items-center justify-center text-[0.78rem] font-bold shrink-0">3</div>
              <span className="font-serif text-[1.05rem] font-bold text-text-dark flex-1">Opsi Pengiriman</span>
              {isLoadingShipping && (
                <span className="text-[0.75rem] text-text-light animate-pulse">Menghitung ongkir...</span>
              )}
            </div>
            <div className="p-6 md:p-7 flex flex-col gap-3">

              {/* Loading state */}
              {isLoadingShipping && (
                <div className="flex flex-col gap-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center gap-4 p-4 border-[1.5px] border-cream-dark rounded-2xl animate-pulse">
                      <div className="w-5 h-5 rounded-full bg-cream-dark shrink-0" />
                      <div className="flex-1 flex flex-col gap-2">
                        <div className="h-3 bg-cream-dark rounded w-1/3" />
                        <div className="h-2.5 bg-cream-dark rounded w-1/2" />
                      </div>
                      <div className="h-4 bg-cream-dark rounded w-16" />
                    </div>
                  ))}
                </div>
              )}

              {/* Error state */}
              {!isLoadingShipping && shippingError && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-2xl p-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-red-400 shrink-0 mt-0.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                  <div className="flex-1">
                    <p className="text-[0.85rem] text-red-600 font-medium">{shippingError}</p>
                    {selectedAddress && (
                      <button onClick={() => fetchShippingCost(selectedAddress)} className="mt-2 text-[0.8rem] text-brown font-semibold underline">
                        Coba lagi
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* No address selected */}
              {!isLoadingShipping && !shippingError && !selectedAddress && (
                <p className="text-[0.85rem] text-text-light italic py-2">Pilih alamat pengiriman terlebih dahulu untuk melihat opsi ongkir.</p>
              )}

              {/* Shipping options — grouped by courier */}
              {!isLoadingShipping && shippingOptions.length > 0 && (
                <div className="flex flex-col gap-6">
                  {Object.entries(
                    // Kelompokkan per kurir, tanpa duplikasi berdasarkan service
                    shippingOptions.reduce((acc, opt) => {
                      if (!acc[opt.courier]) acc[opt.courier] = [];
                      const isDuplicate = acc[opt.courier].some(
                        (o) => o.service === opt.service && o.price === opt.price
                      );
                      if (!isDuplicate) acc[opt.courier].push(opt);
                      return acc;
                    }, {} as Record<string, ShippingOption[]>)
                  ).map(([courier, options]) => {
                    const cheapestPrice = Math.min(...shippingOptions.map((o) => o.price));
                    const getEtdVal = (etd: string) => {
                      const match = etd.match(/\d+/);
                      return match ? parseInt(match[0], 10) : 9999;
                    };
                    const minEtd = Math.min(...shippingOptions.map((o) => getEtdVal(o.etd)));

                    return (
                      <div key={courier} className="flex flex-col gap-2.5">
                        {/* Divider judul kurir */}
                        <div className="flex items-center gap-3">
                          <div className="h-px flex-1 bg-cream-dark" />
                          <span className="text-[0.75rem] font-bold text-text-light tracking-[0.08em] uppercase">
                            {courier}
                          </span>
                          <div className="h-px flex-1 bg-cream-dark" />
                        </div>

                        {options.map((opt, idx) => {
                          const key = `${opt.courier_code}-${opt.service}-${idx}`;
                          const isSelected =
                            selectedShipping?.courier_code === opt.courier_code &&
                            selectedShipping?.service === opt.service;
                          const isCheapest = opt.price === cheapestPrice;
                          const isFastest =
                            getEtdVal(opt.etd) === minEtd && minEtd !== 9999;

                          return (
                            <div
                              key={key}
                              onClick={() => setSelectedShipping(opt)}
                              className={`flex flex-col md:flex-row md:items-center gap-2 md:gap-4 p-4 md:px-5 md:py-4 border-[1.5px] rounded-2xl cursor-pointer transition-all ${isSelected
                                  ? "border-brown bg-cream shadow-[0_0_0_3px_rgba(92,61,46,0.07)]"
                                  : "border-cream-dark bg-warm-white hover:border-brown-light hover:bg-cream"
                                }`}
                            >
                              <div className="flex items-center gap-3 md:gap-4 flex-1">
                                {/* Radio indicator */}
                                <div
                                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${isSelected ? "border-brown bg-brown" : "border-cream-dark"
                                    }`}
                                >
                                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                                </div>

                                <div className="flex-1">
                                  {/* Nama layanan + badge */}
                                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                                    <span className="text-[0.9rem] font-semibold text-text-dark">
                                      {opt.service_name || opt.service}
                                    </span>
                                    <div className="flex gap-1.5">
                                      {isCheapest && (
                                        <span className="bg-[#E6F4EA] text-[#1E8E3E] text-[0.6rem] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                                          Termurah
                                        </span>
                                      )}
                                      {isFastest && (
                                        <span className="bg-[#FEF7E0] text-[#B06000] text-[0.6rem] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                                          Tercepat
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  {/* Kode layanan + estimasi */}
                                  <span className="text-[0.78rem] text-text-light font-light flex flex-wrap items-center gap-1.5">
                                    <span className="uppercase tracking-wide text-[0.7rem] text-text-mid">
                                      {opt.service}
                                    </span>
                                    <span className="hidden md:inline-block w-1 h-1 rounded-full bg-cream-dark" />
                                    <span className="text-text-mid bg-black/5 px-1.5 py-0.5 rounded text-[0.7rem]">
                                      Est. {opt.etd}
                                    </span>
                                  </span>
                                </div>
                              </div>

                              {/* Harga */}
                              <span className="text-[0.95rem] font-bold text-brown ml-8 md:ml-0 mt-1 md:mt-0 shrink-0">
                                {formatCurrency(opt.price)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex gap-3 bg-[#EEF5F0] rounded-2xl p-4 md:px-[18px] md:py-4 mt-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] text-[#4A7C59] shrink-0 mt-0.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                <p className="text-[0.82rem] leading-[1.65] text-[#3A6349] font-light">
                  <strong className="font-semibold">Produk handmade memerlukan penanganan ekstra hati-hati.</strong> Semua kurir yang tersedia telah kami seleksi untuk memastikan keamanan produk selama pengiriman.
                </p>
              </div>
            </div>
          </div>

          {/* ④ METODE PEMBAYARAN */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-3.5 p-6 md:px-7 md:py-6 border-b border-cream-dark bg-warm-white">
              <div className="w-7 h-7 rounded-full bg-brown text-cream flex items-center justify-center text-[0.78rem] font-bold shrink-0">4</div>
              <span className="font-serif text-[1.05rem] font-bold text-text-dark flex-1">Metode Pembayaran</span>
            </div>
            <div className="p-6 md:p-7">
              {/* Tabs */}
              <div className="flex gap-2 mb-5 bg-cream rounded-2xl p-1.5">
                {["Transfer Bank", "E-Wallet", "QRIS"].map(tab => (
                  <button key={tab} onClick={() => setPaymentTab(tab)} className={`flex-1 py-2.5 px-4 rounded-xl border-none text-[0.82rem] font-semibold font-sans cursor-pointer transition-all flex items-center justify-center gap-2 ${paymentTab === tab ? "bg-white text-brown shadow-[0_2px_8px_rgba(92,61,46,0.1)]" : "bg-transparent text-text-light hover:text-brown"}`}>
                    {tab === "Transfer Bank" && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>}
                    {tab === "E-Wallet" && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4"><rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="17" r="1" /></svg>}
                    {tab === "QRIS" && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17h1M17 14h3M17 17v3M20 17v3M20 14h1" /></svg>}
                    {tab}
                  </button>
                ))}
              </div>

              {paymentTab === "Transfer Bank" && (
                <div className="flex flex-col gap-2.5">
                  {[
                    { name: "Bank BCA", code: "BC", image: "/images/payment/bca.png", color: "#003D8F", label: "BCA" },
                    { name: "Bank BNI", code: "NI", image: "/images/payment/bni.png", color: "#F15A23", label: "BNI" },
                    { name: "Bank BRI", code: "BR", image: "/images/payment/bri.png", color: "#003087", label: "BRI" },
                    { name: "Bank BSI", code: "A1", image: "/images/payment/bsi.png", color: "#00A9E0", label: "BSI" },
                    { name: "Bank Mandiri", code: "M2", image: "/images/payment/mandiri.png", color: "#E31E26", label: "MNT" }
                  ].map(bank => (
                    <div
                      key={bank.name}
                      onClick={() => setSelectedMethod({ name: bank.name, code: bank.code })}
                      className={`group flex items-center gap-3.5 p-3.5 md:px-[18px] md:py-3.5 border-[1.5px] rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-[1.01] hover:shadow-md active:scale-[0.99] ${selectedMethod.code === bank.code ? "border-brown bg-brown/5 shadow-[0_4px_16px_rgba(92,61,46,0.12)] ring-1 ring-brown/20" : "border-cream-dark bg-warm-white hover:border-brown-light hover:bg-cream/20"}`}
                    >
                      <div className={`w-[20px] h-[20px] rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${selectedMethod.code === bank.code ? "border-brown bg-brown" : "border-cream-dark group-hover:border-brown-light"}`}>
                        {selectedMethod.code === bank.code && <div className="w-[8px] h-[8px] rounded-full bg-white animate-in zoom-in-50 duration-300"></div>}
                      </div>

                      {bank.image ? (
                        <div className="w-[60px] h-8 bg-white rounded-lg flex items-center justify-center p-1.5 shadow-sm border border-cream-dark group-hover:border-brown-light/30 transition-colors">
                          <img src={bank.image} alt={bank.name} className="max-w-full max-h-full object-contain" />
                        </div>
                      ) : (
                        <div className="w-[52px] h-7 rounded-md flex items-center justify-center text-[0.7rem] font-extrabold text-white tracking-[0.04em] shrink-0 shadow-sm" style={{ background: bank.color }}>{bank.label}</div>
                      )}

                      <div className="flex-1">
                        <span className={`text-[0.88rem] font-bold block transition-colors ${selectedMethod.code === bank.code ? "text-text-dark" : "text-text-mid group-hover:text-text-dark"}`}>{bank.name}</span>
                        <span className="text-[0.74rem] text-text-light font-light">Virtual Account · Konfirmasi otomatis</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {paymentTab === "E-Wallet" && (
                <div className="flex flex-col gap-2.5">
                  {[
                    { name: "OVO", code: "OV", image: "/images/payment/ovo.png", color: "#4C2A86", label: "OVO" },
                    { name: "ShopeePay", code: "SP", image: "/images/payment/shopeepay.png", color: "#EE4D2D", label: "SPP" },
                    { name: "DANA", code: "DA", image: "/images/payment/dana.png", color: "#118EEA", label: "DAN" },
                    { name: "GoPay", code: "GP", image: "/images/payment/gopay.png", color: "#00AED1", label: "GPY" },
                    { name: "LinkAja", code: "LA", image: "/images/payment/linkaja.png", color: "#E02027", label: "LJA" }
                  ].map(wallet => (
                    <div
                      key={wallet.name}
                      onClick={() => setSelectedMethod({ name: wallet.name, code: wallet.code })}
                      className={`group flex items-center gap-3.5 p-3.5 md:px-[18px] md:py-3.5 border-[1.5px] rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-[1.01] hover:shadow-md active:scale-[0.99] ${selectedMethod.code === wallet.code ? "border-brown bg-brown/5 shadow-[0_4px_16px_rgba(92,61,46,0.12)] ring-1 ring-brown/20" : "border-cream-dark bg-warm-white hover:border-brown-light hover:bg-cream/20"}`}
                    >
                      <div className={`w-[20px] h-[20px] rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${selectedMethod.code === wallet.code ? "border-brown bg-brown" : "border-cream-dark group-hover:border-brown-light"}`}>
                        {selectedMethod.code === wallet.code && <div className="w-[8px] h-[8px] rounded-full bg-white animate-in zoom-in-50 duration-300"></div>}
                      </div>

                      {wallet.image ? (
                        <div className="w-[60px] h-8 bg-white rounded-lg flex items-center justify-center p-1.5 shadow-sm border border-cream-dark group-hover:border-brown-light/30 transition-colors">
                          <img src={wallet.image} alt={wallet.name} className="max-w-full max-h-full object-contain" />
                        </div>
                      ) : (
                        <div className="w-[52px] h-7 rounded-md flex items-center justify-center text-[0.7rem] font-extrabold text-white tracking-[0.04em] shrink-0 shadow-sm" style={{ background: wallet.color }}>{wallet.label}</div>
                      )}

                      <div className="flex-1">
                        <span className={`text-[0.88rem] font-bold block transition-colors ${selectedMethod.code === wallet.code ? "text-text-dark" : "text-text-mid group-hover:text-text-dark"}`}>{wallet.name}</span>
                        <span className="text-[0.74rem] text-text-light font-light">Saldo Elektronik · Konfirmasi otomatis</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {paymentTab === "QRIS" && (
                <div className="flex flex-col gap-2.5">
                  {[
                    { name: "QRIS", code: "NQ", image: "/images/payment/qris.png", color: "#E11931", label: "QRS" }
                  ].map(qris => (
                    <div
                      key={qris.name}
                      onClick={() => setSelectedMethod({ name: qris.name, code: qris.code })}
                      className={`group flex items-center gap-3.5 p-3.5 md:px-[18px] md:py-3.5 border-[1.5px] rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-[1.01] hover:shadow-md active:scale-[0.99] ${selectedMethod.code === qris.code ? "border-brown bg-brown/5 shadow-[0_4px_16px_rgba(92,61,46,0.12)] ring-1 ring-brown/20" : "border-cream-dark bg-warm-white hover:border-brown-light hover:bg-cream/20"}`}
                    >
                      <div className={`w-[20px] h-[20px] rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${selectedMethod.code === qris.code ? "border-brown bg-brown" : "border-cream-dark group-hover:border-brown-light"}`}>
                        {selectedMethod.code === qris.code && <div className="w-[8px] h-[8px] rounded-full bg-white animate-in zoom-in-50 duration-300"></div>}
                      </div>

                      {qris.image ? (
                        <div className="w-[60px] h-8 bg-white rounded-lg flex items-center justify-center p-1.5 shadow-sm border border-cream-dark group-hover:border-brown-light/30 transition-colors">
                          <img src={qris.image} alt={qris.name} className="max-w-full max-h-full object-contain" />
                        </div>
                      ) : (
                        <div className="w-[52px] h-7 rounded-md flex items-center justify-center text-[0.7rem] font-extrabold text-white tracking-[0.04em] shrink-0 shadow-sm" style={{ background: qris.color }}>{qris.label}</div>
                      )}

                      <div className="flex-1">
                        <span className={`text-[0.88rem] font-bold block transition-colors ${selectedMethod.code === qris.code ? "text-text-dark" : "text-text-mid group-hover:text-text-dark"}`}>{qris.name}</span>
                        <span className="text-[0.74rem] text-text-light font-light">QR Code · Dukung semua dompet digital</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-3 bg-[#EEF5F0] rounded-2xl p-4 md:px-[18px] md:py-4 mt-5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] text-[#4A7C59] shrink-0 mt-0.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                <p className="text-[0.82rem] leading-[1.65] text-[#3A6349] font-light">
                  <strong className="font-semibold">Pembayaran aman & terenkripsi.</strong> Nomor Virtual Account akan dikirim ke email setelah pesanan dikonfirmasi. Batas waktu pembayaran <strong className="font-semibold">24 jam</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* ⑤ CATATAN */}
          <div className="bg-white border-[1.5px] border-cream-dark rounded-[24px] overflow-hidden">
            <div className="flex items-center justify-between p-6 md:px-7 md:py-6 border-b border-cream-dark bg-warm-white">
              <div className="flex items-center gap-3.5">
                <div className="w-7 h-7 rounded-full bg-brown text-cream flex items-center justify-center text-[0.78rem] font-bold shrink-0">5</div>
                <span className="font-serif text-[1.05rem] font-bold text-text-dark">Catatan untuk Pengrajin</span>
              </div>
              <span className="text-[0.75rem] text-text-light font-light italic">Opsional</span>
            </div>
            <div className="p-6 md:p-7">
              <textarea name="notes" value={formData.notes} onChange={handleInputChange} className="w-full bg-cream border-[1.5px] border-cream-dark rounded-xl p-4 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white min-h-[90px] resize-y placeholder:text-text-light" placeholder="Tulis pesan, permintaan khusus, atau apresiasi untuk pengrajin…"></textarea>
              <p className="text-[0.76rem] text-text-light mt-2.5 leading-relaxed font-light">
                Pesanmu akan diteruskan langsung kepada pengrajin. Mereka sangat senang mendengar apresiasi dari pembeli 💛
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="bg-cream rounded-[28px] p-8 md:p-10 sticky top-[108px]">
          <h2 className="font-serif text-[1.4rem] font-bold text-text-dark mb-6">Ringkasan Pesanan</h2>

          {/* Mini items list */}
          <div className="flex flex-col gap-3.5 mb-5 pb-5 border-b border-cream-dark">
            {selectedItems.map(item => (
              <div key={item.id} className="flex gap-3 items-center">
                <img src={item.image} alt={item.name} className="w-[52px] h-[52px] rounded-lg object-cover bg-cream-dark shrink-0" />
                <div className="flex-1">
                  <span className="text-[0.84rem] font-semibold text-text-dark block leading-snug mb-0.5">{item.name}</span>
                  <span className="text-[0.72rem] text-text-light font-light block">oleh {item.creator}</span>
                  <span className="text-[0.75rem] text-text-light block mt-0.5">× {item.quantity}</span>
                </div>
                <span className="text-[0.88rem] font-bold text-text-dark shrink-0">{formatCurrency(item.price)}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center py-2.5 border-b border-cream-dark">
            <span className="text-[0.87rem] text-text-mid font-normal">Subtotal ({selectedCartCount} item)</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">{formatCurrency(selectedCartTotal)}</span>
          </div>
          <div className="flex justify-between items-center py-2.5 border-b border-cream-dark">
            <span className="text-[0.87rem] text-text-mid font-normal">
              Ongkos Kirim
              {selectedShipping && (
                <span className="block text-[0.72rem] text-text-light font-light">
                  {selectedShipping.courier} · {selectedShipping.service_name || selectedShipping.service}
                </span>
              )}
            </span>
            {isLoadingShipping ? (
              <span className="text-[0.82rem] text-text-light animate-pulse">Menghitung...</span>
            ) : (
              <span className="text-[0.87rem] font-semibold text-text-dark">
                {selectedShipping ? formatCurrency(selectedShipping.price) : "-"}
              </span>
            )}
          </div>
          <div className="flex justify-between items-center py-2.5">
            <span className="text-[0.87rem] text-text-mid font-normal">Biaya Layanan</span>
            <span className="text-[0.87rem] font-semibold text-text-dark">{formatCurrency(serviceFee)}</span>
          </div>

          <div className="flex justify-between items-center pt-5 mt-2 border-t-2 border-brown">
            <span className="text-[1rem] font-bold text-text-dark">Total Bayar</span>
            <span className="font-serif text-[1.4rem] font-bold text-brown">{formatCurrency(total)}</span>
          </div>

          {/* Selected method */}
          <div className="flex items-center gap-2.5 bg-warm-white rounded-xl px-4 py-3 mt-5 border border-cream-dark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-sage"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
            <p className="text-[0.82rem] text-text-mid font-normal">Metode: <strong className="font-semibold text-text-dark">{selectedMethod.name}</strong></p>
          </div>

          <div className="bg-warm-white rounded-2xl p-4 md:p-[18px_20px] my-6 flex items-start gap-3">
            <div className="w-9 h-9 bg-sage rounded-[10px] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-white">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <p className="text-[0.8rem] leading-[1.6] text-text-mid font-light">
              <strong className="font-semibold text-text-dark">Dampak pembelianmu:</strong> Mendukung {selectedCartCount} kreator menuju kemandirian ekonomi.
            </p>
          </div>

          {paymentError && (
            <div className="bg-red-50 border border-red-100 rounded-xl p-3 mb-4 flex items-start gap-2 text-red-600 text-[0.8rem]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 shrink-0 mt-0.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              <span>{paymentError}</span>
            </div>
          )}

          <button
            onClick={handlePayment}
            disabled={isProcessingPayment || selectedCartCount === 0 || !selectedAddress || !selectedShipping}
            className="block w-full bg-brown text-cream border-none rounded-full p-4 text-[0.95rem] font-semibold tracking-[0.04em] cursor-pointer transition-all hover:bg-brown-mid hover:-translate-y-px text-center shadow-[0_8px_28px_rgba(92,61,46,0.28)] flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {isProcessingPayment ? (
              <>
                <svg className="animate-spin h-5 w-5 text-cream" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memproses...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[17px] h-[17px]"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                Bayar Sekarang
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 mt-4 text-[0.75rem] text-text-light font-normal w-full">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[13px] h-[13px]">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Transaksi aman & terenkripsi SSL
          </div>
        </div>

      </div>

      {/* Modal Popup Tambah Alamat */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-warm-white w-full max-w-3xl rounded-[24px] border-[1.5px] border-cream-dark shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 md:px-8 border-b border-cream-dark bg-white">
              <h2 className="font-serif text-[1.3rem] font-bold text-text-dark">Tambah Alamat Baru</h2>
              <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream hover:bg-cream-dark text-text-mid transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="overflow-y-auto p-6 md:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <h3 className="text-[0.95rem] font-bold text-text-dark tracking-wide pb-2 border-b border-cream-dark flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-cream-dark flex items-center justify-center text-[0.7rem] font-bold text-brown">1</div>
                  Informasi Kontak Penerima
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Nama Lengkap</label>
                    <input required name="recipientName" value={addressForm.recipientName} onChange={handleAddressInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white" type="text" placeholder="Nama Penerima" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Nomor Telepon</label>
                    <input required name="phone" value={addressForm.phone} onChange={handleAddressInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white" type="tel" placeholder="08xx-xxxx-xxxx" />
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
                  <input required name="address" value={addressForm.address} onChange={handleAddressInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light focus:bg-white" type="text" placeholder="Nama jalan, gedung, nomor rumah, RT/RW" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Provinsi</label>
                    <select required name="provinsi" value={`${addressForm.provinsiId}|${addressForm.provinsi}`} onChange={handleAddressInputChange} className="bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
                      <option value="|">Pilih Provinsi</option>
                      {provinces.map(prov => (
                        <option key={prov.id} value={`${prov.id}|${prov.name}`}>{prov.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Kota / Kabupaten</label>
                    <select required name="kota" value={`${addressForm.kotaId}|${addressForm.kota}`} onChange={handleAddressInputChange} disabled={!addressForm.provinsiId} className="disabled:opacity-60 bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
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
                    <select required name="kecamatan" value={`${addressForm.kecamatanId}|${addressForm.kecamatan}`} onChange={handleAddressInputChange} disabled={!addressForm.kotaId} className="disabled:opacity-60 bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
                      <option value="|">Pilih Kecamatan</option>
                      {districts.map(dist => (
                        <option key={dist.id} value={`${dist.id}|${dist.name}`}>{dist.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5 md:col-span-1">
                    <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">Kelurahan / Desa</label>
                    <select required name="kelurahan" value={`${addressForm.kelurahanId}|${addressForm.kelurahan}`} onChange={handleAddressInputChange} disabled={!addressForm.kecamatanId} className="disabled:opacity-60 bg-cream border-[1.5px] border-cream-dark rounded-xl px-4 py-3 text-[0.9rem] text-text-dark outline-none transition-all focus:border-brown-light appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239E8070\' stroke-width=\'2\'><polyline points=\'6 9 12 15 18 9\'/></svg>')] bg-no-repeat bg-[position:right_14px_center] pr-10 cursor-pointer text-ellipsis overflow-hidden">
                      <option value="|">Pilih Kelurahan</option>
                      {subdistricts.map(sub => (
                        <option key={sub.id} value={`${sub.id}|${sub.name}`}>{sub.name}</option>
                      ))}
                    </select>
                  </div>
                  <KodePosInput
                    value={addressForm.kodePos}
                    onChange={(val) =>
                      setAddressForm((prev) => ({ ...prev, kodePos: val }))
                    }
                    searchQuery={addressForm.kelurahan || addressForm.kecamatan}
                    provinsi={addressForm.provinsi}
                    error={addressKodePosError}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-cream-dark mt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3.5 bg-cream hover:bg-cream-dark text-text-dark rounded-full text-[0.9rem] font-semibold transition-all text-center">
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSavingAddress || !!addressKodePosError}
                  className="flex-1 px-4 py-3.5 bg-brown hover:bg-brown-mid disabled:opacity-60 disabled:cursor-not-allowed text-cream rounded-full text-[0.9rem] font-semibold transition-all shadow-[0_4px_14px_rgba(92,61,46,0.2)] text-center cursor-pointer"
                >
                  {isSavingAddress ? "Menyimpan..." : "Simpan Alamat"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
      {/* Modal Address Selector */}
      {isAddressSelectorOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-warm-white w-full max-w-xl rounded-[24px] border-[1.5px] border-cream-dark shadow-2xl overflow-hidden max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-5 md:px-7 border-b border-cream-dark bg-white">
              <h2 className="font-serif text-[1.2rem] font-bold text-text-dark">Pilih Alamat Pengiriman</h2>
              <button onClick={() => setIsAddressSelectorOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream hover:bg-cream-dark text-text-mid transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 md:p-7 flex flex-col gap-4">
              {addresses.map(addr => (
                <div key={addr.id}
                  onClick={() => { setSelectedAddress(addr); setIsAddressSelectorOpen(false); }}
                  className={`border-[1.5px] rounded-xl p-4 cursor-pointer transition-all ${selectedAddress?.id === addr.id ? 'border-brown bg-brown/5 shadow-sm' : 'border-cream-dark bg-white hover:border-brown-light hover:bg-cream/30'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="font-bold text-text-dark">{addr.recipientName}</span>
                      <span className="text-[0.85rem] text-text-mid ml-2">({addr.phone})</span>
                    </div>
                    {addr.isDefault && <span className="bg-sage text-white text-[0.62rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">UTAMA</span>}
                  </div>
                  <div className="w-full h-px bg-cream-dark my-1.5 opacity-50"></div>
                  <p className="text-[0.85rem] text-text-light leading-[1.6]">
                    {addr.address}<br />
                    {addr.kelurahan && `${addr.kelurahan}, `}{addr.kecamatan && `${addr.kecamatan}, `}<br />
                    {addr.kota}, {addr.provinsi} {addr.kodePos}
                  </p>
                </div>
              ))}
              {addresses.length === 0 && (
                <div className="text-center py-6 text-text-light text-[0.9rem]">Belum ada alamat lain.</div>
              )}
            </div>
            <div className="p-5 border-t border-cream-dark bg-white">
              <button
                onClick={() => { setIsAddressSelectorOpen(false); setIsModalOpen(true); }}
                className="w-full py-3 bg-cream text-brown font-semibold rounded-xl text-[0.9rem] hover:bg-cream-dark transition-all border border-brown-light">
                + Tambah Alamat Baru
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
