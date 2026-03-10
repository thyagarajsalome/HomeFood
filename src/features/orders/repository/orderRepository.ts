import { supabase } from '@/lib/supabase/client';
import { Order, OrderStatus } from '@/core/types/database';

export const orderRepository = {
  async createOrder(order: Partial<Order>): Promise<{ data: Order | null; error: any }> {
    // We use a transaction-like approach or a stored procedure for quantity decrementing in a real app.
    // Here we'll do it via Supabase RPC or simple logic.
    
    const { data, error } = await supabase
      .from('orders')
      .insert(order)
      .select()
      .single();
      
    if (!error && data) {
      // Decrement quantity in food_listings
      await supabase.rpc('decrement_listing_quantity', { 
        row_id: order.listing_id, 
        amount: order.quantity 
      });
    }
    
    return { data, error };
  },

  async getOrdersByUser(userId: string): Promise<{ data: Order[] | null; error: any }> {
    const { data, error } = await supabase
      .from('orders')
      .select('*, listing:food_listings(*)')
      .eq('buyer_id', userId)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<{ error: any }> {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);
    return { error };
  }
};
