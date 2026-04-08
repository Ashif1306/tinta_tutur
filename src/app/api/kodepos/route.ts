import { NextRequest, NextResponse } from "next/server";

// -----------------------------------------------------------------------
// Sumber data: https://github.com/codestorm-official/kodepos-api
// Data CSV per provinsi tersedia via GitHub Raw. Format:
// Propinsi, Kota/Kab., Kecamatan, Kelurahan, Kode Pos
// -----------------------------------------------------------------------

const GITHUB_RAW_BASE =
  "https://raw.githubusercontent.com/codestorm-official/kodepos-api/master/data";

// Map nama provinsi (dari wilayah formData) → nama file CSV
const PROVINSI_FILE_MAP: Record<string, string> = {
  "aceh": "nanggroe-aceh-darussalam",
  "nanggroe aceh darussalam": "nanggroe-aceh-darussalam",
  "sumatera utara": "sumatera-utara",
  "sumatera barat": "sumatera-barat",
  "riau": "riau",
  "jambi": "jambi",
  "sumatera selatan": "sumatera-selatan",
  "bengkulu": "bengkulu",
  "lampung": "lampung",
  "kepulauan bangka belitung": "bangka-belitung",
  "bangka belitung": "bangka-belitung",
  "kepulauan riau": "kepulauan-riau",
  "dki jakarta": "dki-jakarta",
  "jakarta": "dki-jakarta",
  "jawa barat": "jawa-barat",
  "jawa tengah": "jawa-tengah",
  "di yogyakarta": "di-yogyakarta",
  "yogyakarta": "di-yogyakarta",
  "jawa timur": "jawa-timur",
  "banten": "banten",
  "bali": "bali",
  "nusa tenggara barat": "nusa-tenggara-barat",
  "nusa tenggara timur": "nusa-tenggara-timur",
  "kalimantan barat": "kalimantan-barat",
  "kalimantan tengah": "kalimantan-tengah",
  "kalimantan selatan": "kalimantan-selatan",
  "kalimantan timur": "kalimantan-timur",
  "kalimantan utara": "kalimantan-utara",
  "sulawesi utara": "sulawesi-utara",
  "sulawesi tengah": "sulawesi-tengah",
  "sulawesi selatan": "sulawesi-selatan",
  "sulawesi tenggara": "sulawesi-tenggara",
  "gorontalo": "gorontalo",
  "sulawesi barat": "sulawesi-barat",
  "maluku": "maluku",
  "maluku utara": "maluku-utara",
  "papua barat": "papua-barat",
  "papua": "papua",
};

// Cache in-memory per file CSV (bertahan selama server hidup)
const csvCache: Record<string, CsvRow[]> = {};

type CsvRow = {
  propinsi: string;
  kota: string;
  kecamatan: string;
  kelurahan: string;
  kodePos: string;
};

// -----------------------------------------------------------------------
// Parse CSV dari string teks
// -----------------------------------------------------------------------
function parseCsv(text: string): CsvRow[] {
  const lines = text.split("\n").slice(1); // skip header
  const rows: CsvRow[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parts = trimmed.split(",");
    if (parts.length < 5) continue;
    rows.push({
      propinsi: parts[0]?.trim() ?? "",
      kota: parts[1]?.trim() ?? "",
      kecamatan: parts[2]?.trim() ?? "",
      kelurahan: parts[3]?.trim() ?? "",
      kodePos: parts[4]?.trim() ?? "",
    });
  }
  return rows;
}

// -----------------------------------------------------------------------
// Ambil dan parse CSV dari GitHub Raw (atau dari cache)
// -----------------------------------------------------------------------
async function fetchCsv(provinsiFile: string): Promise<CsvRow[]> {
  if (csvCache[provinsiFile]) return csvCache[provinsiFile];

  const url = `${GITHUB_RAW_BASE}/${provinsiFile}.csv`;
  console.log("[GET /api/kodepos] Fetch CSV:", url);

  const res = await fetch(url, { cache: "force-cache" });
  if (!res.ok) throw new Error(`CSV fetch failed: ${res.status} for ${url}`);

  const text = await res.text();
  const rows = parseCsv(text);
  csvCache[provinsiFile] = rows;
  return rows;
}

// -----------------------------------------------------------------------
// Normalize string untuk pencarian case-insensitive tanpa spasi ekstra
// -----------------------------------------------------------------------
function normalize(s: string): string {
  return s.toLowerCase().trim().replace(/\s+/g, " ");
}

// -----------------------------------------------------------------------
// GET /api/kodepos?q=<kelurahan_atau_kecamatan>&provinsi=<nama_provinsi>
//
// Mencari kode pos berdasarkan nama kelurahan/kecamatan dari data
// CSV di https://github.com/codestorm-official/kodepos-api
//
// Response: { data: KodePosResult[] }
// -----------------------------------------------------------------------
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const provinsi = searchParams.get("provinsi")?.trim() ?? "";

  if (query.length < 2) {
    return NextResponse.json({ data: [] });
  }

  // Tentukan file CSV yang akan di-fetch
  const provinsiKey = normalize(provinsi);
  let csvFile = PROVINSI_FILE_MAP[provinsiKey];

  // Fallback: coba nasional.csv kalau provinsi tidak diketahui
  if (!csvFile) {
    csvFile = "nasional";
  }

  try {
    let rows: CsvRow[];
    try {
      rows = await fetchCsv(csvFile);
    } catch {
      // Fallback ke nasional.csv
      console.warn(`[GET /api/kodepos] Gagal fetch ${csvFile}.csv, fallback ke nasional`);
      rows = await fetchCsv("nasional");
    }

    const q = normalize(query);

    // Cari baris yang cocok di kelurahan atau kecamatan
    const matched = rows.filter(
      (row) =>
        normalize(row.kelurahan).includes(q) ||
        normalize(row.kecamatan).includes(q)
    );

    // Deduplicate berdasarkan kode pos
    const seen = new Set<string>();
    const data: {
      kodePos: string;
      kelurahan: string;
      kecamatan: string;
      kota: string;
      propinsi: string;
    }[] = [];

    for (const row of matched) {
      if (!row.kodePos || seen.has(row.kodePos)) continue;
      seen.add(row.kodePos);
      data.push({
        kodePos: row.kodePos,
        kelurahan: row.kelurahan,
        kecamatan: row.kecamatan,
        kota: row.kota,
        propinsi: row.propinsi,
      });
    }

    // Urutkan: exact match kelurahan dulu, lalu kecamatan
    data.sort((a, b) => {
      const aExact = normalize(a.kelurahan).startsWith(q);
      const bExact = normalize(b.kelurahan).startsWith(q);
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;
      return a.kodePos.localeCompare(b.kodePos);
    });

    console.log(
      `[GET /api/kodepos] q="${query}" provinsi="${provinsi}" → ${data.length} hasil`
    );

    return NextResponse.json({ data });
  } catch (err) {
    console.error("[GET /api/kodepos] error:", err);
    return NextResponse.json(
      { data: [], error: "Gagal mengambil data kode pos." },
      { status: 500 }
    );
  }
}
