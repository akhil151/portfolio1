import React from 'react';
import { ShieldAlert, Award, BrainCircuit, ShieldCheck } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function LeetcodeDNA() {
  const { totalSolved, easy, medium, hard, acceptanceRate, problemSolvingDNA } = profileData.leetcodeStats;

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Col 1: Solve breakdown cards */}
      <div className="flex flex-col gap-6 justify-between">
        {/* Total Solved Diagnostic */}
        <div className="glass-panel rounded-xl p-6 border border-white/5 relative overflow-hidden flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">Solved DNA Modules</span>
            <h3 className="text-4xl font-extrabold text-white mt-1 font-display">{totalSolved}</h3>
            <p className="text-[10px] text-cyber-emerald font-mono mt-1">Acceptance Rate: {acceptanceRate}</p>
          </div>
          <div className="p-4 bg-cyber-emerald/5 rounded-full border border-cyber-emerald/15 text-cyber-emerald">
            <BrainCircuit size={24} />
          </div>
        </div>

        {/* Difficulty breakdown list */}
        <div className="glass-panel rounded-xl p-6 border border-white/5 flex flex-col gap-4">
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold border-b border-white/5 pb-2">
            Metrics By Severity
          </h4>
          <div className="flex flex-col gap-3">
            {/* Easy */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-zinc-400">Easy / Foundation</span>
                <span className="text-emerald-400 font-bold">{easy}</span>
              </div>
              <div className="w-full h-1 bg-black/40 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${(easy / totalSolved) * 100}%` }} />
              </div>
            </div>
            {/* Medium */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-zinc-400">Medium / Core Algorithmic</span>
                <span className="text-cyber-cyan font-bold">{medium}</span>
              </div>
              <div className="w-full h-1 bg-black/40 rounded-full overflow-hidden">
                <div className="h-full bg-cyber-cyan rounded-full" style={{ width: `${(medium / totalSolved) * 100}%` }} />
              </div>
            </div>
            {/* Hard */}
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-zinc-400">Hard / Advanced Systems</span>
                <span className="text-cyber-pink font-bold">{hard}</span>
              </div>
              <div className="w-full h-1 bg-black/40 rounded-full overflow-hidden">
                <div className="h-full bg-cyber-pink rounded-full" style={{ width: `${(hard / totalSolved) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Col 2 & 3: DNA Skill Metrics mapping */}
      <div className="lg:col-span-2 glass-panel rounded-xl p-6 border border-white/5 flex flex-col gap-6">
        <div>
          <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-display font-semibold border-b border-white/5 pb-2 mb-4">
            Algorithm DNA Matrix (Problem-Solving Competency)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {problemSolvingDNA.map((item, idx) => {
              const percentage = Math.round((item.value / item.max) * 100);
              return (
                <div key={idx} className="flex flex-col">
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-zinc-300">{item.skill}</span>
                    <span className="text-cyber-cyan font-semibold">{item.value} / {item.max}</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden flex">
                    <div 
                      className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-violet rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-zinc-500 font-mono mt-0.5 leading-none">
                    Status: {percentage > 80 ? 'Optimized' : percentage > 60 ? 'Active' : 'Developing'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom diagnostic quote */}
        <div className="flex gap-3 bg-white/5 border border-white/10 rounded-lg p-4 items-center">
          <Award size={18} className="text-cyber-cyan shrink-0" />
          <p className="text-[11px] text-zinc-400 leading-normal">
            <strong>Key Focus Area:</strong> Algorithmic problem-solving is treated as the foundational architecture block. Consistent focus on Medium-level tree, graph, and dynamic programming layouts to ensure rapid system prototyping.
          </p>
        </div>
      </div>
    </div>
  );
}
