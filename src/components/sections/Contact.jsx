import { FiMail, FiCheck, FiCopy } from "react-icons/fi";
import { personalInfo } from "../../data/portfolioData";

export default function Contact({ copied, onCopyEmail }) {
  return (
    <section
      id="contact"
      className="py-20 border-t border-stone-800/80 scroll-mt-16"
    >
      <div className="bg-gradient-to-b from-stone-900/60 to-stone-900/20 border border-stone-800/90 rounded-2xl p-8 sm:p-12 text-center backdrop-blur-sm">
        <h2 className="text-xs font-mono text-orange-400 uppercase tracking-widest mb-3">
          // 03. What&apos;s Next
        </h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-stone-100 mb-4 tracking-tight">
          Let&apos;s Build Something Scalable
        </h3>
        <p className="text-stone-400 max-w-xl mx-auto leading-relaxed mb-8">
          Whether you have an open role, a freelance project, or want to discuss
          backend systems and architecture, my inbox is always open.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="w-full sm:w-auto bg-orange-400 hover:bg-orange-300 text-stone-950 font-semibold px-8 py-3.5 rounded-lg font-mono text-sm transition-all hover:shadow-[0_0_25px_rgba(251,146,60,0.3)] flex items-center justify-center gap-2"
          >
            <FiMail size={18} /> Say Hello
          </a>
          <button
            onClick={onCopyEmail}
            className="w-full sm:w-auto border border-stone-700/80 hover:bg-stone-800/80 text-stone-200 px-6 py-3.5 rounded-lg font-mono text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? (
              <>
                <FiCheck className="text-emerald-400" size={16} />
                <span className="text-emerald-400">Email Copied!</span>
              </>
            ) : (
              <>
                <FiCopy size={16} /> Copy Email Address
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

