"use client";

import React, { useState } from "react";

interface PaymentDetailsScreenProps {
  orderId?: string;
  fareAmount?: number;
  serviceFee?: number;
  materialsFee?: number;
  dateTimeStr?: string;
  onPaymentSuccess: (paymentMethod: string, transactionId: string) => void;
  onBack: () => void;
}

export const PaymentDetailsScreen: React.FC<PaymentDetailsScreenProps> = ({
  orderId,
  fareAmount = 850,
  serviceFee = 850,
  materialsFee = 120.5,
  dateTimeStr = "July 15, 2026 • 10:00 AM",
  onPaymentSuccess,
  onBack,
}) => {
  const totalAmount = (serviceFee || 850) + (materialsFee || 120.5);
  const [selectedMethod, setSelectedMethod] = useState<string>("COD");
  const [processing, setProcessing] = useState<boolean>(false);

  const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_TGUxwrnJmaMYlQ";

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && (window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePay = async () => {
    setProcessing(true);
    try {
      if (selectedMethod === "COD") {
        // Direct Pay on Delivery
        onPaymentSuccess("COD", `cod_${Date.now()}`);
        return;
      }

      // Online Razorpay Payment flow
      if (!orderId) {
        // Fallback for pre-order payment selection
        onPaymentSuccess(selectedMethod, `tx_sim_${Date.now()}`);
        return;
      }

      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        alert("Razorpay SDK failed to load. Proceeding with simulated online checkout.");
        onPaymentSuccess(selectedMethod, `tx_sim_${Date.now()}`);
        return;
      }

      // Initiate order in backend
      const initiateRes = await fetch(`${backendUrl}/api/payments/initiate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, paymentMethod: selectedMethod }),
      });

      const initiateData = await initiateRes.json();

      if (!initiateData.success) {
        throw new Error(initiateData.message || "Payment initiation failed");
      }

      const options = {
        key: initiateData.key || razorpayKey,
        amount: initiateData.amount,
        currency: initiateData.currency || "INR",
        name: "Tympe Logistics",
        description: `Payment for Order ${orderId}`,
        order_id: initiateData.razorpayOrderId,
        handler: async function (response: any) {
          // Verify signature in backend
          const verifyRes = await fetch(`${backendUrl}/api/payments/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              paymentMethod: selectedMethod,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            onPaymentSuccess(selectedMethod, response.razorpay_payment_id);
          } else {
            alert("Payment verification failed. Please try again.");
          }
        },
        theme: { color: "#FF5722" },
      };

      const rzp1 = new (window as any).Razorpay(options);
      rzp1.open();
    } catch (e: any) {
      console.error("Payment error:", e);
      alert(e.message || "Payment processing failed");
    } finally {
      setProcessing(false);
    }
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
        <h2 className="text-base font-extrabold text-gray-900">Payment Details</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-5 max-w-md mx-auto w-full">
        {/* Cost Summary Card */}
        <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-gray-100">
            <span className="font-extrabold text-gray-700">Date & Time</span>
            <span className="font-medium text-gray-500">{dateTimeStr}</span>
          </div>

          <div className="space-y-1.5 text-xs text-gray-600">
            <div className="flex items-center justify-between">
              <span>Service Fee</span>
              <span className="font-bold text-gray-800">₹{serviceFee.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Materials</span>
              <span className="font-bold text-gray-800">₹{materialsFee.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-sm font-black text-gray-900">
            <span>Total Amount</span>
            <span>₹{totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* SELECT PAYMENT METHOD Section */}
        <div className="space-y-3">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">
            Select Payment Method
          </p>

          {/* UPI Options */}
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-2xs space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">UPI</p>

            <button
              type="button"
              onClick={() => setSelectedMethod("UPI_GPAY")}
              className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all ${
                selectedMethod === "UPI_GPAY"
                  ? "border-[#FF5722] bg-orange-50/20 ring-1 ring-[#FF5722]/30"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-[10px] font-black text-blue-600">
                  GPay
                </div>
                <span className="text-xs font-bold text-gray-900">Google Pay UPI</span>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedMethod("UPI_PAYTM")}
              className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all ${
                selectedMethod === "UPI_PAYTM"
                  ? "border-[#FF5722] bg-orange-50/20 ring-1 ring-[#FF5722]/30"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-cyan-50 border border-cyan-200 flex items-center justify-center text-[9px] font-black text-cyan-700">
                  Paytm
                </div>
                <span className="text-xs font-bold text-gray-900">Paytm UPI</span>
              </div>
              <span className="text-xs text-gray-400 font-bold">&gt;</span>
            </button>
          </div>

          {/* Cards Option */}
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Cards</p>
              <span className="text-[10px] font-extrabold text-emerald-600 uppercase cursor-pointer">+ ADD</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedMethod("CARD")}
              className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all ${
                selectedMethod === "CARD"
                  ? "border-[#FF5722] bg-orange-50/20 ring-1 ring-[#FF5722]/30"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <span className="text-xs font-bold text-gray-900">Add credit or debit cards</span>
              <span className="text-xs text-emerald-600 font-black">ADD</span>
            </button>
          </div>

          {/* Net Banking Option */}
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Net Banking</p>
              <span className="text-[10px] font-extrabold text-emerald-600 uppercase cursor-pointer">+ ADD</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedMethod("NETBANKING")}
              className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-all ${
                selectedMethod === "NETBANKING"
                  ? "border-[#FF5722] bg-orange-50/20 ring-1 ring-[#FF5722]/30"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <span className="text-xs font-bold text-gray-900">Netbanking</span>
              <span className="text-xs text-emerald-600 font-black">ADD</span>
            </button>
          </div>

          {/* Recommended Option: Pay on Delivery */}
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-2xs space-y-2">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Recommended</p>
            <button
              type="button"
              onClick={() => setSelectedMethod("COD")}
              className={`w-full p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                selectedMethod === "COD"
                  ? "border-[#FF5722] bg-orange-50/30 ring-2 ring-[#FF5722]/40"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 font-black text-sm">
                  💵
                </div>
                <span className="text-xs font-black text-gray-900">Pay on Delivery</span>
              </div>
              {selectedMethod === "COD" && (
                <span className="w-5 h-5 rounded-full bg-[#FF5722] text-white flex items-center justify-center text-[10px] font-bold">
                  ✓
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pay Button */}
        <div className="pt-2">
          <button
            type="button"
            disabled={processing}
            onClick={handlePay}
            className="w-full py-3.5 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-sm font-black shadow-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {processing ? "Processing..." : selectedMethod === "COD" ? "Confirm Pay on Delivery" : "Pay Now"}
          </button>
        </div>
      </div>
    </div>
  );
};
