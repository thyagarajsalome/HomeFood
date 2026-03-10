import { supabase } from '@/lib/supabase/client';

export async function requestVerificationAction(userId: string, kitchenImageUrl: string, flatNumber: string) {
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
    
  if (error) throw new Error(error.message);
  return data;
}

export async function endorseCookAction(cookId: string, residentId: string) {
  // Logic for resident endorsement
  const { error } = await supabase.rpc('endorse_cook', { cook_id: cookId, resident_id: residentId });
  if (error) throw new Error(error.message);
}
