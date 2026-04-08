import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing items first (idempotent seed)
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // 1. Create Categories first
  console.log("📂 Creating categories...");
  const categoriesData = [
    { name: "Kerajinan", imageUrl: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80" },
    { name: "Fashion", imageUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80" },
    { name: "Seni", imageUrl: "https://images.unsplash.com/photo-1591154669695-5f2a8d20c089?w=600&q=80" },
    { name: "Aksesori", imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80" },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoriesData) {
    const createdCat = await prisma.category.create({
      data: cat,
    });
    categories[cat.name] = createdCat.id;
  }

  // 2. Create Products
  console.log("📦 Creating products...");
  const productsData = [
    {
      name: "Tas Anyam Pandan Bali",
      price: 245000,
      categoryId: categories["Kerajinan"],
      creator: "Ni Wayan Sari",
      image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80&auto=format&fit=crop",
      description: "Tas anyam tradisional Bali yang dibuat dari daun pandan pilihan. Setiap helai dianyam dengan teknik turun-temurun oleh tangan terampil pengrajin lokal Ni Wayan Sari dari Desa Bali Aga.",
      isBestseller: true,
      badge: "Story Included",
      storyTag: "Story",
    },
    {
      name: "Batik Tulis Motif Kawung",
      price: 580000,
      categoryId: categories["Fashion"],
      creator: "Pak Hendra, Solo",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop&crop=center",
      description: "Batik tulis asli Solo dengan motif kawung klasik yang penuh filosofi. Dibuat oleh Pak Hendra menggunakan canting tradisional dan pewarna alami. Setiap lembar membutuhkan waktu 2–3 minggu pengerjaan.",
      isBestseller: true,
      badge: "Story Included",
      storyTag: "Story",
    },
    {
      name: "Lukisan Cat Air – Sawah Senja",
      price: 1200000,
      categoryId: categories["Seni"],
      creator: "Dian Rahayu",
      image: "https://images.unsplash.com/photo-1591154669695-5f2a8d20c089?w=600&q=80&auto=format&fit=crop",
      description: "Lukisan cat air yang menangkap keindahan sawah di sore hari dengan cahaya keemasan. Karya Dian Rahayu menghadirkan nuansa tenang dan damai pedesaan Jawa yang autentik.",
      isBestseller: true,
      badge: "Story Included",
      storyTag: "Story",
    },
    {
      name: "Gelang Perak Ukir Celuk",
      price: 320000,
      categoryId: categories["Aksesori"],
      creator: "Ketut Mahendra",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80&auto=format&fit=crop",
      description: "Gelang perak buatan tangan dari Desa Celuk, sentra kerajinan perak Bali. Ukirannya menggambarkan motif bunga-bungaan tradisional yang halus dan detail, dikerjakan oleh pengrajin Ketut Mahendra.",
      isBestseller: true,
      badge: "Story Included",
      storyTag: "Story",
    },
    {
      name: "Kain Tenun Sumba",
      price: 750000,
      categoryId: categories["Fashion"],
      creator: "Sri Maria, NTT",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80&auto=format&fit=crop",
      description: "Kain tenun ikat khas Sumba dengan motif patola ratu yang kaya warna. Ditenun selama berminggu-minggu oleh Sri Maria menggunakan alat tenun bukan mesin dan benang alami yang diwarnai dari tanaman setempat.",
      isBestseller: false,
      badge: "Story Included",
      storyTag: "Story",
    },
    {
      name: "Patung Kayu Jepara",
      price: 450000,
      categoryId: categories["Kerajinan"],
      creator: "Pak Slamet",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80&auto=format&fit=crop",
      description: "Patung kayu jati ukiran tangan dari Jepara, kota ukir dunia. Pak Slamet menuangkan keahlian puluhan tahunnya ke dalam setiap detail patung yang mengangkat motif dan cerita rakyat Nusantara.",
      isBestseller: false,
      badge: null,
      storyTag: "Story",
    },
    {
      name: "Lukisan Abstrak Nusantara",
      price: 950000,
      categoryId: categories["Seni"],
      creator: "Rina Kusuma",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80&auto=format&fit=crop",
      description: "Lukisan abstrak ekspresif yang mengeksplorasi identitas Nusantara melalui warna-warna tanah dan garis-garis dinamis. Rina Kusuma terinspirasi dari keberagaman budaya dan alam Indonesia.",
      isBestseller: false,
      badge: null,
      storyTag: null,
    },
    {
      name: "Anting Perak Bali",
      price: 180000,
      categoryId: categories["Aksesori"],
      creator: "Made Artini",
      image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80&auto=format&fit=crop",
      description: "Anting perak cantik bergaya Bali dengan ornamen bunga frangipani yang elegan. Dibuat oleh Made Artini dengan teknik granulasi tradisional Bali, cocok untuk tampilan casual hingga formal.",
      isBestseller: false,
      badge: null,
      storyTag: null,
    },
  ];

  for (const product of productsData) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log(`✅ Seeded ${productsData.length} products successfully.`);

  // 3. Create admin user
  const adminEmail = "admin@tintatutur.com";
  
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: "admin123",
      role: "admin",
    },
  });
  console.log(`✅ Default admin user created (admin@tintatutur.com)`);

}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

