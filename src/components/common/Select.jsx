import { forwardRef } from 'react';

const Select = forwardRef(function Select(
  { label, error, id, options = [], placeholder, className = '', style = {}, ...props },
  ref
) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium" style={{ color: '#94a3b8' }}>
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={`form-input ${error ? 'form-input--error' : ''} ${className}`}
        style={{
          appearance: 'none',
          backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="%2394a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>')`,
          backgroundPosition: 'right 12px center',
          backgroundRepeat: 'no-repeat',
          paddingRight: '2.5rem',
          ...style,
        }}
        {...props}
      >
        {placeholder && (
          <option value="" style={{ background: '#252550', color: '#64748b' }}>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} style={{ background: '#252550', color: '#f1f5f9' }}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-xs mt-0.5" style={{ color: '#f43f5e' }}>{error}</p>
      )}
    </div>
  );
});

export default Select;
