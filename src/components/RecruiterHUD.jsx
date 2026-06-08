import React, { useState } from 'react';
import { Mail, FileText, Check, Copy, Code } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { profileData } from '../data/profileData';
import resumePdf from '../../cv/resume-1.pdf';

export default function RecruiterHUD() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 w-[90%] max-w-3xl glass-panel-heavy rounded-full px-6 py-3 border border-white/10 flex items-center justify-between shadow-2xl">
      {/* Quick Bio Info */}
      <div className="hidden md:flex items-center gap-3">
        <div className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-pulse-slow" />
        <div>
          <span className="text-[10px] text-zinc-400 font-mono block leading-none uppercase tracking-wider">Available For</span>
          <span className="text-[11px] font-semibold text-white">Placement / Internship / AI Engineering Roles</span>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
        {/* Email Copy Action */}
        <button
          onClick={copyEmail}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/30 text-xs text-zinc-300 hover:text-white transition-all cursor-pointer font-mono"
        >
          {copied ? <Check size={12} className="text-cyber-emerald" /> : <Copy size={12} />}
          <span>{copied ? "Copied!" : "Copy Email"}</span>
        </button>

        {/* Links */}
        <div className="flex items-center gap-2.5">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/30 text-zinc-300 hover:text-white transition-all"
            title="GitHub Profile"
          >
            <Github size={14} />
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/30 text-zinc-300 hover:text-white transition-all"
            title="LinkedIn Profile"
          >
            <Linkedin size={14} />
          </a>
          <a
            href={profileData.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/30 text-zinc-300 hover:text-white transition-all"
            title="LeetCode Profile"
          >
            <Code size={14} />
          </a>
          
          {/* Resume PDF Download */}
          <a
            href={resumePdf}
            download="Akhilesh_MP_Resume.pdf"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-violet hover:from-cyber-cyan hover:to-cyber-cyan text-xs text-black font-semibold transition-all shadow-lg shadow-cyber-cyan/10"
            title="Download PDF Resume"
          >
            <FileText size={12} />
            <span>PDF CV</span>
          </a>
        </div>
      </div>
    </div>
  );
}
