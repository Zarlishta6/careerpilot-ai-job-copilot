
"use client";

import { useState } from "react";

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

interface MatchProfile {
  matching_skills: string[];
  missing_required_skills: string[];
  missing_preferred_skills: string[];
  match_percentage: number;
  suggestions: string[];
}

export default function JobMatchSection({
  cvProfile,
  jobProfile,
}: {
  cvProfile: CVProfile | null;
  jobProfile: JobProfile | null;
}) {
  const [match, setMatch] = useState<MatchProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function findMatch() {
    if (!cvProfile || !jobProfile) {
      setError("Please analyze both your CV and the job description first.");
      return;
    }

    setLoading(true);
    setError("");
    setMatch(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/match-cv-job",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cv_profile: cvProfile,
            job_profile: jobProfile,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "CV matching failed.");
      }

      setMatch(data.match);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="job-match" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-[#F4F7EF] mb-4">
          Find Your Job Match
        </h2>

        <p className="text-center text-[#B4D0C9] mb-10">
          Let AI compare your CV with the job requirements and identify
          your strengths and skill gaps.
        </p>

        <div className="bg-[#245454] p-8 rounded-2xl text-center">

          <p className="text-[#B4D0C9] mb-6">
            {cvProfile && jobProfile
              ? "Both profiles are ready. You can now find your match."
              : "First analyze your CV and job description to continue."}
          </p>

          <button
            onClick={findMatch}
            disabled={!cvProfile || !jobProfile || loading}
            className="px-8 py-3 rounded-full bg-[#FF9B54] text-[#153C3C] font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Finding Your Match..." : "Find My Match"}
          </button>

          {error && (
            <p className="text-red-400 mt-4">{error}</p>
          )}

        </div>

        {match && (
          <div className="mt-10 bg-[#245454] p-8 rounded-2xl text-[#F4F7EF]">

            <h3 className="text-2xl font-bold text-center mb-6">
              Your Job Match Results
            </h3>

            <div className="text-center mb-10">
              <p className="text-[#B4D0C9] mb-2">
                Match Percentage
              </p>

              <p className="text-6xl font-bold text-[#FF9B54]">
                {match.match_percentage}%
              </p>
            </div>

            <h4 className="font-bold text-[#8ED6C5] mb-3">
              Matching Skills
            </h4>

            {match.matching_skills.length > 0 ? (
              <ul className="list-disc pl-6 mb-6">
                {match.matching_skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p className="mb-6">No matching skills identified.</p>
            )}

            <h4 className="font-bold text-[#8ED6C5] mb-3">
              Missing Required Skills
            </h4>

            {match.missing_required_skills.length > 0 ? (
              <ul className="list-disc pl-6 mb-6">
                {match.missing_required_skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p className="mb-6">No missing required skills identified.</p>
            )}

            <h4 className="font-bold text-[#8ED6C5] mb-3">
              Missing Preferred Skills
            </h4>

            {match.missing_preferred_skills.length > 0 ? (
              <ul className="list-disc pl-6 mb-6">
                {match.missing_preferred_skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p className="mb-6">No missing preferred skills identified.</p>
            )}

            <h4 className="font-bold text-[#8ED6C5] mb-3">
              Suggestions for Improvement
            </h4>

            {match.suggestions.length > 0 ? (
              <ul className="list-disc pl-6">
                {match.suggestions.map((suggestion, index) => (
                  <li key={index} className="mb-2">{suggestion}</li>
                ))}
              </ul>
            ) : (
              <p>No suggestions provided.</p>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
