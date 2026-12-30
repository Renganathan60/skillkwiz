"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    iconAlt: "Skill Library icon",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tiltClass: "md:-rotate-2 hover:rotate-0",
    offsetClass: "md:mt-6",
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    iconAlt: "Secure Testing icon",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    tiltClass: "md:rotate-0",
    offsetClass: "md:mt-0 md:z-20",
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    iconAlt: "Flexible Pricing icon",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    tiltClass: "md:rotate-2 hover:rotate-0",
    offsetClass: "md:mt-6",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 md:py-20 text-white relative overflow-hidden bg-[#001a4d]">
      {/* Seamless full-height blue plexus background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-85"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a4d]/70 via-[#002868]/65 to-[#001a4d]/90" />
        {/* Subtle centered globe animation */}
        <div className="absolute inset-0 flex justify-center items-center opacity-25 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-2xl object-contain"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="max-w-3xl mx-auto text-sm md:text-base text-white/90">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br className="hidden sm:block" /> Experience the difference
            SkillKwiz can make in your organization.
          </p>
        </motion.div>

        {/* All three cards clearly visible with smooth entrance & hover animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-14">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className={`bg-white rounded-xl p-6 text-black shadow-xl flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl ${feature.tiltClass} ${feature.offsetClass}`}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden shadow-inner">
                  <img
                    src={feature.icon}
                    alt={feature.iconAlt}
                    className="w-14 h-14 object-cover"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center relative z-20"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm md:text-base text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#ffe066] transition-all shadow-md"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
