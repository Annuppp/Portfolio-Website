import { useState } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiExternalLink,
  FiCode,
  FiServer,
  FiTerminal,
  FiArrowUpRight,
  FiCheckCircle,
  FiCopy,
  FiCheck,
  FiActivity,
  FiLayers,
  FiGlobe,
  FiCpu,
} from "react-icons/fi";

export default function App() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("terminal");
  const [pings, setPings] = useState([
    { endpoint: "GET /api/v1/auth/status", status: 200, latency: "14ms" },
    { endpoint: "POST /api/v1/articles", status: 201, latency: "38ms" },
  ]);
  const [isPinging, setIsPinging] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("anupbhattachan@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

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

  const techCategories = [
    {
      title: "Frontend Engineering",
      icon: <FiCode className="text-amber-400" size={18} />,
      skills: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "JavaScript (ES6+)",
        "HTML5 & Modern CSS",
        "Responsive UI/UX",
      ],
    },
    {
      title: "Backend & Databases",
      icon: <FiServer className="text-amber-400" size={18} />,
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "MySQL",
        "RESTful API Design",
        "JWT Authentication",
        "Multer (Multipart)",
      ],
    },
    {
      title: "Tools & Environment",
      icon: <FiTerminal className="text-amber-400" size={18} />,
      skills: [
        "Git & GitHub",
        "Postman",
        "macOS (Apple Silicon)",
        "zsh / Terminal",
        "VS Code",
        "npm & Vite Build",
      ],
    },
  ];

  const metrics = [
    { label: "MERN Stack", value: "Production Core", icon: <FiLayers size={14} /> },
    { label: "API Latency", value: "< 45ms Avg", icon: <FiActivity size={14} /> },
    { label: "Security", value: "HTTP-Only & JWT", icon: <FiCpu size={14} /> },
    { label: "Architecture", value: "Stateless REST", icon: <FiGlobe size={14} /> },
  ];

  return (
    <div className="relative min-h-screen bg-[#0c0a09] text-stone-400 font-sans selection:bg-amber-400/20 selection:text-amber-200 flex flex-col overflow-x-hidden">
      {/* Warm Ambient Champagne Lighting Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] max-w-full h-[520px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-[140px] rounded-full z-0"
        aria-hidden="true"
      />

      {/* Warm Engineering Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_65%,transparent_100%)] z-0 opacity-80"
        aria-hidden="true"
      />

      {/* Sticky Glassmorphism Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0c0a09]/80 border-b border-stone-800/60 transition-all">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <a
            href="#about"
            className="text-lg font-mono font-medium text-stone-100 tracking-tight hover:text-amber-300 transition-colors flex items-center gap-1.5"
          >
            <span className="text-amber-400 font-bold">&gt;</span> anup
            <span className="text-amber-400">.dev</span>
          </a>

          {/* Nav Links */}
          <nav className="hidden sm:flex items-center gap-6 text-xs font-mono text-stone-400">
            <a href="#about" className="hover:text-amber-300 transition-colors">
              // 01. about
            </a>
            <a href="#stack" className="hover:text-amber-300 transition-colors">
              // 02. stack
            </a>
            <a
              href="#projects"
              className="hover:text-amber-300 transition-colors"
            >
              // 03. projects
            </a>
            <a href="#contact" className="hover:text-amber-300 transition-colors">
              // 04. contact
            </a>
          </nav>

          {/* Social Links & Copy Email */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyEmail}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono rounded-md bg-stone-900/90 border border-stone-800 hover:border-stone-700 text-stone-300 hover:text-amber-300 transition-all"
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
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-stone-400 hover:text-amber-300 hover:bg-stone-900/80 rounded-md transition-colors"
              aria-label="GitHub Profile"
            >
              <FiGithub size={17} />
            </a>
            <a
              href="https://linkedin.com"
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

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 flex-1 w-full">
        {/* Hero Section: Split 2-Column with Interactive Terminal Widget */}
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
              Available for full-time &amp; freelance projects
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold text-stone-100 mb-6 tracking-tight leading-[1.1]">
              Full-Stack Developer
              <span className="text-amber-400">.</span>
            </h1>

            <p className="text-base sm:text-lg max-w-xl leading-relaxed text-stone-300 mb-8">
              I build secure, high-performance web applications. Focused on
              engineering resilient backend architectures with{" "}
              <span className="text-stone-100 font-medium">Node.js &amp; Express</span>{" "}
              and crafting scalable, reactive interfaces with{" "}
              <span className="text-stone-100 font-medium">React</span>.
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
                onClick={handleCopyEmail}
                className="sm:hidden border border-stone-800 bg-stone-900/80 px-4 py-3 rounded-lg text-stone-300 hover:text-amber-300 flex items-center gap-2 font-mono text-xs"
              >
                {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
          </div>

          {/* Right Column: Live Interactive Developer Terminal Widget */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-stone-900/60 border border-stone-800/90 rounded-xl overflow-hidden shadow-2xl backdrop-blur-sm transition-all hover:border-stone-700/80">
              {/* Window Header */}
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
                        ? "bg-stone-800 text-amber-300"
                        : "hover:text-stone-200"
                    }`}
                  >
                    terminal
                  </button>
                  <button
                    onClick={() => setActiveTab("telemetry")}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      activeTab === "telemetry"
                        ? "bg-stone-800 text-amber-300"
                        : "hover:text-stone-200"
                    }`}
                  >
                    telemetry
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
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
                    <div className="text-amber-300/90 flex items-center gap-1.5">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400"></span>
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
                      <span className="text-amber-300">Node v20 LTS</span>
                    </div>
                    <div className="flex justify-between items-center text-stone-300">
                      <span>Database Engine:</span>
                      <span className="text-amber-300">MongoDB / MySQL</span>
                    </div>
                    <div className="flex justify-between items-center text-stone-300">
                      <span>Security Headers:</span>
                      <span className="text-emerald-400">Helmet + CORS + CSRF</span>
                    </div>
                    <div className="flex justify-between items-center text-stone-300">
                      <span>File Pipeline:</span>
                      <span className="text-amber-300">Multer Streaming</span>
                    </div>
                  </div>
                )}

                {/* Interactive Action Bar */}
                <div className="pt-3 mt-3 border-t border-stone-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-stone-500">
                    Live Simulator
                  </span>
                  <button
                    onClick={handlePing}
                    disabled={isPinging}
                    className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-750 text-amber-300 hover:text-amber-200 border border-stone-700/60 transition-all text-[11px] font-mono flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <FiActivity size={12} className={isPinging ? "animate-spin" : ""} />
                    {isPinging ? "Testing..." : "Send Test Ping"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics / Trust Strip */}
        <section className="py-8 border-y border-stone-800/80 my-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 shrink-0">
                  {item.icon}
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

        {/* Tech Stack / Environment */}
        <section
          id="stack"
          className="py-16 scroll-mt-16"
        >
          <div className="mb-10">
            <h2 className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-2">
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
                    {cat.icon}
                    <h4 className="text-stone-200 font-semibold text-base">
                      {cat.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-mono bg-stone-950/80 text-stone-300 rounded border border-stone-800/80 hover:border-amber-800/40 hover:text-amber-200 transition-colors"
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

        {/* Featured Architecture with Browser Mockup */}
        <section
          id="projects"
          className="py-16 border-t border-stone-800/80 scroll-mt-16"
        >
          <div className="mb-10">
            <h2 className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-2">
              // 02. Featured Work
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-stone-100">
              Featured Architecture
            </h3>
          </div>

          {/* Project 1: News Management System inside macOS Browser Window Frame */}
          <div className="bg-stone-900/40 rounded-2xl border border-stone-800/90 hover:border-stone-700/90 transition-all overflow-hidden shadow-2xl">
            {/* Browser Mockup Top Bar */}
            <div className="bg-[#0c0a09] px-4 py-3 border-b border-stone-800/90 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/70 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/70 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block"></span>
              </div>

              {/* Address Bar */}
              <div className="flex-1 max-w-sm mx-auto bg-stone-900/90 border border-stone-800 text-stone-400 text-xs font-mono px-3 py-1 rounded-md text-center flex items-center justify-center gap-1.5 truncate">
                <span className="text-amber-400 text-[10px]">https://</span>
                news-admin.eprabidhi.com
              </div>

              {/* Action Links */}
              <div className="flex items-center gap-2">
                <a
                  href="#"
                  className="p-1.5 text-stone-400 hover:text-amber-300 hover:bg-stone-850 rounded transition-colors"
                  aria-label="View Source Code"
                  title="Source Code"
                >
                  <FiGithub size={16} />
                </a>
                <a
                  href="#"
                  className="p-1.5 text-stone-400 hover:text-amber-300 hover:bg-stone-850 rounded transition-colors"
                  aria-label="View Live Project"
                  title="Live Demo"
                >
                  <FiExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Visual Dashboard Mockup UI Preview */}
            <div className="bg-stone-950/70 p-6 border-b border-stone-800/80">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                <div className="bg-stone-900/80 border border-stone-800 rounded-lg p-3">
                  <div className="text-[11px] font-mono text-stone-500">
                    Articles Managed
                  </div>
                  <div className="text-xl font-bold text-stone-100">
                    1,420+
                  </div>
                  <div className="text-[10px] text-emerald-400 font-mono">
                    ✓ Full CRUD Active
                  </div>
                </div>
                <div className="bg-stone-900/80 border border-stone-800 rounded-lg p-3">
                  <div className="text-[11px] font-mono text-stone-500">
                    Auth Session Security
                  </div>
                  <div className="text-xl font-bold text-stone-100">
                    HTTP-Only
                  </div>
                  <div className="text-[10px] text-amber-300/90 font-mono">
                    Stateless JWT Cookies
                  </div>
                </div>
                <div className="bg-stone-900/80 border border-stone-800 rounded-lg p-3">
                  <div className="text-[11px] font-mono text-stone-500">
                    Media Processing
                  </div>
                  <div className="text-xl font-bold text-stone-100">
                    Multer Engine
                  </div>
                  <div className="text-[10px] text-emerald-400 font-mono">
                    Multipart Streams
                  </div>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <span className="inline-block text-xs font-mono text-amber-400/90 uppercase tracking-wider mb-1">
                    Internship Project • E-Prabidhi Pvt. Ltd.
                  </span>
                  <h4 className="text-2xl font-bold text-stone-100">
                    News Management System
                  </h4>
                </div>
              </div>

              <p className="mb-6 leading-relaxed text-stone-300">
                A full-stack editorial platform built during my internship at
                E-Prabidhi Pvt. Ltd. Engineered to handle secure article CRUD
                operations with high-throughput multipart media processing.
              </p>

              {/* Architecture Highlights */}
              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3 text-sm text-stone-300">
                  <FiCheckCircle
                    className="text-amber-400 shrink-0 mt-0.5"
                    size={16}
                  />
                  <span>
                    Implemented stateless JWT authentication stored securely in{" "}
                    <code className="text-amber-300 bg-stone-950 px-1.5 py-0.5 rounded text-xs border border-stone-800">
                      HTTP-only
                    </code>{" "}
                    cookies with CSRF defense.
                  </span>
                </div>
                <div className="flex items-start gap-3 text-sm text-stone-300">
                  <FiCheckCircle
                    className="text-amber-400 shrink-0 mt-0.5"
                    size={16}
                  />
                  <span>
                    Engineered multipart/form-data image upload pipelines using{" "}
                    <code className="text-amber-300 bg-stone-950 px-1.5 py-0.5 rounded text-xs border border-stone-800">
                      Multer
                    </code>{" "}
                    with validation and local storage workflows.
                  </span>
                </div>
                <div className="flex items-start gap-3 text-sm text-stone-300">
                  <FiCheckCircle
                    className="text-amber-400 shrink-0 mt-0.5"
                    size={16}
                  />
                  <span>
                    Integrated Open Graph dynamic metadata rendering to ensure
                    rich social media link previews across platforms.
                  </span>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <span className="px-3 py-1 bg-stone-950 rounded-full text-amber-300/90 border border-stone-800/80">
                  React.js
                </span>
                <span className="px-3 py-1 bg-stone-950 rounded-full text-amber-300/90 border border-stone-800/80">
                  Node.js
                </span>
                <span className="px-3 py-1 bg-stone-950 rounded-full text-amber-300/90 border border-stone-800/80">
                  Express.js
                </span>
                <span className="px-3 py-1 bg-stone-950 rounded-full text-amber-300/90 border border-stone-800/80">
                  MongoDB
                </span>
                <span className="px-3 py-1 bg-stone-950 rounded-full text-amber-300/90 border border-stone-800/80">
                  JWT
                </span>
                <span className="px-3 py-1 bg-stone-950 rounded-full text-amber-300/90 border border-stone-800/80">
                  Multer
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-20 border-t border-stone-800/80 scroll-mt-16"
        >
          <div className="bg-gradient-to-b from-stone-900/60 to-stone-900/20 border border-stone-800/90 rounded-2xl p-8 sm:p-12 text-center backdrop-blur-sm">
            <h2 className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-3">
              // 03. What&apos;s Next
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-stone-100 mb-4 tracking-tight">
              Let&apos;s Build Something Scalable
            </h3>
            <p className="text-stone-400 max-w-xl mx-auto leading-relaxed mb-8">
              Whether you have an open role, a freelance project, or want to
              discuss backend systems and architecture, my inbox is always open.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:anupbhattachan@gmail.com"
                className="w-full sm:w-auto bg-amber-300 hover:bg-amber-200 text-stone-950 font-semibold px-8 py-3.5 rounded-lg font-mono text-sm transition-all hover:shadow-[0_0_25px_rgba(251,191,36,0.25)] flex items-center justify-center gap-2"
              >
                <FiMail size={18} /> Say Hello
              </a>
              <button
                onClick={handleCopyEmail}
                className="w-full sm:w-auto border border-stone-700/80 hover:bg-stone-800/80 text-stone-200 px-6 py-3.5 rounded-lg font-mono text-sm transition-colors flex items-center justify-center gap-2"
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
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-stone-800/80 mt-12 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-stone-500">
          <p>Designed &amp; Engineered by Anup Bhattachan. © 2026</p>
          <a
            href="#about"
            className="hover:text-amber-300 transition-colors flex items-center gap-1"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
