export default function FormInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  required = false,
  ...rest
}) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="form-label">
          {label} {required && <span style={{ color: 'var(--color-danger)' }}>*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`form-control ${error ? 'error' : ''}`}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && (
        <span className="form-error-text" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
