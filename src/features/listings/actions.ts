import { supabase } from '@/lib/supabase/client';

export async function createListingAction(listing: any) {
  const { data, error } = await supabase.from('food_listings').insert(listing).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateListingAction(id: string, updates: any) {
  const { data, error } = await supabase.from('food_listings').update(updates).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteListingAction(id: string) {
  const { error } = await supabase.from('food_listings').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
