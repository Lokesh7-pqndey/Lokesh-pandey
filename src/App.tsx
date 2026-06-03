/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Sandbox from './components/Sandbox';
import Projects from './components/Projects';
import DashboardSimulation from './components/DashboardSimulation';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { Database, Heart, Terminal, ArrowUp, Mail, Github, Linkedin, Sparkles } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor window scroll to light up our navbar items dynamically
  useEffect(() => {
    const handleScroll = () => {
      // Show/hide scroll to top floating clicker
      setShowScrollTop(window.scrollY > 400);

      // Determine active section elements
      const sections = ['about', 'sandbox', 'projects', 'skills', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 160; // offset factor

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId === 'about' ? 'hero' : sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="bg-[#0A0A0A] text-zinc-200 min-h-screen selection:bg-neon/20 selection:text-neon flex flex-col justify-between overflow-x-hidden antialiased relative">
      
      {/* Background Texture: Dot Grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-[0.03] pointer-events-none z-0" />

      {/* Decorative Blur Element */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-neon rounded-full blur-[160px] opacity-[0.03] pointer-events-none" />

      {/* Dynamic Nav Indicator */}
      <Navigation activeSection={activeSection} />

      {/* Main Layout Blocks */}
      <main className="flex-1 w-full relative z-10">
        <Hero />
        
        {/* Dynamic transition separator */}
        <div id="about" className="h-2 pointer-events-none" />
        
        <Sandbox />
        <Projects />
        <DashboardSimulation />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Structured Footer */}
      <footer className="bg-[#0A0A0A] border-t border-white/10 py-12 relative z-10 w-full text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {/* Logo Brand Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-white/10 text-left">
            <div className="space-y-1 text-center sm:text-left">
              <span className="block font-sans font-bold text-lg text-white tracking-tight">
                Lokesh Pandey
              </span>
              <span className="block font-mono text-[10px] text-zinc-500 uppercase tracking-widest leading-none mt-1">
                Data Analyst / Business Intelligence Architect
              </span>
            </div>

            {/* Quick footer socials links */}
            <div className="flex space-x-4">
              <a
                href="https://github.com/lokeshpandey"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-zinc-900 border border-white/10 hover:border-neon text-zinc-400 hover:text-neon transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/lokeshpandey"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-zinc-900 border border-white/10 hover:border-neon text-zinc-400 hover:text-neon transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:pandeylokesh87@gmail.com"
                className="p-2 rounded-lg bg-zinc-900 border border-white/10 hover:border-neon text-zinc-400 hover:text-neon transition-colors"
                title="Email Address"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Copyright, credit & operational status bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-zinc-500 gap-4">
            <div className="flex items-center space-x-1.5">
              <span>© {new Date().getFullYear()} Lokesh Pandey. All rights reserved.</span>
            </div>

            <div className="flex items-center space-x-2">
              <Database className="w-3.5 h-3.5 text-neon" />
              <span>Built in React 19 & Tailwind CSS</span>
              <span className="text-zinc-800">|</span>
              <Terminal className="w-3.5 h-3.5 text-neon" />
              <span>Host Location Verified</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Scroll to Top button click trigger */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-xl bg-neon/10 border border-neon/20 hover:border-neon text-neon hover:text-white shadow-xl transition-all duration-300 z-50 cursor-pointer hover:scale-105 active:scale-95 text-xs font-mono font-bold flex items-center space-x-1.5 pr-4"
        >
          <ArrowUp className="w-4 h-4" />
          <span>Top</span>
        </button>
      )}

    </div>
  );
}
