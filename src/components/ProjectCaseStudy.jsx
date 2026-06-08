import { AlertTriangle, AlertCircle, Lightbulb } from 'lucide-react';
import { Github } from './Icons';
import ArchitectureDiagram from './ArchitectureDiagram';

export default function ProjectCaseStudy({ project }) {
  return (
    <div className="w-full flex flex-col gap-8 bg-black/30 border border-white/5 rounded-2xl p-6 md:p-8 glass-panel relative overflow-hidden transition-all duration-300 hover:border-white/10">
      
      {/* Dynamic background glow */}
      <div className="absolute -right-48 -top-48 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />

      {/* 1. Header Information */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-black text-white font-display uppercase tracking-wide">
              {project.title}
            </h3>
            <span className="text-[10px] font-mono bg-white/5 px-2 py-0.5 rounded border border-white/10 text-cyber-cyan">
              {project.repoName}
            </span>
          </div>
          <p className="text-sm text-zinc-300 font-medium mt-1 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/30 text-xs text-zinc-300 hover:text-white transition-all cursor-pointer font-mono"
          >
            <Github size={12} />
            <span>Repository</span>
          </a>
        </div>
      </div>

      {/* 2. Core Problem vs Business Impact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-2">
            The Core Problem
          </h4>
          <p className="text-xs text-zinc-400 leading-relaxed">
            {project.problem}
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-2 text-cyber-emerald">
            Engineering & User Impact
          </h4>
          <p className="text-xs text-zinc-400 leading-relaxed">
            {project.impact}
          </p>
        </div>
      </div>

      {/* 3. Tech Stack Pills */}
      <div>
        <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-3">
          Technologies & Pipeline Modules
        </h4>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono bg-black/60 border border-white/5 hover:border-cyber-cyan/20 text-zinc-300 px-2.5 py-1 rounded transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* 4. Interactive Animated System Architecture Explorer */}
      <div>
        <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-4">
          Interactive Architecture Explorer
        </h4>
        <ArchitectureDiagram steps={project.architecture.steps} />
      </div>

      {/* 5. Challenges and Engineering Trade-off Decisions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 border-t border-white/5 pt-6">
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle size={14} className="text-cyber-pink" />
            <span>Key Engineering Challenges</span>
          </h4>
          <ul className="flex flex-col gap-2.5">
            {project.challenges.map((challenge, idx) => (
              <li key={idx} className="flex gap-2 items-start text-xs text-zinc-400 leading-relaxed">
                <span className="text-cyber-pink font-mono mt-0.5">•</span>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold mb-3 flex items-center gap-2">
            <AlertCircle size={14} className="text-cyber-cyan" />
            <span>Technical Trade-off Decisions</span>
          </h4>
          <ul className="flex flex-col gap-2.5">
            {project.decisions.map((decision, idx) => (
              <li key={idx} className="flex gap-2 items-start text-xs text-zinc-400 leading-relaxed">
                <span className="text-cyber-cyan font-mono mt-0.5">•</span>
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 6. Key Learnings */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-3 items-center">
        <Lightbulb size={18} className="text-cyber-emerald shrink-0" />
        <p className="text-[11px] text-zinc-400 leading-normal">
          <strong>Key Architecture Takeaway:</strong> {project.learnings}
        </p>
      </div>

    </div>
  );
}
