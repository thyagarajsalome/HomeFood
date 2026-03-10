import { supabase } from '@/lib/supabase/client';
import { Rating } from '@/core/types/database';

export const ratingRepository = {
  async createRating(rating: Partial<Rating>): Promise<{ data: Rating | null; error: any }> {
    const { data, error } = await supabase
      .from('ratings')
      .insert(rating)
      .select()
      .single();
    return { data, error };
  },

  async getRatingsForCook(cookId: string): Promise<{ data: Rating[] | null; error: any }> {
    const { data, error } = await supabase
      .from('ratings')
      .select('*, rater:profiles(*)')
      .eq('ratee_id', cookId)
      .order('created_at', { ascending: false });
    return { data, error };
  }
};
