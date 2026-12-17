
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description:
      "Evaluate your knowledge with our comprehensive skill tests.",
    backgroundImage:
      "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description:
      "Interactive quizzes designed by industry experts.",
    backgroundImage:
      "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description:
      "Continuous improvement through personalized feedback.",
    backgroundImage:
      "/images/homepage/Carousel/Secure Center.webp",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description:
      "Connect verified skills with the right opportunities.",
    backgroundImage:
      "/images/homepage/Carousel/Skill Library.webp",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [paused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <section className="w-full px-4 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div
          className="relative overflow-hidden rounded-2xl shadow-xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative h-[300px] sm:h-[340px] md:h-[400px]">
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                aria-hidden={index !== currentSlide}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  index === currentSlide
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                }`}
              >
                <Image
                  src={slide.backgroundImage}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  priority={index === 0}
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#001d43]/65 via-[#003b82]/40 to-[#001d43]/65" />

                <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
                  <div className="mb-7 flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
                    {slide.letters.map((letter, i) => (
                      <div
                        key={`${letter}-${i}`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0055a4] text-xl font-bold text-white shadow-lg ring-1 ring-white/30 sm:h-14 sm:w-14 sm:text-2xl md:h-16 md:w-16 md:text-3xl"
                        style={{
                          animation: `slideLetter 0.5s ease-out ${i * 0.08}s both`,
                        }}
                      >
                        {letter}
                      </div>
                    ))}
                  </div>

                  <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                    {slide.title}
                  </h3>

                  <p className="max-w-2xl text-sm leading-relaxed text-white/95 sm:text-base md:text-lg">
                    {slide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#00418d] shadow-lg transition hover:scale-110 hover:bg-white"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-[#00418d] shadow-lg transition hover:scale-110 hover:bg-white"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-3">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-9 bg-[#f73e5d]"
                    : "w-2.5 bg-white/80 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-sm font-medium text-gray-500">
          {currentSlide + 1} / {slides.length}
        </p>
      </div>

      <style jsx>{`
        @keyframes slideLetter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
