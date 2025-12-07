import React from 'react';
import Hero from '../components/Hero';
import Technology from '../components/Technology';
import ModelGarden from '../components/ModelGarden';
import Infrastructure from '../components/Infrastructure';
import IntelligenceEngine from '../components/IntelligenceEngine';
import Research from '../components/Research';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Technology />
      <ModelGarden />
      <Infrastructure />
      <IntelligenceEngine />
      <Research />

      {/* Enterprise CTA Section */}
      <section className="py-24 relative overflow-hidden bg-[#020202]/90">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 tracking-tight">
            Ready to <span className="text-white">Scale?</span>
          </h2>
          <p className="text-neutral-400 mb-10 max-w-2xl mx-auto text-lg">
            Join the lattice. Deploy your first autonomous agent cluster in seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-neutral-200 text-black font-bold rounded-sm hover:bg-white transition-all transform hover:scale-105">
              START_FREE_TRIAL
            </button>
            <button className="px-8 py-4 border border-neutral-700 text-neutral-400 font-bold rounded-sm hover:text-white hover:border-white transition-all">
              CONTACT_SALES
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
