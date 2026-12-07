import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const ROUTE_TITLES = {
  '/dashboard': 'Dashboard',
  '/profile': 'Student Profile',
  '/timetable': 'Weekly Timetable',
  '/attendance': 'Attendance Calculator',
  '/academics': 'Academic Progress',
  '/planner': 'Study Planner',
  '/ai-doubt-solver': 'AI Doubt Solver',
  '/productivity': 'Productivity Tools',
  '/settings': 'Portal Settings',
};

export default function PortalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const pageTitle = ROUTE_TITLES[pathname] || 'UniSmart Portal';

  return (
    <div className="portal-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="portal-main">
        <Navbar
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          pageTitle={pageTitle}
        />
        <main className="portal-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
