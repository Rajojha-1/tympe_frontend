"use client";

import React, { useState } from "react";

interface VehicleCategory {
  id: string;
  name: string;
  minWeightKg?: number;
  maxWeightKg?: number;
}

interface ParcelDetailsStepProps {
  selectedVehicle: VehicleCategory;
  allVehicles: VehicleCategory[];
  onConfirmParcelDetails: (parcelData: any) => void;
  onBack: () => void;
}

export const ParcelDetailsStep: React.FC<ParcelDetailsStepProps> = ({
  selectedVehicle,
  allVehicles,
  onConfirmParcelDetails,
  onBack,
}) => {
  const [parcelType, setParcelType] = useState<string>("");
  const [parcelWeight, setParcelWeight] = useState<string>("");
  const [length, setLength] = useState<string>("");
  const [width, setWidth] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [isFragile, setIsFragile] = useState<boolean>(false);
  const [timingOption, setTimingOption] = useState<"NOW" | "SCHEDULE">("NOW");
  const [scheduleTime, setScheduleTime] = useState<string>("10:00");
  const [parcelImage, setParcelImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Weight Mismatch Popup State
  const [mismatchModal, setMismatchModal] = useState<{
    isOpen: boolean;
    enteredWeight: number;
    currentVehicleMaxWeight: number;
    suggestedVehicle: VehicleCategory | null;
    suitableVehicles: VehicleCategory[];
    selectedAlternativeVehicleId: string;
  }>({
    isOpen: false,
    enteredWeight: 0,
    currentVehicleMaxWeight: 0,
    suggestedVehicle: null,
    suitableVehicles: [],
    selectedAlternativeVehicleId: "",
  });

  const handleContinue = () => {
    if (!parcelType) {
      setError("Please select parcel type");
      return;
    }

    const numericWeight = parseFloat(parcelWeight);
    if (isNaN(numericWeight) || numericWeight <= 0) {
      setError("Please enter a valid parcel weight");
      return;
    }

    setError(null);

    const vehicleMaxWeight = selectedVehicle.maxWeightKg ?? 0;

    // Check Vehicle Weight Capacity Mismatch
    if (vehicleMaxWeight > 0 && numericWeight > vehicleMaxWeight) {
      // Find all suitable vehicles from CMS backend list capable of carrying this weight
      const suitable = allVehicles
        .filter((v) => v.id !== "more" && (v.maxWeightKg ?? 0) >= numericWeight)
        .sort((a, b) => (a.maxWeightKg ?? 0) - (b.maxWeightKg ?? 0));

      const bestFit = suitable[0] || null;

      setMismatchModal({
        isOpen: true,
        enteredWeight: numericWeight,
        currentVehicleMaxWeight: vehicleMaxWeight,
        suggestedVehicle: bestFit,
        suitableVehicles: suitable,
        selectedAlternativeVehicleId: bestFit ? bestFit.id : "",
      });
      return;
    }

    // Capacity check passed -> Proceed
    proceedWithDetails(selectedVehicle);
  };

  const proceedWithDetails = (vehicleToUse: VehicleCategory) => {
    onConfirmParcelDetails({
      vehicle: vehicleToUse,
      parcelType,
      parcelWeight: parseFloat(parcelWeight),
      dimensions: { length, width, height },
      isFragile,
      timingOption,
      scheduleTime: timingOption === "SCHEDULE" ? scheduleTime : "Immediate",
      parcelImage,
    });
  };

  return (
    <div className="w-full min-h-screen bg-[#F1F5F9] font-sans flex flex-col justify-between relative overflow-hidden pb-12">
      {/* Top Header */}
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
        <h1 className="text-xl font-black text-gray-900 tracking-tight">Parcel details</h1>
      </div>

      {/* Main Content Area */}
      <div className="w-full flex-1 px-5 space-y-4 overflow-y-auto pb-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2.5 rounded-2xl text-xs font-bold">
            {error}
          </div>
        )}

        <div className="bg-white rounded-3xl p-5 shadow-xl border border-gray-100 space-y-4">
          {/* Selected Vehicle Badge Summary */}
          <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold text-[#FF5722] uppercase tracking-wider">Selected Vehicle</span>
              <h4 className="text-xs font-black text-gray-900">{selectedVehicle.name}</h4>
            </div>
            {selectedVehicle.maxWeightKg && (
              <span className="text-xs font-bold text-gray-600 bg-white px-2.5 py-1 rounded-xl border border-gray-200">
                Range: {selectedVehicle.minWeightKg ?? 0} - {selectedVehicle.maxWeightKg} kg
              </span>
            )}
          </div>

          {/* Parcel Type */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5">Parcel Type</label>
            <select
              value={parcelType}
              onChange={(e) => setParcelType(e.target.value)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF5722]"
            >
              <option value="">Select Parcel Type</option>
              <option value="Documents & Papers">Documents & Papers</option>
              <option value="Clothes & Personal Items">Clothes & Personal Items</option>
              <option value="Electronics & Appliances">Electronics & Appliances</option>
              <option value="Food & Groceries">Food & Groceries</option>
              <option value="Household Furniture">Household Furniture</option>
              <option value="Industrial & Heavy Machinery">Industrial & Heavy Machinery</option>
              <option value="Large Box">Large Box</option>
            </select>
          </div>

          {/* Parcel Weight */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5">Parcel Weight (in kg)</label>
            <input
              type="number"
              placeholder="Approximate weight (e.g. 15, 200)"
              value={parcelWeight}
              onChange={(e) => setParcelWeight(e.target.value)}
              className="w-full bg-gray-50/60 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF5722]"
            />
          </div>

          {/* Parcel Dimensions */}
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5">Parcel Dimensions (optional)</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="L (cm)"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="flex-1 bg-gray-50/60 border border-gray-200 rounded-xl px-3 py-2.5 text-center text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF5722]"
              />
              <span className="text-xs text-gray-400">x</span>
              <input
                type="text"
                placeholder="W (cm)"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="flex-1 bg-gray-50/60 border border-gray-200 rounded-xl px-3 py-2.5 text-center text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF5722]"
              />
              <span className="text-xs text-gray-400">x</span>
              <input
                type="text"
                placeholder="H (cm)"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="flex-1 bg-gray-50/60 border border-gray-200 rounded-xl px-3 py-2.5 text-center text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF5722]"
              />
            </div>
          </div>

          {/* Fragile Item Toggle Switch */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-bold text-gray-800">Fragile Item</span>
            <button
              type="button"
              onClick={() => setIsFragile(!isFragile)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                isFragile ? "bg-[#FF5722]" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                  isFragile ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Select Timings */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-gray-800 mb-2">Select Timings</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTimingOption("NOW")}
                className={`py-2.5 rounded-2xl border text-xs font-extrabold transition-all ${
                  timingOption === "NOW"
                    ? "border-red-400 bg-white text-red-500 shadow-xs"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
              >
                Now
              </button>

              <button
                type="button"
                onClick={() => setTimingOption("SCHEDULE")}
                className={`py-2.5 rounded-2xl border text-xs font-extrabold transition-all ${
                  timingOption === "SCHEDULE"
                    ? "border-red-400 bg-white text-red-500 shadow-xs"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
              >
                Schedule Later
              </button>
            </div>

            {/* If Schedule Later selected -> 24 Hr Time Input */}
            {timingOption === "SCHEDULE" && (
              <div className="mt-3 bg-gray-50/80 p-3 rounded-2xl border border-gray-200 flex items-center justify-between animate-fadeIn">
                <span className="text-xs font-bold text-gray-700">Enter Pickup Time (24 Hr)</span>
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-mono font-bold text-gray-900 focus:outline-none focus:border-[#FF5722]"
                />
              </div>
            )}
          </div>

          {/* Take Image of your Parcel */}
          <div className="bg-gray-50/60 rounded-2xl p-5 border border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 text-center">
            <p className="text-xs font-bold text-gray-800">Take image of your Parcel</p>
            <p className="text-[10px] text-gray-400">Front image only</p>

            <button
              type="button"
              onClick={() => setParcelImage("parcel_photo_captured.png")}
              className="mt-1 px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-xs text-xs font-extrabold text-[#FF5722] hover:bg-gray-50 flex items-center gap-1.5 transition-colors"
            >
              <svg className="w-4 h-4 text-[#FF5722]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{parcelImage ? "Photo Captured (Done)" : "Take photo"}</span>
            </button>
          </div>
        </div>

        {/* Primary Continue Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleContinue}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5722] to-[#FF7043] hover:from-[#F4511E] hover:to-[#FF5722] text-white text-sm font-black transition-all shadow-lg active:scale-95"
          >
            Continue
          </button>
        </div>
      </div>

      {/* Vehicle Weight Capacity Mismatch & Upgrade Modal */}
      {mismatchModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-xs p-4 font-sans animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-gray-100 animate-scaleUp">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xl mx-auto">
              <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>

            <div className="text-center">
              <h3 className="text-base font-black text-gray-900 leading-snug">
                Vehicle Weight Capacity Exceeded
              </h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Your selected vehicle (<span className="font-extrabold text-gray-900">{selectedVehicle.name}</span>) only supports up to <span className="font-extrabold text-gray-900">{mismatchModal.currentVehicleMaxWeight} kg</span>.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                You entered <span className="font-extrabold text-red-600">{mismatchModal.enteredWeight} kg</span>.
              </p>
            </div>

            {/* Suggested Best Fit Banner */}
            {mismatchModal.suggestedVehicle ? (
              <div className="bg-orange-50/80 p-3.5 rounded-2xl border border-orange-200 text-center">
                <p className="text-xs font-bold text-orange-900">
                  Recommended Fit: <span className="text-[#FF5722] font-black">{mismatchModal.suggestedVehicle.name}</span>
                </p>
                <p className="text-[10px] text-orange-700 mt-0.5">
                  Supports up to {mismatchModal.suggestedVehicle.maxWeightKg} kg
                </p>
              </div>
            ) : (
              <div className="bg-red-50 p-3 rounded-2xl border border-red-200 text-center">
                <p className="text-xs font-bold text-red-700">
                  No vehicle in system can support {mismatchModal.enteredWeight} kg. Please lower the weight.
                </p>
              </div>
            )}

            {/* Select Other Suitable Vehicle Dropdown */}
            {mismatchModal.suitableVehicles.length > 1 && (
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Or select another vehicle capable of carrying {mismatchModal.enteredWeight} kg:
                </label>
                <select
                  value={mismatchModal.selectedAlternativeVehicleId}
                  onChange={(e) =>
                    setMismatchModal((prev) => ({
                      ...prev,
                      selectedAlternativeVehicleId: e.target.value,
                    }))
                  }
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#FF5722]"
                >
                  {mismatchModal.suitableVehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (Max {v.maxWeightKg} kg)
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 pt-1">
              {mismatchModal.suitableVehicles.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const chosen =
                      mismatchModal.suitableVehicles.find(
                        (v) => v.id === mismatchModal.selectedAlternativeVehicleId
                      ) || mismatchModal.suggestedVehicle!;
                    setMismatchModal({
                      isOpen: false,
                      enteredWeight: 0,
                      currentVehicleMaxWeight: 0,
                      suggestedVehicle: null,
                      suitableVehicles: [],
                      selectedAlternativeVehicleId: "",
                    });
                    proceedWithDetails(chosen);
                  }}
                  className="w-full py-3 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-xs font-black transition-all shadow-md active:scale-95"
                >
                  Switch to{" "}
                  {
                    (
                      mismatchModal.suitableVehicles.find(
                        (v) => v.id === mismatchModal.selectedAlternativeVehicleId
                      ) || mismatchModal.suggestedVehicle
                    )?.name
                  }{" "}
                  & Proceed
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setMismatchModal({
                    isOpen: false,
                    enteredWeight: 0,
                    currentVehicleMaxWeight: 0,
                    suggestedVehicle: null,
                    suitableVehicles: [],
                    selectedAlternativeVehicleId: "",
                  })
                }
                className="w-full py-2.5 rounded-2xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors"
              >
                Change Weight
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
