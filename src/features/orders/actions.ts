import { supabase } from '@/lib/supabase/client';

export async function createOrderAction(order: any) {
  const { data, error } = await supabase.from('orders').insert(order).select().single();
  if (error) throw new Error(error.message);
  
  // Decrement quantity
  await supabase.rpc('decrement_listing_quantity', { 
    row_id: order.listing_id, 
    amount: order.quantity 
  });
  
  return data;
}

export async function updateOrderStatusAction(orderId: string, status: string) {
  const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
  if (error) throw new Error(error.message);
}
