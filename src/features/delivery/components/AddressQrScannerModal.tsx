"use client";

import React, { useState } from "react";

interface AddressQrScannerModalProps {
  isOpen: boolean;
  onAddressScanned: (addressData: { title: string; address: string; subAddress: string; userName?: string }) => void;
  onClose: () => void;
}

export const AddressQrScannerModal: React.FC<AddressQrScannerModalProps> = ({
  isOpen,
  onAddressScanned,
  onClose,
}) => {
  const [scanning, setScanning] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSimulateScan = async () => {
    setScanning(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
      let scannedAddr = {
        title: "Home - Connaught Place",
        address: "Connaught Place, New Delhi",
        subAddress: "House No 12, Block B, Delhi - 110001",
        userName: "Rohit Sharma",
      };

      if (backendUrl) {
        try {
          const res = await fetch(`${backendUrl}/api/users/profile?phone=9837827836`);
          if (res.ok) {
            const data = await res.json();
            if (data.user && data.user.savedAddresses) {
              const primary = data.user.savedAddresses.find((a: any) => a.isPrimary) || data.user.savedAddresses[0];
              if (primary) {
                scannedAddr = {
                  title: primary.title || "Scanned Address",
                  address: primary.address,
                  subAddress: primary.subAddress || "",
                  userName: data.user.name || "Receiver",
                };
              }
            }
          }
        } catch (e) {
          console.error("QR resolve fetch error:", e);
        }
      }

      onAddressScanned(scannedAddr);
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-xs font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-gray-100 animate-scaleUp text-center">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100 text-left">
          <div>
            <h3 className="text-sm font-black text-gray-900">Scan Address QR Code</h3>
            <p className="text-[11px] text-gray-500">Scan receiver's Tympe Profile QR code</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold flex items-center justify-center text-sm"
          >
            X
          </button>
        </div>

        {/* Viewfinder Graphic */}
        <div className="w-52 h-52 mx-auto rounded-3xl bg-slate-900 relative overflow-hidden border-4 border-[#FF5722] p-4 flex flex-col items-center justify-center shadow-inner">
          <div className="w-full h-1 rounded-full bg-[#FF5722] shadow-[0_0_12px_#FF5722] animate-bounce mb-8" />
          <span className="text-4xl animate-pulse">📷</span>
          <p className="text-[10px] font-bold text-slate-400 mt-2">Align QR Code inside frame</p>
        </div>

        <div className="space-y-2 pt-2">
          <button
            type="button"
            disabled={scanning}
            onClick={handleSimulateScan}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5722] to-[#FF7043] hover:from-[#F4511E] hover:to-[#FF5722] text-white text-xs font-black shadow-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {scanning ? "Reading QR Payload..." : "Scan Receiver QR Code"}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-2xl bg-gray-100 text-gray-700 text-xs font-bold transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
