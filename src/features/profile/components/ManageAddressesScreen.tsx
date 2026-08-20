"use client";

import React, { useState } from "react";

interface SavedAddressItem {
  id: string;
  type: string;
  title: string;
  address: string;
  subAddress?: string;
  floorNo?: number;
  hasLift?: boolean;
  isPrimary?: boolean;
}

interface ManageAddressesScreenProps {
  addresses?: SavedAddressItem[];
  onBack: () => void;
}

export const ManageAddressesScreen: React.FC<ManageAddressesScreenProps> = ({
  addresses = [
    {
      id: "addr_1",
      type: "HOME",
      title: "Home - Connaught Place",
      address: "Connaught Place, New Delhi",
      subAddress: "House No 12, Block B, Delhi - 110001",
      floorNo: 2,
      hasLift: true,
      isPrimary: true,
    },
    {
      id: "addr_2",
      type: "WORK",
      title: "Office - Cyber City",
      address: "DLF Cyber City, Gurugram",
      subAddress: "Building 10B, 4th Floor, Haryana - 122002",
      floorNo: 4,
      hasLift: true,
      isPrimary: false,
    },
  ],
  onBack,
}) => {
  const [addrList, setAddrList] = useState<SavedAddressItem[]>(addresses);

  const handleSetPrimary = (id: string) => {
    setAddrList(
      addrList.map((a) => ({
        ...a,
        isPrimary: a.id === id,
      }))
    );
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 font-sans flex flex-col justify-between pb-8">
      {/* Top Header */}
      <div className="bg-white px-5 py-4 border-b border-gray-200 flex items-center gap-4 sticky top-0 z-20 shadow-xs">
        <button
          type="button"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-base font-extrabold text-gray-900">Manage Addresses</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-4 max-w-md mx-auto w-full">
        <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm space-y-3">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Saved Locations</p>

          {addrList.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSetPrimary(item.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                item.isPrimary
                  ? "border-[#FF5722] bg-orange-50/20 ring-1 ring-[#FF5722]/30"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm">📍</span>
                  <h4 className="text-xs font-black text-gray-900">{item.title}</h4>
                </div>

                {item.isPrimary ? (
                  <span className="px-2 py-0.5 rounded-full text-[8.5px] font-black bg-[#FF5722] text-white">
                    Primary (QR Code Address)
                  </span>
                ) : (
                  <span className="text-[10px] text-gray-400 font-bold hover:text-gray-600">Set Primary</span>
                )}
              </div>

              <p className="text-xs font-semibold text-gray-800">{item.address}</p>
              {item.subAddress && <p className="text-[11px] text-gray-500 font-medium">{item.subAddress}</p>}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => alert("Add New Saved Address modal activated!")}
          className="w-full py-3.5 rounded-2xl bg-[#FF5722] text-white text-xs font-black shadow-md transition-all active:scale-95"
        >
          + Add New Address
        </button>
      </div>
    </div>
  );
};
