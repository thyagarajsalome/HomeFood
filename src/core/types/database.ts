/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'buyer' | 'cook' | 'admin';
export type OrderStatus = 'pending' | 'accepted' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'refunded';

export interface Apartment {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  radius_meters: number;
  created_at: string;
}

export interface Profile {
  id: string;
  apartment_id: string | null;
  role: UserRole;
  full_name: string | null;
  phone: string | null;
  flat_number: string | null;
  is_verified: boolean;
  reputation_score: number;
  created_at: string;
}

export interface FoodListing {
  id: string;
  cook_id: string;
  apartment_id: string;
  title: string;
  description: string | null;
  quantity: number;
  pickup_price: number | null;
  delivery_price: number | null;
  can_pickup: boolean;
  can_deliver: boolean;
  cooking_time_minutes: number | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  buyer_id: string;
  listing_id: string;
  apartment_id: string;
  quantity: number;
  total_price: number;
  status: OrderStatus;
  payment_status: PaymentStatus;
  created_at: string;
}

export interface Rating {
  id: string;
  order_id: string;
  rater_id: string;
  ratee_id: string;
  score: number;
  comment: string | null;
  created_at: string;
}

export interface VerificationRequest {
  id: string;
  user_id: string;
  kitchen_image_url: string;
  endorsements_count: number;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}
