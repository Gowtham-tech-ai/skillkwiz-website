"use client";

import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">

      {/* Hero Section */}
      <section className="relative flex min-h-[680px] w-full items-center overflow-hidden bg-[#003b82] pt-24 text-white md:min-h-[760px]">

        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/homepage/home_globe.gif"
        >
          <source
            src="/images/homepage/banner_video.optimized.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-[#002d65]/45" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 lg:px-12">

          <div className="max-w-xl">
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Assessments in Secure Centers
            </h1>

            <p className="mb-8 text-base leading-relaxed text-white/90 md:text-lg">
              Authenticate Skills, Simplify Hiring.
              Experience secure and reliable skill assessments
              designed for recruitment and employee development.
            </p>

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-9 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#d92d4b] hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>

          <div className="flex items-center justify-center">
            <Image
              src="/images/homepage/home_globe.gif"
              alt="SkillKwiz global assessment platform"
              width={500}
              height={500}
              unoptimized
              priority
              className="h-auto w-full max-w-[320px] object-contain md:max-w-[440px]"
            />
          </div>

        </div>
      </section>

      {/* Call Center Image */}
      <section className="relative w-full overflow-hidden bg-white px-4 py-10 md:py-16">
        <div className="mx-auto flex max-w-7xl justify-center">
          <Image
            src="/images/homepage/call-center.png"
            alt="Call center assessment professionals"
            width={1280}
            height={636}
            priority
            className="h-auto w-full max-w-5xl object-contain"
          />
        </div>
      </section>

      {/* SkillKwiz Heading */}
      <section className="bg-white px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-[#00418d] md:text-3xl">
          SkillKwiz – Verified Skills, Simplified Hiring
        </h2>
      </section>

      {/* Four Slide Carousel */}
      <section className="bg-white py-8">
        <LetterCarousel />
      </section>

      {/* Other Homepage Sections */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />

    </div>
  );
}