import React from 'react';
import { ShieldCheck, UserCheck } from 'lucide-react';

export default function Navigation({ recruiterMode, setRecruiterMode }) {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScroll('hero')}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyber-cyan to-cyber-violet flex items-center justify-center font-display font-extrabold text-sm text-black">
          A
        </div>
        <div>
          <span className="font-display font-extrabold tracking-widest text-sm text-white">AKHILESH M P</span>
          <p className="text-[8px] tracking-wider text-cyber-cyan font-mono leading-none">AI & SYSTEMS</p>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="hidden md:flex items-center gap-8">
        <button 
          onClick={() => handleScroll('projects')} 
          className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          Projects
        </button>
        <button 
          onClick={() => handleScroll('analytics')} 
          className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          Git Analytics
        </button>
        <button 
          onClick={() => handleScroll('leetcode')} 
          className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          LeetCode DNA
        </button>
        <button 
          onClick={() => handleScroll('timeline')} 
          className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          Experience
        </button>
        <button 
          onClick={() => handleScroll('contact')} 
          className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          Contact
        </button>
      </nav>

      {/* Recruiter Mode Toggle */}
      <div className="flex items-center gap-3">
        <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 hidden sm:inline">
          {recruiterMode ? "Recruiter Mode Active" : "Cinematic Mode"}
        </span>
        <button
          onClick={() => setRecruiterMode(!recruiterMode)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono uppercase tracking-wider transition-all duration-300 select-none cursor-pointer ${
            recruiterMode
              ? 'bg-cyber-emerald/10 border-cyber-emerald/40 text-cyber-emerald shadow-lg shadow-cyber-emerald/10'
              : 'bg-white/5 border-white/10 text-zinc-300 hover:border-cyber-cyan/40 hover:text-cyber-cyan'
          }`}
        >
          {recruiterMode ? <UserCheck size={12} /> : <ShieldCheck size={12} />}
          <span>Recruiter Mode</span>
        </button>
      </div>
    </header>
  );
}
