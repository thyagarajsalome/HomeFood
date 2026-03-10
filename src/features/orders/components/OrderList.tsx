'use client';

import React from 'react';
import { Order } from '@/core/types/database';
import { motion } from 'motion/react';
import { ShoppingBag, Clock, CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';

interface Props {
  orders: (Order & { listing: any })[];
  loading?: boolean;
}

export default function OrderList({ orders, loading }: Props) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4">
        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
        <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Loading Orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-zinc-100">
        <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-10 h-10 text-zinc-200" />
        </div>
        <h4 className="text-xl font-bold text-zinc-900">No orders yet</h4>
        <p className="text-zinc-400 mt-2">Hungry? Explore what's cooking in your apartment!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const statusColors = {
          pending: 'bg-amber-100 text-amber-600 border-amber-200',
          accepted: 'bg-blue-100 text-blue-600 border-blue-200',
          preparing: 'bg-indigo-100 text-indigo-600 border-indigo-200',
          ready: 'bg-emerald-100 text-emerald-600 border-emerald-200',
          delivered: 'bg-zinc-100 text-zinc-600 border-zinc-200',
          cancelled: 'bg-red-100 text-red-600 border-red-200',
        };

        const StatusIcon = {
          pending: AlertCircle,
          accepted: Clock,
          preparing: Loader2,
          ready: CheckCircle2,
          delivered: CheckCircle2,
          cancelled: XCircle,
        }[order.status];

        return (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-zinc-100 rounded-2xl overflow-hidden relative border border-zinc-100">
                <img 
                  src={order.listing?.image_url || `https://picsum.photos/seed/${order.listing_id}/100/100`} 
                  alt={order.listing?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div>
                <h4 className="text-lg font-bold text-zinc-900 leading-tight mb-1">{order.listing?.title}</h4>
                <div className="flex items-center gap-3 text-xs text-zinc-400 font-bold uppercase tracking-widest">
                  <span>{order.quantity} portions</span>
                  <span>•</span>
                  <span>₹{order.total_price}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className={`px-4 py-2 rounded-xl border text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${statusColors[order.status]}`}>
                <StatusIcon className={`w-3.5 h-3.5 ${order.status === 'preparing' ? 'animate-spin' : ''}`} />
                {order.status}
              </div>
              <p className="text-[10px] text-zinc-400 font-bold uppercase">
                {new Date(order.created_at).toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
