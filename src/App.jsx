import React from "react";
import { FiGithub, FiLinkedin, FiMail, FiExternalLink } from "react-icons/fi";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-400 font-sans selection:bg-cyan-500 selection:text-slate-900">
      {/* Header */}
      <header className="max-w-4xl mx-auto px-6 py-12 flex justify-between items-center">
        <span className="text-xl font-mono text-slate-100 tracking-tighter">
          anup.dev
        </span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <FiGithub size={20} />
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <FiLinkedin size={20} />
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6">
        {/* Hero Section */}
        <section className="py-20">
          <h1 className="text-5xl font-bold text-slate-100 mb-6 tracking-tight">
            Full-Stack Developer.
          </h1>
          <p className="text-xl max-w-2xl leading-relaxed mb-8">
            I build secure, high-performance web applications. Currently
            engineering backend architectures with Node.js and scalable
            interfaces with React.
          </p>
          <div className="flex gap-4 font-mono text-sm">
            <button className="bg-cyan-500 text-slate-950 px-6 py-3 rounded hover:bg-cyan-400 font-semibold transition-colors">
              View Projects
            </button>
            <button className="border border-slate-700 px-6 py-3 rounded hover:bg-slate-800 text-slate-100 transition-colors flex items-center gap-2">
              <FiMail size={16} /> Get in touch
            </button>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-16 border-t border-slate-800">
          <h2 className="text-sm font-mono text-cyan-400 mb-6 uppercase tracking-widest">
            Environment
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
            <div>
              <h3 className="text-slate-100 font-semibold mb-3">Frontend</h3>
              <ul className="space-y-2">
                <li>React.js & Vite</li>
                <li>Tailwind CSS</li>
                <li>JavaScript (ES6+)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-slate-100 font-semibold mb-3">
                Backend & DB
              </h3>
              <ul className="space-y-2">
                <li>Node.js & Express</li>
                <li>MongoDB & MySQL</li>
                <li>RESTful APIs</li>
              </ul>
            </div>
            <div>
              <h3 className="text-slate-100 font-semibold mb-3">Tools</h3>
              <ul className="space-y-2">
                <li>Git & Terminal</li>
                <li>Postman</li>
                <li>macOS (Apple Silicon)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Featured Engineering */}
        <section className="py-16 border-t border-slate-800">
          <h2 className="text-sm font-mono text-cyan-400 mb-6 uppercase tracking-widest">
            Featured Architecture
          </h2>

          <div className="bg-slate-900 rounded-lg p-8 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-slate-100">
                News Management System
              </h3>
              <a href="#" className="text-slate-400 hover:text-cyan-400">
                <FiExternalLink size={20} />
              </a>
            </div>
            <p className="mb-6 leading-relaxed">
              A full-stack editorial platform built during my internship at
              E-Prabidhi Pvt. Ltd. Engineered to handle secure article CRUD
              operations with multipart media processing.
            </p>
            <ul className="list-disc list-inside space-y-2 mb-6 font-mono text-sm text-slate-300">
              <li>
                Implemented stateless JWT authentication stored securely in
                HTTP-only cookies.
              </li>
              <li>
                Engineered multipart/form-data image upload pipelines using
                Multer.
              </li>
              <li>
                Integrated Open Graph metadata for dynamic social sharing.
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-3 py-1 bg-slate-950 rounded-full text-cyan-400">
                React
              </span>
              <span className="px-3 py-1 bg-slate-950 rounded-full text-cyan-400">
                Express.js
              </span>
              <span className="px-3 py-1 bg-slate-950 rounded-full text-cyan-400">
                MongoDB
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-12 text-center text-sm font-mono border-t border-slate-800 mt-12">
        <p>Built by Anup Bhattachan. © 2026</p>
      </footer>
    </div>
  );
}
