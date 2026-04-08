import React from "react";

export const metadata = {
  title: "Admin Dashboard – Tinta Tutur",
};

export default function AdminDashboardPage() {
  return (
    <>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="font-serif text-[1.8rem] font-bold text-[#2C1F14]">Ringkasan Sistem</h1>
          <p className="text-[0.9rem] text-[#9E8070] mt-1">Pantau seluruh aktivitas operasional Tinta Tutur hari ini.</p>
        </div>
        <div className="inline-flex items-center gap-2.5 bg-white border border-[#5C3D2E]/10 px-4 py-2.5 rounded-lg text-[0.85rem] font-medium text-[#5C4033] cursor-pointer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Hari Ini: 30 Mar 2026
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Dana Pemberdayaan & Omset", value: "Rp 12.450.000", curr: "Rp", trend: "14.5% vs bulan lalu", color: "text-[#6B7B5E]" },
          { title: "Pesanan Baru", value: "48", trend: "5.2% vs bulan lalu", color: "text-[#6B7B5E]" },
          { title: "Pameran & Bazar Inklusif", value: "112 Item", trend: "2.1% vs bulan lalu", color: "text-[#e74c3c]" },
          { title: "Kreator Tunagrahita", value: "84", trend: "+4 bulan ini", color: "text-[#6B7B5E]" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-[#5C3D2E]/10 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[0.8rem] font-semibold text-[#9E8070] uppercase tracking-[0.05em]">{stat.title}</span>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#F5F0E8] text-[#5C3D2E] font-serif font-bold">
                {stat.curr ? stat.curr : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>}
              </div>
            </div>
            <div className="font-serif text-[1.8rem] font-bold text-[#2C1F14] leading-none">{stat.value}</div>
            <div className={`flex items-center gap-1.5 mt-3 text-[0.8rem] font-semibold ${stat.color}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={`w-3.5 h-3.5 ${stat.color === 'text-[#6B7B5E]' ? '-rotate-45' : 'rotate-45'}`}><polyline points="5 12 12 5 19 12"/><line x1="12" y1="19" x2="12" y2="5"/></svg>
              {stat.trend}
            </div>
          </div>
        ))}
      </div>

      {/* MIDDLE ROW (POS WIDGET & PENGIRIMAN) */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 mb-8">
        {/* POS Widget */}
        <div className="bg-gradient-to-br from-[#5C3D2E] to-[#2C1F14] rounded-2xl p-7 text-white flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-[1.4rem] font-bold">Bazar Inklusif & POS Offline</h2>
              <span className="bg-white/20 px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-[0.05em] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#2ecc71] rounded-full"></span> ONLINE
              </span>
            </div>
            <p className="text-[0.9rem] opacity-80 mt-2">Catat penjualan dari pameran/kegiatan offline Yayasan.</p>
            
            <div className="my-6">
              {[
                { label: "Dampak Penjualan Bazar", val: "Rp 3.250.000" },
                { label: "Jumlah Transaksi", val: "24" },
                { label: "Kasir Bertugas", val: "Budi Santoso", type: "sans" },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center pb-3 border-b border-white/10 mb-3 last:border-0 last:mb-0 last:pb-0">
                  <span className="text-[0.85rem] opacity-80">{item.label}</span>
                  <span className={`${item.type ? 'font-sans font-medium text-[0.95rem]' : 'font-serif font-bold text-[1.1rem]'}`}>{item.val}</span>
                </div>
              ))}
            </div>
          </div>
          <button className="bg-white text-[#2C1F14] border-none py-3 rounded-lg font-bold text-[0.9rem] flex justify-center items-center gap-2 transition-transform hover:-translate-y-0.5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-[18px] h-[18px]"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Buka Kasir Bazar
          </button>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl p-7 border border-[#5C3D2E]/10 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="mb-6">
            <h3 className="font-serif text-[1.2rem] font-bold text-[#2C1F14]">Status Operasional</h3>
          </div>
          <div className="flex flex-col gap-5">
            {[
              { label: "Menunggu Pembayaran", val: "12", color: "bg-[#C49A5A]", text: "text-[#C49A5A]", w: "30%" },
              { label: "Perlu Dikirim", val: "18", color: "bg-[#5C3D2E]", text: "text-[#5C3D2E]", w: "45%" },
              { label: "Sedang Dalam Perjalanan", val: "24", color: "bg-[#6B7B5E]", text: "text-[#6B7B5E]", w: "60%" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-[0.85rem] font-semibold">{stat.label}</span>
                  <span className={`text-[0.85rem] font-bold ${stat.text}`}>{stat.val}</span>
                </div>
                <div className="h-1.5 bg-[#EDE5D8] rounded-full overflow-hidden">
                  <div className={`h-full ${stat.color}`} style={{ width: stat.w }}></div>
                </div>
              </div>
            ))}
            <a href="#" className="text-[0.8rem] font-semibold text-[#5C3D2E] mt-2.5 inline-block">Lihat Detail Logistik &rarr;</a>
          </div>
        </div>
      </div>

      {/* RECENT ORDERS TABLE */}
      <div className="bg-white rounded-2xl p-7 border border-[#5C3D2E]/10 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-serif text-[1.2rem] font-bold text-[#2C1F14]">Pesanan & Transaksi Terbaru</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                {["ID Pesanan", "Produk", "Pelanggan", "Tanggal", "Total", "Status"].map(th => (
                  <th key={th} className="text-[0.75rem] font-semibold text-[#9E8070] uppercase tracking-[0.1em] py-4 px-5 border-b border-[#5C3D2E]/10 bg-[#f8f9fa]">
                    {th}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { id: "#ORD-8901", name: "Tas Rajut Pelangi", cust: "Anisah Pratiwi", date: "30 Mar 2026", total: "Rp 185.000", status: "Proses", sc: "bg-[#5C3D2E]/10 text-[#5C3D2E]" },
                { id: "#ORD-8900", name: "Batik Tulis Motif Kawung", cust: "Dimas Anggara", date: "30 Mar 2026", total: "Rp 580.000", status: "Proses", sc: "bg-[#5C3D2E]/10 text-[#5C3D2E]" },
                { id: "#ORD-8898", name: "Lukisan Cat Air - Sawah", cust: "Rina Melati", date: "29 Mar 2026", total: "Rp 1.200.000", status: "Dikirim", sc: "bg-[#C49A5A]/20 text-[#C49A5A]" },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-[#f8f9fa] border-b border-[#5C3D2E]/10 last:border-0">
                  <td className="py-4 px-5 font-semibold text-[#5C3D2E] text-[0.9rem]">{row.id}</td>
                  <td className="py-4 px-5 text-[0.9rem] font-semibold text-[#2C1F14]">{row.name}</td>
                  <td className="py-4 px-5 text-[0.9rem]">{row.cust}</td>
                  <td className="py-4 px-5 text-[0.9rem]">{row.date}</td>
                  <td className="py-4 px-5 text-[0.9rem] font-semibold">{row.total}</td>
                  <td className="py-4 px-5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[0.7rem] font-semibold tracking-[0.05em] ${row.sc}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
