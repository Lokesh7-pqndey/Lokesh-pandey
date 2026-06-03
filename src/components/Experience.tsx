/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from '../data';
import { Briefcase, Calendar, MapPin, GraduationCap, Award, ChevronDown, CheckSquare, Sparkles } from 'lucide-react';

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'experience' | 'academics'>('experience');

  return (
    <section id="experience" className="py-24 bg-[#0A0A0A] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="text-left space-y-4">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-neon/10 border border-neon/20 text-neon text-xs font-mono uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Professional Milestone Timeline</span>
            </div>
            
            <h2 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
              Work History & Academic Foundation
            </h2>
            
            <p className="font-sans text-base text-zinc-400 max-w-2xl leading-relaxed">
              Tracking my transition from physical retail inventory queues to modeling predictive churn and automated transactional analytical streams.
            </p>
          </div>

          {/* Toggle Tab Picker */}
          <div className="flex bg-[#121212] border border-white/5 p-1 rounded-xl self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'experience'
                  ? 'bg-neon text-zinc-950 font-extrabold shadow-md'
                  : 'text-zinc-450 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work Experience</span>
            </button>
            
            <button
              onClick={() => setActiveTab('academics')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'academics'
                  ? 'bg-neon text-zinc-950 font-extrabold shadow-md'
                  : 'text-zinc-450 hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academics & Certs</span>
            </button>
          </div>
        </div>

        {/* Tab view display container */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'experience' ? (
            
            /* Professional history vertical tracks */
            <div className="relative border-l border-white/10 pl-6 sm:pl-8 space-y-12 ml-4 text-left">
              
              {/* Vertical timeline center bar indicator decorator */}
              <div className="absolute top-1 left-0 w-0.5 h-full bg-white/5 -translate-x-[0.5px] pointer-events-none" />

              {EXPERIENCES.map((exp, idx) => {
                return (
                  <div key={exp.id} id={`experience-block-${exp.id}`} className="relative space-y-3">
                    
                    {/* Circle Node on Timeline */}
                    <div className="absolute top-1.5 left-0 w-3 h-3 rounded-full bg-neon -translate-x-[30.5px]" />
                    
                    {/* Role Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <div>
                        <h3 className="font-sans font-black text-xl text-white tracking-tight uppercase">
                          {exp.role}
                        </h3>
                        <span className="font-sans text-xs font-bold uppercase tracking-wide text-neon">
                          {exp.company}
                        </span>
                      </div>

                      {/* Period Badge */}
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 mt-1 sm:mt-0 uppercase tracking-wider font-bold">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-neon" />
                          <span>{exp.period}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    {/* Description point highlights */}
                    <div className="space-y-2.5 pt-2">
                      {exp.highlights.map((hlt, hidx) => (
                        <div key={hidx} className="flex items-start space-x-2.5 text-xs sm:text-sm">
                          <CheckSquare className="w-4 h-4 text-neon shrink-0 mt-0.5" />
                          <p className="font-sans text-zinc-400 leading-relaxed">
                            {hlt}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Subdomain badges */}
                    {exp.domainGained && (
                      <div className="bg-black/30 border border-white/5 rounded-xl p-4 mt-3 text-left">
                        <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block mb-1 font-bold">
                          Operational Knowledge Base Acquired:
                        </span>
                        <p className="font-sans text-xs text-zinc-400 italic">
                          {exp.domainGained}
                        </p>
                      </div>
                    )}

                    {/* Applied skill list */}
                    <div className="flex flex-wrap gap-1.5 pt-3">
                      {exp.skillsApplied.map((skill, sidx) => (
                        <span
                          key={sidx}
                          className="font-mono text-[9px] text-neon bg-neon/10 border border-neon/15 px-2 py-0.5 rounded font-bold uppercase tracking-wider"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                );
              })}

            </div>
          ) : (
            
            /* Academic certificates grid stack */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              
              {/* Academics segment */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
                  <GraduationCap className="w-5 h-5 text-neon" />
                  <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-zinc-200">Qualifications</h3>
                </div>

                <div className="space-y-6">
                  {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="bg-[#121212]/30 border border-white/5 rounded-2xl p-5 space-y-2">
                      <span className="font-mono text-[10px] text-zinc-500 block uppercase tracking-wider font-bold">{edu.period}</span>
                      <h4 className="font-sans font-bold text-sm uppercase tracking-wide text-zinc-200 leading-snug">{edu.degree}</h4>
                      <p className="font-sans text-xs text-neon font-bold uppercase tracking-wider">{edu.institution}</p>
                      <p className="font-sans text-xs text-zinc-405 leading-relaxed mt-1">{edu.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications segment */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
                  <Award className="w-5 h-5 text-neon" />
                  <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-zinc-200">Professional Credentials</h3>
                </div>

                <div className="space-y-4">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <div key={idx} className="bg-[#121212]/30 border border-white/5 rounded-2xl p-4.5 flex items-start space-x-4.5 hover:border-neon/20 transition-all">
                      <div className="p-2.5 rounded-lg bg-neon/10 border border-neon/20 text-neon shrink-0">
                        <Award className="w-4.5 h-4.5" />
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="font-sans font-bold text-xs uppercase tracking-wide text-zinc-200 leading-snug">{cert.name}</h4>
                        <p className="font-sans text-xs text-zinc-550">{cert.issuer} ({cert.date})</p>
                        {cert.credentialId && (
                          <div className="flex items-center space-x-1 pt-0.5 text-[9px] font-mono text-zinc-650 font-bold uppercase tracking-wider">
                            <Sparkles className="w-3 h-3 text-neon" />
                            <span>ID: {cert.credentialId}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </section>
  );
}
