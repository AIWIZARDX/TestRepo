import React from 'react';
import FadeIn from '../../components/ui/FadeIn';

const NeuralFabricPage: React.FC = () => {
    return (
        <div className="pt-32 min-h-screen container mx-auto px-6">
            <FadeIn>
                <h1 className="text-6xl font-display font-bold text-white mb-6">Neural Fabric</h1>
                <p className="text-xl text-neutral-400 max-w-2xl mb-12">
                    The world's first decentralized inference network.
                    Seamlessly distribute compute loads across thousands of secure edge nodes.
                </p>
                <div className="p-8 border border-white/10 bg-white/5 rounded-lg">
                    <h3 className="text-2xl font-mono text-white mb-4">Technical Specs</h3>
                    <ul className="space-y-2 text-neutral-400 font-mono text-sm">
                        <li>• Latency: &lt;15ms Global</li>
                        <li>• Throughput: 120k Tokens/sec</li>
                        <li>• Encryption: Homomorphic</li>
                    </ul>
                </div>
            </FadeIn>
        </div>
    );
};

export default NeuralFabricPage;
