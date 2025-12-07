import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', icon = false, className = '', ...props }) => {
  const baseStyles = "relative group px-6 py-3 font-mono text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden";
  
  const variants = {
    primary: "bg-lattice-accent text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]",
    secondary: "bg-lattice-card border border-lattice-border text-white hover:border-lattice-accent hover:text-lattice-accent",
    outline: "bg-transparent border border-lattice-accent text-lattice-accent hover:bg-lattice-accent/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
      </span>
      {/* Glitch effect overlay could go here */}
    </button>
  );
};

export default Button;