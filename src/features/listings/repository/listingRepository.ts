import { supabase } from '@/lib/supabase/client';
import { FoodListing } from '@/core/types/database';

export const listingRepository = {
  async getListingsByApartment(apartmentId: string): Promise<{ data: FoodListing[] | null; error: any }> {
    const { data, error } = await supabase
      .from('food_listings')
      .select('*')
      .eq('apartment_id', apartmentId)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async createListing(listing: Partial<FoodListing>): Promise<{ data: FoodListing | null; error: any }> {
    const { data, error } = await supabase
      .from('food_listings')
      .insert(listing)
      .select()
      .single();
    return { data, error };
  },

  async updateListing(id: string, updates: Partial<FoodListing>): Promise<{ data: FoodListing | null; error: any }> {
    const { data, error } = await supabase
      .from('food_listings')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    return { data, error };
  },

  async deleteListing(id: string): Promise<{ error: any }> {
    const { error } = await supabase
      .from('food_listings')
      .delete()
      .eq('id', id);
    return { error };
  }
};
