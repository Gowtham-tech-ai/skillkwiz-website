
"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus, Eye, EyeOff, CheckCircle, X } from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const password = data.get("password") as string;
    const confirmPassword = data.get("confirmPassword") as string;

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSuccess(true);
    form.reset();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#000c2a] via-[#003b7a] to-[#0066a8] flex items-center justify-center px-4 pt-40 pb-12">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left Branding Panel */}
        <div className="bg-[#00418d] text-white p-10 flex flex-col justify-center items-center text-center">
          <img
            src="/images/logo.png"
            alt="SkillKwiz logo"
            className="w-32 h-auto mb-6 object-contain"
          />

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Join SkillKwiz
          </h1>

          <p className="text-blue-100 leading-7 max-w-sm">
            Discover your skills, explore learning opportunities
            and take your next step towards success.
          </p>

          <div className="mt-10 space-y-4 text-left">
            <p className="flex items-center gap-3">
              <CheckCircle className="text-[#f6c648]" />
              Skill assessments
            </p>
            <p className="flex items-center gap-3">
              <CheckCircle className="text-[#f6c648]" />
              Learning opportunities
            </p>
            <p className="flex items-center gap-3">
              <CheckCircle className="text-[#f6c648]" />
              Track your progress
            </p>
          </div>
        </div>

        {/* Signup Form */}
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <UserPlus className="w-8 h-8 text-[#00418d]" />
            <h2 className="text-2xl font-bold text-gray-900">
              Create Account
            </h2>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                required
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  minLength={8}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-500"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  required
                  minLength={8}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-3.5 text-gray-500"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-600 text-sm" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#f73e5d] text-white font-semibold py-3 rounded-lg hover:bg-[#df2949] transition-colors"
            >
              Create Account
            </button>

            <p className="text-center text-gray-600 text-sm pt-3">
              Already have an account?{" "}
              <Link
                href="/"
                className="text-[#00418d] font-semibold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Thank You Popup */}
      {success && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4">
          <div
            className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <button
              type="button"
              onClick={() => setSuccess(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              aria-label="Close popup"
            >
              <X className="w-6 h-6" />
            </button>

            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-5" />

            <h3
              id="success-title"
              className="text-2xl font-bold text-gray-900 mb-3"
            >
              Thank You!
            </h3>

            <p className="text-gray-600 mb-7">
              Your signup form has been submitted successfully.
            </p>

            <Link
              href="/"
              className="inline-block bg-[#00418d] text-white px-7 py-3 rounded-lg hover:bg-blue-800"
            >
              Back to Home
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}