import React, { useState, useEffect } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import Navigation from './components/Navigation';
import RecruiterHUD from './components/RecruiterHUD';
import ProjectCaseStudy from './components/ProjectCaseStudy';
import GithubIntelligence from './components/GithubIntelligence';
import LeetcodeDNA from './components/LeetcodeDNA';
import RecruiterView from './components/RecruiterView';
import ContactForm from './components/ContactForm';
import { profileData } from './data/profileData';
import { ArrowDown, Cpu, ShieldCheck, Mail, Calendar, GraduationCap, Award, ExternalLink } from 'lucide-react';

export default function App() {
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll progress for 3D canvas morphing
  useEffect(() => {
    if (recruiterMode) return;
    
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = window.scrollY / totalHeight;
        setScrollProgress(Math.min(Math.max(progress, 0), 1));
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [recruiterMode]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen text-zinc-100 selection:bg-cyber-cyan selection:text-black ${recruiterMode ? 'recruiter-mode-active' : ''}`}>
      
      {/* 3D Background Canvas */}
      <ThreeCanvas scrollProgress={scrollProgress} recruiterMode={recruiterMode} />

      {/* Header Navigation */}
      <Navigation recruiterMode={recruiterMode} setRecruiterMode={setRecruiterMode} />

      {/* Main Content Layout */}
      {recruiterMode ? (
        // RECRUITER MODE: High-density, fast-read resume template
        <main className="relative z-10 pt-28 pb-32 px-6 md:px-12">
          <div className="max-w-4xl mx-auto flex flex-col gap-6 items-center">
            {/* Info notice bar */}
            <div className="w-full bg-cyber-emerald/5 border border-cyber-emerald/20 text-cyber-emerald rounded-lg p-3 text-xs font-mono flex items-center justify-between no-print">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} />
                <span>Recruiter HUD Active: 3D deactivated, layout optimized for printing & 60-second review.</span>
              </div>
            </div>
            
            <RecruiterView />
          </div>
        </main>
      ) : (
        // CINEMATIC storytelling layout
        <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-32 flex flex-col gap-32">
          
          {/* SECTION 1: HERO (Who is this engineer?) */}
          <section id="hero" className="justify-center min-h-[90vh] py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Text Content */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                {/* Domain Tag */}
                <div className="flex items-center gap-2 self-start bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono text-cyber-cyan tracking-wider uppercase">
                  <Cpu size={10} className="animate-spin-slow" />
                  <span>Autonomous AI & Software Architectures</span>
                </div>
                
                {/* Premium Positioning Statement */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.1] font-display">
                  {profileData.tagline}
                </h1>

                {/* Summary */}
                <p className="text-sm md:text-base text-zinc-400 max-w-xl leading-relaxed">
                  Hi, I'm <strong className="text-white">Akhilesh M P</strong>. B.E. Computer Science student specializing in AI/ML & Agentic workflows at Sri Eshwar College of Engineering. I build full-stack architectures and machine learning systems from theoretical concept to scale.
                </p>

                {/* Call to Actions */}
                <div className="flex items-center gap-4 mt-2">
                  <button
                    onClick={() => scrollToSection('projects')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-violet hover:from-cyber-cyan hover:to-cyber-cyan text-xs text-black font-extrabold tracking-wide uppercase transition-all shadow-lg shadow-cyber-cyan/15 cursor-pointer"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowDown size={14} className="animate-bounce" />
                  </button>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/30 text-xs text-zinc-300 hover:text-white transition-all cursor-pointer font-mono"
                  >
                    <span>Dispatch Message</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Profile Photo */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative group w-60 h-76 sm:w-64 sm:h-80 md:w-72 md:h-96">
                  {/* Neon border decoration */}
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-cyber-cyan via-cyber-violet to-cyber-emerald opacity-30 group-hover:opacity-75 blur transition duration-500" />
                  
                  {/* Photo Frame */}
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-black/50 shadow-2xl">
                    <img
                      src={profileData.photoUrl}
                      alt={profileData.name}
                      className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105 filter saturate-105"
                    />
                    
                    {/* Shadow gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* SECTION 2: ENGINEERING SNAPSHOT (Why pay attention?) */}
          <section id="snapshot" className="justify-center border-t border-white/5 pt-16">
            <div className="flex flex-col gap-8">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan block mb-1">Performance Indicators</span>
                <h2 className="text-2xl font-black text-white font-display uppercase tracking-wide">
                  Engineering Capability Summary
                </h2>
              </div>

              {/* Metric grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {profileData.about.snapshotMetrics.map((metric, idx) => (
                  <div key={idx} className="glass-panel border border-white/5 rounded-xl p-5 hover:border-cyber-cyan/20 transition-all duration-300">
                    <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider">{metric.label}</span>
                    <h3 className="text-2xl font-black text-white font-display mt-1.5">{metric.value}</h3>
                    <p className="text-[10px] text-zinc-400 mt-1 font-mono leading-tight">{metric.detail}</p>
                  </div>
                ))}
              </div>

              {/* Narrative block */}
              <div className="glass-panel border border-white/5 rounded-xl p-6 md:p-8">
                <p className="text-xs md:text-sm text-zinc-300 leading-relaxed max-w-3xl">
                  {profileData.about.statement}
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: PROJECTS (What has this engineer built?) */}
          <section id="projects" className="justify-center border-t border-white/5 pt-16">
            <div className="flex flex-col gap-10">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan block mb-1">Production Architectures</span>
                <h2 className="text-2xl font-black text-white font-display uppercase tracking-wide">
                  Core Engineering Case Studies
                </h2>
                <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                  A detailed breakdown of design decisions, scaling bottlenecks, and system architecture flows.
                </p>
              </div>

              {/* Case studies list */}
              <div className="flex flex-col gap-12">
                {profileData.projects.map((project, idx) => (
                  <ProjectCaseStudy key={idx} project={project} />
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 4: GITHUB INTELLIGENCE (Can this engineer consistently ship?) */}
          <section id="analytics" className="justify-center border-t border-white/5 pt-16">
            <div className="flex flex-col gap-8">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan block mb-1">Repository Observability</span>
                <h2 className="text-2xl font-black text-white font-display uppercase tracking-wide">
                  GitHub System Analytics
                </h2>
              </div>

              <GithubIntelligence />
            </div>
          </section>

          {/* SECTION 5: LEETCODE DNA (Can this engineer solve problems?) */}
          <section id="leetcode" className="justify-center border-t border-white/5 pt-16">
            <div className="flex flex-col gap-8">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan block mb-1">Algorithmic Foundations</span>
                <h2 className="text-2xl font-black text-white font-display uppercase tracking-wide">
                  LeetCode Problem Solving DNA
                </h2>
              </div>

              <LeetcodeDNA />
            </div>
          </section>

          {/* SECTION 6: TIMELINE & CREDENTIALS (How has this engineer evolved?) */}
          <section id="timeline" className="justify-center border-t border-white/5 pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              
              {/* Timeline Column (Col 1 & 2) */}
              <div className="lg:col-span-2 flex flex-col gap-8">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan block mb-1">Development Milestones</span>
                  <h2 className="text-2xl font-black text-white font-display uppercase tracking-wide">
                    Journey History
                  </h2>
                </div>

                <div className="flex flex-col gap-6 relative pl-6 border-l border-white/5">
                  {profileData.timeline.map((item, idx) => (
                    <div key={idx} className="relative group">
                      {/* Timeline point */}
                      <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-700 group-hover:bg-cyber-cyan group-hover:border-cyber-cyan transition-colors" />
                      
                      <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-1">
                        <span className="flex items-center gap-1.5 text-cyber-cyan">
                          <Calendar size={10} />
                          <span>{item.period}</span>
                        </span>
                        <span>{item.organization}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white font-display mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications (Col 3) */}
              <div className="flex flex-col gap-8">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan block mb-1">Industry Badges</span>
                  <h2 className="text-2xl font-black text-white font-display uppercase tracking-wide">
                    Certifications
                  </h2>
                </div>

                <div className="flex flex-col gap-4">
                  {profileData.certifications.map((cert, idx) => (
                    <div key={idx} className="glass-panel border border-white/5 rounded-xl p-4 flex flex-col gap-1.5 hover:border-cyber-cyan/25 transition-all">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-xs font-bold text-white font-display leading-tight">{cert.title}</span>
                        <span className="text-[9px] font-mono text-zinc-500 shrink-0">{cert.year}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                        <span>{cert.issuer} {cert.score ? `| Score: ${cert.score}` : ''}</span>
                        <span className="text-cyber-cyan text-[8px] bg-cyber-cyan/5 px-1.5 py-0.2 rounded border border-cyber-cyan/10 uppercase">
                          {cert.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </section>

          {/* SECTION 7: CONTACT (How can I hire this engineer?) */}
          <section id="contact" className="justify-center border-t border-white/5 pt-16 pb-20">
            <div className="flex flex-col gap-10">
              <div className="text-center max-w-xl mx-auto flex flex-col gap-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan">Establish Connection</span>
                <h2 className="text-3xl font-black text-white font-display uppercase tracking-wide">
                  Let's Build Something Impactful
                </h2>
                <p className="text-xs text-zinc-400">
                  Ready to deploy ML systems or responsive full-stack architectures. Fill out the dispatch form or copy contact details below.
                </p>
              </div>

              <ContactForm />
            </div>
          </section>

        </main>
      )}

      {/* Recruiter Floating HUD (Quick actions) */}
      <RecruiterHUD />
    </div>
  );
}
