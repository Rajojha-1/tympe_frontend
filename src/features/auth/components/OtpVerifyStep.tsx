"use client";

import React, { useState, useRef, useEffect } from "react";

interface OtpVerifyStepProps {
  phone: string;
  onVerify: (otp: string) => void;
  onResend: () => Promise<void>;
  loading: boolean;
  error?: string | null;
  onBackToPhone?: () => void;
}

export const OtpVerifyStep: React.FC<OtpVerifyStepProps> = ({
  phone,
  onVerify,
  onResend,
  loading,
  error,
}) => {
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState<number>(30);
  const [resending, setResending] = useState<boolean>(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();
  }, []);

  // Countdown timer effect
  useEffect(() => {
    if (resendTimer <= 0) return;
    const interval = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleResend = async () => {
    if (resendTimer > 0 || resending) return;
    setResending(true);
    setResendMessage(null);
    try {
      await onResend();
      setResendTimer(30);
      setResendMessage("SMS resent successfully!");
      setDigits(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (err: any) {
      setResendMessage(err.message || "Failed to resend SMS");
    } finally {
      setResending(false);
    }
  };

  const handleChange = (index: number, value: string) => {
    const lastChar = value.slice(-1);
    if (lastChar && !/^\d$/.test(lastChar)) return;

    const newDigits = [...digits];
    newDigits[index] = lastChar;
    setDigits(newDigits);

    // Auto-advance focus to next field
    if (lastChar && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;

    const newDigits = [...digits];
    for (let i = 0; i < 6; i++) {
      newDigits[i] = pasted[i] || "";
    }
    setDigits(newDigits);
    const nextFocusIndex = Math.min(pasted.length, 5);
    inputRefs.current[nextFocusIndex]?.focus();
  };

  const otpCode = digits.join("");
  const isComplete = otpCode.length === 6;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isComplete && !loading) {
      onVerify(otpCode);
    }
  };

  const maskedPhone = phone.length === 10
    ? `+91 xxxxxx${phone.slice(-4)}`
    : `+91 ${phone}`;

  return (
    <div className="w-full flex flex-col items-center justify-between min-h-screen px-6 py-12">
      {/* Header Area */}
      <div className="w-full max-w-sm pt-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-3 tracking-tight">
          We just sent you an SMS
        </h1>
        <p className="text-sm text-gray-600 text-center leading-relaxed px-2">
          Enter the security code we sent to <br />
          <span className="font-semibold text-gray-900">{maskedPhone}</span>
        </p>
      </div>

      {/* OTP Form Area */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm my-auto flex flex-col gap-5">
        {error && (
          <div className="p-3 bg-red-100 border border-red-300 text-red-700 text-sm rounded-xl text-center">
            {error}
          </div>
        )}

        {resendMessage && (
          <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-700 text-sm rounded-xl text-center">
            {resendMessage}
          </div>
        )}

        {/* 6 Circular Input Circles */}
        <div className="flex justify-center items-center gap-3 py-2">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className={`w-12 h-12 text-center text-lg font-semibold text-gray-900 rounded-full bg-white/90 backdrop-blur-md border transition-all focus:outline-none ${
                digit
                  ? "border-[#FF5722] ring-2 ring-[#FF5722]/30 shadow-md"
                  : "border-red-300 focus:border-[#FF5722] focus:ring-2 focus:ring-[#FF5722]/20 shadow-sm"
              }`}
            />
          ))}
        </div>

        {/* Resend SMS Section */}
        <div className="text-center text-sm font-medium py-1">
          {resendTimer > 0 ? (
            <span className="text-gray-500">
              Resend SMS in{" "}
              <span className="font-semibold text-gray-800">
                00:{resendTimer < 10 ? `0${resendTimer}` : resendTimer}
              </span>
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="text-[#FF5722] font-semibold hover:underline cursor-pointer disabled:opacity-50"
            >
              {resending ? "Resending SMS..." : "Didn't receive SMS? Resend SMS"}
            </button>
          )}
        </div>

        {/* Continue Button */}
        <button
          type="submit"
          disabled={!isComplete || loading}
          className={`w-full py-4 rounded-2xl text-white font-semibold text-base transition-all shadow-md mt-2 ${
            isComplete && !loading
              ? "bg-[#FF5722] hover:bg-[#E64A19] active:scale-[0.99]"
              : "bg-[#FF5722]/60 cursor-not-allowed"
          }`}
        >
          {loading ? "Verifying..." : "Continue"}
        </button>
      </form>

      {/* Bottom Spacing */}
      <div className="pb-4" />
    </div>
  );
};
