"use client";

import React, { useRef, useState, useEffect } from "react";
import { useKodePosSuggest, KodePosOption } from "@/hooks/useKodePosSuggest";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSelect?: (option: KodePosOption) => void;
  /** Nama kelurahan/kecamatan yang dipilih — trigger auto-fetch */
  searchQuery?: string;
  /** Nama provinsi untuk mempersempit pencarian ke CSV provinsi yang tepat */
  provinsi?: string;
  error?: string;
  disabled?: boolean;
};

// -----------------------------------------------------------------------
// KodePosInput
//
// Input kode pos dengan dropdown saran otomatis.
// Data bersumber dari: https://github.com/codestorm-official/kodepos-api
//
// - Saat `searchQuery` berubah (user pilih kelurahan/kecamatan),
//   langsung fetch saran kode pos dari /api/kodepos
// - 1 hasil → auto-fill; banyak hasil → tampil dropdown pilihan
// - User bisa tetap ketik manual
// -----------------------------------------------------------------------
export default function KodePosInput({
  value,
  onChange,
  onSelect,
  searchQuery,
  provinsi,
  error,
  disabled,
}: Props) {
  const { suggestions, isLoading, fetchSuggestions, clearSuggestions } =
    useKodePosSuggest();

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prevQuery = useRef<string>("");

  // Auto-fetch saat searchQuery berubah (kelurahan/kecamatan baru dipilih)
  useEffect(() => {
    if (!searchQuery || searchQuery === prevQuery.current) return;
    prevQuery.current = searchQuery;
    fetchSuggestions(searchQuery, provinsi);
  }, [searchQuery, provinsi, fetchSuggestions]);

  // Tampilkan dropdown saat ada saran masuk
  useEffect(() => {
    if (suggestions.length > 0) {
      setIsOpen(true);
      // Auto-fill jika hanya 1 hasil dan field kode pos masih kosong
      if (suggestions.length === 1 && !value) {
        handleSelect(suggestions[0]);
      }
    } else {
      setIsOpen(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suggestions]);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (opt: KodePosOption) => {
    onChange(opt.kodePos);
    onSelect?.(opt);
    setIsOpen(false);
    clearSuggestions();
  };

  const handleManualChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Hanya izinkan angka, maks 5 karakter
    const v = e.target.value.replace(/\D/g, "").slice(0, 5);
    onChange(v);
    if (v.length >= 3) {
      fetchSuggestions(v, provinsi);
    } else {
      clearSuggestions();
      setIsOpen(false);
    }
  };

  const inputClass = [
    "w-full bg-cream border-[1.5px] rounded-xl px-4 py-3 text-[0.9rem] text-text-dark",
    "outline-none transition-all focus:bg-white",
    error
      ? "border-red-400 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
      : "border-cream-dark focus:border-brown-light focus:shadow-[0_0_0_3px_rgba(92,61,46,0.07)]",
    disabled ? "opacity-60 cursor-not-allowed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={containerRef} className="relative flex flex-col gap-1.5">
      <label className="text-[0.76rem] font-semibold text-text-mid tracking-[0.04em] uppercase">
        Kode Pos <span className="text-red-500">*</span>
      </label>

      <div className="relative">
        <input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={handleManualChange}
          onFocus={() => {
            if (suggestions.length > 0) {
              setIsOpen(true);
            } else if (searchQuery) {
              fetchSuggestions(searchQuery, provinsi);
            }
          }}
          onClick={() => {
            if (suggestions.length > 0) {
              setIsOpen(true);
            }
          }}
          disabled={disabled}
          maxLength={5}
          placeholder={
            searchQuery
              ? "Pilih dari saran atau ketik manual..."
              : "contoh: 90111"
          }
          autoComplete="off"
          className={inputClass}
        />

        {/* Spinner saat loading */}
        {isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg
              className="w-4 h-4 animate-spin text-brown"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          </div>
        )}

        {/* Dropdown saran kode pos (tampil jika ada > 1 pilihan) */}
        {isOpen && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-cream-dark rounded-xl shadow-xl z-[200] overflow-hidden max-h-[240px] overflow-y-auto">
            {/* Header dropdown */}
            <div className="px-3 py-2 bg-cream border-b border-cream-dark sticky top-0">
              <span className="text-[0.7rem] font-semibold text-text-light tracking-[0.06em] uppercase">
                {suggestions.length} kode pos ditemukan — pilih salah satu
              </span>
            </div>

            {suggestions.map((opt, i) => (
              <button
                key={`${opt.kodePos}-${i}`}
                type="button"
                onClick={() => handleSelect(opt)}
                className="w-full text-left px-4 py-3 hover:bg-cream transition-colors border-b border-cream-dark/40 last:border-0 flex items-center justify-between gap-3 group"
              >
                <div className="flex-1 min-w-0">
                  {/* Kode pos — menonjol */}
                  <span className="block text-[0.92rem] font-bold text-brown">
                    {opt.kodePos}
                  </span>
                  {/* Detail wilayah */}
                  <span className="block text-[0.72rem] text-text-light truncate mt-0.5">
                    {[opt.kelurahan, opt.kecamatan, opt.kota]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </div>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-4 h-4 text-cream-dark group-hover:text-brown transition-colors shrink-0"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error / Hint text */}
      {error ? (
        <p className="text-[0.72rem] text-red-500 font-medium flex items-center gap-1">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-3 h-3 shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </p>
      ) : searchQuery ? (
        <p className="text-[0.72rem] text-[#4A7C59] font-medium flex items-center gap-1">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-3 h-3 shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
          Saran kode pos berdasarkan kelurahan yang dipilih.
        </p>
      ) : (
        <p className="text-[0.72rem] text-text-light font-light">
          Digunakan untuk kalkulasi ongkos kirim.
        </p>
      )}
    </div>
  );
}
