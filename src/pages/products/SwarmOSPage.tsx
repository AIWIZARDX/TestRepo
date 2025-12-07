import React from 'react';
import FadeIn from '../../components/ui/FadeIn';

const SwarmOSPage: React.FC = () => {
    return (
        <div className="pt-32 min-h-screen container mx-auto px-6">
            <FadeIn>
                <h1 className="text-6xl font-display font-bold text-white mb-6">Swarm OS</h1>
                <p className="text-xl text-neutral-400 max-w-2xl mb-12">
                    The operating system for autonomous agents. Orchestrate, monitor, and scale
                    your synthetic workforce from a single pane of glass.
                </p>
                <div className="p-8 border border-white/10 bg-white/5 rounded-lg">
                    <h3 className="text-2xl font-mono text-white mb-4">Capabilities</h3>
                    <ul className="space-y-2 text-neutral-400 font-mono text-sm">
                        <li>• Agent Coordination: Unlimited</li>
                        <li>• Self-Healing: Active</li>
                        <li>• Security: Zero-Trust Kernel</li>
                    </ul>
                </div>
            </FadeIn>
        </div>
    );
};

export default SwarmOSPage;
