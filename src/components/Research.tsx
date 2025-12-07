import React from 'react';
import { ArrowRight, FlaskConical } from 'lucide-react';
import FadeIn from './ui/FadeIn';

const papers = [
    {
        title: "The Post-Human Compute Graph",
        date: "OCT 2024",
        tag: "MANIFESTO",
        desc: "Why the future of intelligence requires a fundamental rethinking of von Neumann architecture."
    },
    {
        title: "Self-Assembling Neural Fabrics",
        date: "NOV 2024",
        tag: "TECHNICAL REPORT",
        desc: "Algorithms for decentralized model weight distribution across heterogeneous edge nodes."
    },
    {
        title: "Entropy & Intelligence",
        date: "DEC 2024",
        tag: "PHILOSOPHY",
        desc: "Exploring the thermodynamic limits of synthetic cognition in closed systems."
    }
];

const Research: React.FC = () => {
    return (
        <section className="py-32 relative overflow-hidden border-t border-white/5">
            {/* Deep Background */}
            <div className="absolute inset-0 bg-[#020202] z-0 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <FadeIn>
                        <div className="flex items-center gap-3 mb-4">
                            <FlaskConical className="w-5 h-5 text-white" />
                            <h2 className="text-sm font-mono text-white/60 tracking-widest uppercase">Lattice Labs</h2>
                        </div>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
                            Research & <span className="text-white border-b border-white/20 pb-1">Insights</span>
                        </h3>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <button className="group flex items-center gap-2 text-white font-mono text-sm uppercase tracking-widest hover:text-neutral-300 transition-colors mt-8 md:mt-0">
                            View All Publications <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </FadeIn>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {papers.map((paper, index) => (
                        <FadeIn key={index} delay={index * 0.1}>
                            <a href="#" className="group block h-full bg-[#050505] border border-white/10 p-8 hover:border-white/30 transition-all duration-300">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="text-xs font-mono text-neutral-500">{paper.date}</div>
                                    <div className="px-2 py-1 border border-white/10 text-[10px] font-mono text-white uppercase tracking-wider bg-white/5">
                                        {paper.tag}
                                    </div>
                                </div>

                                <h4 className="text-xl font-display font-bold text-white mb-4 group-hover:underline decoration-white/30 underline-offset-4">
                                    {paper.title}
                                </h4>

                                <p className="text-neutral-400 text-sm leading-relaxed mb-8">
                                    {paper.desc}
                                </p>

                                <div className="flex items-center gap-2 text-white text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                    Read Paper <ArrowRight className="w-3 h-3" />
                                </div>
                            </a>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Research;
