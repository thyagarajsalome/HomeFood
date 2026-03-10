'use client';

import React from 'react';
import { Profile } from '@/core/types/database';
import { motion } from 'motion/react';
import { Star, ShieldCheck, MapPin, Phone, User, Settings, ChevronRight } from 'lucide-react';

interface Props {
  profile: Profile;
  onEdit?: () => void;
}

export default function ProfileCard({ profile, onEdit }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[2.5rem] border border-zinc-100 overflow-hidden shadow-sm"
    >
      <div className="h-32 bg-emerald-600 relative">
        <div className="absolute -bottom-12 left-8 p-1 bg-white rounded-3xl shadow-xl">
          <div className="w-24 h-24 bg-zinc-100 rounded-2xl flex items-center justify-center overflow-hidden">
            <User className="w-12 h-12 text-zinc-300" />
          </div>
        </div>
      </div>

      <div className="pt-16 px-8 pb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-zinc-900">{profile.full_name || 'Anonymous Resident'}</h2>
              {profile.is_verified && (
                <ShieldCheck className="w-5 h-5 text-emerald-500 fill-emerald-50" />
              )}
            </div>
            <p className="text-zinc-400 font-bold text-xs uppercase tracking-widest mt-1">
              {profile.role} • {profile.flat_number || 'Flat Not Set'}
            </p>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
              <Star className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              <span className="text-emerald-700 font-black">{profile.reputation_score}</span>
            </div>
            <p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">Reputation Score</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
            <p className="text-[10px] text-zinc-400 font-bold uppercase mb-1">Phone Number</p>
            <p className="text-zinc-900 font-bold flex items-center gap-2">
              <Phone className="w-4 h-4 text-zinc-400" />
              {profile.phone || 'Not Linked'}
            </p>
          </div>
          <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
            <p className="text-[10px] text-zinc-400 font-bold uppercase mb-1">Apartment</p>
            <p className="text-zinc-900 font-bold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-zinc-400" />
              {profile.apartment_id ? 'Verified Resident' : 'Not Joined'}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full p-4 bg-zinc-50 hover:bg-zinc-100 rounded-2xl border border-zinc-100 flex items-center justify-between group transition-all">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl shadow-sm">
                <Settings className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
              </div>
              <span className="font-bold text-zinc-700 group-hover:text-zinc-900 transition-colors">Account Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-300 group-hover:text-zinc-900 transition-all" />
          </button>
          
          {profile.role === 'buyer' && (
            <button className="w-full p-4 bg-emerald-50 hover:bg-emerald-100 rounded-2xl border border-emerald-100 flex items-center justify-between group transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                </div>
                <span className="font-bold text-emerald-700">Become a Cook</span>
              </div>
              <ChevronRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-all" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
