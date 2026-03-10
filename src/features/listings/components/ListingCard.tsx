'use client';

import { FoodListing } from '@/core/types/database';
import { motion } from 'motion/react';
import { Clock, ShoppingBag, User, Star, MapPin } from 'lucide-react';
import Image from 'next/image';

interface Props {
  listing: FoodListing;
  onOrder: (listing: FoodListing) => void;
}

export default function ListingCard({ listing, onOrder }: Props) {
  const isSoldOut = listing.quantity === 0;
  const isLimited = listing.quantity > 0 && listing.quantity <= 3;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl border border-zinc-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={listing.image_url || `https://picsum.photos/seed/${listing.id}/800/600`}
          alt={listing.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${
            isSoldOut ? 'bg-red-500 text-white' : 
            isLimited ? 'bg-amber-400 text-zinc-900' : 
            'bg-emerald-500 text-white'
          }`}>
            {isSoldOut ? 'Sold Out' : isLimited ? `Only ${listing.quantity} Left` : 'Available'}
          </span>
        </div>
        {listing.can_deliver && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-bold text-emerald-600">
            <MapPin className="w-3 h-3" />
            Delivery
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-zinc-900 leading-tight">{listing.title}</h3>
          <div className="text-right">
            <span className="text-xl font-black text-emerald-600">₹{listing.pickup_price}</span>
          </div>
        </div>

        <p className="text-zinc-500 text-sm line-clamp-2 mb-4 h-10">
          {listing.description}
        </p>

        <div className="flex items-center gap-4 text-xs text-zinc-400 mb-6">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {listing.cooking_time_minutes} mins
          </div>
          <div className="flex items-center gap-1">
            <ShoppingBag className="w-3.5 h-3.5" />
            {listing.quantity} portions
          </div>
        </div>

        <button
          onClick={() => onOrder(listing)}
          disabled={isSoldOut}
          className={`w-full py-3 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
            isSoldOut 
              ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed' 
              : 'bg-zinc-900 text-white hover:bg-emerald-600 shadow-lg shadow-zinc-200'
          }`}
        >
          {isSoldOut ? 'Unavailable' : 'Order Now'}
        </button>
      </div>
    </motion.div>
  );
}
