import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, ChevronDown, Box, Layers, Network, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProductsHovered, setIsProductsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      name: 'Neural Fabric',
      href: '/products/neural-fabric',
      desc: 'Decentralized Inference Network',
      icon: Network
    },
    {
      name: 'Cortex-1',
      href: '/products/cortex-1',
      desc: 'Reasoning & Logic Engine',
      icon: Box
    },
    {
      name: 'Lattice Edge',
      href: '/products/lattice-edge',
      desc: 'Enterprise Compute Nodes',
      icon: Layers
    },
    {
      name: 'Swarm OS',
      href: '/products/swarm-os',
      desc: 'Agent Orchestration Kernel',
      icon: Zap
    },
  ];

  const navLinks = [
    { name: 'Technology', href: '/technology' },
    { name: 'Platform', href: '/platform' },
    { name: 'Research', href: '/research' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isProductsHovered ? 'bg-[#020202]/90 backdrop-blur-xl border-b border-lattice-border' : 'py-6 bg-transparent'
        }`}
      onMouseLeave={() => setIsProductsHovered(false)}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative z-50 h-16">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center bg-lattice-accent/10 border border-lattice-accent rounded-sm group-hover:bg-lattice-accent group-hover:text-black transition-colors text-lattice-accent">
            <Cpu className="w-5 h-5" />
          </div>
          <span className="font-mono font-bold text-2xl tracking-widest text-white">
            LATTICE <span className="text-lattice-accent">MACHINES</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 h-full">

          {/* Products Dropdown Trigger */}
          <div
            className="h-full flex items-center"
            onMouseEnter={() => setIsProductsHovered(true)}
          >
            <button
              className={`flex items-center gap-1 text-sm font-mono uppercase tracking-wider transition-colors ${isProductsHovered ? 'text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Products <ChevronDown className={`w-3 h-3 transition-transform ${isProductsHovered ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-mono text-slate-400 hover:text-white transition-colors uppercase tracking-wider relative group"
            >
              <span className="relative z-10">{link.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-lattice-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}

          <Link to="/access-gateway" className="px-5 py-2 text-xs font-bold bg-white text-black font-mono hover:bg-lattice-accent transition-colors">
            ACCESS_GATEWAY
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Products Mega Menu Panel */}
      <AnimatePresence>
        {isProductsHovered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#050505]/95 backdrop-blur-xl border-b border-lattice-border shadow-2xl overflow-hidden"
            onMouseEnter={() => setIsProductsHovered(true)}
            onMouseLeave={() => setIsProductsHovered(false)}
          >
            <div className="container mx-auto px-6 py-12">
              <div className="grid grid-cols-4 gap-8">
                {products.map((product) => (
                  <Link
                    key={product.name}
                    to={product.href}
                    className="group p-4 border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all rounded-sm"
                    onClick={() => setIsProductsHovered(false)}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-white/5 rounded-sm text-lattice-accent group-hover:text-white transition-colors">
                        <product.icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-display font-bold text-white group-hover:text-lattice-accent transition-colors">
                        {product.name}
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-500 font-mono leading-relaxed group-hover:text-neutral-400 transition-colors">
                      {product.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-lattice-bg border-b border-lattice-border overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-2">Products</div>
              {products.map((product) => (
                <Link
                  key={product.name}
                  to={product.href}
                  className="pl-4 text-white font-display hover:text-lattice-accent"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {product.name}
                </Link>
              ))}

              <div className="h-[1px] bg-lattice-border my-2"></div>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-lg font-display text-slate-300 hover:text-lattice-accent"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-[1px] bg-lattice-border my-2"></div>
              <Link to="/access-gateway" className="w-full py-3 text-sm font-bold bg-lattice-accent text-black font-mono text-center block">
                ACCESS GATEWAY
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;