"use client";

import React, { useState } from "react";

interface LanguageSelectionStepProps {
  onSelectLanguage: (language: string) => void;
  loading: boolean;
}

interface LanguageOption {
  id: string;
  nativeName: string;
  englishName: string;
}

const LANGUAGES: LanguageOption[] = [
  { id: "english", nativeName: "English", englishName: "" },
  { id: "hindi", nativeName: "हिन्दी", englishName: "Hindi" },
  { id: "telugu", nativeName: "తెలుగు", englishName: "Telugu" },
  { id: "kannada", nativeName: "ಕನ್ನಡ", englishName: "Kannada" },
  { id: "tamil", nativeName: "தமிழ்", englishName: "Tamil" },
  { id: "marathi", nativeName: "मराठी", englishName: "Marathi" },
  { id: "bengali", nativeName: "বাংলা", englishName: "Bengali" },
  { id: "malayalam", nativeName: "മലയാളം", englishName: "Malayalam" },
];

export const LanguageSelectionStep: React.FC<LanguageSelectionStepProps> = ({
  onSelectLanguage,
  loading,
}) => {
  const [selected, setSelected] = useState<string>("english");

  const handleSelect = (langId: string) => {
    setSelected(langId);
    const selectedLang = LANGUAGES.find((l) => l.id === langId);
    if (selectedLang) {
      onSelectLanguage(selectedLang.nativeName);
    }
  };

  return (
    <div className="w-full flex flex-col justify-between min-h-screen bg-[#F1F5F9] px-6 py-12 font-sans text-gray-900">
      {/* Header */}
      <div className="w-full max-w-sm mx-auto pt-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
          Select language
        </h1>
        <p className="text-sm text-gray-500 font-medium">
          Select one from below
        </p>
      </div>

      {/* 2-Column Grid */}
      <div className="w-full max-w-sm mx-auto my-auto grid grid-cols-2 gap-3 py-6">
        {LANGUAGES.map((lang) => {
          const isSelected = selected === lang.id;
          return (
            <button
              key={lang.id}
              type="button"
              onClick={() => handleSelect(lang.id)}
              disabled={loading}
              className={`p-4 rounded-2xl border flex items-center justify-between transition-all bg-white shadow-xs text-left cursor-pointer active:scale-[0.98] ${
                isSelected
                  ? "border-[#FF5722] ring-2 ring-[#FF5722]/20"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex flex-col">
                <span className="text-base font-bold text-gray-900 leading-tight">
                  {lang.nativeName}
                </span>
                {lang.englishName && (
                  <span className="text-xs font-medium text-gray-500 mt-0.5">
                    {lang.englishName}
                  </span>
                )}
              </div>

              {/* Custom Radio Circle */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  isSelected
                    ? "border-[#FF5722] bg-[#FF5722]"
                    : "border-red-300 bg-white"
                }`}
              >
                {isSelected && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Spacing */}
      <div className="pb-4" />
    </div>
  );
};
