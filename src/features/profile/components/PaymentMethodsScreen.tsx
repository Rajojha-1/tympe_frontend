"use client";

import React, { useState } from "react";

interface PaymentMethodItem {
  id: string;
  type: "UPI" | "CARD" | "WALLET";
  label: string;
  details: string;
  isDefault: boolean;
}

interface PaymentMethodsScreenProps {
  methods?: PaymentMethodItem[];
  onBack: () => void;
}

export const PaymentMethodsScreen: React.FC<PaymentMethodsScreenProps> = ({
  methods = [
    { id: "pm_1", type: "UPI", label: "Google Pay UPI", details: "rohit@okaxis", isDefault: true },
    { id: "pm_2", type: "CARD", label: "HDFC Visa Credit Card", details: "•••• 4242", isDefault: false },
    { id: "pm_3", type: "WALLET", label: "Tympe Wallet", details: "Balance: ₹450.00", isDefault: false },
  ],
  onBack,
}) => {
  const [pmList, setPmList] = useState<PaymentMethodItem[]>(methods);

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
        <h2 className="text-base font-extrabold text-gray-900">Payment Methods</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-4 max-w-md mx-auto w-full">
        <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm space-y-3">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Saved Cards & Wallets</p>

          {pmList.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-2xl border border-gray-200 bg-gray-50 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-base">
                  {item.type === "UPI" ? "📱" : item.type === "CARD" ? "💳" : "👛"}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-black text-gray-900">{item.label}</h4>
                    {item.isDefault && (
                      <span className="px-2 py-0.5 rounded-full text-[8.5px] font-black bg-orange-100 text-[#FF5722]">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium">{item.details}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPmList(pmList.filter((p) => p.id !== item.id))}
                className="w-6 h-6 rounded-full bg-red-50 text-red-600 font-bold text-xs flex items-center justify-center hover:bg-red-100 transition-colors"
              >
                X
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => alert("Add Payment Method feature activated!")}
          className="w-full py-3.5 rounded-2xl bg-[#FF5722] text-white text-xs font-black shadow-md transition-all active:scale-95"
        >
          + Add New Payment Method
        </button>
      </div>
    </div>
  );
};
