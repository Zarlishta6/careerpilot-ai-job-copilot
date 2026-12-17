

"use client";

import { useState } from "react";

import CoverLetterSection from "@/components/CoverLetterSection";
import JobDescriptionSection from "@/components/JobDescriptionSection";
import Navbar from "@/components/Navbar";
import HeroScene from "@/components/HeroScene";
import HowItWorks from "@/components/HowItWorks";
import AboutSection from "@/components/AboutSection";
import UploadSection from "@/components/UploadSection";
import JobMatchSection from "@/components/JobMatchSection";
import BackendTest from "@/components/BackendTest";
import Footer from "@/components/Footer";

interface CVProfile {
  full_name: string | null;
  email: string | null;
  phone: string | null;
  professional_summary: string | null;
  skills: string[];
  education: {
    degree: string | null;
    institution: string | null;
    year: string | null;
  }[];
  experience: {
    job_title: string | null;
    company: string | null;
    duration: string | null;
    responsibilities: string[];
  }[];
  projects: {
    name: string | null;
    description: string[];
  }[];
}

interface JobProfile {
  job_title: string | null;
  company: string | null;
  required_skills: string[];
  preferred_skills: string[];
  responsibilities: string[];
  qualifications: string[];
}

export default function Home() {
  const [cvProfile, setCVProfile] = useState<CVProfile | null>(null);
  const [jobProfile, setJobProfile] = useState<JobProfile | null>(null);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-[#153C3C] via-[#1B4543] to-[#102E30] text-[#F4F7EF]">

        {/* Hero Section */}
        <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-between gap-10 px-6 py-16 md:flex-row md:px-12">

          <div className="flex-1 space-y-6">
            <h1 className="max-w-xl text-5xl font-bold leading-tight md:text-6xl">
              Your CV. Your next job. Found by{" "}
              <span className="text-[#FF9B54]">AI.</span>
            </h1>

            <p className="max-w-lg text-lg text-[#B4D0C9]">
              Upload your CV and let AI discover job opportunities
              that match your skills, experience, and career goals.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#upload"
                className="rounded-xl bg-[#FF9B54] px-7 py-3 font-semibold text-[#153C3C] transition hover:bg-[#F5B17D]"
              >
                Upload CV
              </a>

              <a
                href="#how-it-works"
                className="text-[#8ED6C5] transition hover:text-white"
              >
                See how it works →
              </a>
            </div>
          </div>

          {/* Character Illustration */}
          <div className="w-full flex-1">
            <HeroScene />
          </div>

        </section>

        {/* How It Works */}
        <HowItWorks />

        {/* About CareerPilot */}
        <AboutSection />

        {/* CV Upload */}
        <UploadSection onProfileAnalyzed={setCVProfile} />

        {/* Job Description Analysis */}
        <JobDescriptionSection onJobAnalyzed={setJobProfile} />

        {/* CV and Job Matching */}
        <JobMatchSection
          cvProfile={cvProfile}
          jobProfile={jobProfile}
        />

        {/* Cover Letter Generation */}
        <CoverLetterSection
          cvProfile={cvProfile}
          jobProfile={jobProfile}
        />

        {/* Backend Connection Test */}
        <BackendTest />

      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
