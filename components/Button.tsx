import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'option';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyle = "border-2 px-6 py-3 transition-all duration-200 font-bold tracking-wider text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-[#003B70] disabled:opacity-50 disabled:cursor-not-allowed rounded-sm uppercase shadow-sm";
  
  const variants = {
    primary: "bg-yellow-400 text-blue-900 border-yellow-400 hover:bg-white hover:border-white hover:text-blue-900 hover:shadow-yellow-400/50 hover:shadow-lg",
    secondary: "bg-transparent text-white border-white hover:bg-white hover:text-blue-900",
    option: "bg-blue-900/50 text-white border-blue-500 hover:border-yellow-400 hover:bg-blue-800 text-left relative",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;