import { Product, ProductImage, Category, Order, OrderItem, User } from "@prisma/client";

// Extended types with relations
export type ProductWithImages = Product & {
  images: ProductImage[];
  category: Category;
};

export type OrderWithItems = Order & {
  items: (OrderItem & {
    product: Product;
  })[];
  user?: User | null;
};

// Cart types
export interface CartItem {
  productId: string;
  title: string;
  titleEn: string;
  price: number;
  discountPrice?: number;
  image: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

// Filter types
export interface ProductFilters {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  style?: string;
  dominantColor?: string;
  search?: string;
  sortBy?: "newest" | "price-asc" | "price-desc";
}

// Language
export type Locale = "fa" | "en";

// Sanity types
export interface SanityProduct {
  _id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  category: {
    name: string;
    slug: string;
  };
  price: number;
  discountPrice?: number;
  dimensions: string;
  material: string;
  materialEn: string;
  year: number;
  style: string;
  styleEn: string;
  dominantColor?: string;
  featured: boolean;
  images: Array<{
    asset: {
      url: string;
    };
    alt: string;
  }>;
}

// Payment types
export interface ZarinpalPaymentRequest {
  amount: number;
  description: string;
  email?: string;
  mobile?: string;
  callback_url: string;
}

export interface ZarinpalPaymentResponse {
  data: {
    code: number;
    message: string;
    authority: string;
    fee_type: string;
    fee: number;
  };
  errors: any[];
}

export interface ZarinpalVerifyRequest {
  authority: string;
  amount: number;
}

export interface ZarinpalVerifyResponse {
  data: {
    code: number;
    message: string;
    card_hash: string;
    card_pan: string;
    ref_id: number;
    fee_type: string;
    fee: number;
  };
  errors: any[];
}
