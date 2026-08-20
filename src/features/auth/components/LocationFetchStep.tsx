"use client";

import React, { useState, useEffect } from "react";

interface LocationFetchStepProps {
  onLocationFetched: (location: { address: string; latitude: number | null; longitude: number | null }) => void;
}

export const LocationFetchStep: React.FC<LocationFetchStepProps> = ({ onLocationFetched }) => {
  const [address, setAddress] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number | null; lng: number | null }>({ lat: null, lng: null });

  useEffect(() => {
    let isMounted = true;

    const reverseGeocode = async (lat: number, lng: number) => {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
        const data = await res.json();
        if (data && data.display_name) {
          const parts = data.display_name.split(",");
          const shortAddress = parts.slice(0, 3).join(",").trim();
          return shortAddress;
        }
      } catch (e) {
        console.error("Reverse geocoding error:", e);
      }
      return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          if (!isMounted) return;
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setCoords({ lat, lng });

          const formatted = await reverseGeocode(lat, lng);
          if (isMounted) {
            setAddress(formatted);
            setTimeout(() => {
              onLocationFetched({ address: formatted, latitude: lat, longitude: lng });
            }, 1200);
          }
        },
        async (err) => {
          console.warn("Geolocation denied or failed:", err.message);
          if (isMounted) {
            const fallbackAddress = "Current Location Unavailable";
            setAddress(fallbackAddress);
            setTimeout(() => {
              onLocationFetched({ address: fallbackAddress, latitude: null, longitude: null });
            }, 1200);
          }
        },
        { timeout: 5000, enableHighAccuracy: true }
      );
    } else {
      const fallbackAddress = "Location Services Unsupported";
      setAddress(fallbackAddress);
      setTimeout(() => {
        onLocationFetched({ address: fallbackAddress, latitude: null, longitude: null });
      }, 1200);
    }

    return () => {
      isMounted = false;
    };
  }, [onLocationFetched]);

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-screen bg-white px-6 font-sans">
      {/* Centered Large Red/Orange Map Pin */}
      <div className="flex flex-col items-center gap-6">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-32 h-32 rounded-full bg-[#FF5722]/10 animate-ping" />
          
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg
              className="w-full h-full text-[#FF5722]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
        </div>

        <div className="min-h-[2.5rem] flex items-center justify-center">
          {address ? (
            <p className="text-base font-semibold text-gray-800 text-center tracking-tight animate-fade-in px-4">
              {address}
            </p>
          ) : (
            <p className="text-sm font-medium text-gray-400 text-center">
              Detecting current location...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
