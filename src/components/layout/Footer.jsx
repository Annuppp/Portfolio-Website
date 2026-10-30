import { personalInfo } from "../../data/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-stone-800/80 mt-12 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-stone-500">
        <p>
          Designed &amp; Engineered by {personalInfo.name}. © {currentYear}
        </p>
        <a
          href="#about"
          className="hover:text-orange-300 transition-colors flex items-center gap-1"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

