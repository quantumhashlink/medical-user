export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: "customer" | "vendor" | "super_admin";
  phone?: string;
  is_email_verified: boolean;
  profile?: UserProfile;
  created_at: string;
}

export interface UserProfile {
  avatar: string | null;
  date_of_birth: string | null;
  gender: string;
  address_line_1: string;
  address_line_2: string;
  city: string;
  state: string;
  country: string;
  zip_code: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo: string | null;
  banner: string | null;
  city: string;
  country: string;
  rating: number;
  total_sales: number;
  is_featured: boolean;
  status?: string;
  email?: string;
  phone?: string;
  created_at?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image: string | null;
  parent: number | null;
  children?: Category[];
  sort_order: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  generic_name?: string;
  description?: string;
  short_description?: string;
  manufacturer?: string;
  brand?: string;
  medicine_type: "otc" | "prescription" | "generic" | "branded";
  price: number;
  discount_price: number | null;
  effective_price: number;
  discount_percentage: number;
  currency: string;
  sku?: string;
  stock_quantity: number;
  low_stock_threshold?: number;
  dosage_form?: string;
  strength?: string;
  pack_size?: string;
  requires_prescription: boolean;
  is_active?: boolean;
  is_featured: boolean;
  total_sold?: number;
  avg_rating: number;
  review_count: number;
  expiry_date?: string;
  primary_image: string | null;
  images?: ProductImage[];
  store: string;
  store_name: string;
  store_slug?: string;
  category: number | null;
  category_name?: string;
  created_at?: string;
}

export interface ProductImage {
  id: number;
  image: string;
  alt_text: string;
  is_primary: boolean;
  sort_order: number;
}

export interface CartItem {
  id: number;
  product: string;
  product_detail: Product;
  quantity: number;
  line_total: number;
  added_at: string;
}

export interface Cart {
  id: number;
  items: CartItem[];
  total_items: number;
  subtotal: number;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  product: string | null;
  product_name: string;
  product_sku: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface ShippingAddress {
  full_name: string;
  phone: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  country: string;
  zip_code: string;
}

export interface Order {
  id: string;
  order_number: string;
  store: string;
  store_name: string;
  status: OrderStatus;
  payment_status: string;
  payment_method: string;
  subtotal: number;
  shipping_cost: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  notes: string;
  tracking_number: string;
  items?: OrderItem[];
  shipping_address?: ShippingAddress;
  item_count: number;
  ordered_at: string;
  confirmed_at?: string;
  shipped_at?: string;
  delivered_at?: string;
  cancelled_at?: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export interface Review {
  id: number;
  user: number;
  user_name: string;
  rating: number;
  title: string;
  comment: string;
  is_verified_purchase: boolean;
  created_at: string;
}

export interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  data: Record<string, string>;
  created_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}
