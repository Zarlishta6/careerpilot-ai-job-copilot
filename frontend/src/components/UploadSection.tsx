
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

export default function UploadSection({
  onProfileAnalyzed,
}: {
  onProfileAnalyzed: (profile: CVProfile | null) => void;
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [profile, setProfile] = useState<CVProfile | null>(null);

  function handleFile(file: File) {
    const extension = file.name.split(".").pop()?.toLowerCase();

    if (extension !== "pdf" && extension !== "docx") {
      setError("Please upload a PDF or DOCX file.");
      setSelectedFile(null);
      setProfile(null);
      onProfileAnalyzed(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      setSelectedFile(null);
      setProfile(null);
      onProfileAnalyzed(null);
      return;
    }

    setError("");
    setExtractedText("");
    setProfile(null);
    onProfileAnalyzed(null);
    setSelectedFile(file);
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  async function uploadCV() {
    if (!selectedFile) return;

    setLoading(true);
    setError("");
    setExtractedText("");

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload-cv", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "CV upload failed.");
      }

      setExtractedText(data.extracted_text);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not upload your CV."
      );
    } finally {
      setLoading(false);
    }
  }

  async function analyzeCV() {
    if (!selectedFile) return;

    setAnalyzing(true);
    setError("");
    setProfile(null);
    onProfileAnalyzed(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze-cv", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "CV analysis failed.");
      }

      setProfile(data.profile);
      onProfileAnalyzed(data.profile);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not analyze your CV."
      );
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <section
      id="upload"
      className="bg-gradient-to-b from-[#102E30] to-[#153C3C] px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#FF9B54]">
          Get Started
        </p>

        <h2 className="text-4xl font-bold text-[#F4F7EF] md:text-5xl">
          Let's Find Your Next Opportunity
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-[#B4D0C9]">
          Upload your CV and let CareerPilot understand your professional
          profile.
        </p>

        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          className="mt-12 rounded-3xl border-2 border-dashed border-[#8ED6C5]/40 bg-[#245454]/50 px-6 py-14 transition hover:border-[#FF9B54]"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#8ED6C5]/15 text-3xl text-[#8ED6C5]">
            ↑
          </div>

          <h3 className="text-xl font-bold text-[#F4F7EF]">
            {selectedFile ? "Your CV is ready!" : "Drop your CV here"}
          </h3>

          <p className="mt-3 text-sm text-[#B4D0C9]">
            or choose a file from your computer
          </p>

          <label
            htmlFor="cv-upload"
            className="mt-7 inline-block cursor-pointer rounded-xl bg-[#FF9B54] px-7 py-3 font-semibold text-[#153C3C] transition hover:bg-[#F5B17D]"
          >
            Choose File
          </label>

          <input
            id="cv-upload"
            type="file"
            accept=".pdf,.docx"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
              event.target.value = "";
            }}
          />

          <p className="mt-5 text-xs text-[#B4D0C9]">
            Supported formats: PDF, DOCX · Maximum size: 5 MB
          </p>
        </div>

        {selectedFile && (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[#8ED6C5]/30 bg-[#245454] p-4 text-left">
            <div className="min-w-0">
              <p className="truncate font-semibold text-[#F4F7EF]">
                {selectedFile.name}
              </p>
              <p className="text-sm text-[#B4D0C9]">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            <button
              onClick={() => {
                setSelectedFile(null);
                setExtractedText("");
                setProfile(null);
                onProfileAnalyzed(null);
                setError("");
              }}
              className="shrink-0 text-sm font-semibold text-[#FF9B54] hover:text-white"
            >
              Remove
            </button>
          </div>
        )}

        {selectedFile && (
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              onClick={uploadCV}
              disabled={loading || analyzing}
              className="rounded-xl border border-[#8ED6C5] px-6 py-3 font-semibold text-[#8ED6C5] transition hover:bg-[#245454] disabled:opacity-50"
            >
              {loading ? "Extracting Text..." : "Extract CV Text"}
            </button>

            <button
              onClick={analyzeCV}
              disabled={loading || analyzing}
              className="rounded-xl bg-[#FF9B54] px-6 py-3 font-semibold text-[#153C3C] transition hover:bg-[#F5B17D] disabled:opacity-50"
            >
              {analyzing ? "Analyzing with AI..." : "Analyze CV with AI"}
            </button>
          </div>
        )}

        {error && (
          <p className="mt-5 text-sm font-medium text-red-300">{error}</p>
        )}

        {extractedText && (
          <div className="mt-8 rounded-2xl border border-[#8ED6C5]/30 bg-[#245454] p-6 text-left">
            <h3 className="mb-4 text-xl font-bold text-[#FF9B54]">
              Extracted CV Text
            </h3>
            <pre className="max-h-96 overflow-auto whitespace-pre-wrap text-sm leading-7 text-[#F4F7EF]">
              {extractedText}
            </pre>
          </div>
        )}

        {profile && (
          <div className="mt-10 space-y-6 text-left">
            <div className="rounded-2xl border border-[#8ED6C5]/30 bg-[#245454] p-6">
              <h3 className="mb-5 text-2xl font-bold text-[#FF9B54]">
                Your AI-Analyzed Profile
              </h3>

              <h4 className="text-xl font-bold text-[#F4F7EF]">
                {profile.full_name || "Name not found in CV"}
              </h4>

              <p className="mt-2 text-[#B4D0C9]">
                {profile.email || "Email not found"} ·{" "}
                {profile.phone || "Phone not found"}
              </p>

              <p className="mt-5 leading-7 text-[#F4F7EF]">
                {profile.professional_summary || "No professional summary found."}
              </p>
            </div>

            <div className="rounded-2xl border border-[#8ED6C5]/30 bg-[#245454] p-6">
              <h3 className="mb-4 text-xl font-bold text-[#FF9B54]">
                Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {profile.skills.length > 0 ? (
                  profile.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-[#8ED6C5]/15 px-4 py-2 text-sm text-[#8ED6C5]"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-[#B4D0C9]">No skills found.</p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[#8ED6C5]/30 bg-[#245454] p-6">
              <h3 className="mb-4 text-xl font-bold text-[#FF9B54]">
                Education
              </h3>
              {profile.education.length > 0 ? (
                profile.education.map((item, index) => (
                  <div key={index} className="mb-4 text-[#F4F7EF]">
                    <p className="font-semibold">{item.degree || "Degree not found"}</p>
                    <p className="text-[#B4D0C9]">
                      {item.institution || "Institution not found"}
                      {item.year ? ` · ${item.year}` : ""}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-[#B4D0C9]">No education details found.</p>
              )}
            </div>

            <div className="rounded-2xl border border-[#8ED6C5]/30 bg-[#245454] p-6">
              <h3 className="mb-4 text-xl font-bold text-[#FF9B54]">
                Experience
              </h3>
              {profile.experience.length > 0 ? (
                profile.experience.map((item, index) => (
                  <div key={index} className="mb-5 text-[#F4F7EF]">
                    <p className="font-semibold">{item.job_title || "Job title not found"}</p>
                    <p className="text-[#B4D0C9]">
                      {item.company || "Company not found"}
                      {item.duration ? ` · ${item.duration}` : ""}
                    </p>
                    <ul className="mt-2 list-inside list-disc text-sm text-[#B4D0C9]">
                      {item.responsibilities.map((task, taskIndex) => (
                        <li key={taskIndex}>{task}</li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <p className="text-[#B4D0C9]">No experience details found.</p>
              )}
            </div>

            <div className="rounded-2xl border border-[#8ED6C5]/30 bg-[#245454] p-6">
              <h3 className="mb-4 text-xl font-bold text-[#FF9B54]">
                Projects
              </h3>
              {profile.projects.length > 0 ? (
                profile.projects.map((project, index) => (
                  <div key={index} className="mb-5 text-[#F4F7EF]">
                    <p className="font-semibold">
                      {project.name || "Project title not found"}
                    </p>
                    <ul className="mt-2 list-inside list-disc text-sm leading-7 text-[#B4D0C9]">
                      {project.description.map((detail, detailIndex) => (
                        <li key={detailIndex}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <p className="text-[#B4D0C9]">No projects found.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
