"use client";

import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
        <button
          onClick={onContinue}
          aria-label="Close popup"
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="mb-5 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <h2 className="mb-3 text-2xl font-bold text-gray-900">
          {title}
        </h2>

        <p className="mb-8 text-gray-600">{message}</p>

        <button
          onClick={onContinue}
          className="rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-8 py-3 font-medium text-white hover:opacity-90"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}