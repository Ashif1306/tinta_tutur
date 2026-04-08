"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent } from "react";

export default function ProductSortSelect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }

    router.push(`?${params.toString()}`);
  };

  const currentSort = searchParams.get("sort") || "terbaru";

  return (
    <select 
      value={currentSort}
      onChange={handleSortChange}
      className="bg-transparent font-medium text-brown outline-none cursor-pointer"
    >
      <option value="terbaru">Terbaru</option>
      <option value="terpopuler">Terpopuler</option>
      <option value="harga-rendah">Harga: Rendah ke Tinggi</option>
      <option value="harga-tinggi">Harga: Tinggi ke Rendah</option>
    </select>
  );
}
