import React from 'react';
import { Cpu, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#000000] border-t border-lattice-border pt-20 pb-10 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Cpu className="w-6 h-6 text-white" />
              <span className="font-display font-bold text-xl text-white tracking-tight">LATTICE MACHINES</span>
            </div>
            <p className="text-neutral-500 max-w-sm mb-6">
              Architecting the substrate for synthetic intelligence. We build the lattice upon which the future thinks.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-display">Platform</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-white transition-colors">Compute Engine</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Neural Fabric</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Edge Nodes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Enterprise Security</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-display">Company</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-white transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Research</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-lattice-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-600 font-mono">
            © 2024 LATTICE MACHINES INC. ALL SYSTEMS NOMINAL.
          </p>
          <div className="flex gap-6 text-xs text-neutral-600 font-mono">
            <a href="#" className="hover:text-white">PRIVACY_POLICY</a>
            <a href="#" className="hover:text-white">TERMS_OF_SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;