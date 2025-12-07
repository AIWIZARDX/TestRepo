import React, { useState, useEffect } from 'react';
import { Globe, Server, Wifi } from 'lucide-react';
import FadeIn from './ui/FadeIn';

const regions = [
    { code: "US-EAST-1", city: "N. Virginia", latency: "12ms", status: "Operational", x: 25, y: 35 },
    { code: "EU-WEST-3", city: "Paris", latency: "24ms", status: "Operational", x: 48, y: 30 },
    { code: "AP-NORTHEAST-1", city: "Tokyo", latency: "89ms", status: "Operational", x: 85, y: 35 },
    { code: "SA-EAST-1", city: "São Paulo", latency: "110ms", status: "Rerouting", x: 30, y: 70 },
];

const DataStream: React.FC = () => {
    const [stream, setStream] = useState<string[]>([]);

    useEffect(() => {
        const chars = "01";
        const interval = setInterval(() => {
            const line = Array(40).fill(0).map(() => chars[Math.floor(Math.random() * chars.length)]).join("");
            setStream(prev => [line, ...prev].slice(0, 20));
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden font-mono text-[10px] leading-none text-green-500 select-none">
            {stream.map((line, i) => (
                <div key={i} className="whitespace-nowrap">{line}</div>
            ))}
        </div>
    );
};

const Infrastructure: React.FC = () => {
    return (
        <section className="py-32 relative overflow-hidden border-t border-white/5">
            {/* Deep Background */}
            <div className="absolute inset-0 bg-[#020202] z-0 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Text Content */}
                    <div>
                        <FadeIn>
                            <h2 className="text-sm font-mono text-white/60 tracking-widest uppercase mb-3">Global Substrate</h2>
                            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                                Planetary <span className="text-white border-b border-white/20 pb-1">Intelligence Grid</span>
                            </h3>
                            <p className="text-neutral-400 mb-8 leading-relaxed">
                                Our distributed edge network brings inference closer to the source of data.
                                Bypass the public internet with our private fiber backbone, ensuring
                                sovereign data residency and ultra-low latency for real-time agents.
                            </p>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <div className="grid grid-cols-2 gap-6 mb-10">
                                <div className="p-4 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                                    <Server className="w-6 h-6 text-white mb-2 group-hover:animate-bounce" />
                                    <div className="text-2xl font-bold text-white font-mono">42</div>
                                    <div className="text-xs text-neutral-500 uppercase tracking-widest">Edge Zones</div>
                                </div>
                                <div className="p-4 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                                    <Wifi className="w-6 h-6 text-white mb-2 group-hover:animate-pulse" />
                                    <div className="text-2xl font-bold text-white font-mono">12Tbps</div>
                                    <div className="text-xs text-neutral-500 uppercase tracking-widest">Backbone Capacity</div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right: Data Visualization */}
                    <FadeIn delay={0.3}>
                        <div className="bg-[#050505] border border-white/10 p-8 relative overflow-hidden min-h-[400px]">
                            {/* Data Stream Background */}
                            <DataStream />

                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                                    <div className="flex items-center gap-3">
                                        <Globe className="w-5 h-5 text-white animate-pulse" />
                                        <span className="text-sm font-mono text-white tracking-widest uppercase">Network Status</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                        <span className="text-xs font-mono text-green-500">NOMINAL</span>
                                    </div>
                                </div>

                                {/* Map Visualization */}
                                <div className="relative h-48 w-full border border-white/5 bg-white/5 mb-6 overflow-hidden">
                                    {/* Abstract Map Dots */}
                                    {regions.map((region, i) => (
                                        <div
                                            key={i}
                                            className="absolute w-2 h-2 bg-white rounded-full"
                                            style={{ left: `${region.x}%`, top: `${region.y}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-75"></div>
                                        </div>
                                    ))}
                                    {/* Connecting Lines */}
                                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                                        <line x1="25%" y1="35%" x2="48%" y2="30%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                                        <line x1="48%" y1="30%" x2="85%" y2="35%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                                        <line x1="25%" y1="35%" x2="30%" y2="70%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                                    </svg>
                                </div>

                                <div className="space-y-4 font-mono text-sm">
                                    <div className="grid grid-cols-4 text-xs text-neutral-500 uppercase tracking-widest mb-2">
                                        <div>Region</div>
                                        <div>City</div>
                                        <div>Latency</div>
                                        <div className="text-right">Status</div>
                                    </div>

                                    {regions.map((region, i) => (
                                        <div key={i} className="grid grid-cols-4 items-center py-3 border-b border-white/5 hover:bg-white/5 transition-colors cursor-default group">
                                            <div className="text-white font-bold">{region.code}</div>
                                            <div className="text-neutral-400">{region.city}</div>
                                            <div className="text-neutral-400 group-hover:text-white">{region.latency}</div>
                                            <div className={`text-right ${region.status === 'Operational' ? 'text-green-500' : 'text-yellow-500'}`}>
                                                {region.status}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                </div>
            </div>
        </section>
    );
};

export default Infrastructure;
