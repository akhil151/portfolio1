import React, { useState, useEffect } from 'react';
import { ArrowRight, Cpu, Layers, Play } from 'lucide-react';

export default function ArchitectureDiagram({ steps }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Automatically cycle through steps to simulate data flowing through the system
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="w-full bg-space-grey/30 border border-white/5 rounded-xl p-6 glass-panel relative overflow-hidden">
      {/* Top HUD decoration */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-6">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyber-emerald animate-pulse" />
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-display">System Data Flow Engine</span>
        </div>
        <div className="text-[10px] text-cyber-cyan font-mono bg-cyber-cyan/5 px-2 py-0.5 rounded border border-cyber-cyan/10">
          State: Active Real-time Routing
        </div>
      </div>

      {/* Responsive Horizontal/Vertical Node Chain */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 py-4 relative">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            {/* Node Element */}
            <button
              onClick={() => setActiveStep(idx)}
              className={`w-full lg:w-48 text-left p-4 rounded-lg border transition-all duration-300 relative group cursor-pointer ${
                idx === activeStep
                  ? 'bg-cyber-cyan/5 border-cyber-cyan/40 shadow-lg shadow-cyber-cyan/5 translate-y-[-2px]'
                  : 'bg-black/40 border-white/5 hover:border-white/20'
              }`}
            >
              {/* Active neon highlight */}
              {idx === activeStep && (
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyber-cyan to-transparent" />
              )}
              
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono text-zinc-500">0{idx + 1}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    idx === activeStep ? 'bg-cyber-cyan' : 'bg-zinc-700'
                  }`}
                />
              </div>
              <h4
                className={`font-semibold text-xs tracking-wide uppercase transition-colors mb-1 ${
                  idx === activeStep ? 'text-cyber-cyan' : 'text-zinc-300'
                }`}
              >
                {step.name}
              </h4>
              <p className="text-[10px] text-zinc-400 leading-normal line-clamp-2">
                {step.desc}
              </p>
            </button>

            {/* Connecting Arrow */}
            {idx < steps.length - 1 && (
              <div className="flex items-center justify-center text-zinc-600 lg:rotate-0 rotate-90 my-1 lg:my-0">
                <ArrowRight
                  size={16}
                  className={`transition-colors ${
                    idx === activeStep ? 'text-cyber-cyan animate-pulse' : 'text-zinc-700'
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Detailed Description Panel of Active Node */}
      <div className="mt-6 border-t border-white/5 pt-4 flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="bg-cyber-cyan/5 p-3 rounded-lg border border-cyber-cyan/10 text-cyber-cyan shrink-0">
          <Layers size={18} />
        </div>
        <div>
          <h5 className="text-xs uppercase tracking-widest text-cyber-cyan font-semibold font-display mb-1">
            Current Stage: {steps[activeStep].name}
          </h5>
          <p className="text-xs text-zinc-400 leading-relaxed">
            {steps[activeStep].desc}
          </p>
        </div>
      </div>
    </div>
  );
}
