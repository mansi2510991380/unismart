export default function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  accent = 'primary',
  delayClass = '',
}) {
  const accentMap = {
    primary: { bg: 'var(--color-primary-soft)', color: 'var(--color-primary)' },
    success: { bg: 'var(--color-success-soft)', color: 'var(--color-success)' },
    warning: { bg: 'var(--color-warning-soft)', color: 'var(--color-warning)' },
    danger: { bg: 'var(--color-danger-soft)', color: 'var(--color-danger)' },
  };
  const colors = accentMap[accent] || accentMap.primary;

  return (
    <article className={`card card-interactive animate-fade-up ${delayClass}`}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div>
          <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            {title}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 800,
              marginTop: '6px',
              color: 'var(--text-primary)',
            }}
          >
            {value}
          </div>
          {subtitle && (
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {subtitle}
            </div>
          )}
        </div>
        {icon && (
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: colors.bg,
              color: colors.color,
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            {icon}
          </div>
        )}
      </div>
    </article>
  );
}
