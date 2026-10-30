import { useState } from "react";
import { FiActivity } from "react-icons/fi";

export default function TerminalWidget() {
  const [activeTab, setActiveTab] = useState("terminal");
  const [pings, setPings] = useState([
    { endpoint: "GET /api/v1/auth/status", status: 200, latency: "14ms" },
    { endpoint: "POST /api/v1/articles", status: 201, latency: "38ms" },
  ]);
  const [isPinging, setIsPinging] = useState(false);

  const handlePing = () => {
    if (isPinging) return;
    setIsPinging(true);
    setTimeout(() => {
      const endpoints = [
        "GET /api/v1/health",
        "GET /api/v1/articles/recent",
        "GET /api/v1/metrics",
        "POST /api/v1/auth/verify",
      ];
      const randomEndpoint =
        endpoints[Math.floor(Math.random() * endpoints.length)];
      const randomLatency = Math.floor(Math.random() * 25) + 12;

      setPings((prev) => [
        ...prev.slice(-3),
        {
          endpoint: randomEndpoint,
          status: 200,
          latency: `${randomLatency}ms`,
        },
      ]);
      setIsPinging(false);
    }, 350);
  };

  return (
    <div className="bg-stone-900/60 border border-stone-800/90 rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm transition-all hover:border-stone-700/80">
      {/* Window Controls Header */}
      <div className="bg-[#0c0a09]/90 px-4 py-2.5 border-b border-stone-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 inline-block"></span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-stone-400">
          <button
            onClick={() => setActiveTab("terminal")}
            className={`px-2 py-0.5 rounded transition-colors ${
              activeTab === "terminal"
                ? "bg-stone-800 text-orange-300"
                : "hover:text-stone-200"
            }`}
          >
            terminal
          </button>
          <button
            onClick={() => setActiveTab("telemetry")}
            className={`px-2 py-0.5 rounded transition-colors ${
              activeTab === "telemetry"
                ? "bg-stone-800 text-orange-300"
                : "hover:text-stone-200"
            }`}
          >
            telemetry
          </button>
        </div>
      </div>

      {/* Terminal Content Body */}
      <div className="p-4 font-mono text-xs text-stone-300 min-h-[210px] flex flex-col justify-between">
        {activeTab === "terminal" ? (
          <div className="space-y-2">
            <div className="text-stone-500">
              $ node backend/server.js --production
            </div>
            <div className="text-emerald-400 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              MongoDB cluster connected [12ms]
            </div>
            <div className="text-orange-300/90 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-400"></span>
              Express server active on port :8080
            </div>
            <div className="text-stone-400">
              JWT authentication: HTTP-only cookies hardened
            </div>

            {/* Live Ping History */}
            <div className="pt-2 border-t border-stone-800/80 space-y-1">
              {pings.map((p, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-[11px] text-stone-400"
                >
                  <span className="text-stone-300">{p.endpoint}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-emerald-400 font-semibold">
                      {p.status}
                    </span>
                    <span className="text-stone-500">{p.latency}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-stone-300">
              <span>Server Engine:</span>
              <span className="text-orange-300">Node v20 LTS</span>
            </div>
            <div className="flex justify-between items-center text-stone-300">
              <span>Database Engine:</span>
              <span className="text-orange-300">MongoDB / MySQL</span>
            </div>
            <div className="flex justify-between items-center text-stone-300">
              <span>Security Headers:</span>
              <span className="text-emerald-400">Helmet + CORS + CSRF</span>
            </div>
            <div className="flex justify-between items-center text-stone-300">
              <span>File Pipeline:</span>
              <span className="text-orange-300">Multer Streaming</span>
            </div>
          </div>
        )}

        {/* Interactive Action Bar */}
        <div className="pt-3 mt-3 border-t border-stone-800/80 flex items-center justify-between">
          <span className="text-[11px] text-stone-500">Live Simulator</span>
          <button
            onClick={handlePing}
            disabled={isPinging}
            className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-750 text-orange-300 hover:text-orange-200 border border-stone-700/60 transition-all text-[11px] font-mono flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <FiActivity
              size={12}
              className={isPinging ? "animate-spin" : ""}
            />
            {isPinging ? "Testing..." : "Send Test Ping"}
          </button>
        </div>
      </div>
    </div>
  );
}

