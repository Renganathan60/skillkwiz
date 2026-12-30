"use client";

import { useState } from "react";
import { Info, Calendar, Clock, Download, CheckCircle2, X } from "lucide-react";
import { downloadDummyPdf } from "@/lib/download-dummy";

const companySkills: Record<string, { label: string; skills: string[] }> = {
  microsoft: {
    label: "Microsoft",
    skills: ["C#", "SQL Server", "Web2.0", "React"],
  },
  google: {
    label: "Google",
    skills: ["Go", "Distributed Systems", "Algorithms", "TypeScript"],
  },
  amazon: {
    label: "Amazon",
    skills: ["Java", "AWS", "System Design", "DynamoDB"],
  },
  facebook1: {
    label: "Facebook",
    skills: ["React", "GraphQL", "Python", "Data Structures"],
  },
  facebook2: {
    label: "Facebook (AI Team)",
    skills: ["PyTorch", "Machine Learning", "Python", "SQL"],
  },
};

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState<string>("India");
  const [zipCode, setZipCode] = useState<string>("560041");
  const [centre, setCentre] = useState<string>("SkillKwiz Center - Jayanagar");
  const [dateMonth, setDateMonth] = useState<string>("01");
  const [dateDay, setDateDay] = useState<string>("15");
  const [dateYear, setDateYear] = useState<string>("2027");
  const [timeHour, setTimeHour] = useState<string>("10");
  const [timeMin, setTimeMin] = useState<string>("30");
  const [timePeriod, setTimePeriod] = useState<string>("AM");
  const [showThankYou, setShowThankYou] = useState<boolean>(false);

  const activeCompany = companySkills[selectedCompany] ?? companySkills.microsoft;

  const handleSkillDownload = (skill: string) => {
    const safeSkill = skill.replace(/[^a-zA-Z0-9]+/g, "_");
    downloadDummyPdf(
      `SkillKwiz_${activeCompany.label}_${safeSkill}_Guide.pdf`,
      `SkillKwiz Assessment Guide - ${skill}`,
      [
        `Authorized By: ${activeCompany.label}`,
        `Skill Topic: ${skill}`,
        `Assessment Center: ${centre}, ${country}`,
        "",
        "Overview:",
        "This dummy sample PDF confirms your downloadable assessment guide link",
        "is working correctly. Review core concepts, sample scenarios, and",
        "time management tips before attending your scheduled test center slot.",
        "",
        "Requirements:",
        "- Valid government photo ID for biometric check-in",
        "- Arrive 15 minutes before the scheduled start time",
        "- Duration: 60 minutes per module",
      ]
    );
  };

  const handleFullSyllabusDownload = () => {
    downloadDummyPdf(
      `SkillKwiz_${activeCompany.label}_Full_Syllabus.pdf`,
      `SkillKwiz Full Assessment Syllabus`,
      [
        `Authorized By: ${activeCompany.label}`,
        `Included Skills: ${activeCompany.skills.join(", ")}`,
        `Preferred Centre: ${centre}`,
        "",
        "This dummy file provides an overview of all authorized assessment",
        "modules for your upcoming SkillKwiz evaluation session.",
      ]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Message */}
        <p className="text-center text-base md:text-lg">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below. You can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: "microsoft", label: "Microsoft" },
            { id: "google", label: "Google" },
            { id: "amazon", label: "Amazon" },
          ].map((company) => (
            <button
              key={company.id}
              type="button"
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company.id
                  ? "border-2 border-green-500"
                  : "border-2 border-transparent"
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              />
              {company.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { id: "facebook1", label: "Facebook" },
            { id: "facebook2", label: "Facebook (AI Team)" },
          ].map((company) => (
            <button
              key={company.id}
              type="button"
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company.id
                  ? "border-2 border-green-500"
                  : "border-2 border-transparent"
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              />
              {company.label}
            </button>
          ))}
        </div>

        {/* Info Box with clickable blue download links */}
        <div className="bg-[#2d5184]/90 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-[#7fd1ff] mt-0.5 shrink-0" />
            <p className="text-sm md:text-base">
              {activeCompany.label} has authorized you to take an assessment for{" "}
              {activeCompany.skills.map((skill, idx) => (
                <span key={skill}>
                  <button
                    type="button"
                    onClick={() => handleSkillDownload(skill)}
                    className="text-[#7fd1ff] hover:text-white underline font-medium cursor-pointer"
                  >
                    {skill}
                  </button>
                  {idx < activeCompany.skills.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>

          <button
            type="button"
            onClick={handleFullSyllabusDownload}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7fd1ff] hover:text-white underline shrink-0"
          >
            <Download className="w-4 h-4" />
            Download Syllabus
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Country
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            >
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Zip Code
            </label>
            <select
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            >
              <option value="560041">560041</option>
              <option value="110001">110001</option>
              <option value="110002">110002</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Select Testing Centre
            </label>
            <select
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            >
              <option>SkillKwiz Center - Jayanagar</option>
              <option>SkillKwiz Center - Indiranagar</option>
              <option>SkillKwiz Center - Koramangala</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium">
                Select a Date
              </label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  placeholder="MM"
                  value={dateMonth}
                  onChange={(e) => setDateMonth(e.target.value)}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="DD"
                  value={dateDay}
                  onChange={(e) => setDateDay(e.target.value)}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="YYYY"
                  value={dateYear}
                  onChange={(e) => setDateYear(e.target.value)}
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Select Time
              </label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  placeholder="03"
                  value={timeHour}
                  onChange={(e) => setTimeHour(e.target.value)}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="35"
                  value={timeMin}
                  onChange={(e) => setTimeMin(e.target.value)}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="AM"
                  value={timePeriod}
                  onChange={(e) => setTimePeriod(e.target.value)}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <Clock className="ml-auto w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="px-20 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-90 transition-opacity shadow-md"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Clearly visible Thank You Popup Modal */}
      {showThankYou && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thank-you-title"
        >
          <div className="bg-white text-gray-900 rounded-xl shadow-2xl max-w-md w-full p-6 sm:p-8 text-center relative">
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              aria-label="Close thank you popup"
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>

            <h2
              id="thank-you-title"
              className="text-2xl font-bold text-[#00418d] mb-2"
            >
              Thank You!
            </h2>
            <p className="text-gray-700 text-sm sm:text-base mb-4">
              Your skill assessment for{" "}
              <span className="font-semibold text-gray-900">
                {activeCompany.label}
              </span>{" "}
              has been scheduled successfully.
            </p>
            <div className="bg-[#f4f8ff] border border-[#c3dfff] rounded-lg p-3 text-left text-sm text-gray-700 space-y-1 mb-6">
              <p>
                <span className="font-semibold text-[#00418d]">Centre:</span>{" "}
                {centre} ({country} - {zipCode})
              </p>
              <p>
                <span className="font-semibold text-[#00418d]">Date:</span>{" "}
                {dateMonth}/{dateDay}/{dateYear} at {timeHour}:{timeMin}{" "}
                {timePeriod}
              </p>
              <p>
                <span className="font-semibold text-[#00418d]">Skills:</span>{" "}
                {activeCompany.skills.join(", ")}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="px-8 py-2.5 rounded-md bg-[#335f92] hover:bg-[#00418d] text-white font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
