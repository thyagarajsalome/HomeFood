import { authRepository } from './repository/authRepository';

export async function loginAction(phone: string) {
  const { data, error } = await authRepository.signInWithPhone(phone);
  if (error) throw new Error(error.message);
  return data;
}

export async function verifyAction(phone: string, token: string) {
  const { data, error } = await authRepository.verifyOtp(phone, token);
  if (error) throw new Error(error.message);
  return data;
}

export async function logoutAction() {
  const { error } = await authRepository.signOut();
  if (error) throw new Error(error.message);
}
