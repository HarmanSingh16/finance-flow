import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hoverable = true,
  glowColor,
  padding = 'p-5',
  onClick,
  ...props
}) {
  const glowStyles = glowColor
    ? { boxShadow: `0 0 30px ${glowColor}15` }
    : {};

  return (
    <motion.div
      whileHover={hoverable ? { y: -2 } : {}}
      className={`
        glass-card ${padding}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={glowStyles}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}
