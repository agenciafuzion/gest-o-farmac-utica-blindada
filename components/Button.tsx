import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'glow';
  fullWidth?: boolean;
  withIcon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  withIcon = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "py-3 px-8 rounded-full font-poppins font-medium transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 text-base tracking-wide";
  
  const variants = {
    primary: "bg-brand-red text-white hover:bg-red-700 shadow-[0_0_15px_rgba(187,47,46,0.3)] hover:shadow-[0_0_25px_rgba(187,47,46,0.5)] border border-transparent",
    secondary: "bg-white text-brand-dark hover:bg-gray-200 border border-transparent shadow-lg",
    outline: "bg-transparent text-white border border-white/20 hover:bg-white/10 hover:border-white/40",
    glow: "bg-gradient-to-r from-brand-red to-brand-darkRed text-white shadow-[0_0_20px_rgba(187,47,46,0.4)] hover:shadow-[0_0_30px_rgba(187,47,46,0.6)] border border-brand-red/50"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {withIcon && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
      </span>
    </button>
  );
};

export default Button;