import Image from "next/image";
import Link from "next/link";
import AboutVideoPlayer from "@/components/about-video-player";

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-28 pb-16">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#002868]/55 z-0" />
        <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm md:text-base text-white/90 mb-8">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/#login-section"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
            >
              Sign Up
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            className="w-full h-full object-contain"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6 items-stretch">
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md hover:shadow-xl flex flex-col items-center text-center min-h-[260px]">
            <Image
              src="/images/aboutpage/eye.gif"
              alt="Our Vision"
              width={140}
              height={140}
              className="w-24 h-24 object-contain mb-4"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300 mb-3">
              OUR VISION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md hover:shadow-xl flex flex-col items-center text-center min-h-[260px]">
            <Image
              src="/images/aboutpage/mission.gif"
              alt="Our Mission"
              width={140}
              height={140}
              className="w-24 h-24 object-contain mb-4"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300 mb-3">
              OUR MISSION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
              To deliver secure, unbiased, and authenticated skill evaluations
              that help organizations identify the right talent quickly and
              reliably.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 p-6 rounded-xl shadow-md hover:shadow-xl flex flex-col items-center text-center min-h-[260px]">
            <Image
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose"
              width={140}
              height={140}
              className="w-24 h-24 object-contain mb-4"
            />
            <h3 className="text-[#272727] font-bold group-hover:text-white transition-colors duration-300 mb-3">
              OUR PURPOSE
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
              SkillKwiz exists to create lasting stakeholder value by bridging
              verified candidate capabilities with meaningful career
              opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-4 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <p className="text-sm text-[#272727] italic mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value...&rdquo;
              </p>
              <p className="text-sm font-medium text-[#272727]">
                -Venugopal B A
                <br />
                <span className="text-gray-600 font-normal">
                  CEO, SkillKwiz
                </span>
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-center gap-3 sm:gap-4">
              <div className="relative w-24 sm:w-28 md:w-32 h-56 sm:h-64 rounded-2xl overflow-hidden shadow-md animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-24 sm:w-28 md:w-32 h-64 sm:h-72 rounded-2xl overflow-hidden shadow-md -mt-4 animate-float-delay-1">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Hands together teamwork"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-24 sm:w-28 md:w-32 h-56 sm:h-64 rounded-2xl overflow-hidden shadow-md animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Collaborative team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full max-w-xs md:w-1/3">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A - CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto object-cover rounded"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-4 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section - actual video frame thumbnail and smooth playback */}
      <section className="w-full bg-white py-10 pb-14">
        <div className="max-w-7xl mx-auto px-6">
          <AboutVideoPlayer />
        </div>
      </section>
    </div>
  );
}
