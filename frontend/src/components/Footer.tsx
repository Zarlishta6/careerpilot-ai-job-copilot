
export default function Footer() {
  return (
    <footer className="border-t border-[#8ED6C5]/20 bg-[#102E30] px-6 py-10 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <div className="text-center md:text-left">
          <a href="#" className="text-2xl font-bold text-[#F4F7EF]">
            Career<span className="text-[#FF9B54]">Pilot.</span>
          </a>

          <p className="mt-2 text-sm text-[#B4D0C9]">
            Your next career move starts here.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-[#B4D0C9]">
          <a href="#" className="transition hover:text-[#FF9B54]">
            Home
          </a>

          <a href="#how-it-works" className="transition hover:text-[#FF9B54]">
            How It Works
          </a>

          <a href="#about" className="transition hover:text-[#FF9B54]">
            About
          </a>

          <a href="#upload" className="transition hover:text-[#FF9B54]">
            Get Started
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#8ED6C5]/15 pt-6 text-center text-xs text-[#B4D0C9]">
        © 2026 CareerPilot. All rights reserved.
      </div>
    </footer>
  );
}
