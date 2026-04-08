import { NextRequest, NextResponse } from "next/server";

// -----------------------------------------------------------------------
// Konfigurasi Biteship
// Docs: https://biteship.com/docs/api-reference
// -----------------------------------------------------------------------
const BITESHIP_API_KEY =
  process.env.BITESHIP_API_KEY ??
  "biteship_test.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoidGludGF0dXR1ciIsInVzZXJJZCI6IjY5ZDUzMzAwNWY0NjFkMTQ2ZDQ2NzQ0ZCIsImlhdCI6MTc3NTU4MDQ1OH0.6KElZLsOJxKojJipWRZpdOLVGH-npMBo4nkeS85J1xM";

const BITESHIP_BASE_URL = "https://api.biteship.com";

// Kode pos origin: Makassar Pusat
const ORIGIN_POSTAL_CODE = "90111";

// Kurir yang didukung (kosongkan string untuk semua kurir)
const SUPPORTED_COURIERS = "jne,jnt,sicepat,anteraja,wahana,ninja,lion,ide,sap";

// -----------------------------------------------------------------------
// Helper: normalisasi ETD ke string yang ramah UI
// -----------------------------------------------------------------------
function normalizeEtd(range: string | null | undefined): string {
  if (!range) return "-";
  const s = String(range).trim();
  // Contoh Biteship: "1 - 3" atau "1-3"
  if (/^\d/.test(s)) return `${s} hari`;
  return s;
}

// -----------------------------------------------------------------------
// POST /api/ongkir
// Body: { destinationPostalCode: string | number, totalWeightGram: number }
//
// Memanggil Biteship POST /v1/rates/couriers dan mengembalikan
// daftar layanan yang dinormalisasi, diurutkan dari termurah.
// -----------------------------------------------------------------------
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { destinationPostalCode, totalWeightGram } = body;

    // --- Validasi destinationPostalCode ---
    const destPostalStr = String(destinationPostalCode ?? "").trim();
    const destPostalNum = parseInt(destPostalStr, 10);

    if (!destPostalStr || isNaN(destPostalNum) || destPostalNum <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Kode pos tujuan tidak valid. Pastikan kode pos alamat sudah diisi dengan benar.",
          data: [],
        },
        { status: 400 }
      );
    }

    // --- Validasi berat ---
    const weight = Math.max(1, Math.round(Number(totalWeightGram) || 1000));

    const requestBody = {
      origin_postal_code: ORIGIN_POSTAL_CODE,
      destination_postal_code: destPostalStr,
      couriers: SUPPORTED_COURIERS,
      items: [
        {
          name: "Produk Tinta Tutur",
          description: "Produk handmade",
          value: 10000,
          weight,   // gram
          length: 15, // cm
          width: 15,
          height: 10,
        },
      ],
    };

    console.log("[POST /api/ongkir] Mengirim request ke Biteship:", JSON.stringify(requestBody));

    const res = await fetch(`${BITESHIP_BASE_URL}/v1/rates/couriers`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${BITESHIP_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
      cache: "no-store",
    });

    let raw: any;
    try {
      raw = await res.json();
    } catch {
      console.error("[POST /api/ongkir] Gagal parse JSON dari Biteship, status:", res.status);
      return NextResponse.json(
        { success: false, error: "Respons tidak valid dari layanan ongkir.", data: [] },
        { status: 502 }
      );
    }

    console.log("[POST /api/ongkir] Response Biteship:", JSON.stringify(raw).slice(0, 500));

    // Biteship mengembalikan { success: false, error: "..." } saat gagal
    if (!res.ok || raw.success === false) {
      const errMsg = raw?.error ?? `Layanan ongkir error (HTTP ${res.status})`;
      console.error("[POST /api/ongkir] Biteship error:", errMsg);
      return NextResponse.json(
        { success: false, error: errMsg, data: [] },
        { status: 200 } // kembalikan 200 agar frontend bisa baca error message-nya
      );
    }

    // -----------------------------------------------------------------------
    // Mapping response Biteship → ShippingOption[]
    // pricing[n]: { courier_name, courier_code, courier_service_name,
    //               courier_service_code, price, shipment_duration_range }
    // -----------------------------------------------------------------------
    const pricing: any[] = Array.isArray(raw?.pricing) ? raw.pricing : [];

    const data = pricing
      .filter((p) => typeof p.price === "number" && p.price > 0)
      .map((p) => ({
        courier: String(p.courier_name ?? p.courier_code ?? "").toUpperCase(),
        courier_code: String(p.courier_code ?? "").toLowerCase(),
        service: String(p.courier_service_code ?? "").toUpperCase(),
        service_name: String(p.courier_service_name ?? p.courier_service_code ?? ""),
        price: Number(p.price),
        etd: normalizeEtd(p.shipment_duration_range ?? p.shipment_duration_range),
      }))
      .sort((a, b) => a.price - b.price); // termurah dulu

    console.log(`[POST /api/ongkir] Berhasil: ${data.length} layanan tersedia`);

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error("[POST /api/ongkir] Unhandled exception:", err);
    return NextResponse.json(
      { success: false, error: "Gagal menghitung ongkir. Silakan coba lagi.", data: [] },
      { status: 500 }
    );
  }
}
