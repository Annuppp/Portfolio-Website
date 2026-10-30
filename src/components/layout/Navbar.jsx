import { FiGithub, FiLinkedin, FiCopy, FiCheck } from "react-icons/fi";
import { personalInfo, navLinks } from "../../data/portfolioData";

export default function Navbar({ copied, onCopyEmail }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0c0a09]/80 border-b border-stone-850 border-stone-800/60 transition-all">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href="#about"
          className="text-lg font-mono font-medium text-stone-100 tracking-tight hover:text-amber-300 transition-colors flex items-center gap-1.5"
        >
          <span className="text-amber-400 font-bold">&gt;</span> anup
          <span className="text-amber-400">.dev</span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden sm:flex items-center gap-6 text-xs font-mono text-stone-400">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-amber-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social Links & Quick Copy Email */}
        <div className="flex items-center gap-2">
          <button
            onClick={onCopyEmail}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono rounded-md bg-stone-900/90 border border-stone-800 hover:border-stone-700 text-stone-300 hover:text-amber-300 transition-all cursor-pointer"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <FiCheck className="text-emerald-400" size={13} />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <FiCopy size={13} />
                <span>Copy email</span>
              </>
            )}
          </button>
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-stone-400 hover:text-amber-300 hover:bg-stone-900/80 rounded-md transition-colors"
            aria-label="GitHub Profile"
          >
            <FiGithub size={17} />
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-stone-400 hover:text-amber-300 hover:bg-stone-900/80 rounded-md transition-colors"
            aria-label="LinkedIn Profile"
          >
            <FiLinkedin size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}
