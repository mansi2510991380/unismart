export default function ProgressBar({
  value = 0,
  max = 100,
  variant = 'primary',
  label,
  showPercentage = true,
}) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div className="progress-wrap">
      {(label || showPercentage) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.8rem',
            marginBottom: '6px',
            color: 'var(--text-secondary)',
            fontWeight: 500,
          }}
        >
          <span>{label}</span>
          {showPercentage && <span>{pct}%</span>}
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`progress-fill progress-${variant}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
