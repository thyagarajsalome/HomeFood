import { supabase } from '@/lib/supabase/client';
import { Apartment } from '@/core/types/database';

export const apartmentRepository = {
  async getAllApartments(): Promise<{ data: Apartment[] | null; error: any }> {
    const { data, error } = await supabase
      .from('apartments')
      .select('*');
    return { data, error };
  },

  async getApartmentById(id: string): Promise<{ data: Apartment | null; error: any }> {
    const { data, error } = await supabase
      .from('apartments')
      .select('*')
      .eq('id', id)
      .single();
    return { data, error };
  },

  async joinApartment(userId: string, apartmentId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .update({ apartment_id: apartmentId })
      .eq('id', userId);
    return { data, error };
  }
};
