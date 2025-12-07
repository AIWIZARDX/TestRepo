import React from 'react';
import { Brain, Cpu, Code, Terminal, Box } from 'lucide-react';
import FadeIn from './ui/FadeIn';

const models = [
    {
        name: "LATTICE-7B",
        type: "Reasoning Core",
        desc: "Optimized for complex logic and code generation. The backbone of autonomous agents.",
        stats: ["7B Params", "128k Context", "0.02ms/t"],
        icon: Brain
    },
    {
        name: "SYNTH-VISION",
        type: "Multimodal Perception",
        desc: "High-fidelity visual understanding for industrial robotics and surveillance analysis.",
        stats: ["3B Params", "8k Res", "Real-time"],
        icon: Box
    },
    {
        name: "NEXUS-CODE",
        type: "Synthetic Engineer",
        desc: "Specialized in full-stack architecture and self-healing system deployment.",
        stats: ["14B Params", "1M Context", "98% Eval"],
        icon: Code
    },
    {
        name: "SWARM-CONTROLLER",
        type: "Agent Orchestration",
        desc: "Lightweight model for coordinating thousands of autonomous sub-agents.",
        stats: ["1B Params", "Ultra-Low Latency", "Swarm Logic"],
        icon: Cpu
    }
];

const ModelGarden: React.FC = () => {
    return (
        <section className="py-32 relative overflow-hidden">
            {/* Deep Background */}
            <div className="absolute inset-0 bg-[#020202]/95 z-0 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <FadeIn>
                        <h2 className="text-sm font-mono text-white/60 tracking-widest uppercase mb-3">Intelligence Layer</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
                            Neural <span className="text-white border-b border-white/20 pb-1">Model Garden</span>
                        </h3>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-neutral-400 max-w-md text-right md:text-left">
                            State-of-the-art foundation models optimized for the Lattice architecture.
                            Deploy instantly via API or private enclave.
                        </p>
                    </FadeIn>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {models.map((model, index) => (
                        <FadeIn key={index} delay={index * 0.1}>
                            <div className="group relative bg-[#050505] border border-white/10 p-8 hover:border-white/30 transition-all duration-500 overflow-hidden">
                                {/* Hover Glow */}
                                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="p-3 bg-white/5 border border-white/10 rounded-sm group-hover:bg-white/10 transition-colors">
                                            <model.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                            <span className="text-xs font-mono text-white/60 uppercase tracking-wider">Online</span>
                                        </div>
                                    </div>

                                    <h4 className="text-2xl font-display font-bold text-white mb-2">{model.name}</h4>
                                    <div className="text-xs font-mono text-white/50 uppercase tracking-widest mb-4">{model.type}</div>

                                    <p className="text-neutral-400 mb-8 flex-grow">
                                        {model.desc}
                                    </p>

                                    <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                                        {model.stats.map((stat, i) => (
                                            <div key={i}>
                                                <div className="text-sm font-bold text-white">{stat.split(' ')[0]}</div>
                                                <div className="text-[10px] text-neutral-500 uppercase tracking-wider">{stat.split(' ').slice(1).join(' ')}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                        <span className="text-xs font-mono text-white">API_ID: {model.name.toLowerCase().replace('-', '_')}_v2</span>
                                        <Terminal className="w-4 h-4 text-white" />
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ModelGarden;
