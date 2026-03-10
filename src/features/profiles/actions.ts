import { supabase } from '@/lib/supabase/client';

export async function updateProfileAction(userId: string, updates: any) {
  const { data, error } = await supabase.from('profiles').update(updates).eq('id', userId).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function becomeCookAction(userId: string) {
  const { data, error } = await supabase.from('profiles').update({ role: 'cook' }).eq('id', userId).select().single();
  if (error) throw new Error(error.message);
  return data;
}
