"use client";

import React, { useState, useEffect } from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface NeedHelpScreenProps {
  orderId?: string;
  onCancelBooking: () => void;
  onBack: () => void;
}

export const NeedHelpScreen: React.FC<NeedHelpScreenProps> = ({
  orderId,
  onCancelBooking,
  onBack,
}) => {
  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      id: "faq_1",
      question: "How do I track my order?",
      answer: "Navigate to the 'Orders' tab in the bottom menu. Select your active order to see real-time location updates of your delivery partner on a live map.",
    },
    {
      id: "faq_2",
      question: "What are the delivery charges?",
      answer: "Delivery charges are calculated dynamically based on pickup-dropoff distance, selected vehicle category, floor service fee, and active promo discounts.",
    },
    {
      id: "faq_3",
      question: "How to change delivery address?",
      answer: "You can update the delivery address within 2 minutes of booking confirmation directly from the order tracking screen or by contacting your delivery partner.",
    },
    {
      id: "faq_4",
      question: "My delivery partner is delayed.",
      answer: "If your delivery partner is delayed past the estimated arrival time, you can call them directly via the in-app call button or connect with our 24/7 support chat.",
    },
  ]);

  const [expandedId, setExpandedId] = useState<string | null>("faq_1");
  const [supportChannels, setSupportChannels] = useState<any>({
    liveChatUrl: "https://tympe.in/chat",
    phone: "+91 98787 76767",
    email: "support@tympe.in",
  });

  const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

  const fetchSupportConfig = async () => {
    if (!backendUrl) return;
    try {
      const res = await fetch(`${backendUrl}/api/config/home`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (data.supportFaqs && data.supportFaqs.length > 0) {
            setFaqs(data.supportFaqs);
          }
          if (data.supportChannels) {
            setSupportChannels(data.supportChannels);
          }
        }
      }
    } catch (e) {
      console.error("Support config fetch error:", e);
    }
  };

  useEffect(() => {
    fetchSupportConfig();
  }, []);

  const toggleFaq = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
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
        <h2 className="text-base font-extrabold text-gray-900">Need Help?</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-5 max-w-md mx-auto w-full">
        {/* Accordion FAQ List */}
        <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm space-y-2">
          {faqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div key={faq.id} className="border-b border-gray-100 last:border-b-0 pb-2 pt-1">
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between text-left py-2 text-xs font-black text-gray-900 focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <span className="text-gray-400 text-xs font-bold transition-transform duration-200">
                    {isExpanded ? "▲" : "▼"}
                  </span>
                </button>

                {isExpanded && (
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed pt-1 pb-2">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Having Trouble with a Booking? Card */}
        <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm space-y-3">
          <h3 className="text-xs font-black text-gray-900">Having trouble with a booking?</h3>
          <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
            You can cancel your active booking within 5 minutes of confirmation without any charges.
          </p>

          <button
            type="button"
            onClick={onCancelBooking}
            className="w-full py-2.5 rounded-2xl bg-white border border-red-500 text-red-600 hover:bg-red-50 text-xs font-extrabold transition-all"
          >
            Cancel Booking
          </button>
        </div>

        {/* SUPPORT CHANNELS */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">
            SUPPORT CHANNELS
          </p>

          <div className="grid grid-cols-3 gap-3">
            <a
              href={supportChannels.liveChatUrl || "#"}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-2xl p-3 border border-gray-200 shadow-2xs flex flex-col items-center justify-center gap-1.5 hover:border-gray-300 transition-all text-center"
            >
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 text-sm">
                💬
              </div>
              <span className="text-[10px] font-extrabold text-gray-800">Live-Chat</span>
            </a>

            <a
              href={`tel:${supportChannels.phone || "+919878776767"}`}
              className="bg-white rounded-2xl p-3 border border-gray-200 shadow-2xs flex flex-col items-center justify-center gap-1.5 hover:border-gray-300 transition-all text-center"
            >
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 text-sm">
                📞
              </div>
              <span className="text-[10px] font-extrabold text-gray-800">Call Us</span>
            </a>

            <a
              href={`mailto:${supportChannels.email || "support@tympe.in"}`}
              className="bg-white rounded-2xl p-3 border border-gray-200 shadow-2xs flex flex-col items-center justify-center gap-1.5 hover:border-gray-300 transition-all text-center"
            >
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 text-sm">
                ✉️
              </div>
              <span className="text-[10px] font-extrabold text-gray-800">Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
