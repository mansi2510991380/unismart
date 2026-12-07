import { useState } from 'react';
import { Menu, Bell, LogOut } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isAttendanceSafe, calculateAttendancePercentage } from '../utils/calculations';
import Modal from './Modal';

export default function Navbar({ onToggleSidebar, pageTitle }) {
  const { logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);

  const attendance = useSelector((state) => state.attendance.subjects);
  const tasks = useSelector((state) => state.planner.tasks);

  const lowAttendanceAlerts = attendance
    .filter((s) => !isAttendanceSafe(s.attended, s.total))
    .map((s) => ({
      id: s.id,
      type: 'warning',
      text: `${s.subject} attendance is ${calculateAttendancePercentage(s.attended, s.total)}% (below 75%).`,
    }));

  const pendingTaskAlerts = tasks
    .filter((t) => !t.completed)
    .slice(0, 3)
    .map((t) => ({
      id: t.id,
      type: 'info',
      text: `Upcoming: ${t.title} (Due ${t.deadline})`,
    }));

  const allAlerts = [...lowAttendanceAlerts, ...pendingTaskAlerts];

  const handleLogout = () => {
    logout();
    showToast('Signed out of UniSmart.', 'info');
    navigate('/login');
  };

  return (
    <>
      <header className="portal-topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="icon-btn mobile-only-btn"
            onClick={onToggleSidebar}
            aria-label="Open navigation sidebar"
          >
            <Menu size={20} />
          </button>
          <h1 className="topbar-title">{pageTitle}</h1>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setNotifOpen(true)}
            aria-label="View notifications"
          >
            <Bell size={18} />
            {allAlerts.length > 0 && (
              <span className="notif-badge">{allAlerts.length}</span>
            )}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
            onClick={handleLogout}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <Modal
        isOpen={notifOpen}
        onClose={() => setNotifOpen(false)}
        title="Campus Notifications & Alerts"
      >
        {allAlerts.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            All caught up! No attendance warnings or pending reminders.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {allAlerts.map((alert) => (
              <div
                key={alert.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor:
                    alert.type === 'warning'
                      ? 'var(--color-danger-soft)'
                      : 'var(--color-primary-soft)',
                  color:
                    alert.type === 'warning'
                      ? 'var(--color-danger)'
                      : 'var(--color-primary)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}
              >
                {alert.text}
              </div>
            ))}
          </div>
        )}
      </Modal>
    </>
  );
}
