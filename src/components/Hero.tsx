/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Database, Terminal, ArrowRight, TrendingUp, RefreshCw, BarChart2, Mail, Copy, Check, ShieldAlert, FileText } from 'lucide-react';

export default function Hero() {
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('pandeylokesh87@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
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

  // Pipeline simulation data to showcase Lokesh's "From Retail Floors to Data Pipelines"
  const pipelineSteps = [
    {
      title: "1. Retail Floor Legacy Logging",
      subtitle: "The source issue",
      icon: ShieldAlert,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      description: "Managing 12k+ SKUs. Spotted periodic barcode discrepancies & stockout lag costing 8-11% margin dilution."
    },
    {
      title: "2. Clean Pipeline Extraction",
      subtitle: "SQL & Python processing",
      icon: Terminal,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/30",
      description: "Automated custom Excel scripts & Python schemas, compiling raw transaction streams into structured schemas."
    },
    {
      title: "3. Enterprise Business Intelligence",
      subtitle: "Power BI dashboard",
      icon: BarChart2,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      description: "Crafted interactive DAX matrix cards. Reorganized shelf layouts, raising cross-category margins by 8.5%."
    }
  ];

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 flex items-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-neon/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-neon/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Info Box */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-neon/10 border border-neon/20 text-neon text-xs font-mono tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-neon shadow-[0_0_8px_rgba(203,251,94,0.8)] animate-pulse" />
              <span>Available for Analytics & BI Opportunities</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl lg:text-[76px] text-white tracking-[-0.03em] uppercase leading-[0.9] mt-2">
                Bridging <span className="text-neon italic font-light">Retail Operations</span> With Powerful Data Pipelines
              </h1>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 mt-6">
                <div className="relative shrink-0">
                  <img
                    src="https://github.com/Lokesh7-pqndey.png"
                    alt="Lokesh Pandey"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-neon shadow-[0_0_15px_rgba(203,251,94,0.3)] bg-zinc-900"
                  />
                  <span className="absolute bottom-1 right-0.5 w-3.5 h-3.5 bg-neon rounded-full border-2 border-[#0A0A0A] shadow-[0_0_8px_rgba(203,251,94,0.8)] animate-pulse" />
                </div>
                <p className="font-sans text-base sm:text-lg text-zinc-400 font-normal max-w-2xl leading-relaxed">
                  Hello, I am <strong className="text-white font-bold">Lokesh Pandey</strong>, a Data Analyst who spent 4+ years optimizing floor layouts, inventory logs, and supplier lead velocity as a retail Department Manager. I now translate granular operational logs into clear, action-ready dashboards.
                </p>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-6">
              <div className="text-left">
                <span className="block font-sans font-black text-2xl sm:text-3xl text-neon tracking-tight">4+ Years</span>
                <span className="block font-mono text-[10px] sm:text-[11px] text-zinc-500 uppercase tracking-widest mt-1">Retail Experience</span>
              </div>
              <div className="text-left border-l border-white/10 pl-4">
                <span className="block font-sans font-black text-2xl sm:text-3xl text-neon tracking-tight">12k+ SKUs</span>
                <span className="block font-mono text-[10px] sm:text-[11px] text-zinc-500 uppercase tracking-widest mt-1">Managed & Audited</span>
              </div>
              <div className="text-left border-l border-white/10 pl-4">
                <span className="block font-sans font-black text-2xl sm:text-3xl text-neon tracking-tight">95% Accuracy</span>
                <span className="block font-mono text-[10px] sm:text-[11px] text-zinc-500 uppercase tracking-widest mt-1">BI Delivery Rate</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => handleScrollToSection('sandbox')}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-neon hover:bg-white font-sans text-sm font-bold text-zinc-950 tracking-tight transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-neon/10 cursor-pointer"
              >
                <span>Launch SQL Sandbox</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/Lokesh_Pandey_Resume.pdf"
                download="Lokesh_Pandey_Resume.pdf"
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl border border-neon/40 bg-neon/10 hover:bg-neon hover:text-zinc-950 font-sans text-sm font-bold text-neon tracking-tight transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg hover:shadow-neon/10 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => handleScrollToSection('projects')}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#121212] hover:bg-zinc-800 border border-white/10 hover:border-white/20 font-sans text-sm font-medium text-zinc-200 transition-colors cursor-pointer"
              >
                <span>View Analytics Projects</span>
              </button>

              <button
                onClick={handleCopyEmail}
                className="flex items-center justify-center space-x-2 px-4 py-3.5 rounded-xl bg-[#121212] hover:bg-zinc-805 border border-white/10 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                title="Copy email address"
              >
                {emailCopied ? <Check className="w-4 h-4 text-neon" /> : <Mail className="w-4 h-4" />}
                <span className="text-xs font-mono font-medium">{emailCopied ? 'Copied Email!' : 'pandeylokesh87@gmail.com'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Pipeline Simulator Block */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#0A0A0A]/80 border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
              
              {/* Card Header & Decorative Lights */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-neon shadow-[0_0_6px_rgba(203,251,94,0.8)]" />
                </div>
                <div className="flex items-center space-x-1 text-zinc-500 text-xs font-mono">
                  <Database className="w-3.5 h-3.5" />
                  <span>pipeline_simulator.py</span>
                </div>
              </div>

              {/* Interactive Interface */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-zinc-400">
                    From Store Floor to C-Suite Insight
                  </h3>
                  <button 
                    onClick={() => setActiveStep((activeStep + 1) % 3)}
                    className="px-2.5 py-1 rounded bg-[#121212] border border-white/5 hover:border-white/10 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors text-xs flex items-center space-x-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3 animate-spin [animation-duration:3s]" />
                    <span>Step</span>
                  </button>
                </div>

                {/* Simulated Pipeline Visualization */}
                <div className="grid grid-cols-3 gap-2 relative">
                  {/* Connector Lines */}
                  <div className="absolute top-1/2 left-[15%] w-[70%] h-0.5 bg-white/5 z-0" />
                  
                  {pipelineSteps.map((step, idx) => {
                    const StepIcon = step.icon;
                    const isActive = activeStep === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveStep(idx)}
                        className={`relative z-10 flex flex-col items-center p-3 rounded-xl border transition-all cursor-pointer ${
                          isActive 
                            ? 'bg-[#0A0A0A] border-neon/45 shadow-md shadow-neon/5' 
                            : 'bg-zinc-950/20 border-white/5 opacity-60 hover:opacity-90'
                        }`}
                      >
                        <div className={`p-2 rounded-lg border flex items-center justify-center ${
                          isActive ? 'bg-neon/10 border-neon/30 text-neon' : 'bg-[#121212] border-white/5 text-zinc-500'
                        }`}>
                          <StepIcon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[9px] mt-2 text-zinc-500">STEP_0{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Step Detail Panel */}
                <div className="bg-[#121212]/80 rounded-xl p-4 border border-white/5 min-h-[140px] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono text-neon uppercase tracking-widest bg-neon/10 px-2 py-0.5 rounded border border-neon/20">
                        {pipelineSteps[activeStep].subtitle}
                      </span>
                      <span className="text-zinc-650 text-[10px] font-mono">STATUS: ACTIVE</span>
                    </div>
                    
                    <h4 className="font-sans font-bold text-white text-sm mb-1.5">
                      {pipelineSteps[activeStep].title}
                    </h4>
                    
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                      {pipelineSteps[activeStep].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Operational Value Statement */}
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-[11px] font-mono text-zinc-500">
                  <TrendingUp className="w-3.5 h-3.5 text-neon" />
                  <span>Business Impact Metric:</span>
                </div>
                <span className="text-xs font-mono font-bold text-neon bg-neon/10 px-2.5 py-1 rounded border border-neon/20">
                  Optimized margins, reduced lag
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
