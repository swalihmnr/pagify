import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-primary-600/30 focus:ring-primary-500",
    secondary: "bg-white text-primary-900 border border-slate-200 hover:border-primary-200 hover:bg-primary-50 shadow-sm focus:ring-primary-500",
    outline: "bg-transparent text-primary-600 border-2 border-primary-600 hover:bg-primary-50 focus:ring-primary-500"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${sizes.md} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
