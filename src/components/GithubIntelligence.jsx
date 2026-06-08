import React from 'react';
import { GitBranch, Star, Code2, Cpu, CheckSquare } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function GithubIntelligence() {
  const { totalRepos, focusBreakdown, languages, advancedRepos, activityIntensity } = profileData.githubStats;

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Col 1: High Level Metrics & Focus */}
      <div className="flex flex-col gap-6">
        {/* Repo count stats card */}
        <div className="glass-panel rounded-xl p-6 border border-white/5 relative overflow-hidden flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">System Repositories</span>
            <h3 className="text-4xl font-extrabold text-white mt-1 font-display">{totalRepos}</h3>
            <p className="text-[10px] text-cyber-cyan font-mono mt-1">Verified open repositories</p>
          </div>
          <div className="p-4 bg-cyber-cyan/5 rounded-full border border-cyber-cyan/15 text-cyber-cyan">
            <GitBranch size={24} />
          </div>
        </div>

        {/* Domain focus stats card */}
        <div className="glass-panel rounded-xl p-6 border border-white/5 flex flex-col gap-4">
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold border-b border-white/5 pb-2">
            Engineering Focus Breakdown
          </h4>
          <div className="flex flex-col gap-3.5">
            {focusBreakdown.map((item, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="text-zinc-300 font-medium">{item.category}</span>
                  <span className={`font-mono font-bold ${item.color}`}>{item.percentage}%</span>
                </div>
                <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      idx === 0 ? 'bg-cyber-cyan' : idx === 1 ? 'bg-cyber-violet' : 'bg-cyber-emerald'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Col 2: Language breakdown and Activity Grid */}
      <div className="glass-panel rounded-xl p-6 border border-white/5 flex flex-col gap-6">
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold border-b border-white/5 pb-2 mb-4">
            Language Composition
          </h4>
          <div className="flex flex-col gap-3">
            {languages.map((lang, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${lang.color}`} />
                  <span className="text-zinc-300 font-mono">{lang.name}</span>
                </div>
                <span className="text-zinc-400 font-mono">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Git Contribution Heatmap Mock */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold border-b border-white/5 pb-2 mb-4">
            Shipping Consistency Map
          </h4>
          <div className="grid grid-cols-7 gap-1 bg-black/20 p-2 rounded-lg border border-white/5 justify-items-center">
            {activityIntensity.map((level, idx) => {
              let bgClass = 'bg-zinc-900';
              if (level === 1) bgClass = 'bg-cyber-cyan/20 border border-cyber-cyan/10';
              if (level === 2) bgClass = 'bg-cyber-cyan/40';
              if (level === 3) bgClass = 'bg-cyber-cyan/60';
              if (level === 4) bgClass = 'bg-cyber-cyan/80';
              if (level === 5) bgClass = 'bg-cyber-cyan shadow-sm shadow-cyber-cyan/40';
              return (
                <div 
                  key={idx} 
                  className={`w-3.5 h-3.5 rounded-[2px] transition-all duration-300 hover:scale-125 ${bgClass}`}
                  title={`Activity weight: ${level}`}
                />
              );
            })}
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-2 font-mono">
            <span>Sparse</span>
            <span>Intense shipping cycles</span>
          </div>
        </div>
      </div>

      {/* Col 3: Advanced Repositories */}
      <div className="glass-panel rounded-xl p-6 border border-white/5 flex flex-col gap-4">
        <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold border-b border-white/5 pb-2">
          Technically Advanced Architectures
        </h4>
        <div className="flex flex-col gap-4">
          {advancedRepos.map((repo, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <div className="p-1.5 rounded bg-white/5 border border-white/10 text-cyber-cyan shrink-0 mt-0.5">
                <Code2 size={12} />
              </div>
              <div>
                <span className="text-xs font-bold text-white font-mono block hover:text-cyber-cyan transition-colors">
                  {repo.name}
                </span>
                <p className="text-[10px] text-zinc-400 leading-normal mt-0.5">
                  {repo.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
