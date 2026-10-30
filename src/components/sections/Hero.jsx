import { FiArrowUpRight, FiMail, FiCopy, FiCheck } from "react-icons/fi";
import { personalInfo } from "../../data/portfolioData";
import TerminalWidget from "../ui/TerminalWidget";

export default function Hero({ copied, onCopyEmail }) {
  return (
    <section
      id="about"
      className="pt-16 sm:pt-24 pb-16 scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      {/* Left Column: Hero Text */}
      <div className="lg:col-span-7">
        {/* Availability Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-950/30 border border-amber-800/40 text-amber-300/90 text-xs font-mono mb-6 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
          </span>
          {personalInfo.statusBadge}
        </div>

        {/* The Hybrid Masterpiece Headline in Warm Champagne */}
        <h1 className="text-4xl sm:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
          <span className="text-stone-100">{personalInfo.bioHeadline.start}</span>{" "}
          <span className="font-serif-instrument italic font-normal text-amber-300 text-[1.14em] drop-shadow-[0_0_25px_rgba(251,191,36,0.25)]">
            {personalInfo.bioHeadline.emphasis}
          </span>
          <span className="text-amber-400">.</span>
        </h1>

        <p className="text-base sm:text-lg max-w-xl leading-relaxed text-stone-300 mb-8">
          {personalInfo.bioDescription.lead}{" "}
          <span className="text-stone-100 font-medium">
            {personalInfo.bioDescription.backendTech}
          </span>{" "}
          {personalInfo.bioDescription.connector}{" "}
          <span className="text-stone-100 font-medium">
            {personalInfo.bioDescription.frontendTech}
          </span>
          .
        </p>

        <div className="flex flex-wrap gap-3 font-mono text-xs sm:text-sm">
          <a
            href="#projects"
            className="bg-amber-300 hover:bg-amber-200 text-stone-950 px-5 py-3 rounded-lg font-semibold transition-all hover:shadow-[0_0_25px_rgba(251,191,36,0.25)] flex items-center gap-2"
          >
            View Projects <FiArrowUpRight size={16} />
          </a>
          <a
            href="#contact"
            className="border border-stone-800 bg-stone-900/60 px-5 py-3 rounded-lg hover:bg-stone-800/80 hover:border-stone-700 text-stone-200 transition-colors flex items-center gap-2"
          >
            <FiMail size={16} /> Get in touch
          </a>
          <button
            onClick={onCopyEmail}
            className="sm:hidden border border-stone-800 bg-stone-900/80 px-4 py-3 rounded-lg text-stone-300 hover:text-amber-300 flex items-center gap-2 font-mono text-xs cursor-pointer"
          >
            {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
      </div>

      {/* Right Column: Live Interactive Developer Terminal Widget */}
      <div className="lg:col-span-5 w-full">
        <TerminalWidget />
      </div>
    </section>
  );
}
