
"use client";

import { useEffect, useState } from "react";

interface ValidationResult {
  is_valid: boolean;
  unsupported_claims: string[];
  missing_requirements: string[];
  issues: string[];
  suggestions: string[];
}

export default function CoverLetterSection({
  cvProfile,
  jobProfile,
}: {
  cvProfile: object | null;
  jobProfile: object | null;
}) {
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [validation, setValidation] =
    useState<ValidationResult | null>(null);
  const [validating, setValidating] = useState(false);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    setCoverLetter("");
    setError("");
    setCopied(false);
    setValidation(null);
    setValidationError("");
  }, [cvProfile, jobProfile]);

  async function generateLetter() {
    if (!cvProfile || !jobProfile) {
      setError("Please analyze both your CV and the job description first.");
      return;
    }

    setLoading(true);
    setError("");
    setCoverLetter("");
    setCopied(false);
    setValidation(null);
    setValidationError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/generate-cover-letter",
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
        throw new Error(data.detail || "Cover letter generation failed.");
      }

      setCoverLetter(data.cover_letter);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  async function validateLetter() {
    if (!cvProfile || !jobProfile || !coverLetter) {
      setValidationError("Generate a cover letter first.");
      return;
    }

    setValidating(true);
    setValidationError("");
    setValidation(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/validate-cover-letter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cv_profile: cvProfile,
            job_profile: jobProfile,
            cover_letter: coverLetter,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Cover letter validation failed.");
      }

      setValidation(data.validation);
    } catch (err) {
      setValidationError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setValidating(false);
    }
  }

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(coverLetter);
      setCopied(true);
    } catch {
      setError("Unable to copy. Please select and copy the letter manually.");
    }
  }

  return (
    <section id="cover-letter" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-[#F4F7EF] mb-4">
          Generate Your Cover Letter
        </h2>

        <p className="text-center text-[#B4D0C9] mb-10">
          Create a professional cover letter tailored to your CV and the job
          you're applying for.
        </p>

        <div className="bg-[#245454] p-8 rounded-2xl text-center">

          <p className="text-[#B4D0C9] mb-6">
            {cvProfile && jobProfile
              ? "Your CV and job profiles are ready."
              : "Analyze your CV and job description first to continue."}
          </p>

          <button
            onClick={generateLetter}
            disabled={!cvProfile || !jobProfile || loading || validating}
            className="px-8 py-3 rounded-full bg-[#FF9B54] text-[#153C3C] font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Generating Cover Letter..." : "Generate Cover Letter"}
          </button>

          {error && (
            <p className="text-red-400 mt-4">{error}</p>
          )}

        </div>

        {coverLetter && (
          <div className="mt-10 bg-[#245454] p-8 rounded-2xl text-[#F4F7EF]">

            <h3 className="text-2xl font-bold mb-6">
              Your Tailored Cover Letter
            </h3>

            <div className="whitespace-pre-wrap leading-8 text-[#F4F7EF]">
              {coverLetter}
            </div>

            <div className="flex flex-wrap gap-4 mt-8">

              <button
                onClick={copyLetter}
                className="px-6 py-3 rounded-full bg-[#FF9B54] text-[#153C3C] font-semibold hover:opacity-90"
              >
                {copied ? "Copied!" : "Copy Cover Letter"}
              </button>

              <button
                onClick={validateLetter}
                disabled={validating || loading}
                className="px-6 py-3 rounded-full bg-[#8ED6C5] text-[#153C3C] font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {validating ? "Validating..." : "Validate Cover Letter"}
              </button>

            </div>

            {validationError && (
              <p className="text-red-400 mt-4">{validationError}</p>
            )}

            {validation && (
              <div className="mt-8 border border-[#8ED6C5]/30 rounded-xl p-6">

                <h3 className="text-xl font-bold mb-4">
                  Validation Results
                </h3>

                <p className={`font-semibold mb-6 ${
                  validation.is_valid ? "text-green-300" : "text-red-300"
                }`}>
                  {validation.is_valid
                    ? "✓ Cover letter passed validation"
                    : "⚠ Cover letter needs review"}
                </p>

                {[
                  {
                    title: "Unsupported Claims",
                    items: validation.unsupported_claims,
                  },
                  {
                    title: "Missing Job Requirements",
                    items: validation.missing_requirements,
                  },
                  {
                    title: "Issues Found",
                    items: validation.issues,
                  },
                  {
                    title: "Suggestions",
                    items: validation.suggestions,
                  },
                ].map((section) => (
                  <div key={section.title} className="mb-6">

                    <h4 className="font-bold text-[#8ED6C5] mb-2">
                      {section.title}
                    </h4>

                    {section.items.length > 0 ? (
                      <ul className="list-disc pl-6 space-y-2 text-[#F4F7EF]">
                        {section.items.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[#B4D0C9]">
                        None identified.
                      </p>
                    )}

                  </div>
                ))}

              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
