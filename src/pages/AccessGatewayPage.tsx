import React from 'react';
import FadeIn from '../components/ui/FadeIn';
import { Shield, Lock, ArrowRight } from 'lucide-react';

const AccessGatewayPage: React.FC = () => {
    return (
        <div className="pt-32 min-h-screen container mx-auto px-6 pb-24">
            <div className="max-w-4xl mx-auto">
                <FadeIn>
                    <div className="flex items-center gap-3 mb-6">
                        <Shield className="w-6 h-6 text-lattice-accent" />
                        <span className="font-mono text-sm text-lattice-accent uppercase tracking-widest">Secure Gateway</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                        Request Platform <span className="text-neutral-500">Access</span>
                    </h1>
                    <p className="text-xl text-neutral-400 mb-12 max-w-2xl">
                        Lattice Machines is currently in closed beta for enterprise partners.
                        Submit your organization's details to request an invitation to the decentralized compute network.
                    </p>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <div className="bg-[#050505] border border-white/10 p-8 md:p-12 rounded-sm relative overflow-hidden">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[100px] rounded-full pointer-events-none opacity-20" />

                        <form className="relative z-10 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-lattice-accent focus:outline-none transition-colors rounded-sm"
                                        placeholder="JOHN DOE"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Work Email</label>
                                    <input
                                        type="email"
                                        className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-lattice-accent focus:outline-none transition-colors rounded-sm"
                                        placeholder="JOHN@COMPANY.COM"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Company / Organization</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-lattice-accent focus:outline-none transition-colors rounded-sm"
                                        placeholder="ACME CORP"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Role</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-lattice-accent focus:outline-none transition-colors rounded-sm"
                                        placeholder="CTO / LEAD ENGINEER"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Primary Use Case</label>
                                <select className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-lattice-accent focus:outline-none transition-colors rounded-sm appearance-none">
                                    <option>Large Scale Inference</option>
                                    <option>Model Training / Fine-tuning</option>
                                    <option>Edge Node Deployment</option>
                                    <option>Agent Swarm Orchestration</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Project Details</label>
                                <textarea
                                    rows={4}
                                    className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-lattice-accent focus:outline-none transition-colors rounded-sm"
                                    placeholder="BRIEFLY DESCRIBE YOUR COMPUTE REQUIREMENTS..."
                                />
                            </div>

                            <div className="pt-4 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
                                    <Lock className="w-3 h-3" />
                                    <span>End-to-End Encrypted Submission</span>
                                </div>
                                <button
                                    type="button"
                                    className="px-8 py-4 bg-white text-black font-bold font-mono hover:bg-lattice-accent transition-colors flex items-center gap-2 group"
                                >
                                    SUBMIT REQUEST <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </form>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
};

export default AccessGatewayPage;
