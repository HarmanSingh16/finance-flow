import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export default function PageWrapper({ title, subtitle, children, action, className = '' }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`flex-1 p-4 sm:p-6 lg:p-8 w-full ${className}`}
      style={{ maxWidth: '1400px', margin: '0 auto' }}
    >
      {(title || action) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            {title && (
              <h1 className="text-2xl sm:text-3xl font-display font-bold" style={{ color: '#f1f5f9' }}>
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>{subtitle}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </motion.div>
  );
}
