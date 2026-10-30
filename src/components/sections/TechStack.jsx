import { FiCode, FiServer, FiTerminal } from "react-icons/fi";
import { techCategories } from "../../data/portfolioData";

export default function TechStack() {
  const getCategoryIcon = (iconType) => {
    switch (iconType) {
      case "code":
        return <FiCode className="text-orange-400" size={18} />;
      case "server":
        return <FiServer className="text-orange-400" size={18} />;
      case "terminal":
      default:
        return <FiTerminal className="text-orange-400" size={18} />;
    }
  };

  return (
    <section id="stack" className="py-16 scroll-mt-16">
      <div className="mb-10">
        <h2 className="text-xs font-mono text-orange-400 uppercase tracking-widest mb-2">
          // 01. Environment
        </h2>
        <h3 className="text-2xl sm:text-3xl font-bold text-stone-100">
          Technical Stack &amp; Tools
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {techCategories.map((cat, idx) => (
          <div
            key={idx}
            className="bg-stone-900/40 border border-stone-800/90 hover:border-stone-700 rounded-xl p-6 transition-all duration-200 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                {getCategoryIcon(cat.iconType)}
                <h4 className="text-stone-200 font-semibold text-base">
                  {cat.title}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs font-mono bg-stone-950/80 text-stone-300 rounded border border-stone-800/80 hover:border-orange-800/40 hover:text-orange-200 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

