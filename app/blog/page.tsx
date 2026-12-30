"use client";

import Image from "next/image";
import { useState } from "react";

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-48 bg-[#00418d]" : "w-20 bg-[#c3dfff]"
    }`;

  const blogPosts = [
    {
      img: "/images/blogpage/1.png",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
    },
    {
      img: "/images/blogpage/2.png",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      img: "/images/blogpage/3.png",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ];

  const knowledgeArticles = [
    {
      img: "/images/blogpage/6.png",
      alt: "Online learning",
      meta: "Trends to Watch in 2025",
      title: "The Future of Online Learning",
    },
    {
      img: "/images/blogpage/7.png",
      alt: "Career skills",
      meta: "Trends to Watch in 2025",
      title: "5 Essential Skills to Boost Your Career in 2025",
    },
    {
      img: "/images/blogpage/8.png",
      alt: "Gamification",
      meta: "Trends to Watch in 2025",
      title: "How Gamification Enhances Learning & Engagement",
    },
    {
      img: "/images/blogpage/1.png",
      alt: "Career boost",
      meta: "Trends to Watch in 2025",
      title: "5 Essential Skills to Boost Your Career in 2025",
    },
    {
      img: "/images/blogpage/4.png",
      alt: "Microlearning",
      meta: "Trends to Watch in 2025",
      title: "The Power of Microlearning",
    },
    {
      img: "/images/blogpage/2.png",
      alt: "Learning revolution",
      meta: "Trends to Watch in 2025",
      title: "Revolutionizing the Way We Learn",
    },
  ];

  return (
    <section className="w-full bg-white pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Featured Blog Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-center text-[#00418d] mb-2">
            Mastering Knowledge &amp; Growth
          </h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-4">
            In a world of constant change, continuous learning is the key to
            success...
          </p>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mb-6">
            {blogPosts.map((_, index) => (
              <div key={index} className={indicatorClasses(index)} />
            ))}
          </div>

          {/* Featured Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className="flex flex-col group cursor-pointer rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold mb-1 leading-snug text-[#272727]">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#00418d] font-medium">
                    {post.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <div className="flex flex-col rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="relative h-48">
              <Image
                src="/images/blogpage/4.png"
                alt="Tech skills"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold mb-1 text-[#272727]">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h3>
              <p className="text-sm text-gray-600">
                Why Tech Skills Are Essential in 2025
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="relative h-48">
              <Image
                src="/images/blogpage/5.png"
                alt="Learning motivation"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold mb-1 text-[#272727]">
                How to Stay Motivated While Learning New Skills
              </h3>
              <p className="text-sm text-gray-600">
                Why Motivation Is Key to Skill Development
              </p>
            </div>
          </div>
        </div>

        {/* Knowledge Articles */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-2">
            Mastering Knowledge &amp; Growth
          </h2>
          <p className="max-w-4xl text-gray-600 mb-6 text-sm md:text-base">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {knowledgeArticles.map((article, idx) => (
              <div
                key={idx}
                className="flex gap-3.5 items-center p-2.5 rounded-lg border border-gray-100 hover:bg-[#f7faff] transition-colors"
              >
                <div className="w-20 h-20 flex-shrink-0 relative rounded-md overflow-hidden">
                  <Image
                    src={article.img}
                    alt={article.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">{article.meta}</p>
                  <h3 className="text-base font-bold text-[#272727] leading-snug">
                    {article.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
