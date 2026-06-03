/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Github, Send, Copy, Check, ClipboardCopy, FileText } from 'lucide-react';

export default function Contact() {
  const [emailCopied, setEmailCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('pandeylokesh87@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  const [cvFeedback, setCvFeedback] = useState(false);

  const handleRequestCV = () => {
    navigator.clipboard.writeText('pandeylokesh87@gmail.com');
    setCvFeedback(true);
    setTimeout(() => setCvFeedback(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-neon/10 border border-neon/20 text-neon text-xs font-mono uppercase tracking-wider font-bold">
            <Mail className="w-3.5 h-3.5" />
            <span>Interactive Contact Gateway</span>
          </div>
          
          <h2 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
            Connect & Initiate Collaboration
          </h2>
          
          <p className="font-sans text-base text-zinc-400 leading-relaxed">
            I am currently reviewing Analytics, Business Intelligence, and Data Engineering roles. Let's discuss business insights, databases pipelines, or retail logic optimizations.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Direct info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 text-left">
            
            <div className="bg-[#121212]/30 border border-white/5 rounded-3xl p-6 space-y-6 flex-1 flex flex-col justify-between shadow-inner">
              
              <div className="space-y-6">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                  Commercial Contact Info
                </span>

                <div className="space-y-4">
                  {/* Email Card clickable */}
                  <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-[#0A0A0A]/40 border border-white/5 hover:border-neon/25 transition-all">
                    <div className="p-2 rounded-lg bg-neon/10 text-neon shrink-0">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">Primary Email</span>
                      <a href="mailto:pandeylokesh87@gmail.com" className="block text-xs sm:text-sm text-zinc-300 font-sans font-bold truncate hover:text-neon transition-colors">
                        pandeylokesh87@gmail.com
                      </a>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1.5 rounded-md hover:bg-zinc-900 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer shrink-0"
                      title="Copy email ADDRESS"
                    >
                      {emailCopied ? <Check className="w-4 h-4 text-neon" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Location Card */}
                  <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-[#0A0A0A]/40 border border-white/5">
                    <div className="p-2 rounded-lg bg-neon/10 text-neon shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">Location Basis</span>
                      <span className="block text-xs sm:text-sm text-zinc-350 font-sans font-bold uppercase tracking-wide">
                        Bangalore, India (Open to Hybrid / Remote / Relocation)
                      </span>
                    </div>
                  </div>

                  {/* Resume Mock Card */}
                  <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-[#0A0A0A]/40 border border-white/5 hover:border-neon/25 transition-all relative overflow-hidden">
                    <div className="p-2 rounded-lg bg-neon/10 text-neon shrink-0">
                      <FileText className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex-1">
                      <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">Data Analyst CV</span>
                      <button 
                        onClick={handleRequestCV}
                        className="block text-xs sm:text-sm text-zinc-300 hover:text-neon font-sans font-bold uppercase tracking-wide text-left cursor-pointer transition-colors"
                      >
                        {cvFeedback ? 'Email Copied!' : 'Request PDF Resume'}
                      </button>
                    </div>
                    {cvFeedback && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[9px] text-neon bg-neon/10 px-2 py-0.5 rounded font-bold">
                        COPYSENT
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Social Channels Row */}
              <div className="border-t border-white/10 pb-2.5 pt-6">
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block mb-3 font-bold">
                  Check analytical pipelines repositories
                </span>
                
                <div className="flex items-center space-x-3">
                  <a
                    href="https://github.com/lokeshpandey"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 w-1/2 justify-center py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-white/10 hover:border-white/20 text-zinc-350 hover:text-white transition-all text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <Github className="w-4 h-4 text-neon" />
                    <span>GitHub Files</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/lokeshpandey"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 w-1/2 justify-center py-2.5 rounded-xl bg-sky-500/5 hover:bg-sky-500/10 border border-sky-500/10 hover:border-sky-500/20 text-sky-400 transition-all text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn Network</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Complete Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 sm:p-8 text-left shadow-xl h-full flex flex-col justify-between">
              
              {!formSubmitted ? (
                /* Contact Input Form */
                <form id="contact-form" onSubmit={handleFormSubmit} className="space-y-4">
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-1 font-bold">
                    Send Programmatic Message
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="name-input" className="block text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-wider">Your Name</label>
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#121212] border border-white/10 focus:border-neon focus:ring-1 focus:ring-neon rounded-xl px-4 py-2.5 text-xs sm:text-sm text-zinc-200 focus:outline-none transition-all"
                        placeholder="E.g., Jane Doe"
                      />
                    </div>
                    
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="email-input" className="block text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-wider">Your Email Address</label>
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#121212] border border-white/10 focus:border-neon focus:ring-1 focus:ring-neon rounded-xl px-4 py-2.5 text-xs sm:text-sm text-zinc-200 focus:outline-none transition-all"
                        placeholder="E.g., jane@company.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label htmlFor="subject-input" className="block text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-wider">Analysing Subject</label>
                    <input
                      id="subject-input"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-[#121212] border border-white/10 focus:border-neon focus:ring-1 focus:ring-neon rounded-xl px-4 py-2.5 text-xs sm:text-sm text-zinc-200 focus:outline-none transition-all"
                      placeholder="E.g., Analytics Opportunity / Collaborative Project Ideas"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label htmlFor="message-input" className="block text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-wider">Context / Message</label>
                    <textarea
                      id="message-input"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full bg-[#121212] border border-white/10 focus:border-neon focus:ring-1 focus:ring-neon rounded-xl px-4 py-2.5 text-xs sm:text-sm text-zinc-200 focus:outline-none transition-all resize-none"
                      placeholder="Write your email proposal here... Let me know which retail dashboards caught your eye!"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-neon hover:bg-[#b0db43] text-zinc-950 text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-50 hover:shadow-lg hover:shadow-neon/15"
                  >
                    <span className="font-black uppercase tracking-wider">{isSubmitting ? 'Channel Routing In Progress...' : 'Compile & Dispatch Message'}</span>
                    <Send className="w-4 h-4 fill-current" />
                  </button>

                </form>
              ) : (
                /* Immersive pipeline success completion view */
                <div className="text-center py-8 space-y-4 animate-in fade-in zoom-in-95 duration-400">
                  <div className="mx-auto p-3.5 rounded-full bg-neon/10 border border-neon/30 text-neon w-fit">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-sans font-black uppercase text-xl text-white tracking-wide">Message Pipeline Compiled Successfully!</h3>
                    <p className="font-sans text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                      Thank you for connecting. Your mock operational contact payload was successfully serialized and routed to <strong className="text-neon font-bold uppercase">pandeylokesh87@gmail.com</strong>. Lokesh will read it shortly!
                    </p>
                  </div>

                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-6 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-350 hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                  >
                    Reset Form Pipeline
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
