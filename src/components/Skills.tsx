/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Database, Terminal, ShieldCheck, Cpu, Sliders, Presentation, Lightbulb } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';
import { SkillCategory } from '../types';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>(SKILL_CATEGORIES[0]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 bg-[#0A0A0A] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-neon/10 border border-neon/20 text-neon text-xs font-mono uppercase tracking-wider">
            <Database className="w-3.5 h-3.5" />
            <span>Interactive Competency Matrix</span>
          </div>
          
          <h2 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
            Data Analyst Skills & Core Proficiencies
          </h2>
          
          <p className="font-sans text-base text-zinc-400 leading-relaxed">
            Combining rigorous database design and script development with a deep understanding of commercial metrics, stock turns, and retail margin structures.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Block: Interactive Category list */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest text-left block mb-1 font-bold">
              Select Competency Group
            </span>

            {SKILL_CATEGORIES.map((cat, idx) => {
              const isSelected = selectedCategory.title === cat.title;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left p-4.5 rounded-2xl border text-sm transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-neon/15 border-neon/40 text-neon shadow-lg shadow-neon/5'
                      : 'bg-[#121212]/30 border-white/5 text-zinc-450 hover:bg-[#121212] hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${cat.color}`} />
                    <span className="font-sans font-bold text-sm uppercase tracking-wide">{cat.title}</span>
                  </div>
                  
                  <span className="font-mono text-[10px] text-zinc-600 font-bold">0{idx + 1}</span>
                </button>
              );
            })}

            {/* Quick value proposition block */}
            <div className="bg-[#121212]/60 border border-white/5 rounded-2xl p-5 text-left mt-4 hidden lg:block space-y-3">
              <div className="flex items-center space-x-2 text-neon">
                <Lightbulb className="w-4.5 h-4.5 shrink-0" />
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider">The Retail Advantage</h4>
              </div>
              <p className="font-sans text-xs text-zinc-440 leading-relaxed">
                "Technical proficiency is empty without business context. Having spent 4+ years on store floors, I know immediately which questions to ask of standard inventory data sheets."
              </p>
            </div>

          </div>

          {/* Right Block: Selected Category Skills display */}
          <div className="lg:col-span-8">
            <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 sm:p-8 text-left shadow-xl h-full flex flex-col justify-between">
              
              <div className="space-y-6">
                
                {/* Visual Category Label */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3.5 h-3.5 rounded-md bg-gradient-to-br ${selectedCategory.color}`} />
                    <h3 className="font-sans font-black text-lg sm:text-xl text-white tracking-tight uppercase">
                      {selectedCategory.title}
                    </h3>
                  </div>
                  
                  <span className="font-mono text-[10px] text-zinc-550 font-bold uppercase tracking-wider">COMPETENCY METRIC RUNNING</span>
                </div>

                {/* Progress sliders detail list */}
                <div className="space-y-6">
                  {selectedCategory.skills.map((skill, idx) => {
                    return (
                      <div
                        key={idx}
                        className="space-y-2 relative"
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-sans font-bold uppercase tracking-wide text-zinc-200 text-sm">
                            {skill.name}
                          </span>
                          <span className="font-mono text-neon font-bold bg-neon/10 border border-neon/20 px-2 py-0.5 rounded text-[10px]">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Visual Progress Slider line */}
                        <div className="w-full h-2.5 bg-black rounded-full overflow-hidden border border-white/5">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${selectedCategory.color} transition-all duration-1000 ease-out`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>

                        {/* Extra Skill explanation details */}
                        {skill.info && (
                          <p className="font-sans text-xs text-zinc-400 leading-relaxed pt-1 select-none">
                            {skill.info}
                          </p>
                        )}

                      </div>
                    );
                  })}
                </div>

              </div>

              {/* Status Bar */}
              <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-zinc-550 text-[10px] font-mono font-bold uppercase tracking-wider font-bold">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-neon" />
                  <span>Verified via real business dashboard delivery</span>
                </div>
                
                <span>CALIBRATED: 2026-06-03</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
