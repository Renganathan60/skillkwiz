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
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Video Section - clear padding below fixed header */}
      <section className="relative w-full min-h-[540px] md:min-h-[600px] pt-24 pb-24 md:pb-32 text-white overflow-hidden bg-[#001a4d]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#001a4d]/50" />

        <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Assessments in Secure Centers
              </h1>
              <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl">
                Authenticated skill assessments that help employers hire faster
                and smarter with verified performance reports.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-lg"
              >
                Get Started
              </Link>
            </div>

            <div className="flex justify-center items-center">
              <Image
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment network"
                width={500}
                height={360}
                className="w-full max-w-sm md:max-w-md h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Call Center Illustration */}
      <div className="relative z-10 -mt-16 md:-mt-24 px-4">
        <div className="max-w-5xl mx-auto flex justify-center">
          <Image
            src="/images/homepage/call-center.png"
            alt="Candidates completing secure assessments"
            width={1000}
            height={480}
            className="w-full max-w-4xl h-auto object-contain drop-shadow-xl"
            priority
          />
        </div>
      </div>

      {/* SkillKwiz Banner Tag + 4-Slide Carousel */}
      <section className="relative z-10 mt-6 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
          <div className="bg-[#f6c648] text-[#00418d] py-3.5 px-6 inline-block transform skew-x-[-8deg] shadow-md rounded-sm">
            <h2 className="text-lg sm:text-xl font-bold transform skew-x-[8deg]">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
        </div>

        <LetterCarousel />
      </section>

      {/* Rest of the content */}
      <div className="bg-white relative z-10">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
