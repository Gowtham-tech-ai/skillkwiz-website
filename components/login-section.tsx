
"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

export default function LoginSection() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="bg-[#000c2a] py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-xl md:flex-row">

          {/* Left side - Light image and video */}
          <div className="relative flex min-h-[380px] w-full items-center justify-center bg-white p-6 md:min-h-[500px] md:w-1/2">
            <div className="relative w-full max-w-md">
              <Image
                src="/images/homepage/3.png"
                alt="SkillKwiz professional assessment support"
                width={1280}
                height={1014}
                className="h-auto w-full rounded-xl object-contain"
                priority
              />

              <button
                type="button"
                onClick={() => setShowVideo(true)}
                aria-label="Play SkillKwiz video"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#00418d]/90 text-white shadow-xl transition hover:scale-110 hover:bg-[#f73e5d]"
              >
                <Play className="ml-1 h-8 w-8 fill-white" />
              </button>
            </div>
          </div>

          {/* Right side - Login Form */}
          <div className="flex w-full items-center bg-[#00418d] p-6 sm:p-8 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-2xl font-bold text-white">
                Sign in to Skill Kwiz
              </h2>

              <form
                className="space-y-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Email"
                  required
                  className="w-full rounded-md bg-gray-100 p-3 text-gray-800 outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="w-full rounded-md bg-gray-100 p-3 text-gray-800 outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center text-sm text-white">
                    <input type="checkbox" className="mr-2 h-4 w-4" />
                    Remember me
                  </label>

                  <a
                  href="/dummy-report.txt"
                  download="SkillKwiz-Dummy-File.txt"
                  className="text-sm text-white hover:underline"
                  >
                    Forgot Password?
                    </a>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#f73e5d] p-3 font-semibold text-white transition hover:bg-red-600"
                >
                  Sign In
                </button>

                <div className="pt-2 text-center text-white">
                  <p className="mb-3">— Or Login with —</p>
                  <div className="flex justify-center gap-4">
                    <button
                      type="button"
                      aria-label="Google login"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-[#DB4437]"
                    >
                      G
                    </button>
                    <button
                      type="button"
                      aria-label="Apple login"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-black"
                    >
                      ●
                    </button>
                  </div>
                </div>
              </form>

              <p className="mt-6 text-center text-sm text-white">
                Don't have an account?{" "}
                <a
                  href="/signup"
                  className="font-semibold text-[#f6c648] hover:underline"
                >
                  Sign Up
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Video popup */}
      {showVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setShowVideo(false)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowVideo(false)}
              aria-label="Close video"
              className="absolute -top-12 right-0 text-white"
            >
              <X className="h-8 w-8" />
            </button>

            <video
              controls
              autoPlay
              playsInline
              poster="/images/aboutpage/about_video.png"
              className="max-h-[80vh] w-full rounded-lg bg-black"
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      )}
    </section>
  );
}
