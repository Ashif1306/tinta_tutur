import React from 'react';

export default function KuponPage() {
  return (
    <>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Manajemen Kupon Diskon</h1>
          <p className="text-[0.9rem] text-[#9E8070] mt-1">Buat dan atur kode promo untuk mendukung operasional pemasaran.</p>
        </div>
        <button className="bg-[#5C3D2E] text-white px-5 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#4A3125] transition-colors shadow-sm cursor-pointer">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Tambah Kupon Baru
        </button>
      </div>

      {/* METRIK KUPON */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl border border-[#5C3D2E]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase tracking-wider">Kupon Aktif</span>
            <div className="text-[1.8rem] font-serif font-bold text-[#6B7B5E] mt-1">8</div>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-[#6B7B5E]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-[#5C3D2E]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase tracking-wider">Kupon Digunakan (Bulan Ini)</span>
            <div className="text-[1.8rem] font-serif font-bold text-[#C49A5A] mt-1">145</div>
          </div>
          <div className="w-12 h-12 bg-[#F5F0E8] rounded-full flex items-center justify-center text-[#C49A5A]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#5C3D2E]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase tracking-wider">Kupon Kadaluarsa</span>
            <div className="text-[1.8rem] font-serif font-bold text-[#e74c3c] mt-1">12</div>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-[#e74c3c]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="12" y1="12" x2="12" y2="18"/></svg>
          </div>
        </div>
      </div>

      {/* TABEL KUPON */}
      <div className="bg-white rounded-2xl p-7 border border-[#5C3D2E]/10 shadow-sm">
        <div className="flex justify-between mb-5">
          <input type="text" placeholder="Cari Kode Kupon..." className="py-2 px-4 border border-[#5C3D2E]/10 rounded-lg outline-none w-80 text-[0.9rem]" />
          <select className="py-2 px-4 border border-[#5C3D2E]/10 rounded-lg outline-none bg-transparent text-[0.9rem] w-48">
            <option>Semua Status</option>
            <option>Aktif</option>
            <option>Kadaluarsa</option>
            <option>Habis</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Kode Promo</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Nilai Potongan</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Digunakan</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Batas Waktu</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Status</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1 */}
              <tr className="hover:bg-[#f8f9fa] transition-colors">
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="font-bold font-serif text-[#C49A5A] text-[1.1rem]">RAMADHANBERKAH</span>
                  <p className="text-[0.75rem] text-[#9E8070] mt-0.5">Promo Spesial Ramadhan</p>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="font-semibold text-[#2C1F14] text-[0.9rem]">Diskon 15%</span>
                  <p className="text-[0.75rem] text-[#9E8070] mt-0.5">Maks. Rp 50.000</p>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">
                  <span className="font-semibold">84</span> / 500
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="text-[0.9rem] text-[#2C1F14]">20 Apr 2026</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-wider uppercase bg-[#6B7B5E]/15 text-[#6B7B5E]">Aktif</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex gap-2">
                    <button className="w-8 h-8 flex items-center justify-center border border-[#5C3D2E]/10 rounded-md text-[#5C4033] hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center border border-[#e74c3c]/30 rounded-md text-[#e74c3c] hover:bg-[#e74c3c]/10 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="hover:bg-[#f8f9fa] transition-colors">
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="font-bold font-serif text-[#C49A5A] text-[1.1rem]">MEMBERBARU</span>
                  <p className="text-[0.75rem] text-[#9E8070] mt-0.5">Diskon User Baru</p>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="font-semibold text-[#2C1F14] text-[0.9rem]">Potongan Rp 25.000</span>
                  <p className="text-[0.75rem] text-[#9E8070] mt-0.5">Min. Belanja Rp 100rb</p>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">
                  <span className="font-semibold">312</span> / ∞
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="text-[0.9rem] text-[#2C1F14]">-</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-wider uppercase bg-[#6B7B5E]/15 text-[#6B7B5E]">Aktif</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex gap-2">
                    <button className="w-8 h-8 flex items-center justify-center border border-[#5C3D2E]/10 rounded-md text-[#5C4033] hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center border border-[#e74c3c]/30 rounded-md text-[#e74c3c] hover:bg-[#e74c3c]/10 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
