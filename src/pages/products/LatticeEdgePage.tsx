import React from 'react';
import FadeIn from '../../components/ui/FadeIn';

const LatticeEdgePage: React.FC = () => {
    return (
        <div className="pt-32 min-h-screen container mx-auto px-6">
            <FadeIn>
                <h1 className="text-6xl font-display font-bold text-white mb-6">Lattice Edge</h1>
                <p className="text-xl text-neutral-400 max-w-2xl mb-12">
                    Enterprise-grade compute nodes for on-premise deployment.
                    Bring the power of the Lattice network to your private data center.
                </p>
                <div className="p-8 border border-white/10 bg-white/5 rounded-lg">
                    <h3 className="text-2xl font-mono text-white mb-4">Hardware Specs</h3>
                    <ul className="space-y-2 text-neutral-400 font-mono text-sm">
                        <li>• Chipset: Lattice Tensor Core X4</li>
                        <li>• VRAM: 192GB HBM3e</li>
                        <li>• Connectivity: 400GbE</li>
                    </ul>
                </div>
            </FadeIn>
        </div>
    );
};

export default LatticeEdgePage;
