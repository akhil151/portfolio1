import React from 'react';
import { Mail, Phone, Code, Download, Printer } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { profileData } from '../data/profileData';
import resumePdf from '../../cv/resume-1.pdf';

export default function RecruiterView() {
  const { name, title, email, phone, githubUrl, linkedinUrl, leetcodeUrl, about, projects, certifications, timeline } = profileData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-black border border-zinc-800 rounded-xl p-8 md:p-12 shadow-2xl relative">
      
      {/* HUD Print Control */}
      <div className="absolute top-6 right-6 flex items-center gap-3 no-print">
        <a
          href={resumePdf}
          download="Akhilesh_MP_Resume.pdf"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-cyber-cyan text-xs text-zinc-300 transition-all cursor-pointer font-mono"
        >
          <Download size={12} />
          <span>Download CV</span>
        </a>
      </div>

      {/* Header Info */}
      <div className="border-b border-zinc-800 pb-6 mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-display mb-1">{name}</h1>
        <p className="text-cyber-cyan font-mono text-xs uppercase tracking-widest font-semibold">{title}</p>
        
        {/* Contact Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 text-xs font-mono text-zinc-400">
          <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-white">
            <Mail size={12} />
            <span className="truncate">{email}</span>
          </a>
          <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-white">
            <Phone size={12} />
            <span>{phone}</span>
          </a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
            <Linkedin size={12} />
            <span>LinkedIn Profile</span>
          </a>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
            <Github size={12} />
            <span>GitHub Repos</span>
          </a>
        </div>
      </div>

      {/* Professional Summary */}
      <div className="mb-6">
        <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-2">Professional Summary</h3>
        <p className="text-xs text-zinc-400 leading-relaxed">{about.statement}</p>
      </div>

      {/* Grid: Skills & Education */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-zinc-800 py-6 mb-6">
        {/* Core Domains */}
        <div className="md:col-span-2">
          <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-3">Core Expertise</h3>
          <div className="flex flex-wrap gap-1.5">
            {profileData.projects[0].techStack.concat(profileData.projects[1].techStack).filter((v, i, a) => a.indexOf(v) === i).map((tech, idx) => (
              <span key={idx} className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300 px-2 py-0.5 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Education Summary */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-3">Education</h3>
          <div className="flex flex-col gap-2.5">
            <div>
              <span className="text-xs font-bold text-white block">Sri Eshwar College of Engineering</span>
              <span className="text-[10px] text-zinc-400 font-mono block">B.E. CSE (AIML) | CGPA: 8.23</span>
              <span className="text-[10px] text-zinc-500 font-mono">2024 - 2028</span>
            </div>
            <div>
              <span className="text-xs font-bold text-white block">St. Antony's Matriculation School</span>
              <span className="text-[10px] text-zinc-400 font-mono block">HSC: 92.3% | SSLC: 86.6%</span>
              <span className="text-[10px] text-zinc-500 font-mono">2021 - 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* Production-Grade Projects Case Studies List */}
      <div className="mb-6">
        <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-4">Core Production Architectures</h3>
        <div className="flex flex-col gap-5">
          {projects.map((proj, idx) => (
            <div key={idx} className="border-l-2 border-zinc-800 pl-4 py-0.5">
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-white uppercase">{proj.title}</span>
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-cyber-cyan font-mono text-[10px] hover:underline flex items-center gap-1">
                  <Github size={10} />
                  <span>GitHub Repository</span>
                </a>
              </div>
              <p className="text-[11px] text-zinc-300 font-medium mb-1">{proj.tagline}</p>
              <div className="text-[10px] text-zinc-400 mb-1.5 leading-relaxed">
                <strong>Problem:</strong> {proj.problem}
              </div>
              <div className="text-[10px] text-zinc-400 mb-1.5 leading-relaxed">
                <strong>Impact & Decision:</strong> {proj.impact} {proj.decisions[0]}
              </div>
              <div className="flex flex-wrap gap-1">
                {proj.techStack.map((tech, tIdx) => (
                  <span key={tIdx} className="text-[9px] font-mono bg-zinc-900 text-zinc-400 px-1.5 py-0.2 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Credentials & Career Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-zinc-800 pt-6">
        {/* Experience Timeline */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-3">Professional Achievements & History</h3>
          <div className="flex flex-col gap-4">
            {timeline.slice(0, 4).map((time, idx) => (
              <div key={idx} className="text-xs">
                <div className="flex justify-between font-semibold text-white mb-0.5">
                  <span>{time.title}</span>
                  <span className="font-mono text-[10px] text-zinc-500">{time.period}</span>
                </div>
                <span className="text-[10px] text-cyber-cyan block mb-1">{time.organization}</span>
                <p className="text-[10px] text-zinc-400 leading-relaxed">{time.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Group */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-3">Verifiable Certifications</h3>
          <div className="flex flex-col gap-2.5">
            {certifications.map((cert, idx) => (
              <div key={idx} className="text-xs flex justify-between items-start gap-4">
                <div>
                  <span className="font-bold text-white block leading-tight">{cert.title}</span>
                  <span className="text-[10px] text-zinc-400 block">{cert.issuer} {cert.score ? `| Score: ${cert.score}` : ''}</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-500 shrink-0">{cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
