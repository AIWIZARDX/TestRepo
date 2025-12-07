import React from 'react';
import Button from './ui/Button';
import FadeIn from './ui/FadeIn';
import LatticeGlobe from './ui/LatticeGlobe';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Deep Platform Background Overlay */}
      <div className="absolute inset-0 bg-[#020202]/80 z-0 pointer-events-none" />

      {/* Background Gradients - Industrial Version (Subtle & Dark) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white/5 blur-[150px] rounded-full pointer-events-none opacity-10 z-0" />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Text Content */}
        <div className="max-w-2xl">


          <FadeIn delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] mb-8 tracking-tighter text-white">
              SCALABLE
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-400 to-neutral-600">
                INTELLIGENCE
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-xl text-neutral-400 mb-10 max-w-lg leading-relaxed font-light tracking-wide">
              Deploy autonomous neural fabrics on the world's most advanced distributed compute infrastructure.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-5">
            <Button variant="primary" icon>
              Deploy Instance
            </Button>
            <Button variant="outline">
              Documentation
            </Button>
          </FadeIn>

          <FadeIn delay={0.6} className="mt-16 flex gap-12 border-t border-lattice-border pt-8">
            <div>
              <div className="text-3xl font-bold font-mono text-white mb-1">100<span className="text-neutral-500">P</span>+</div>
              <div className="text-xs text-neutral-500 uppercase tracking-widest font-semibold">Parameters</div>
            </div>
            <div>
              <div className="text-3xl font-bold font-mono text-white mb-1">0.05<span className="text-neutral-500">ms</span></div>
              <div className="text-xs text-neutral-500 uppercase tracking-widest font-semibold">Latency</div>
            </div>
            <div>
              <div className="text-3xl font-bold font-mono text-white mb-1">99.9<span className="text-neutral-500">%</span></div>
              <div className="text-xs text-neutral-500 uppercase tracking-widest font-semibold">Uptime</div>
            </div>
          </FadeIn>
        </div>

        {/* Visual Element (Lattice Globe) */}
        <FadeIn delay={0.5} direction="left" className="hidden lg:block relative h-[600px] flex items-center justify-center">
          <LatticeGlobe />
        </FadeIn>

      </div>
    </section>
  );
};

export default Hero;