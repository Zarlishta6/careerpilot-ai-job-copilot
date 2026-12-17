
const features = [
  {
    icon: "📄",
    title: "Understand Your CV",
    description:
      "Extract your skills, education and professional experience from your resume.",
  },
  {
    icon: "🎯",
    title: "Find Relevant Jobs",
    description:
      "Compare your profile with job requirements and discover suitable opportunities.",
  },
  {
    icon: "📊",
    title: "See Your Skill Gaps",
    description:
      "Understand which required skills match your profile and which ones are missing.",
  },
  {
    icon: "✉️",
    title: "Create Better Applications",
    description:
      "Generate tailored cover letters based on your real experience and qualifications.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#102E30] px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#FF9B54]">
            About CareerPilot
          </p>

          <h2 className="text-4xl font-bold leading-tight text-[#F4F7EF] md:text-5xl">
            Job searching, with a smarter approach.
          </h2>

          <p className="mt-6 leading-8 text-[#B4D0C9]">
            Finding the right job isn't just about sending out
            applications. It's about understanding your strengths,
            identifying opportunities and presenting your experience
            effectively.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-[#8ED6C5]/20 bg-[#245454]/50 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#FF9B54]/60"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-3xl">{feature.icon}</span>

                <span className="text-sm font-semibold text-[#8ED6C5]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#F4F7EF]">
                {feature.title}
              </h3>

              <p className="leading-7 text-[#B4D0C9]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
