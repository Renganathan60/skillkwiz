"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  id: string;
  letters: string[];
  title: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
}

const slides: CarouselSlide[] = [
  {
    id: "skill-library",
    letters: ["S", "K", "I", "L", "L"],
    title: "The World's Largest",
    highlight: "Skill Assessment Library",
    description:
      "Access an extensive library of verified technical, professional, and soft skill assessments built by industry experts.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Tested badge and stack of books with graduation cap",
  },
  {
    id: "skill-credentials",
    letters: ["T", "E", "S", "T"],
    title: "Skill",
    highlight: "Assessment",
    description:
      "Just like a driving licence proves driving ability, SkillKwiz provides authenticated proof of real-world professional skills.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Verified skill credential card",
  },
  {
    id: "secure-centers",
    letters: ["S", "E", "C", "U", "R", "E"],
    title: "Assessments in",
    highlight: "Secure Centers",
    description:
      "Tests are conducted in content-aware secure testing centers with biometric verification and continuous validation.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates taking assessments in a secure center",
  },
  {
    id: "hiring-simplified",
    letters: ["H", "I", "R", "E"],
    title: "Hiring",
    highlight: "Simplified",
    description:
      "Pick the right talent effortlessly with instant, authenticated skill reports—eliminating lengthy technical interviews.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting the top candidate from a group of silhouettes",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100">
        <div className="relative h-[460px] sm:h-[420px] md:h-[380px] w-full">
          {slides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out flex flex-col md:flex-row items-center justify-between px-12 sm:px-14 md:px-16 py-6 md:py-8 gap-6 bg-gradient-to-br from-white via-[#f7faff] to-[#eef4ff] ${
                  isActive
                    ? "opacity-100 translate-x-0 pointer-events-auto z-10"
                    : index < currentSlide
                    ? "opacity-0 -translate-x-8 pointer-events-none z-0"
                    : "opacity-0 translate-x-8 pointer-events-none z-0"
                }`}
              >
                {/* Left Text Content */}
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-4 flex-wrap justify-center md:justify-start">
                    {slide.letters.map((letter, letterIndex) => (
                      <span
                        key={letterIndex}
                        className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-sm sm:text-base font-bold rounded-md shadow-sm"
                      >
                        {letter}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00418d] leading-tight mb-3">
                    {slide.title}{" "}
                    <span className="text-[#f6c648] drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                      {slide.highlight}
                    </span>
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 max-w-lg leading-relaxed">
                    {slide.description}
                  </p>
                </div>

                {/* Right Image - fully contained so nothing clips */}
                <div className="w-full md:w-1/2 h-[190px] sm:h-[220px] md:h-full relative flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-2">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    className="object-contain p-2"
                    priority={index === 0}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-white hover:bg-[#eef4ff] border border-gray-200 p-2 rounded-full shadow-md z-20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-white hover:bg-[#eef4ff] border border-gray-200 p-2 rounded-full shadow-md z-20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-[#00418d]/30 w-2.5 hover:bg-[#00418d]/50"
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.title} ${slide.highlight}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
