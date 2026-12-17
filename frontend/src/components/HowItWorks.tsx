
const steps = [
  {
    number: "01",
    title: "Upload Your CV",
    description:
      "Upload your existing resume and let CareerPilot understand your professional background.",
    icon: "📄",
  },
  {
    number: "02",
    title: "AI Analyzes Your Profile",
    description:
      "Our AI identifies your skills, education, experience and career strengths.",
    icon: "✦",
  },
  {
    number: "03",
    title: "Discover Matching Jobs",
    description:
      "Explore relevant opportunities with match scores and insights into missing skills.",
    icon: "🎯",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#153C3C] px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#FF9B54]">
            Simple Process
          </p>

          <h2 className="text-4xl font-bold text-[#F4F7EF] md:text-5xl">
            How CareerPilot Works
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[#B4D0C9]">
            Your next career opportunity is just three steps away.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group rounded-2xl border border-[#8ED6C5]/20 bg-[#245454] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#FF9B54]/60"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="text-4xl">
                  {step.icon}
                </span>

                <span className="text-sm font-semibold text-[#8ED6C5]">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-bold text-[#F4F7EF]">
                {step.title}
              </h3>

              <p className="leading-7 text-[#B4D0C9]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
