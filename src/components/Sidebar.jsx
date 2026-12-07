import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  CalendarDays,
  CheckSquare,
  BarChart3,
  ListTodo,
  Bot,
  Timer,
  Settings,
  GraduationCap,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/attendance', label: 'Attendance', icon: CheckSquare },
  { to: '/timetable', label: 'Timetable', icon: CalendarDays },
  { to: '/academics', label: 'Academic Progress', icon: BarChart3 },
  { to: '/planner', label: 'Study Planner', icon: ListTodo },
  { to: '/ai-doubt-solver', label: 'AI Doubt Solver', icon: Bot },
  { to: '/productivity', label: 'Productivity Tools', icon: Timer },
  { to: '/profile', label: 'Student Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const { profile } = useAuth();
  const initials = (profile?.name || 'U')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`portal-sidebar ${isOpen ? 'open' : ''}`} aria-label="Sidebar Navigation">
        <div className="sidebar-header">
          <NavLink to="/dashboard" className="brand-logo" onClick={onClose}>
            <span className="brand-mark" aria-hidden="true">
              <GraduationCap size={20} />
            </span>
            <span>UniSmart</span>
          </NavLink>
          <button
            type="button"
            className="icon-btn mobile-only-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Campus Portal</span>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-chip">
            <div className="avatar-circle">
              {profile?.avatar ? (
                <img src={profile.avatar} alt={profile.name} />
              ) : (
                initials
              )}
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {profile?.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {profile?.rollNumber} · {profile?.section}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
