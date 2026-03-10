import { supabase } from '@/lib/supabase/client';
import { Profile } from '@/core/types/database';

export const profileRepository = {
  async getProfile(userId: string): Promise<{ data: Profile | null; error: any }> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    return { data, error };
  },

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<{ data: Profile | null; error: any }> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    return { data, error };
  },

  async requestVerification(userId: string, kitchenImageUrl: string, flatNumber: string) {
    // 1. Update profile with flat number
    await supabase.from('profiles').update({ flat_number: flatNumber }).eq('id', userId);
    
    // 2. Create verification request
    const { data, error } = await supabase
      .from('verification_requests')
      .insert({
        user_id: userId,
        kitchen_image_url: kitchenImageUrl,
        status: 'pending'
      })
      .select()
      .single();
      
    return { data, error };
  }
};
