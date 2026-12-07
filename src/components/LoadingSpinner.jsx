export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        padding: '40px 16px',
        color: 'var(--text-secondary)',
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '3px solid var(--color-primary-soft)',
          borderTopColor: 'var(--color-primary)',
          animation: 'spinLoader 0.75s linear infinite',
        }}
      />
      <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{label}</span>
      <style>{`@keyframes spinLoader { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
