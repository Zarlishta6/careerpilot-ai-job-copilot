
"use client";

import { useState } from "react";

interface JobProfile {
  job_title: string | null;
  company: string | null;
  required_skills: string[];
  preferred_skills: string[];
  responsibilities: string[];
  qualifications: string[];
}

export default function JobDescriptionSection({
  onJobAnalyzed,
}: {
  onJobAnalyzed: (profile: JobProfile | null) => void;
}) {
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState<JobProfile | null>(null);

  async function analyzeJob() {
    if (!jobText.trim()) {
      setError("Please enter a job description.");
      return;
    }

    setLoading(true);
    setError("");
    setProfile(null);
    onJobAnalyzed(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyze-job?job_description=" +
          encodeURIComponent(jobText),
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Job analysis failed.");
      }

      setProfile(data.profile);
      onJobAnalyzed(data.profile);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="job-description" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-[#F4F7EF] mb-4">
          Analyze a Job Description
        </h2>

        <p className="text-center text-[#B4D0C9] mb-10">
          Paste a job posting and let CareerPilot understand its requirements.
        </p>

        <textarea
          value={jobText}
          onChange={(e) => {
            setJobText(e.target.value);
            setProfile(null);
            setError("");
            onJobAnalyzed(null);
          }}
          placeholder="Paste your job description here..."
          rows={10}
          className="w-full p-5 rounded-xl bg-[#245454] text-[#F4F7EF] border border-[#8ED6C5]/30 focus:outline-none focus:border-[#FF9B54] resize-y"
        />

        {error && (
          <p className="text-red-400 mt-3">{error}</p>
        )}

        <button
          onClick={analyzeJob}
          disabled={loading}
          className="mt-6 px-8 py-3 rounded-full bg-[#FF9B54] text-[#153C3C] font-semibold hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Job Description"}
        </button>

        {profile && (
          <div className="mt-10 p-8 rounded-2xl bg-[#245454] text-[#F4F7EF]">
            <h3 className="text-2xl font-bold mb-6">
              {profile.job_title || "Job Analysis Results"}
            </h3>

            <p className="mb-6">
              <strong>Company:</strong> {profile.company || "Not provided"}
            </p>

            <h4 className="font-bold text-[#8ED6C5] mb-2">
              Required Skills
            </h4>
            <p className="mb-5">
              {profile.required_skills.join(", ") || "None identified"}
            </p>

            <h4 className="font-bold text-[#8ED6C5] mb-2">
              Preferred Skills
            </h4>
            <p className="mb-5">
              {profile.preferred_skills.join(", ") || "None identified"}
            </p>

            <h4 className="font-bold text-[#8ED6C5] mb-2">
              Responsibilities
            </h4>
            <ul className="list-disc pl-6 mb-5">
              {profile.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h4 className="font-bold text-[#8ED6C5] mb-2">
              Qualifications
            </h4>
            <ul className="list-disc pl-6">
              {profile.qualifications.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
