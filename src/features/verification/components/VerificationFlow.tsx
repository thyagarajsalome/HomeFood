'use client';

import React, { useState } from 'react';
import { requestVerificationAction } from '../actions';
import { motion } from 'motion/react';
import { ShieldCheck, Upload, Home, Loader2, CheckCircle } from 'lucide-react';

interface Props {
  userId: string;
  onSuccess: () => void;
}

export default function VerificationFlow({ userId, onSuccess }: Props) {
  const [step, setStep] = useState<'info' | 'upload' | 'success'>('info');
  const [flatNumber, setFlatNumber] = useState('');
  const [kitchenImage, setKitchenImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    setLoading(true);
    try {
      // In a real app, we'd upload to Supabase Storage first.
      // Here we'll use a placeholder URL.
      const imageUrl = `https://picsum.photos/seed/kitchen-${userId}/800/600`;
      await requestVerificationAction(userId, imageUrl, flatNumber);
      setStep('success');
    } catch (err: any) {
      alert(err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 bg-white rounded-3xl shadow-xl border border-zinc-100">
      {step === 'info' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900">Cook Verification</h2>
            <p className="text-zinc-500 mt-2">To ensure trust, we verify all cooks in the community.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Flat Number</label>
              <div className="relative">
                <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input
                  type="text"
                  placeholder="e.g. A-402"
                  value={flatNumber}
                  onChange={(e) => setFlatNumber(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>
            <button
              onClick={() => setStep('upload')}
              disabled={!flatNumber}
              className="w-full py-4 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        </motion.div>
      )}

      {step === 'upload' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-zinc-900">Kitchen Photo</h2>
            <p className="text-zinc-500 mt-2">Upload a clear photo of your kitchen workspace.</p>
          </div>

          <div 
            className="border-2 border-dashed border-zinc-200 rounded-3xl p-12 flex flex-col items-center justify-center gap-4 hover:border-emerald-500 transition-colors cursor-pointer bg-zinc-50"
            onClick={handleUpload}
          >
            {loading ? (
              <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
            ) : (
              <>
                <Upload className="w-10 h-10 text-zinc-300" />
                <p className="text-zinc-400 font-medium">Click to upload or drag & drop</p>
              </>
            )}
          </div>

          <button
            onClick={() => setStep('info')}
            className="w-full py-2 text-zinc-400 font-medium hover:text-zinc-600 transition-colors"
          >
            Go Back
          </button>
        </motion.div>
      )}

      {step === 'success' && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-100">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900">Request Submitted!</h2>
          <p className="text-zinc-500 mt-2 max-w-xs mx-auto">
            Our team will verify your details. You'll need 3 resident endorsements to start selling.
          </p>
          <button
            onClick={onSuccess}
            className="mt-8 w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all shadow-lg"
          >
            Back to Dashboard
          </button>
        </motion.div>
      )}
    </div>
  );
}
