import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import QuickFactsStrip from "./components/sections/QuickFactsStrip";
import TechStack from "./components/sections/TechStack";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import { personalInfo } from "./data/portfolioData";

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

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
      <Navbar copied={copied} onCopyEmail={handleCopyEmail} />

      {/* Main Content Sections */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 flex-1 w-full">
        <Hero copied={copied} onCopyEmail={handleCopyEmail} />
        <QuickFactsStrip />
        <TechStack />
        <Projects />
        <Contact copied={copied} onCopyEmail={handleCopyEmail} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
