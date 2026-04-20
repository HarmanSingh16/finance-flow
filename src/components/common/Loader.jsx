export function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg
        className={`animate-spin ${sizes[size]} text-accent-violet`}
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>
  );
}

export function SkeletonLine({ width = 'w-full', height = 'h-4', className = '' }) {
  return <div className={`skeleton ${width} ${height} ${className}`} />;
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`glass-card p-5 space-y-3 ${className}`} style={{ pointerEvents: 'none' }}>
      <div className="flex items-center gap-3">
        <div className="skeleton w-10 h-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <SkeletonLine width="w-2/3" />
          <SkeletonLine width="w-1/3" height="h-3" />
        </div>
      </div>
      <SkeletonLine width="w-1/2" />
    </div>
  );
}

export function SkeletonChart({ className = '' }) {
  return (
    <div className={`glass-card p-6 ${className}`} style={{ pointerEvents: 'none' }}>
      <SkeletonLine width="w-1/3" height="h-5" className="mb-4" />
      <div className="skeleton w-full h-48 rounded-xl" />
    </div>
  );
}

export default function Loader({ type = 'spinner', ...props }) {
  switch (type) {
    case 'card':
      return <SkeletonCard {...props} />;
    case 'chart':
      return <SkeletonChart {...props} />;
    case 'line':
      return <SkeletonLine {...props} />;
    default:
      return <Spinner {...props} />;
  }
}
