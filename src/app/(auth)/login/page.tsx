import LoginForm from '@/features/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 p-4">
      <div className="mb-8 flex flex-col items-center">
        <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
          <span className="text-white text-3xl font-bold">HF</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900">HomeFood</h1>
        <p className="text-zinc-500">Hyperlocal Apartment Marketplace</p>
      </div>
      
      <LoginForm />
      
      <p className="mt-8 text-zinc-400 text-sm">
        By continuing, you agree to our Terms of Service.
      </p>
    </main>
  );
}
