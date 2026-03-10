'use client';

import React, { useState, useEffect } from 'react';
import { isWithinGeofence } from '@/core/algorithms/geofencing';
import { apartmentRepository } from '../repository/apartmentRepository';
import { Apartment } from '@/core/types/database';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, CheckCircle2, AlertCircle, Loader2, Building2 } from 'lucide-react';

interface Props {
  userId: string;
  onJoined: (apartmentId: string) => void;
}

export default function GeofenceGuard({ userId, onJoined }: Props) {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        // 1. Get user location
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
          });
        });
        
        const location = {
          lat: position.coords.latitude,
          lon: position.coords.longitude
        };
        setUserLocation(location);

        // 2. Fetch apartments
        const { data, error: fetchError } = await apartmentRepository.getAllApartments();
        if (fetchError) throw fetchError;
        setApartments(data || []);
      } catch (err: any) {
        setError(err.message || 'Please enable location services to continue.');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const handleJoin = async (apartment: Apartment) => {
    if (!userLocation) return;

    const isInside = isWithinGeofence(
      userLocation.lat,
      userLocation.lon,
      apartment.latitude,
      apartment.longitude,
      apartment.radius_meters
    );

    if (!isInside) {
      alert(`Sorry! You are outside the boundary of ${apartment.name}. This marketplace is exclusive to residents.`);
      return;
    }

    setJoining(apartment.id);
    try {
      const { error: joinError } = await apartmentRepository.joinApartment(userId, apartment.id);
      if (joinError) throw joinError;
      onJoined(apartment.id);
    } catch (err: any) {
      alert(err.message || 'Failed to join apartment');
    } finally {
      setJoining(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4">
        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
        <p className="text-zinc-500 font-medium">Scanning for nearby communities...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
          <Navigation className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-3xl font-bold text-zinc-900">Find Your Community</h2>
        <p className="mt-2 text-zinc-500">
          We detected your location. Select your apartment to start trading with neighbors.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
          <div>
            <p className="text-amber-800 font-semibold">Location Required</p>
            <p className="text-amber-700 text-sm">{error}</p>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        <AnimatePresence>
          {apartments.map((apt) => {
            const isInside = userLocation ? isWithinGeofence(
              userLocation.lat,
              userLocation.lon,
              apt.latitude,
              apt.longitude,
              apt.radius_meters
            ) : false;

            return (
              <motion.div
                key={apt.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`relative p-6 rounded-2xl border-2 transition-all ${
                  isInside 
                    ? 'border-emerald-500 bg-emerald-50/30' 
                    : 'border-zinc-100 bg-white opacity-60 grayscale'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className={`p-3 rounded-xl ${isInside ? 'bg-emerald-100 text-emerald-600' : 'bg-zinc-100 text-zinc-400'}`}>
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900">{apt.name}</h3>
                      <p className="text-sm text-zinc-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {apt.address}
                      </p>
                      <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full bg-white border border-zinc-200 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                        {apt.radius_meters}m Radius
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleJoin(apt)}
                    disabled={!isInside || !!joining}
                    className={`px-6 py-2 rounded-xl font-bold transition-all ${
                      isInside
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200'
                        : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                    }`}
                  >
                    {joining === apt.id ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : isInside ? (
                      'Join Community'
                    ) : (
                      'Too Far'
                    )}
                  </button>
                </div>

                {isInside && (
                  <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-1 rounded-full shadow-lg">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {apartments.length === 0 && !loading && (
        <div className="text-center p-12 bg-zinc-50 rounded-3xl border-2 border-dashed border-zinc-200">
          <p className="text-zinc-400">No apartments registered in our system yet.</p>
        </div>
      )}
    </div>
  );
}
