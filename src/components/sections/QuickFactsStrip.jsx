import { FiCode, FiBriefcase, FiMapPin, FiCompass } from "react-icons/fi";
import { quickFacts } from "../../data/portfolioData";

export default function QuickFactsStrip() {
  const getIcon = (type) => {
    switch (type) {
      case "code":
        return <FiCode size={15} />;
      case "briefcase":
        return <FiBriefcase size={15} />;
      case "mapPin":
        return <FiMapPin size={15} />;
      case "compass":
      default:
        return <FiCompass size={15} />;
    }
  };

  return (
    <section className="py-8 border-y border-stone-800/80 my-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickFacts.map((fact, idx) => (
          <div key={idx} className="flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
              {getIcon(fact.iconType)}
            </div>
            <div>
              <div className="text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-0.5">
                {fact.label}
              </div>
              <div className="text-sm font-semibold text-stone-200">
                {fact.value}
              </div>
              <div className="text-xs text-stone-400 font-mono mt-0.5">
                {fact.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

