import React from 'react';
import { Layers, Network, Zap, ShieldCheck, Database, GitMerge } from 'lucide-react';
import FadeIn from './ui/FadeIn';

const features = [
  {
    icon: Network,
    title: "Distributed Neural Fabric",
    desc: "A decentralized compute layer allowing dynamic allocation of AI workloads across hybrid cloud environments."
  },
  {
    icon: Zap,
    title: "Micro-Latency Inference",
    desc: "Proprietary optimization engines reducing inference latency by up to 40x on standard hardware."
  },
  {
    icon: Layers,
    title: "Layered Intelligence",
    desc: "Hierarchical model orchestration (MoE) that routes queries to the most efficient specialized model."
  },
  {
    icon: ShieldCheck,
    title: "Sovereign Security",
    desc: "End-to-end encryption within the enclave, ensuring data never leaves the secure execution boundary."
  },
  {
    icon: Database,
    title: "Vector Memory Mesh",
    desc: "Infinite context windows powered by distributed vector databases integrated directly into the compute graph."
  },
  {
    icon: GitMerge,
    title: "Self-Healing Pipelines",
    desc: "Autonomous agents that monitor, debug, and optimize ML pipelines in real-time without human intervention."
  }
];

const Technology: React.FC = () => {
  return (
    <section id="technology" className="py-24 relative overflow-hidden">
      {/* Deep Platform Background Overlay */}
      <div className="absolute inset-0 bg-[#020202]/90 z-0 pointer-events-none" />

      {/* Subtle Noise/Grain (Optional, keeping it clean for now) */}
      <div className="absolute inset-0 bg-white/5 opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <h2 className="text-sm font-mono text-lattice-neon tracking-widest uppercase mb-3">Core Architecture</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Built for the <span className="text-white border-b border-white/20 pb-1">Post-Human</span> Era</h3>
            <p className="text-neutral-400">
              Our infrastructure discards legacy constraints, rebuilding the AI stack from silicon to service mesh for maximum entropy and throughput.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="group relative h-full bg-lattice-card border border-lattice-border p-8 overflow-hidden transition-all duration-300 hover:border-lattice-accent/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                {/* Hover Glow Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-lattice-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Corner Accents */}
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-lattice-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-lattice-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative z-10">
                  <div className="w-12 h-12 bg-lattice-bg border border-lattice-border rounded-lg flex items-center justify-center mb-6 group-hover:border-lattice-accent group-hover:text-lattice-accent transition-colors">
                    <feature.icon className="w-6 h-6 text-slate-300 group-hover:text-lattice-accent transition-colors" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-white mb-3 group-hover:text-lattice-accent transition-colors">{feature.title}</h4>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;