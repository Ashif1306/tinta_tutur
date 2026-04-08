import React from 'react';

export default function CustomerPage() {
  return (
    <>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Manajemen Customer</h1>
          <p className="text-[0.9rem] text-[#9E8070] mt-1">Daftar pengunjung dan pelanggan terdaftar di platform Tinta Tutur.</p>
        </div>
        <button className="bg-white text-[#2C1F14] border border-[#5C3D2E]/10 px-5 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#F5F0E8] transition-colors shadow-sm">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Export CSV
        </button>
      </div>

      {/* METRIK CUSTOMER */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl border border-[#5C3D2E]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase tracking-wider">Total Pengunjung</span>
            <div className="text-[1.8rem] font-serif font-bold text-[#2C1F14] mt-1">14.285</div>
          </div>
          <div className="w-12 h-12 bg-[#F5F0E8] rounded-full flex items-center justify-center text-[#5C3D2E]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-[#5C3D2E]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase tracking-wider">Pelanggan Terdaftar</span>
            <div className="text-[1.8rem] font-serif font-bold text-[#5C3D2E] mt-1">3.412</div>
          </div>
          <div className="w-12 h-12 bg-[#F5F0E8] rounded-full flex items-center justify-center text-[#5C3D2E]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#5C3D2E]/10 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[0.75rem] text-[#9E8070] font-semibold uppercase tracking-wider">Customer Aktif (Bulan Ini)</span>
            <div className="text-[1.8rem] font-serif font-bold text-[#6B7B5E] mt-1">840</div>
          </div>
          <div className="w-12 h-12 bg-[#F5F0E8] rounded-full flex items-center justify-center text-[#6B7B5E]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          </div>
        </div>
      </div>

      {/* TABEL CUSTOMER */}
      <div className="bg-white rounded-2xl p-7 border border-[#5C3D2E]/10 shadow-sm">
        <div className="flex justify-between mb-5">
          <input type="text" placeholder="Cari ID, Nama, atau Email..." className="py-2 px-4 border border-[#5C3D2E]/10 rounded-lg outline-none w-80 text-[0.9rem]" />
          <select className="py-2 px-4 border border-[#5C3D2E]/10 rounded-lg outline-none bg-transparent text-[0.9rem] w-48">
            <option>Semua Status</option>
            <option>Akun Aktif</option>
            <option>Belum Diverifikasi</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">ID Customer</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Detail Pelanggan</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Tanggal Gabung</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Total Pesanan</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Status</th>
                <th className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] p-4 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1 */}
              <tr className="hover:bg-[#f8f9fa] transition-colors">
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#5C3D2E] text-[0.9rem]">#CUS-1029</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#F5F0E8] rounded-full flex items-center justify-center text-[#5C3D2E] font-bold text-[0.85rem]">AP</div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#2C1F14] text-[0.9rem]">Anisah Pratiwi</span>
                      <span className="text-[0.75rem] text-[#9E8070]">anisah.p@example.com</span>
                    </div>
                  </div>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">12 Jan 2026</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex flex-col">
                    <span className="font-semibold text-[#2C1F14] text-[0.9rem]">5 Pesanan</span>
                    <span className="text-[0.75rem] text-[#9E8070]">Total Rp 1.450.000</span>
                  </div>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-wider uppercase bg-[#6B7B5E]/15 text-[#6B7B5E]">Aktif</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <button className="w-8 h-8 flex items-center justify-center border border-[#5C3D2E]/10 rounded-md text-[#5C4033] hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  </button>
                </td>
              </tr>
              {/* Row 2 */}
              <tr className="hover:bg-[#f8f9fa] transition-colors">
                <td className="p-4 border-b border-[#5C3D2E]/10 font-semibold text-[#5C3D2E] text-[0.9rem]">#CUS-1028</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#F5F0E8] rounded-full flex items-center justify-center text-[#5C3D2E] font-bold text-[0.85rem]">DA</div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[#2C1F14] text-[0.9rem]">Dimas Anggara</span>
                      <span className="text-[0.75rem] text-[#9E8070]">dimas.anggara@gmail.com</span>
                    </div>
                  </div>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10 text-[0.9rem] text-[#2C1F14]">28 Feb 2026</td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <div className="flex flex-col">
                    <span className="font-semibold text-[#2C1F14] text-[0.9rem]">1 Pesanan</span>
                    <span className="text-[0.75rem] text-[#9E8070]">Total Rp 350.000</span>
                  </div>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-wider uppercase bg-[#e74c3c]/15 text-[#e74c3c]">Belum Verif</span>
                </td>
                <td className="p-4 border-b border-[#5C3D2E]/10">
                  <button className="w-8 h-8 flex items-center justify-center border border-[#5C3D2E]/10 rounded-md text-[#5C4033] hover:bg-[#F5F0E8] hover:text-[#5C3D2E] transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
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
