"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 md:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left side images - both clearly visible and smoothly animated */}
          <div className="w-full lg:w-[34%] grid grid-cols-2 gap-4 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[3/4] hover:scale-105 transition-transform duration-300 animate-float"
            >
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working on skill assessment"
                fill
                className="object-contain drop-shadow-lg"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20, y: -12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative aspect-[3/4] mt-8 hover:scale-105 transition-transform duration-300 animate-float-delay-1"
            >
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in futuristic tech environment"
                fill
                className="object-contain drop-shadow-lg"
              />
            </motion.div>
          </div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full lg:w-[32%] text-center px-2 z-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side images - both clearly visible and smoothly animated */}
          <div className="w-full lg:w-[34%] grid grid-cols-2 gap-4 items-center">
            <motion.div
              initial={{ opacity: 0, x: 20, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative aspect-[3/4] mt-8 hover:scale-105 transition-transform duration-300 animate-float-delay-2"
            >
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional working on tablet assessment"
                fill
                className="object-contain drop-shadow-lg"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30, y: -12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[3/4] hover:scale-105 transition-transform duration-300 animate-float"
            >
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional reviewing assessment data"
                fill
                className="object-contain drop-shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
