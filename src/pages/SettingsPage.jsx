import { RotateCcw, ShieldAlert } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { resetAttendance } from '../redux/attendanceSlice';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function SettingsPage() {
  useDocumentTitle('Settings');
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const handleResetDemo = () => {
    dispatch(resetAttendance());
    showToast('Attendance data reset to default semester values.', 'info');
  };

  const handleClearAllStorage = () => {
    window.localStorage.clear();
    showToast('All LocalStorage data cleared. Reloading...', 'warning');
    setTimeout(() => window.location.reload(), 900);
  };

  return (
    <div style={{ maxWidth: '720px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section className="card animate-fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <ShieldAlert size={20} color="var(--color-primary)" />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Demo Authentication Notice</h2>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          UniSmart uses browser <code>LocalStorage</code> to persist student profile, attendance,
          tasks, and session state for academic demonstration. In production, authentication and
          persistence should be backed by HTTPS APIs, JWT/session cookies, and a database.
        </p>
      </section>

      <section className="card animate-fade-up delay-100">
        <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>
          Data Management
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Reset attendance records or clear all locally stored portal data.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <button type="button" className="btn btn-secondary" onClick={handleResetDemo}>
            <RotateCcw size={16} /> Reset Attendance Defaults
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ color: 'var(--color-danger)', borderColor: 'var(--color-danger)' }}
            onClick={handleClearAllStorage}
          >
            Clear All LocalStorage Data
          </button>
        </div>
      </section>
    </div>
  );
}
