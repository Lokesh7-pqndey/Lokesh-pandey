/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import { FolderGit, ExternalLink, Github, ChevronDown, ChevronUp, BarChart, CheckCircle2, TrendingUp, Presentation } from 'lucide-react';

export default function Projects() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>("amazon-sales");

  const toggleExpand = (id: string) => {
    if (expandedProjectId === id) {
      setExpandedProjectId(null); // fold if already open
    } else {
      setExpandedProjectId(id); // open
    }
  };

  const handleScrollToSandbox = () => {
    const element = document.getElementById('sandbox');
    if (element) {
      const offset = 80;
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
    <section id="projects" className="py-24 bg-[#0A0A0A] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-neon/10 border border-neon/20 text-neon text-xs font-mono uppercase tracking-wider">
            <FolderGit className="w-3.5 h-3.5" />
            <span>Structured Business Intelligence Projects</span>
          </div>
          
          <h2 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
            Featured Analytics Case Studies
          </h2>
          
          <p className="font-sans text-base text-zinc-400 leading-relaxed">
            These models are designed around real-world industry profiles—retail POS files, courier timing logs, and subscription records—focusing on maximizing commercial margins and optimizing operations.
          </p>
        </div>

        {/* Projects Stack / Grid of Cards */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {PROJECTS.map((proj) => {
            const isExpanded = expandedProjectId === proj.id;
            
            return (
              <div
                key={proj.id}
                id={`project-card-${proj.id}`}
                className={`bg-[#0A0A0A] border transition-all duration-300 rounded-2xl overflow-hidden ${
                  isExpanded
                    ? 'border-neon/40 ring-1 ring-neon/10 shadow-neon/5 shadow-2xl'
                    : 'border-white/10 hover:border-white/20 hover:bg-[#121212]/30 shadow-md'
                }`}
              >
                
                {/* Main Card Header - Always Visible */}
                <button
                  onClick={() => toggleExpand(proj.id)}
                  className="w-full text-left p-6 sm:p-8 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="space-y-3 flex-1">
                    
                    {/* Category Label */}
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-[10px] text-neon bg-neon/10 border border-neon/20 px-2 py-0.5 rounded uppercase tracking-wider font-bold">
                        {proj.category}
                      </span>
                    </div>

                    {/* Title & brief desc */}
                    <div className="space-y-1.5">
                      <h3 className="font-sans font-black text-xl sm:text-2xl text-white tracking-tight uppercase">
                        {proj.title}
                      </h3>
                      
                      <p className="font-sans text-xs sm:text-sm text-zinc-400 max-w-3xl leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    {/* Quick Badges of technologies */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {proj.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10px] text-zinc-400 bg-[#121212] border border-white/5 px-2.5 py-1 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Expand button indicators */}
                  <div className="flex flex-col items-center justify-center space-y-1 mt-1 text-zinc-500">
                    <div className="p-2 rounded-lg bg-[#121212] border border-white/10">
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-neon" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                    </div>
                    <span className="text-[9px] font-mono whitespace-nowrap uppercase tracking-wider font-bold">
                      {isExpanded ? 'Less' : 'More'}
                    </span>
                  </div>

                </button>

                {/* Expanded content pane */}
                {isExpanded && (
                  <div className="border-t border-white/5 bg-[#121212]/10 p-6 sm:p-8 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                    
                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4">
                      {proj.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="bg-[#121212]/60 border border-white/5 p-4.5 rounded-xl text-left flex flex-col justify-between"
                        >
                          <span className="font-sans text-[11px] text-zinc-500 block leading-tight font-bold uppercase tracking-wider">{m.label}</span>
                          <span className="font-mono font-bold text-lg text-neon block mt-1.5">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Insights Accordion Inner */}
                    <div className="space-y-3.5 text-left bg-black/40 border border-white/5 rounded-xl p-5 sm:p-6">
                      <div className="flex items-center space-x-2 text-zinc-350">
                        <TrendingUp className="w-4.5 h-4.5 text-neon" />
                        <h4 className="font-sans font-bold uppercase tracking-wide text-xs text-zinc-200">Key Analytical Findings & Business Impacts</h4>
                      </div>

                      <div className="space-y-2.5">
                        {proj.keyFindings.map((finding, idx) => (
                           <div key={idx} className="flex items-start space-x-2.5 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-neon shrink-0 mt-0.5" />
                            <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
                              {finding}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTAs details */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-t border-white/10 mt-6 pt-5 gap-4">
                      <div className="flex items-center space-x-2.5 text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                        <BarChart className="w-4 h-4 text-neon" />
                        <span>Interactive database calculations ready below</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={handleScrollToSandbox}
                          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-white/20 text-zinc-200 text-xs font-bold uppercase tracking-wide cursor-pointer transition-colors"
                        >
                          <Presentation className="w-3.5 h-3.5" />
                          <span>Simulate SQL logic</span>
                        </button>
                        
                        <a
                          href={proj.githubUrl || "https://github.com/lokeshpandey"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-white/10 text-zinc-400 hover:text-neon text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source Files</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
