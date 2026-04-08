export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  creator: string;
  imageUrl: string;
  isBestseller?: boolean;
  storyTag?: string;
  badge?: string;
}

export const dummyProducts: Product[] = [
  {
    id: "p1",
    name: "Tas Anyam Pandan Bali",
    price: 245000,
    category: "Kerajinan",
    creator: "Ni Wayan Sari",
    imageUrl:
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80&auto=format&fit=crop",
    isBestseller: true,
    badge: "Story Included",
    storyTag: "Story",
  },
  {
    id: "p2",
    name: "Batik Tulis Motif Kawung",
    price: 580000,
    category: "Fashion",
    creator: "Pak Hendra, Solo",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop&crop=center",
    isBestseller: true,
    badge: "Story Included",
    storyTag: "Story",
  },
  {
    id: "p3",
    name: "Lukisan Cat Air – Sawah Senja",
    price: 1200000,
    category: "Seni",
    creator: "Dian Rahayu",
    imageUrl:
      "https://images.unsplash.com/photo-1591154669695-5f2a8d20c089?w=600&q=80&auto=format&fit=crop",
    isBestseller: true,
    badge: "Story Included",
    storyTag: "Story",
  },
  {
    id: "p4",
    name: "Gelang Perak Ukir Celuk",
    price: 320000,
    category: "Aksesori",
    creator: "Ketut Mahendra",
    imageUrl:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80&auto=format&fit=crop",
    isBestseller: true,
    badge: "Story Included",
    storyTag: "Story",
  },
  {
    id: "p5",
    name: "Kain Tenun Sumba",
    price: 750000,
    category: "Fashion",
    creator: "Sri Maria, NTT",
    imageUrl:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80&auto=format&fit=crop",
    badge: "Story Included",
    storyTag: "Story",
  },
  {
    id: "p6",
    name: "Patung Kayu Jepara",
    price: 450000,
    category: "Kerajinan",
    creator: "Pak Slamet",
    imageUrl:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80&auto=format&fit=crop",
    storyTag: "Story",
  },
  {
    id: "p7",
    name: "Lukisan Abstrak Nusantara",
    price: 950000,
    category: "Seni",
    creator: "Rina Kusuma",
    imageUrl:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "p8",
    name: "Anting Perak Bali",
    price: 180000,
    category: "Aksesori",
    creator: "Made Artini",
    imageUrl:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80&auto=format&fit=crop",
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(price)
    .replace("IDR", "Rp")
    .trim();
}
