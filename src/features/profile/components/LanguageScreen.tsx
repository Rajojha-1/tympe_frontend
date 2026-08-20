"use client";

import React, { useState } from "react";

interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
}

interface LanguageScreenProps {
  currentLanguage?: string;
  onSelectLanguage: (langCode: string, langName: string) => void;
  onBack: () => void;
}

export const LanguageScreen: React.FC<LanguageScreenProps> = ({
  currentLanguage = "English",
  onSelectLanguage,
  onBack,
}) => {
  const [selectedLang, setSelectedLang] = useState<string>(currentLanguage);

  const languages: LanguageOption[] = [
    { code: "English", name: "English", nativeName: "English" },
    { code: "Hindi", name: "Hindi", nativeName: "हिंदी" },
    { code: "Telugu", name: "Telugu", nativeName: "తెలుగు" },
    { code: "Kannada", name: "Kannada", nativeName: "ಕನ್ನಡ" },
    { code: "Tamil", name: "Tamil", nativeName: "தமிழ்" },
    { code: "Marathi", name: "Marathi", nativeName: "मराठी" },
    { code: "Bengali", name: "Bengali", nativeName: "বাংলা" },
    { code: "Malayalam", name: "Malayalam", nativeName: "മലയാളം" },
  ];

  const handleSelect = (lang: LanguageOption) => {
    setSelectedLang(lang.name);
    onSelectLanguage(lang.code, lang.name);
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
        <h2 className="text-base font-extrabold text-gray-900">Language</h2>
      </div>

      <div className="flex-1 px-4 py-6 max-w-md mx-auto w-full">
        {/* 2-Column Grid Options */}
        <div className="grid grid-cols-2 gap-3">
          {languages.map((lang) => {
            const isSelected = selectedLang.toLowerCase() === lang.name.toLowerCase() || selectedLang.toLowerCase() === lang.code.toLowerCase();
            return (
              <div
                key={lang.code}
                onClick={() => handleSelect(lang)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? "border-[#FF5722] bg-orange-50/40 ring-1 ring-[#FF5722]/30 shadow-xs"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div>
                  <h4 className="text-xs font-black text-gray-900">{lang.name}</h4>
                  {lang.nativeName !== lang.name && (
                    <p className="text-[11px] font-bold text-gray-500 mt-0.5">{lang.nativeName}</p>
                  )}
                </div>

                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    isSelected ? "border-[#FF5722] bg-[#FF5722]" : "border-gray-300 bg-white"
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
