// Shared Product type used by API routes and frontend components
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  // Mapped as imageUrl for ProductCard compatibility
  imageUrl?: string;
  description: string;
  category: string;
  creator: string;
  isBestseller: boolean;
  storyTag: string | null;
  badge: string | null;
  createdAt: Date | string;
}
