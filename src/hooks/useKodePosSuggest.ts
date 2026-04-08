"use client";

import { useState, useCallback, useRef } from "react";

export type KodePosOption = {
  kodePos: string;
  kelurahan: string;
  kecamatan: string;
  kota: string;
  propinsi: string;
};

type UseKodePosSuggestReturn = {
  suggestions: KodePosOption[];
  isLoading: boolean;
  fetchSuggestions: (query: string, provinsi?: string) => void;
  clearSuggestions: () => void;
};

// -----------------------------------------------------------------------
// useKodePosSuggest
//
// Hook untuk mengambil saran kode pos dari /api/kodepos berdasarkan
// nama kelurahan/kecamatan. Data bersumber dari:
// https://github.com/codestorm-official/kodepos-api (CSV per provinsi)
// -----------------------------------------------------------------------
export function useKodePosSuggest(): UseKodePosSuggestReturn {
  const [suggestions, setSuggestions] = useState<KodePosOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchSuggestions = useCallback((query: string, provinsi?: string) => {
    if (abortRef.current) abortRef.current.abort();
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query || query.trim().length < 2) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    debounceRef.current = setTimeout(async () => {
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const params = new URLSearchParams({ q: query.trim() });
        if (provinsi) params.set("provinsi", provinsi);

        const res = await fetch(`/api/kodepos?${params}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Response not ok");
        const json = await res.json();
        setSuggestions(Array.isArray(json.data) ? json.data : []);
      } catch (err: any) {
        if (err?.name === "AbortError") return;
        console.error("[useKodePosSuggest] error:", err);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);
  }, []);

  const clearSuggestions = useCallback(() => {
    setSuggestions([]);
    setIsLoading(false);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (abortRef.current) abortRef.current.abort();
  }, []);

  return { suggestions, isLoading, fetchSuggestions, clearSuggestions };
}
