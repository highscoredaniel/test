export type Category =
  | "all"
  | "cherry"
  | "alps"
  | "topre"
  | "linear"
  | "tactile"
  | "clicky";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Exclude<Category, "all">;
  description: string;
  detailDescription: string;
  images: string[];
  badge?: "new" | "sale" | "best" | "limited";
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  specs: {
    material: string;
    size: string;
    weight: string;
    color: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderInfo {
  orderId: string;
  orderName: string;
  amount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  addressDetail: string;
}
