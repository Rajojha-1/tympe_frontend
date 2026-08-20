"use client";

import React, { useState } from "react";
import { LiftAndFloorFeeModal } from "./LiftAndFloorFeeModal";
import { INDIAN_CITIES } from "../data/indianCities";

interface AddAddressFormStepProps {
  initialAddress?: string;
  floorFeePerFloor?: number;
  onSaveAddress: (addressData: any) => void;
  onBack: () => void;
}

export const AddAddressFormStep: React.FC<AddAddressFormStepProps> = ({
  initialAddress = "",
  floorFeePerFloor = 3,
  onSaveAddress,
  onBack,
}) => {
  const [city, setCity] = useState<string>("New Delhi");
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState<boolean>(false);
  const [citySearchQuery, setCitySearchQuery] = useState<string>("");

  const [landmark, setLandmark] = useState<string>("");
  const [completeAddress, setCompleteAddress] = useState<string>(initialAddress);
  const [tower, setTower] = useState<string>("");
  const [floor, setFloor] = useState<string>("");
  const [mapsLink, setMapsLink] = useState<string>("");
  const [contactType, setContactType] = useState<"Myself" | "Someone else">("Myself");
  const [receiverName, setReceiverName] = useState<string>("");
  const [receiverPhone, setReceiverPhone] = useState<string>("");
  const [tag, setTag] = useState<"Home" | "Work" | "Hotel" | "Other">("Home");
  const [error, setError] = useState<string | null>(null);

  const [showLiftModal, setShowLiftModal] = useState<boolean>(false);
  const [modalStartStep, setModalStartStep] = useState<"LIFT_CHECK" | "ENTER_FLOOR">("LIFT_CHECK");

  const filteredCities = INDIAN_CITIES.filter((c) =>
    c.toLowerCase().includes(citySearchQuery.toLowerCase())
  );

  const handleContinueClick = () => {
    if (!city.trim()) {
      setError("Please select or enter city");
      return;
    }

    if (!landmark.trim()) {
      setError("Please enter landmark");
      return;
    }

    if (!completeAddress.trim()) {
      setError("Please enter complete address");
      return;
    }

    if (contactType === "Someone else" && (!receiverName.trim() || !receiverPhone.trim())) {
      setError("Please enter receiver's name and phone number");
      return;
    }

    setError(null);

    const hasTower = !!tower.trim();
    const hasFloor = !!floor.trim();

    // CASE 1: Neither Tower NOR Floor is filled -> Skip lift modal & save immediately
    if (!hasTower && !hasFloor) {
      saveAddressAndProceed({
        hasLift: true,
        floorNumber: 0,
        floorFee: 0,
        deliveryOption: "DOORSTEP",
      });
      return;
    }

    // CASE 2: Tower is filled BUT Floor is NOT -> Ask for Floor first
    if (hasTower && !hasFloor) {
      setModalStartStep("ENTER_FLOOR");
      setShowLiftModal(true);
      return;
    }

    // CASE 3: Floor IS filled -> Ask Lift Question directly
    setModalStartStep("LIFT_CHECK");
    setShowLiftModal(true);
  };

  const saveAddressAndProceed = (liftResult: {
    hasLift: boolean;
    floorNumber: number;
    floorFee: number;
    deliveryOption: "DOORSTEP" | "GUARD";
  }) => {
    const payload = {
      tag,
      city,
      landmark,
      title: completeAddress.split(",")[0] || completeAddress,
      address: `${completeAddress}${landmark ? `, Near ${landmark}` : ""}${city ? `, ${city}` : ""}`,
      subAddress: `${landmark ? `Landmark: ${landmark}, ` : ""}${city}`,
      tower,
      floor: floor || (liftResult.floorNumber ? String(liftResult.floorNumber) : ""),
      mapsLink,
      contactType,
      receiverName: contactType === "Someone else" ? receiverName : "",
      receiverPhone: contactType === "Someone else" ? receiverPhone : "",
      hasLift: liftResult.hasLift,
      floorNumber: liftResult.floorNumber,
      floorFee: liftResult.floorFee,
      deliveryOption: liftResult.deliveryOption,
    };

    onSaveAddress(payload);
  };

  const handleLiftModalConfirm = (liftResult: {
    hasLift: boolean;
    floorNumber: number;
    floorFee: number;
    deliveryOption: "DOORSTEP" | "GUARD";
  }) => {
    setShowLiftModal(false);
    saveAddressAndProceed(liftResult);
  };

  return (
    <div className="w-full min-h-screen bg-[#F1F5F9] font-sans flex flex-col justify-between relative overflow-hidden pb-12">
      {/* Top Navigation Header */}
      <div className="w-full pt-8 pb-4 px-5 bg-transparent flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white shadow-xs border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-black text-gray-900 tracking-tight">Add address</h1>
      </div>

      {/* Main Form Content */}
      <div className="w-full flex-1 px-5 space-y-4 overflow-y-auto pb-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2.5 rounded-2xl text-xs font-bold animate-fadeIn">
            {error}
          </div>
        )}

        {/* Address details card */}
        <div className="bg-white rounded-3xl p-5 shadow-xl border border-gray-100 space-y-3.5 relative">
          <h3 className="text-sm font-black text-gray-900 tracking-tight">Address details</h3>

          {/* 1. Custom Searchable Select City* Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-semibold text-gray-900 flex items-center justify-between hover:border-[#FF5722] transition-colors"
            >
              <span className={city ? "text-gray-900 font-bold" : "text-gray-400"}>
                {city || "Select City*"}
              </span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Custom Dropdown Modal Menu */}
            {isCityDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 p-3 space-y-2 max-h-60 overflow-hidden flex flex-col animate-slideDown">
                <input
                  type="text"
                  placeholder="Search city in India..."
                  value={citySearchQuery}
                  onChange={(e) => setCitySearchQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF5722]"
                />

                <div className="flex-1 overflow-y-auto space-y-1 pr-1">
                  {filteredCities.length === 0 ? (
                    <div
                      onClick={() => {
                        if (citySearchQuery.trim()) {
                          setCity(citySearchQuery.trim());
                        }
                        setIsCityDropdownOpen(false);
                      }}
                      className="p-2 text-xs font-bold text-[#FF5722] cursor-pointer hover:bg-orange-50 rounded-xl"
                    >
                      Use &quot;{citySearchQuery}&quot; as custom city
                    </div>
                  ) : (
                    filteredCities.map((cityName) => (
                      <div
                        key={cityName}
                        onClick={() => {
                          setCity(cityName);
                          setIsCityDropdownOpen(false);
                          setCitySearchQuery("");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors flex items-center justify-between ${
                          city === cityName
                            ? "bg-orange-50 text-[#FF5722] font-bold"
                            : "text-gray-800 hover:bg-gray-50"
                        }`}
                      >
                        <span>{cityName}</span>
                        {city === cityName && (
                          <svg className="w-3.5 h-3.5 text-[#FF5722]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 2. Select Landmark* */}
          <div>
            <input
              type="text"
              placeholder="Select Landmark*"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5722]"
            />
          </div>

          {/* 3. Enter complete address* */}
          <div>
            <input
              type="text"
              placeholder="Enter complete address*"
              value={completeAddress}
              onChange={(e) => setCompleteAddress(e.target.value)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5722]"
            />
          </div>

          {/* 4. Tower (optional) & Floor (optional) */}
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Tower (optional)"
              value={tower}
              onChange={(e) => setTower(e.target.value)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5722]"
            />
            <input
              type="text"
              placeholder="Floor (optional)"
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5722]"
            />
          </div>

          {/* 5. Add google maps link (optional) */}
          <div className="relative flex items-center">
            <div className="absolute left-3.5 w-5 h-5 flex items-center justify-center">
              <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Add google maps link (optional)"
              value={mapsLink}
              onChange={(e) => setMapsLink(e.target.value)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl pl-10 pr-4 py-3 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5722]"
            />
          </div>
        </div>

        {/* Contact details card */}
        <div className="bg-white rounded-3xl p-5 shadow-xl border border-gray-100 space-y-4">
          <h3 className="text-sm font-black text-gray-900 tracking-tight">Contact details</h3>

          {/* Radio: Myself vs Someone else */}
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="contactType"
                checked={contactType === "Myself"}
                onChange={() => setContactType("Myself")}
                className="w-4 h-4 text-[#FF5722] focus:ring-[#FF5722]"
              />
              <span className="text-xs font-bold text-gray-800">Myself</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="contactType"
                checked={contactType === "Someone else"}
                onChange={() => setContactType("Someone else")}
                className="w-4 h-4 text-[#FF5722] focus:ring-[#FF5722]"
              />
              <span className="text-xs font-bold text-gray-800">Someone else</span>
            </label>
          </div>

          {/* If Someone else -> Show Receiver Name and Phone */}
          {contactType === "Someone else" && (
            <div className="space-y-3 pt-1 animate-fadeIn">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Receiver's name*"
                  value={receiverName}
                  onChange={(e) => setReceiverName(e.target.value)}
                  className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5722]"
                />
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>

              <input
                type="tel"
                placeholder="Receiver's phone number*"
                value={receiverPhone}
                onChange={(e) => setReceiverPhone(e.target.value)}
                className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5722]"
              />
            </div>
          )}

          {/* Save address as tags */}
          <div className="pt-2">
            <p className="text-[11px] font-bold text-gray-400 mb-2">Save address as</p>
            <div className="grid grid-cols-4 gap-2">
              {[
                {
                  label: "Home",
                  svg: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  ),
                },
                {
                  label: "Work",
                  svg: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                },
                {
                  label: "Hotel",
                  svg: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-4 0h4" />
                    </svg>
                  ),
                },
                {
                  label: "Other",
                  svg: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  ),
                },
              ].map((t: any) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => setTag(t.label)}
                  className={`py-2 px-1 rounded-xl border text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all ${
                    tag === t.label
                      ? "border-red-400 bg-red-50 text-red-600 shadow-2xs"
                      : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {t.svg}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Primary Continue Button */}
        <div className="pt-4">
          <button
            type="button"
            onClick={handleContinueClick}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5722] to-[#FF7043] hover:from-[#F4511E] hover:to-[#FF5722] text-white text-sm font-black transition-all shadow-lg active:scale-95"
          >
            Continue
          </button>
        </div>
      </div>

      {/* Lift Facility & Floor Fee Engine Modal */}
      {showLiftModal && (
        <LiftAndFloorFeeModal
          floorFeePerFloor={floorFeePerFloor}
          initialFloorNumber={parseInt(floor, 10) || 0}
          startStep={modalStartStep}
          onConfirm={handleLiftModalConfirm}
          onClose={() => setShowLiftModal(false)}
        />
      )}
    </div>
  );
};
