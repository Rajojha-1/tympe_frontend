"use client";

import React, { useState } from "react";

interface CancelSearchModalProps {
  isOpen: boolean;
  orderId?: string;
  onConfirmCancel: (reason: string, feedback: string) => void;
  onKeepSearching: () => void;
}

export const CancelSearchModal: React.FC<CancelSearchModalProps> = ({
  isOpen,
  orderId,
  onConfirmCancel,
  onKeepSearching,
}) => {
  const [selectedReason, setSelectedReason] = useState<string>("Wait time too long");
  const [otherFeedback, setOtherFeedback] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const cancellationReasons = [
    "Wait time too long",
    "Found another provider",
    "Changed my mind",
    "Price too high",
    "Technical issue",
  ];

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await onConfirmCancel(selectedReason, otherFeedback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-gray-100 animate-scaleUp">
        <div>
          <h3 className="text-lg font-black text-gray-900">Cancel Search?</h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Please let us know why you're canceling to help us improve.
          </p>
        </div>

        {/* Radio Options List */}
        <div className="space-y-2.5 pt-1">
          {cancellationReasons.map((reason) => {
            const isChecked = selectedReason === reason;
            return (
              <label
                key={reason}
                onClick={() => setSelectedReason(reason)}
                className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer text-xs font-bold ${
                  isChecked
                    ? "border-[#FF5722] bg-orange-50/30 text-gray-900"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                    isChecked ? "border-[#FF5722] bg-[#FF5722]" : "border-gray-300"
                  }`}
                >
                  {isChecked && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <span>{reason}</span>
              </label>
            );
          })}
        </div>

        {/* Optional Textarea */}
        <div className="pt-1">
          <label className="block text-[11px] font-bold text-gray-500 mb-1">
            Other reasons (optional)
          </label>
          <textarea
            rows={3}
            placeholder="Tell us more.."
            value={otherFeedback}
            onChange={(e) => setOtherFeedback(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#FF5722] focus:bg-white transition-all resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={submitting}
            className="w-full py-3 rounded-2xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-xs font-black shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            {submitting ? "Cancelling..." : "Confirm Cancellation"}
          </button>

          <button
            type="button"
            onClick={onKeepSearching}
            className="w-full py-3 rounded-2xl bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-xs font-bold transition-all"
          >
            Keep Searching
          </button>
        </div>
      </div>
    </div>
  );
};
