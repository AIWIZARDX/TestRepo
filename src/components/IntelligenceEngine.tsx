import React from 'react';
import FadeIn from './ui/FadeIn';
import Button from './ui/Button';

const IntelligenceEngine: React.FC = () => {
  return (
    <section id="platform" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side - Terminal/Dashboard Simulation */}
          <FadeIn direction="right" className="order-2 lg:order-1">
            <div className="relative rounded-xl bg-[#0a0a0a] border border-lattice-border shadow-2xl overflow-hidden group">
              {/* Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#111] border-b border-lattice-border">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500"></div>
                </div>
                <div className="text-xs font-mono text-slate-500">LATTICE_ENGINE_V4.2.0</div>
              </div>

              {/* Main Content */}
              <div className="p-6 font-mono text-sm h-[400px] overflow-hidden relative">
                {/* Simulated Scanning Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-lattice-accent/50 shadow-[0_0_20px_rgba(6,182,212,0.5)] animate-scan z-20 pointer-events-none"></div>

                <div className="space-y-4 text-slate-300">
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span> INITIALIZING_CORE...</span>
                    <span className="text-green-500">COMPLETE</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-white/5 p-3 rounded border border-white/10">
                        <div className="text-[10px] text-slate-500 mb-1">GPU_CLUSTER_01</div>
                        <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-lattice-accent w-[85%]"></div>
                        </div>
                        <div className="flex justify-between text-xs mt-1">
                           <span>LOAD</span>
                           <span className="text-lattice-accent">85%</span>
                        </div>
                     </div>
                     <div className="bg-white/5 p-3 rounded border border-white/10">
                        <div className="text-[10px] text-slate-500 mb-1">NEURAL_LINK</div>
                        <div className="text-xs text-green-400">ACTIVE - 402ms</div>
                        <div className="text-[10px] text-slate-500 mt-1">Throughput: 45TB/s</div>
                     </div>
                  </div>

                  <div className="pt-2">
                    <span className="text-lattice-secondary"> DETECTING_ANOMALIES...</span>
                    <div className="mt-2 pl-4 border-l-2 border-lattice-secondary/50">
                       <p className="text-xs opacity-70">Analysis complete. Optimization targets identified.</p>
                       <p className="text-xs opacity-70">Re-routing traffic to Edge Node [Tokyo-04].</p>
                    </div>
                  </div>

                  <div className="bg-blue-900/10 border border-blue-500/20 p-3 rounded mt-4">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-blue-400 text-xs">PREDICTIVE MODELING</span>
                        <span className="animate-pulse w-2 h-2 bg-blue-500 rounded-full"></span>
                     </div>
                     <div className="flex items-end gap-1 h-12">
                        {[40, 60, 45, 70, 85, 60, 75, 90, 65, 80].map((h, i) => (
                           <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-blue-500/40 hover:bg-blue-400 transition-colors"></div>
                        ))}
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Text Content */}
          <FadeIn className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              The <span className="text-lattice-accent">Intelligence</span> Engine
            </h2>
            <p className="text-lg text-slate-400 mb-6">
              A unified control plane for your entire AI lifecycle. From raw data ingestion to deployed agent swarms, Lattice gives you total visibility and governance.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Real-time resource arbitration",
                "Automated model finetuning pipelines",
                "Hardware-agnostic deployment (NVIDIA, TPU, LPU)",
                "Cryptographic model weight protection"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 bg-lattice-accent rounded-full shadow-[0_0_10px_rgba(6,182,212,1)]"></div>
                  {item}
                </li>
              ))}
            </ul>

            <Button variant="primary">Request Demo Access</Button>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export default IntelligenceEngine;