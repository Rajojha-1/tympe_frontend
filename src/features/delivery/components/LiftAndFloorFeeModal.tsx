"use client";

import React, { useState } from "react";

interface LiftAndFloorFeeModalProps {
  floorFeePerFloor?: number; // Configurable from CMS (default ₹3)
  initialFloorNumber?: number;
  startStep?: "LIFT_CHECK" | "ENTER_FLOOR";
  onConfirm: (result: { hasLift: boolean; floorNumber: number; floorFee: number; deliveryOption: "DOORSTEP" | "GUARD" }) => void;
  onClose: () => void;
}

export const LiftAndFloorFeeModal: React.FC<LiftAndFloorFeeModalProps> = ({
  floorFeePerFloor = 3,
  initialFloorNumber = 0,
  startStep = "LIFT_CHECK",
  onConfirm,
  onClose,
}) => {
  const [step, setStep] = useState<"LIFT_CHECK" | "ENTER_FLOOR" | "CHARGE_NOTICE">(startStep);
  const [hasLift, setHasLift] = useState<boolean | null>(null);
  const [floorInput, setFloorInput] = useState<string>(initialFloorNumber ? String(initialFloorNumber) : "");
  const [floorError, setFloorError] = useState<string | null>(null);
  const [calculatedFee, setCalculatedFee] = useState<number>(0);

  const handleLiftAnswer = (answer: boolean) => {
    setHasLift(answer);
    if (answer) {
      // If HAS LIFT = YES -> No extra floor fee charged
      const numericFloor = parseInt(floorInput, 10) || initialFloorNumber || 0;
      onConfirm({
        hasLift: true,
        floorNumber: numericFloor,
        floorFee: 0,
        deliveryOption: "DOORSTEP",
      });
    } else {
      // If HAS LIFT = NO -> Calculate floor fee notice
      const numericFloor = parseInt(floorInput, 10) || initialFloorNumber || 0;
      calculateAndShowNotice(numericFloor);
    }
  };

  const handleFloorSubmit = () => {
    const numericFloor = parseInt(floorInput, 10);
    if (isNaN(numericFloor) || numericFloor <= 0 || numericFloor >= 1000) {
      setFloorError("Please enter a valid floor number (1 - 999)");
      return;
    }
    setFloorError(null);
    // After floor is entered, ask Lift Facility Check question
    setStep("LIFT_CHECK");
  };

  const calculateAndShowNotice = (floorNum: number) => {
    const fee = Math.max(0, floorNum * floorFeePerFloor);
    setCalculatedFee(fee);
    setStep("CHARGE_NOTICE");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-gray-900/60 backdrop-blur-xs p-4 animate-fadeIn font-sans">
      {/* Step: Require Floor Number Entry if Tower was entered but Floor was missing */}
      {step === "ENTER_FLOOR" && (
        <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-gray-100 animate-slideUp">
          <h3 className="text-base font-extrabold text-gray-900 leading-snug">
            Please enter your floor number
          </h3>
          <p className="text-xs text-gray-500">
            Enter your floor number to check lift facility and calculate delivery partner floor fees.
          </p>

          <div className="space-y-2">
            <input
              type="number"
              placeholder="Floor number (e.g. 3, 5)"
              value={floorInput}
              onChange={(e) => setFloorInput(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 font-medium focus:outline-none focus:border-[#FF5722]"
            />
            {floorError && <p className="text-xs text-red-500 font-semibold">{floorError}</p>}
          </div>

          <button
            type="button"
            onClick={handleFloorSubmit}
            className="w-full py-3 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-sm font-extrabold transition-all shadow-md active:scale-95"
          >
            Continue
          </button>
        </div>
      )}

      {/* Prompt 1: Lift Facility Check */}
      {step === "LIFT_CHECK" && (
        <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-5 border border-gray-100 animate-slideUp">
          <h3 className="text-base font-extrabold text-gray-900 leading-snug">
            Does your building provides lift facility to delivery partners ?
          </h3>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleLiftAnswer(true)}
              className="flex-1 py-3 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-sm font-extrabold transition-all shadow-md active:scale-95"
            >
              Yes
            </button>

            <button
              type="button"
              onClick={() => handleLiftAnswer(false)}
              className="flex-1 py-3 rounded-2xl bg-white hover:bg-gray-50 text-[#FF5722] border-2 border-[#FF5722] text-sm font-extrabold transition-all active:scale-95"
            >
              No
            </button>
          </div>
        </div>
      )}

      {/* Prompt 2: Additional Floor Fees Charge Notice */}
      {step === "CHARGE_NOTICE" && (
        <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-gray-100 animate-slideUp">
          <div>
            <h3 className="text-base font-black text-gray-900 leading-snug">
              Additional ₹{calculatedFee} will be charged as Floor fees which will be given to the partner
            </h3>
            <p className="text-[11px] text-gray-400 font-medium mt-1 leading-normal">
              *To avoid the charges u may collect the parcel from the guard/reception
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                onConfirm({
                  hasLift: false,
                  floorNumber: parseInt(floorInput, 10) || initialFloorNumber || 0,
                  floorFee: calculatedFee,
                  deliveryOption: "DOORSTEP",
                })
              }
              className="flex-1 py-3 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-xs font-extrabold transition-all shadow-md active:scale-95 truncate px-2"
            >
              Doorstep Delivery
            </button>

            <button
              type="button"
              onClick={() =>
                onConfirm({
                  hasLift: false,
                  floorNumber: parseInt(floorInput, 10) || initialFloorNumber || 0,
                  floorFee: 0,
                  deliveryOption: "GUARD",
                })
              }
              className="flex-1 py-3 rounded-2xl bg-white hover:bg-gray-50 text-[#FF5722] border-2 border-[#FF5722] text-xs font-extrabold transition-all active:scale-95 truncate px-2"
            >
              Leave with Guard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
