import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, id, type = 'text', className = '', icon, ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium" style={{ color: '#94a3b8' }}>
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg" style={{ color: '#64748b' }}>
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={`form-input ${icon ? '!pl-10' : ''} ${error ? 'form-input--error' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs mt-0.5" style={{ color: '#f43f5e' }}>{error}</p>
      )}
    </div>
  );
});

export default Input;
