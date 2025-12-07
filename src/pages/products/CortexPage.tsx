import React from 'react';
import FadeIn from '../../components/ui/FadeIn';

const CortexPage: React.FC = () => {
    return (
        <div className="pt-32 min-h-screen container mx-auto px-6">
            <FadeIn>
                <h1 className="text-6xl font-display font-bold text-white mb-6">Cortex-1</h1>
                <p className="text-xl text-neutral-400 max-w-2xl mb-12">
                    Our flagship reasoning engine. Designed for complex, multi-step problem solving
                    and autonomous code generation.
                </p>
                <div className="p-8 border border-white/10 bg-white/5 rounded-lg">
                    <h3 className="text-2xl font-mono text-white mb-4">Model Architecture</h3>
                    <ul className="space-y-2 text-neutral-400 font-mono text-sm">
                        <li>• Parameters: 1.2 Trillion</li>
                        <li>• Context Window: 10M Tokens</li>
                        <li>• Modality: Text, Image, Code, Audio</li>
                    </ul>
                </div>
            </FadeIn>
        </div>
    );
};

export default CortexPage;
