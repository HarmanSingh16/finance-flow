import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  icon,
  onClick,
  type = 'button',
  ...props
}) {
  const variantStyles = {
    primary: {
      background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      color: '#ffffff',
      border: 'none',
      boxShadow: '0 0 20px rgba(139, 92, 246, 0.25)',
    },
    secondary: {
      background: 'rgba(255, 255, 255, 0.06)',
      color: '#f1f5f9',
      border: '1px solid rgba(255, 255, 255, 0.10)',
      boxShadow: 'none',
    },
    danger: {
      background: 'linear-gradient(135deg, #f43f5e, #e11d48)',
      color: '#ffffff',
      border: 'none',
      boxShadow: '0 0 20px rgba(244, 63, 94, 0.25)',
    },
    success: {
      background: 'linear-gradient(135deg, #10b981, #059669)',
      color: '#ffffff',
      border: 'none',
      boxShadow: '0 0 20px rgba(16, 185, 129, 0.25)',
    },
    ghost: {
      background: 'transparent',
      color: '#94a3b8',
      border: 'none',
      boxShadow: 'none',
    },
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs rounded-lg',
    md: 'px-5 py-2.5 text-sm rounded-xl',
    lg: 'px-7 py-3.5 text-base rounded-xl',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        font-semibold transition-all duration-200
        cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${className}
      `}
      style={variantStyles[variant]}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : icon ? (
        <span className="text-lg">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  );
}
