"use client";

import { useState, useEffect } from 'react';

const BASE_URL = "https://ibnux.github.io/data-indonesia";

type WilayahInput = {
  id: string;
  nama: string;
};

type Wilayah = {
  id: string;
  name: string;
};

export function useWilayah() {
  const [provinces, setProvinces] = useState<Wilayah[]>([]);
  const [cities, setCities] = useState<Wilayah[]>([]);
  const [districts, setDistricts] = useState<Wilayah[]>([]);
  const [subdistricts, setSubdistricts] = useState<Wilayah[]>([]);

  const formatRegionName = (name: string): string => {
    if (!name) return name;
    
    // 1. Title Case
    let formatted = name.toLowerCase()
      .split(' ')
      .filter(Boolean)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    // 2. Prefixes to separate (e.g. Pondokmelati -> Pondok Melati)
    const prefixes = [
      "Pondok", "Rawa", "Medan", "Bantar", "Mustika", "Jati", 
      "Bukit", "Gunung", "Tanjung", "Muara", "Teluk", "Kebon", 
      "Pasar", "Kampung", "Kayu", "Batu", "Simpang", "Kelapa", "Pulo"
    ];

    for (const prefix of prefixes) {
      const regex = new RegExp(`^(${prefix})([a-z])`, "i");
      if (regex.test(formatted)) {
        formatted = formatted.replace(regex, (match, p1, p2) => `${p1} ${p2.toUpperCase()}`);
        break; // process one prefix at a time
      }
    }
    return formatted;
  };

  const mapData = (data: WilayahInput[]): Wilayah[] => {
    return data.map(item => ({ id: item.id, name: formatRegionName(item.nama) }));
  };

  // Fetch provinces on mount
  useEffect(() => {
    fetch(`${BASE_URL}/provinsi.json`)
      .then(res => res.json())
      .then(data => setProvinces(mapData(data)))
      .catch(console.error);
  }, []);

  const getCities = async (provinceId: string) => {
    setCities([]);
    setDistricts([]);
    setSubdistricts([]);
    if (!provinceId) return;
    try {
      const res = await fetch(`${BASE_URL}/kabupaten/${provinceId}.json`);
      const data = await res.json();
      setCities(mapData(data));
    } catch (e) {
      console.error(e);
    }
  };

  const getDistricts = async (cityId: string) => {
    setDistricts([]);
    setSubdistricts([]);
    if (!cityId) return;
    try {
      const res = await fetch(`${BASE_URL}/kecamatan/${cityId}.json`);
      const data = await res.json();
      setDistricts(mapData(data));
    } catch (e) {
      console.error(e);
    }
  };

  const getSubdistricts = async (districtId: string) => {
    setSubdistricts([]);
    if (!districtId) return;
    try {
      const res = await fetch(`${BASE_URL}/kelurahan/${districtId}.json`);
      const data = await res.json();
      setSubdistricts(mapData(data));
    } catch (e) {
      console.error(e);
    }
  };

  return {
    provinces,
    cities,
    districts,
    subdistricts,
    getCities,
    getDistricts,
    getSubdistricts,
  };
}
