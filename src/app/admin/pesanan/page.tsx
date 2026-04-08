import React from 'react';

export default function PesananPage() {
  return (
    <>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Pesanan & Transaksi</h1>
          <p className="text-[0.9rem] text-[#9E8070] mt-1">Kelola semua pesanan masuk dari toko online maupun bazar offline.</p>
        </div>
        <button className="bg-white text-[#2C1F14] border border-[#5C3D2E]/10 px-5 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#F5F0E8] transition-colors shadow-sm">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Export Data
        </button>
      </div>

      {/* METRIK PESANAN */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl border border-[#5C3D2E]/10 shadow-sm">
          <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase">Pesanan Baru</span>
          <div className="text-[1.5rem] font-serif font-bold text-[#C49A5A] mt-2">12</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#5C3D2E]/10 shadow-sm">
          <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase">Siap Kirim</span>
          <div className="text-[1.5rem] font-serif font-bold text-[#5C3D2E] mt-2">18</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#5C3D2E]/10 shadow-sm">
          <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase">Selesai (Bulan Ini)</span>
          <div className="text-[1.5rem] font-serif font-bold text-[#6B7B5E] mt-2">245</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#5C3D2E]/10 shadow-sm">
          <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase">Total Transaksi POS</span>
          <div className="text-[1.5rem] font-serif font-bold text-[#2C1F14] mt-2">112</div>
        </div>
      </div>

      {/* TABEL PESANAN */}
      <div className="bg-white rounded-2xl p-7 border border-[#5C3D2E]/10 shadow-sm">
        <div className="flex gap-3 mb-5">
          <input type="text" placeholder="Cari ID Pesanan, Nama..." className="py-2 px-4 border border-[#5C3D2E]/10 rounded-lg outline-none w-64 text-[0.9rem]" />
          <select className="py-2 px-4 border border-[#5C3D2E]/10 rounded-lg outline-none bg-transparent text-[0.9rem]">
            <option>Semua Status</option>
            <option>Menunggu Pembayaran</option>
            <option>Proses (Siap Kirim)</option>
            <option>Dikirim</option>
            <option>Selesai</option>
          </select>
          <select className="py-2 px-4 border border-[#5C3D2E]/10 rounded-lg outline-none bg-transparent text-[0.9rem]">
            <option>Semua Tipe Order</option>
            <option>Online (Tinta Tutur)</option>
            <option>POS (Offline / Bazar)</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">ID Pesanan</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Produk & Kreator</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Pelanggan</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Tanggal</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Tipe Order</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Total</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Status</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1 */}
              <tr className="hover:bg-[#f8f9fa] transition-colors">
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#5C3D2E] text-[0.9rem]">#ORD-8901</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex flex-col">
                    <span className="font-semibold text-[#2C1F14] text-[0.9rem]">Tas Rajut Pelangi</span>
                    <span className="text-[0.75rem] text-[#9E8070]">Karya: Rina (SLB C Panca)</span>
                  </div>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">
                  Anisah Pratiwi<br/><span className="text-[0.75rem] text-[#9E8070]">JNE Reguler</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">30 Mar 2026, 14:30</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="text-[0.75rem] bg-[#F5F0E8] px-2 py-1 rounded font-semibold text-[#2C1F14]">Online</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#2C1F14] text-[0.9rem]">Rp 185.000</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-wider uppercase bg-[#5C3D2E]/10 text-[#5C3D2E]">Proses</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <button className="w-8 h-8 flex items-center justify-center border border-[#5C3D2E]/10 rounded-md text-[#5C4033] hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                  </button>
                </td>
              </tr>
              {/* Row 2 */}
              <tr className="hover:bg-[#f8f9fa] transition-colors">
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#5C3D2E] text-[0.9rem]">#ORD-8900</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex flex-col">
                    <span className="font-semibold text-[#2C1F14] text-[0.9rem]">Batik Tulis Kawung (2)</span>
                    <span className="text-[0.75rem] text-[#9E8070]">Karya: Dimas Anggara</span>
                  </div>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">
                  Dina Karina<br/><span className="text-[0.75rem] text-[#9E8070]">SiCepat BEST</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">30 Mar 2026, 10:15</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="text-[0.75rem] bg-[#F5F0E8] px-2 py-1 rounded font-semibold text-[#2C1F14]">Online</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#2C1F14] text-[0.9rem]">Rp 1.160.000</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-wider uppercase bg-[#5C3D2E]/10 text-[#5C3D2E]">Proses</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <button className="w-8 h-8 flex items-center justify-center border border-[#5C3D2E]/10 rounded-md text-[#5C4033] hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                  </button>
                </td>
              </tr>
              {/* Row 3 */}
              <tr className="hover:bg-[#f8f9fa] transition-colors">
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#5C3D2E] text-[0.9rem]">#POS-205</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex flex-col">
                    <span className="font-semibold text-[#2C1F14] text-[0.9rem]">Gelang Perak Celuk (2)</span>
                    <span className="text-[0.75rem] text-[#9E8070]">Total 3 Item Support</span>
                  </div>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">
                  Pelanggan Tunai<br/><span className="text-[0.75rem] text-[#9E8070]">Ambil di Tempat</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">29 Mar 2026, 16:45</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="text-[0.75rem] bg-[#EDE5D8] px-2 py-1 rounded font-semibold text-[#2C1F14]">Offline (POS)</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#2C1F14] text-[0.9rem]">Rp 825.000</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-wider uppercase bg-[#6B7B5E]/15 text-[#6B7B5E]">Selesai</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <button className="w-8 h-8 flex items-center justify-center border border-[#5C3D2E]/10 rounded-md text-[#5C4033] hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
