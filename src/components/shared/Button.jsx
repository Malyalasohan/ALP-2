import { Loader2 } from 'lucide-react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  loading = false,
  className = '', 
  type = 'button' 
}) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-white hover:brightness-110 hover:scale-105',
    secondary: 'bg-transparent border border-primary text-primary hover:bg-primary/10',
    teal: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:brightness-110 hover:scale-105',
    outline: 'bg-transparent border border-gray-600 text-gray-300 hover:border-gray-400 hover:text-white',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
};

export default Button;
