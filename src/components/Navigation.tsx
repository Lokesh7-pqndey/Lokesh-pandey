/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Database, FolderGit, LayoutDashboard, Briefcase, Mail, Menu, X, Terminal } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
}

export default function Navigation({ activeSection }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'Who I Am', icon: LayoutDashboard },
    { id: 'sandbox', label: 'SQL Sandbox', icon: Terminal },
    { id: 'projects', label: 'Portfolio Models', icon: FolderGit },
    { id: 'skills', label: 'Skills Grid', icon: Database },
    { id: 'experience', label: 'Clinical Timeline', icon: Briefcase },
    { id: 'contact', label: 'Get in Touch', icon: Mail }
  ];

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-neon/10 border border-neon/30 group-hover:border-neon transition-colors duration-300">
              <Database className="w-5 h-5 text-neon group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-left">
              <span className="block font-sans font-bold text-[15px] sm:text-base text-white tracking-widest uppercase leading-none">
                LOKESH PANDEY
              </span>
              <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mt-0.5">
                Data Analyst / Business Intelligence Architect
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleScrollTo(item.id)}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-neon/10 text-neon border border-neon/20'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Available status indicator */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-neon/5 border border-neon/10 rounded-full">
            <div className="w-2 h-2 rounded-full bg-neon shadow-[0_0_8px_rgba(203,251,94,0.8)]"></div>
            <span className="text-[9px] font-bold tracking-widest uppercase text-neon">Available for Hire</span>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden absolute top-full left-0 w-full bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-white/10 shadow-xl px-4 py-4 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl font-sans text-sm font-semibold tracking-wide uppercase transition-all ${
                  isActive
                    ? 'bg-neon/10 text-neon border border-neon/20'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
