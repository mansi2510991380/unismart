import { Plus, Minus, Edit3 } from 'lucide-react';
import ProgressBar from './ProgressBar';
import {
  calculateAttendancePercentage,
  calculateClassesNeededFor75,
  calculateSafeMarginClasses,
  isAttendanceSafe,
} from '../utils/calculations';

export default function AttendanceCard({
  item,
  onMarkPresent,
  onMarkAbsent,
  onEdit,
}) {
  const pct = calculateAttendancePercentage(item.attended, item.total);
  const safe = isAttendanceSafe(item.attended, item.total);
  const needed = calculateClassesNeededFor75(item.attended, item.total);
  const margin = calculateSafeMarginClasses(item.attended, item.total);

  return (
    <article className="card card-interactive animate-fade-up">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
          marginBottom: '12px',
        }}
      >
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '6px' }}>
            {item.code}
          </span>
          <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{item.subject}</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {item.faculty}
          </p>
        </div>
        <span className={`badge ${safe ? 'badge-success' : 'badge-danger'}`}>
          {safe ? 'Safe (≥75%)' : 'Below 75%'}
        </span>
      </div>

      <ProgressBar
        value={item.attended}
        max={item.total}
        variant={safe ? 'success' : 'danger'}
        label={`${item.attended} / ${item.total} classes attended`}
      />

      <p
        style={{
          fontSize: '0.82rem',
          marginTop: '10px',
          color: safe ? 'var(--color-success)' : 'var(--color-danger)',
          fontWeight: 500,
        }}
      >
        {safe
          ? margin > 0
            ? `You can miss ${margin} next ${margin === 1 ? 'class' : 'classes'} and stay ≥ 75%.`
            : 'Right on the 75% boundary — attend the next class.'
          : `Attend ${needed} consecutive ${needed === 1 ? 'class' : 'classes'} to reach 75% (${pct}%).`}
      </p>

      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginTop: '14px',
          paddingTop: '12px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <button
          type="button"
          className="btn btn-secondary"
          style={{ flex: 1, padding: '8px 10px', fontSize: '0.82rem' }}
          onClick={() => onMarkPresent(item.id)}
        >
          <Plus size={15} /> Present
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ flex: 1, padding: '8px 10px', fontSize: '0.82rem' }}
          onClick={() => onMarkAbsent(item.id)}
        >
          <Minus size={15} /> Absent
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label={`Edit ${item.subject}`}
          onClick={() => onEdit(item)}
        >
          <Edit3 size={15} />
        </button>
      </div>
    </article>
  );
}
