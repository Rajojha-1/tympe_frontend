"use client";

import React, { useEffect, useState } from "react";
import { AddAddressFormStep } from "./AddAddressFormStep";

interface LocationSearchStepProps {
  mode: "PICKUP" | "DROP";
  userPhone?: string;
  floorFeePerFloor?: number;
  onSelectAddress: (selectedData: any) => void;
  onBack: () => void;
}

export const LocationSearchStep: React.FC<LocationSearchStepProps> = ({
  mode,
  userPhone,
  floorFeePerFloor = 3,
  onSelectAddress,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  const [recentAddresses, setRecentAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [formInitialAddress, setFormInitialAddress] = useState<string>("");

  const backendUrl =
    process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  // Fetch Saved Addresses & Recent Addresses from MongoDB Atlas
  useEffect(() => {
    const fetchAddressBook = async () => {
      if (!backendUrl) {
        setLoading(false);
        return;
      }

      try {
        const query = userPhone ? `?userPhone=${encodeURIComponent(userPhone)}` : "";
        const [savedRes, recentRes] = await Promise.all([
          fetch(`${backendUrl}/api/addresses/saved${query}`),
          fetch(`${backendUrl}/api/addresses/recent${query}`),
        ]);

        if (savedRes.ok) {
          const savedData = await savedRes.json();
          if (savedData.success) setSavedAddresses(savedData.addresses || []);
        }

        if (recentRes.ok) {
          const recentData = await recentRes.json();
          if (recentData.success) setRecentAddresses(recentData.addresses || []);
        }
      } catch (e) {
        console.error("Address book fetch error:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchAddressBook();
  }, [userPhone, backendUrl]);

  // OpenStreetMap Search Handler
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 3) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            searchQuery
          )}`
        );
        const data = await res.json();
        if (Array.isArray(data)) {
          setSearchResults(data.slice(0, 5));
        }
      } catch (e) {
        console.error("Location search error:", e);
      } finally {
        setSearching(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSaveNewAddress = async (addressData: any) => {
    if (backendUrl && userPhone) {
      try {
        await fetch(`${backendUrl}/api/addresses/saved`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...addressData, userPhone }),
        });
      } catch (e) {
        console.error("Failed to save address to DB:", e);
      }
    }

    setShowAddForm(false);
    onSelectAddress(addressData);
  };

  if (showAddForm) {
    return (
      <AddAddressFormStep
        initialAddress={formInitialAddress}
        floorFeePerFloor={floorFeePerFloor}
        onSaveAddress={handleSaveNewAddress}
        onBack={() => setShowAddForm(false)}
      />
    );
  }

  return (
    <div className="w-full min-h-screen bg-white font-sans flex flex-col justify-between relative overflow-hidden pb-12">
      {/* Top Navigation Header */}
      <div className="w-full pt-8 pb-4 px-5 bg-white flex items-center gap-3 border-b border-gray-100">
        <button
          type="button"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-700 hover:bg-gray-100"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-extrabold text-gray-900">
          {mode === "PICKUP" ? "Pickup Location" : "Drop Location"}
        </h1>
      </div>

      <div className="w-full flex-1 px-5 pt-4 space-y-6 overflow-y-auto">
        {/* Search Bar */}
        <div className="w-full relative">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 pl-4 pr-10 py-3 rounded-2xl text-xs font-medium border border-gray-200 focus:outline-none focus:border-[#FF5722]"
          />
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Add New Address Trigger Button */}
        <button
          type="button"
          onClick={() => {
            setFormInitialAddress(searchQuery);
            setShowAddForm(true);
          }}
          className="w-full py-3 px-4 rounded-2xl bg-orange-50 border border-orange-200 text-[#FF5722] text-xs font-extrabold flex items-center justify-between hover:bg-orange-100/50 transition-colors"
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add New Custom Address
          </span>
          <span>&gt;</span>
        </button>

        {/* Live Search Results */}
        {searchQuery.length >= 3 && (
          <div className="space-y-2">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Search Results</p>
            {searching ? (
              <p className="text-xs text-gray-400 py-2">Searching locations...</p>
            ) : searchResults.length === 0 ? (
              <p className="text-xs text-gray-400 py-2">No matching location found.</p>
            ) : (
              searchResults.map((res: any) => {
                const parts = res.display_name.split(",");
                const title = parts[0]?.trim();
                const subtitle = parts.slice(1, 4).join(",").trim();

                return (
                  <div
                    key={res.place_id}
                    onClick={() => {
                      setFormInitialAddress(res.display_name);
                      setShowAddForm(true);
                    }}
                    className="p-3.5 rounded-2xl border border-gray-100 hover:border-orange-300 bg-gray-50/50 cursor-pointer transition-all space-y-0.5"
                  >
                    <h4 className="text-xs font-extrabold text-gray-900">{title}</h4>
                    <p className="text-[10px] text-gray-500">{subtitle}</p>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Saved Addresses List (Screens 3 & 5 mockups) */}
        <div className="space-y-3 pt-2">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Saved Addresses</p>
          {loading ? (
            <p className="text-xs text-gray-400 py-2">Loading saved addresses...</p>
          ) : savedAddresses.length === 0 ? (
            <p className="text-xs text-gray-400 py-2">No saved addresses found.</p>
          ) : (
            savedAddresses.map((addr) => (
              <div
                key={addr._id}
                onClick={() => onSelectAddress(addr)}
                className="py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50/80 transition-colors flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="px-2 py-0.5 rounded-md bg-orange-100 text-[#FF5722] text-[9px] font-black uppercase">
                      {addr.tag || "SAVED"}
                    </span>
                    <h4 className="text-xs font-extrabold text-gray-900">{addr.title}</h4>
                  </div>
                  <p className="text-[10px] text-gray-500">{addr.address}</p>
                </div>
                <span className="text-xs text-gray-300">&gt;</span>
              </div>
            ))
          )}
        </div>

        {/* Recent Addresses List */}
        {recentAddresses.length > 0 && (
          <div className="space-y-3 pt-2">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Recent Addresses</p>
            {recentAddresses.map((rec) => (
              <div
                key={rec._id}
                onClick={() => onSelectAddress(rec)}
                className="py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50/80 transition-colors flex items-center justify-between"
              >
                <div>
                  <h4 className="text-xs font-extrabold text-gray-900">{rec.title}</h4>
                  <p className="text-[10px] text-gray-500">{rec.address}</p>
                </div>
                <span className="text-xs text-gray-300">&gt;</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
