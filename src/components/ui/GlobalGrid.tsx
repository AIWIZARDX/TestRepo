import React from 'react';
import { motion } from 'framer-motion';

const GlobalGrid: React.FC = () => {
    return (
        <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
            {/* Grid Plane */}
            <div className="absolute inset-0 transform rotate-x-60 scale-150 opacity-20">
                <div className="w-full h-full border-t border-l border-white/10 grid grid-cols-6 grid-rows-6">
                    {[...Array(36)].map((_, i) => (
                        <div key={i} className="border-r border-b border-white/10 relative">
                            {/* Random active nodes */}
                            {Math.random() > 0.8 && (
                                <div className="absolute top-0 left-0 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white] animate-pulse" />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Data Packets */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_15px_white]"
                    initial={{ x: -200, y: (Math.random() - 0.5) * 200, opacity: 0 }}
                    animate={{
                        x: 200,
                        y: (Math.random() - 0.5) * 200,
                        opacity: [0, 1, 0],
                        scale: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 2,
                    }}
                />
            ))}

            {/* Central Command Node */}
            <div className="relative z-10">
                <div className="w-32 h-32 rounded-full border border-white/20 bg-black/80 backdrop-blur-xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                    <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                        <div className="w-2 h-2 bg-white rounded-full absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_0_10px_white]" />
                    </div>
                    <div className="absolute inset-0 rounded-full border border-white/5 animate-[spin_15s_linear_infinite_reverse]" />

                    <div className="text-xs font-mono text-white tracking-widest animate-pulse">
                        LATTICE
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlobalGrid;
