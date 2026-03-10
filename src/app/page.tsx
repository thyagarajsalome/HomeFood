'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Profile, Apartment, FoodListing } from '@/core/types/database';
import { authRepository } from '@/features/auth/repository/authRepository';
import { listingRepository } from '@/features/listings/repository/listingRepository';
import { orderRepository } from '@/features/orders/repository/orderRepository';
import GeofenceGuard from '@/features/verification/components/GeofenceGuard';
import ListingCard from '@/features/listings/components/ListingCard';
import CreateListingForm from '@/features/listings/components/CreateListingForm';
import OrderList from '@/features/orders/components/OrderList';
import ProfileCard from '@/features/profiles/components/ProfileCard';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, LogOut, User, ShoppingCart, Search, Filter, Loader2, Building2, ShoppingBag } from 'lucide-react';

export default function HomePage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [apartment, setApartment] = useState<Apartment | null>(null);
  const [listings, setListings] = useState<FoodListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  const [view, setView] = useState<'home' | 'orders' | 'profile'>('home');
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        window.location.href = '/login';
        return;
      }
      setUser(session.user);
      fetchProfile(session.user.id);
    };

    checkAuth();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await authRepository.getUserProfile(userId);
    if (data) {
      setProfile(data);
      if (data.apartment) {
        setApartment(data.apartment);
        fetchListings(data.apartment_id);
      }
    }
    setLoading(false);
  };

  const fetchListings = async (apartmentId: string) => {
    const { data } = await listingRepository.getListingsByApartment(apartmentId);
    setListings(data || []);
  };

  const fetchOrders = async () => {
    if (!user) return;
    setOrdersLoading(true);
    const { data } = await orderRepository.getOrdersByUser(user.id);
    setOrders(data || []);
    setOrdersLoading(false);
  };

  useEffect(() => {
    if (view === 'orders') {
      fetchOrders();
    }
  }, [view]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
      </div>
    );
  }

  if (!profile?.apartment_id) {
    return (
      <main className="min-h-screen bg-zinc-50 py-12">
        <GeofenceGuard 
          userId={user.id} 
          onJoined={(id) => fetchProfile(user.id)} 
        />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold">HF</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-zinc-900 leading-none">HomeFood</h1>
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                <Building2 className="w-2.5 h-2.5" />
                {apartment?.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setView('orders')}
              className={`p-2.5 rounded-xl transition-colors relative ${view === 'orders' ? 'bg-emerald-50 text-emerald-600' : 'hover:bg-zinc-100 text-zinc-600'}`}
            >
              <ShoppingCart className="w-5 h-5" />
              {orders.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
              )}
            </button>
            <button 
              onClick={() => setView('profile')}
              className={`p-2.5 rounded-xl transition-colors ${view === 'profile' ? 'bg-emerald-50 text-emerald-600' : 'hover:bg-zinc-100 text-zinc-600'}`}
            >
              <User className="w-5 h-5" />
            </button>
            <button 
              onClick={handleLogout}
              className="p-2.5 hover:bg-red-50 text-zinc-400 hover:text-red-500 rounded-xl transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {view === 'home' && (
        <>
          {/* Hero / Search */}
          <section className="px-4 py-8 max-w-7xl mx-auto">
            <div className="bg-emerald-600 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-emerald-200/50">
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                  Homemade food from your neighbors.
                </h2>
                <p className="text-emerald-100 text-lg mb-8 font-medium">
                  Fresh, healthy, and authentic meals cooked right in your apartment community.
                </p>
                
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <input 
                      type="text" 
                      placeholder="Search for biryani, pasta, desserts..."
                      className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl text-zinc-900 font-medium outline-none shadow-lg"
                    />
                  </div>
                  <button className="px-8 py-4 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-zinc-800 transition-colors shadow-lg">
                    Explore Now
                  </button>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/30 rounded-full blur-3xl"></div>
              <div className="absolute right-10 top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            </div>
          </section>

          {/* Main Content */}
          <main className="px-4 pb-24 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-zinc-900">Available Today</h3>
                <p className="text-zinc-500 text-sm">Freshly prepared dishes near you</p>
              </div>
              <div className="flex gap-2">
                <button className="p-3 bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors">
                  <Filter className="w-5 h-5 text-zinc-600" />
                </button>
                {profile.role === 'cook' && profile.is_verified && (
                  <button 
                    onClick={() => setShowCreate(true)}
                    className="flex items-center gap-2 px-5 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                  >
                    <Plus className="w-5 h-5" />
                    Post Dish
                  </button>
                )}
                {profile.role === 'buyer' && (
                  <button className="px-5 py-3 bg-zinc-100 text-zinc-600 font-bold rounded-xl hover:bg-zinc-200 transition-all">
                    Become a Cook
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {listings.map((listing) => (
                  <div key={listing.id}>
                    <ListingCard 
                      listing={listing} 
                      onOrder={(l) => alert(`Ordering ${l.title}`)} 
                    />
                  </div>
                ))}
              </AnimatePresence>
            </div>

            {listings.length === 0 && (
              <div className="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-zinc-100">
                <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="w-10 h-10 text-zinc-200" />
                </div>
                <h4 className="text-xl font-bold text-zinc-900">No dishes yet</h4>
                <p className="text-zinc-400 mt-2">Be the first one to share a meal with your neighbors!</p>
              </div>
            )}
          </main>
        </>
      )}

      {view === 'orders' && (
        <main className="px-4 py-12 max-w-4xl mx-auto pb-24">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-zinc-900">My Orders</h2>
            <p className="text-zinc-500 mt-1">Track your community meal history</p>
          </div>
          <OrderList orders={orders} loading={ordersLoading} />
        </main>
      )}

      {view === 'profile' && (
        <main className="px-4 py-12 max-w-2xl mx-auto pb-24">
          <ProfileCard profile={profile} />
        </main>
      )}

      {/* Create Modal */}
      <AnimatePresence>
        {showCreate && (
          <CreateListingForm 
            apartmentId={profile.apartment_id!} 
            cookId={user.id} 
            onClose={() => setShowCreate(false)}
            onSuccess={() => {
              setShowCreate(false);
              fetchListings(profile.apartment_id!);
            }}
          />
        )}
      </AnimatePresence>

      {/* Bottom Nav (Mobile) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-zinc-900/90 backdrop-blur-lg px-6 py-4 rounded-3xl border border-white/10 flex items-center gap-12 shadow-2xl z-50">
        <button 
          onClick={() => setView('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${view === 'home' ? 'text-emerald-400' : 'text-zinc-400 hover:text-white'}`}
        >
          <Building2 className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Home</span>
        </button>
        <button 
          onClick={() => setView('orders')}
          className={`flex flex-col items-center gap-1 transition-colors ${view === 'orders' ? 'text-emerald-400' : 'text-zinc-400 hover:text-white'}`}
        >
          <ShoppingCart className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Orders</span>
        </button>
        <button 
          onClick={() => setView('profile')}
          className={`flex flex-col items-center gap-1 transition-colors ${view === 'profile' ? 'text-emerald-400' : 'text-zinc-400 hover:text-white'}`}
        >
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Profile</span>
        </button>
      </nav>
    </div>
  );
}

