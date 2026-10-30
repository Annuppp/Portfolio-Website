import { FiLayers, FiActivity, FiCpu, FiGlobe } from "react-icons/fi";
import { metricsData } from "../../data/portfolioData";

export default function MetricsStrip() {
  const getIcon = (type) => {
    switch (type) {
      case "layers":
        return <FiLayers size={14} />;
      case "activity":
        return <FiActivity size={14} />;
      case "cpu":
        return <FiCpu size={14} />;
      case "globe":
      default:
        return <FiGlobe size={14} />;
    }
  };

  return (
    <section className="py-8 border-y border-stone-800/80 my-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {metricsData.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-400 shrink-0">
              {getIcon(item.iconType)}
            </div>
            <div>
              <div className="text-xs font-mono text-stone-500">
                {item.label}
              </div>
              <div className="text-sm font-semibold text-stone-200">
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

