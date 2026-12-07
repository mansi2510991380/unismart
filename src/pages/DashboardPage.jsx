import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  CheckCircle2,
  Award,
  Clock,
  ListTodo,
  ArrowRight,
  Sparkles,
  Megaphone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchCampusAnnouncements } from '../services/api';
import { DEFAULT_TIMETABLE } from '../utils/defaultData';
import {
  calculateAttendancePercentage,
  calculateSGPA,
  calculateCGPA,
} from '../utils/calculations';
import DashboardCard from '../components/DashboardCard';
import ProgressBar from '../components/ProgressBar';
import LoadingSpinner from '../components/LoadingSpinner';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TODAY_NAME = DAYS[new Date().getDay()] === 'Sunday' ? 'Monday' : DAYS[new Date().getDay()];

export default function DashboardPage() {
  useDocumentTitle('Dashboard');
  const { profile } = useAuth();
  const attendanceSubjects = useSelector((state) => state.attendance.subjects);
  const tasks = useSelector((state) => state.planner.tasks);
  const { subjects: academicSubjects, semesters } = useSelector((state) => state.academics);

  const [announcements, setAnnouncements] = useState([]);
  const [loadingFeed, setLoadingFeed] = useState(true);

  useEffect(() => {
    let active = true;
    fetchCampusAnnouncements().then((data) => {
      if (active) {
        setAnnouncements(data);
        setLoadingFeed(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const overallAttendance = useMemo(() => {
    const totals = attendanceSubjects.reduce(
      (acc, cur) => ({
        attended: acc.attended + cur.attended,
        total: acc.total + cur.total,
      }),
      { attended: 0, total: 0 }
    );
    return calculateAttendancePercentage(totals.attended, totals.total);
  }, [attendanceSubjects]);

  const currentSGPA = useMemo(() => calculateSGPA(academicSubjects), [academicSubjects]);
  const cgpa = useMemo(() => {
    const updated = semesters.map((s, idx) =>
      idx === semesters.length - 1 ? { ...s, sgpa: currentSGPA } : s
    );
    return calculateCGPA(updated);
  }, [semesters, currentSGPA]);

  const pendingTasks = useMemo(() => tasks.filter((t) => !t.completed), [tasks]);
  const todayClasses = DEFAULT_TIMETABLE[TODAY_NAME] || [];

  return (
    <div>
      {/* Welcome Banner */}
      <section className="page-header animate-fade-up">
        <div>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 800 }}>
            Welcome back, {profile.name.split(' ')[0]}
          </h2>
          <p className="page-subtitle">
            {profile.course} · {profile.semester} ({profile.section}) · Roll {profile.rollNumber}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link to="/attendance" className="btn btn-secondary">
            Update Attendance
          </Link>
          <Link to="/ai-doubt-solver" className="btn btn-primary">
            <Sparkles size={16} /> Ask AI Doubt Solver
          </Link>
        </div>
      </section>

      {/* Top KPI Summary Cards */}
      <section className="stats-grid">
        <DashboardCard
          title="Overall Attendance"
          value={`${overallAttendance}%`}
          subtitle={overallAttendance >= 75 ? 'Safe above 75% threshold' : 'Action needed'}
          accent={overallAttendance >= 75 ? 'success' : 'danger'}
          icon={<CheckCircle2 size={22} />}
          delayClass="delay-100"
        />
        <DashboardCard
          title="Estimated CGPA"
          value={cgpa.toFixed(2)}
          subtitle={`Current Sem SGPA: ${currentSGPA.toFixed(2)}`}
          accent="primary"
          icon={<Award size={22} />}
          delayClass="delay-200"
        />
        <DashboardCard
          title={`Classes Today (${TODAY_NAME})`}
          value={todayClasses.length}
          subtitle={todayClasses[0] ? `Next: ${todayClasses[0].subject}` : 'No lectures'}
          accent="primary"
          icon={<Clock size={22} />}
          delayClass="delay-300"
        />
        <DashboardCard
          title="Pending Tasks"
          value={pendingTasks.length}
          subtitle={`${tasks.length - pendingTasks.length} completed this week`}
          accent={pendingTasks.length > 3 ? 'warning' : 'success'}
          icon={<ListTodo size={22} />}
          delayClass="delay-400"
        />
      </section>

      {/* Main 2-Column Dashboard Body */}
      <section className="dashboard-grid-2">
        {/* Left Column: Performance Chart + Upcoming Classes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <article className="card animate-fade-up delay-200">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Subject Performance</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Current semester marks across enrolled courses
                </p>
              </div>
              <Link to="/academics" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Details <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {academicSubjects.map((sub) => (
                <div key={sub.id}>
                  <ProgressBar
                    value={sub.marks}
                    max={100}
                    variant={sub.marks >= 80 ? 'success' : 'primary'}
                    label={`${sub.code} · ${sub.name}`}
                  />
                </div>
              ))}
            </div>
          </article>

          <article className="card animate-fade-up delay-300">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>
                Today&apos;s Schedule ({TODAY_NAME})
              </h3>
              <Link to="/timetable" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                Full Timetable
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {todayClasses.map((cls) => (
                <div
                  key={cls.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{cls.subject}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {cls.faculty} · {cls.room}
                    </div>
                  </div>
                  <span className="badge badge-primary">{cls.time}</span>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* Right Column: Pending Tasks + Live Campus Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <article className="card animate-fade-up delay-200">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Pending Study Tasks</h3>
              <Link to="/planner" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                Open Planner
              </Link>
            </div>

            {pendingTasks.length === 0 ? (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                All tasks completed! Great job staying ahead.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {pendingTasks.slice(0, 4).map((task) => (
                  <div
                    key={task.id}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-page)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{task.title}</span>
                      <span
                        className={`badge ${
                          task.priority === 'High'
                            ? 'badge-danger'
                            : task.priority === 'Medium'
                            ? 'badge-warning'
                            : 'badge-primary'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {task.subject} · Due {task.deadline}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>

          <article className="card animate-fade-up delay-300">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Megaphone size={18} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Campus Announcements</h3>
            </div>

            {loadingFeed ? (
              <LoadingSpinner label="Fetching campus notices..." />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {announcements.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      paddingBottom: '12px',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span className="badge badge-primary" style={{ marginBottom: '6px' }}>
                      {item.category}
                    </span>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px' }}>
                      {item.title}
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>
    </div>
  );
}
