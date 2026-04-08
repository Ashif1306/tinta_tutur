import { NextRequest, NextResponse } from "next/server";

// API key dari environment variable (aman, tidak expose ke client)
const KOMERCE_API_KEY = process.env.RAJAONGKIR_API_KEY ?? "dqycwvhVe8e8c43b31fd9951VwgouurS";

// Base URL RajaOngkir Komerce (Live Environment)
// Docs: https://collaborator.komerce.id/en/api-reference/rajaongkir
const KOMERCE_BASE_URL = "https://rajaongkir.komerce.id/api/v1";

// -----------------------------------------------------------------------
// GET /api/shipping?q=<city_name>
// Mencari destination code berdasarkan nama kota/kecamatan.
// Endpoint: GET /destination/domestic-destination?search=<q>&limit=<n>
// Response Komerce: { meta: {...}, data: [ { id, label, zip_code } ] }
// Normalized: { data: [ { id, label, zip_code } ] }
// -----------------------------------------------------------------------
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");

  if (!query) {
    return NextResponse.json({ error: "Query diperlukan" }, { status: 400 });
  }

  try {
    const url = `${KOMERCE_BASE_URL}/destination/domestic-destination?search=${encodeURIComponent(query)}&limit=10`;
    console.log("[GET /api/shipping] →", url);

    const res = await fetch(url, {
      headers: { key: KOMERCE_API_KEY },
      cache: "no-store",
    });

    const raw = await res.json();

    if (!res.ok) {
      console.error("[GET /api/shipping] error:", res.status, JSON.stringify(raw));
      return NextResponse.json(
        { error: `Layanan ongkir error (${res.status})`, _raw: raw },
        { status: res.status }
      );
    }

    // Komerce response: { meta: { message: "Success" }, data: [ { id, label, zip_code } ] }
    const destinations = Array.isArray(raw?.data)
      ? raw.data.map((d: any) => ({
          id: String(d.id ?? ""),
          label: String(d.label ?? ""),
          zip_code: String(d.zip_code ?? ""),
          // Alias untuk kompatibilitas
          destination_code: String(d.id ?? ""),
          name: String(d.label ?? ""),
          city_name: String(d.label ?? ""),
        }))
      : [];

    console.log(`[GET /api/shipping] q="${query}" → ${destinations.length} results`);
    return NextResponse.json({ data: destinations });
  } catch (err) {
    console.error("[GET /api/shipping] exception:", err);
    return NextResponse.json({ error: "Gagal mengambil data tujuan" }, { status: 500 });
  }
}

// -----------------------------------------------------------------------
// POST /api/shipping
// Body: { origin, destination, weight, courier }
// Endpoint: POST /calculate/domestic-cost
// Response Komerce: { meta: {...}, data: [ { name, description, cost, etd } ] }
// Normalized: { data: [ { service_code, service_name, price, etd } ] }
// -----------------------------------------------------------------------
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { origin, destination, weight, courier } = body;

    if (!origin || !destination || !weight) {
      return NextResponse.json(
        { error: "origin, destination, dan weight wajib diisi" },
        { status: 400 }
      );
    }

    const formData = new URLSearchParams();
    formData.append("origin", String(origin));
    formData.append("destination", String(destination));
    formData.append("weight", String(weight));
    if (courier) formData.append("courier", String(courier));

    const url = `${KOMERCE_BASE_URL}/calculate/domestic-cost`;
    console.log(`[POST /api/shipping] courier=${courier} origin=${origin} dest=${destination} weight=${weight}g`);

    const res = await fetch(url, {
      method: "POST",
      headers: {
        key: KOMERCE_API_KEY,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
      cache: "no-store",
    });

    const raw = await res.json();

    if (!res.ok) {
      console.error(`[POST /api/shipping] Komerce error ${res.status}:`, JSON.stringify(raw));
      return NextResponse.json(
        { error: `Layanan ongkir error (${res.status})`, data: [], _raw: raw },
        { status: res.status }
      );
    }

    // Komerce response: { meta: {...}, data: [ { name, description, cost, etd } ] }
    // "name" = nama kurir, "description" = nama layanan, "cost" = biaya, "etd" = estimasi
    const services: any[] = [];
    if (Array.isArray(raw?.data)) {
      for (const svc of raw.data) {
        const price = Number(svc.cost ?? svc.price ?? 0);
        if (price > 0) {
          services.push({
            service_code: String(svc.service_code ?? svc.code ?? courier ?? "").toUpperCase(),
            service_name: String(svc.description ?? svc.service_name ?? svc.name ?? ""),
            price,
            etd: String(svc.etd ?? "-"),
          });
        }
      }
    }

    console.log(`[POST /api/shipping] courier=${courier} → ${services.length} services`);
    return NextResponse.json({ data: services, _raw: raw });
  } catch (err) {
    console.error("[POST /api/shipping] exception:", err);
    return NextResponse.json({ error: "Gagal menghitung ongkir", data: [] }, { status: 500 });
  }
}
