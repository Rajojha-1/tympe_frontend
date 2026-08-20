"use client";

import React, { useState } from "react";

interface HelpSupportScreenProps {
  onLogout: () => void;
  onBack: () => void;
}

export const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ onLogout, onBack }) => {
  const [legalModalTitle, setLegalModalTitle] = useState<string | null>(null);
  const [legalModalContent, setLegalModalContent] = useState<string>("");

  const handleOpenLegal = (title: string, content: string) => {
    setLegalModalTitle(title);
    setLegalModalContent(content);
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
        <h2 className="text-base font-extrabold text-gray-900">Help & Support</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-5 max-w-md mx-auto w-full">
        {/* Support Menu Items Card */}
        <div className="bg-white rounded-3xl p-2 border border-gray-200 shadow-sm space-y-1">
          <a
            href="https://tympe.in/help"
            target="_blank"
            rel="noreferrer"
            className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 text-sm">
                ❓
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900">Help Center</h4>
                <p className="text-[10px] text-gray-500 font-medium">Find answers to common questions</p>
              </div>
            </div>
            <span className="text-xs text-gray-400 font-bold">&gt;</span>
          </a>

          <a
            href="https://tympe.in/chat"
            target="_blank"
            rel="noreferrer"
            className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 text-sm">
                💬
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900">Live Chat</h4>
                <p className="text-[10px] text-gray-500 font-medium">Chat with our support team</p>
              </div>
            </div>
            <span className="text-xs text-gray-400 font-bold">&gt;</span>
          </a>

          <a
            href="tel:+919876543210"
            className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 text-sm">
                📞
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900">Call Us</h4>
                <p className="text-[10px] text-gray-500 font-medium">+91 98765 43210</p>
              </div>
            </div>
            <span className="text-xs text-gray-400 font-bold">&gt;</span>
          </a>

          <a
            href="mailto:support@tympe.com"
            className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 text-sm">
                ✉️
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900">Email Us</h4>
                <p className="text-[10px] text-gray-500 font-medium">support@tympe.com</p>
              </div>
            </div>
            <span className="text-xs text-gray-400 font-bold">&gt;</span>
          </a>

          <button
            type="button"
            onClick={() =>
              handleOpenLegal(
                "Terms & Conditions",
                "Tympe Platform Terms of Service: By accessing or using Tympe delivery services, you agree to comply with our logistics policies, fair usage guidelines, and cancellation terms."
              )
            }
            className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700 text-sm">
                📄
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900">Terms & Conditions</h4>
                <p className="text-[10px] text-gray-500 font-medium">Read our terms and conditions</p>
              </div>
            </div>
            <span className="text-xs text-gray-400 font-bold">&gt;</span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleOpenLegal(
                "Privacy Policy",
                "Tympe Privacy Policy: We respect your privacy. All user profiles, address data, phone verification tokens, and location coordinates are protected under end-to-end security standards."
              )
            }
            className="w-full p-3 rounded-2xl hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700 text-sm">
                🛡️
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900">Privacy Policy</h4>
                <p className="text-[10px] text-gray-500 font-medium">Read our privacy policy</p>
              </div>
            </div>
            <span className="text-xs text-gray-400 font-bold">&gt;</span>
          </button>

          <div className="w-full p-3 rounded-2xl flex items-center justify-between text-left">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700 text-sm">
                ℹ️
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900">App Information</h4>
                <p className="text-[10px] text-gray-500 font-medium">Version 1.0.1</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logout Red Outline Card */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onLogout}
            className="w-full p-4 rounded-3xl bg-white border border-red-200 hover:bg-red-50 flex items-center justify-between text-left transition-all shadow-xs"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-base font-bold">
                ↳
              </div>
              <div>
                <h4 className="text-xs font-black text-red-600">Logout</h4>
                <p className="text-[10px] text-red-400 font-medium">Logout from your account</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Legal Document Reader Modal */}
      {legalModalTitle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs font-sans animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-gray-100 max-h-[80vh] overflow-y-auto animate-scaleUp">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h3 className="text-base font-black text-gray-900">{legalModalTitle}</h3>
              <button
                type="button"
                onClick={() => setLegalModalTitle(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold flex items-center justify-center text-sm"
              >
                X
              </button>
            </div>
            <p className="text-xs text-gray-600 font-medium leading-relaxed whitespace-pre-line">
              {legalModalContent}
            </p>
            <button
              type="button"
              onClick={() => setLegalModalTitle(null)}
              className="w-full py-3 rounded-2xl bg-[#FF5722] text-white text-xs font-black shadow-md"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
