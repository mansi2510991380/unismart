import { useState } from 'react';
import { Clock, MapPin, UserCheck } from 'lucide-react';
import { DEFAULT_TIMETABLE } from '../utils/defaultData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const WEEKDAYS = Object.keys(DEFAULT_TIMETABLE);
const JS_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TODAY_NAME = JS_DAYS[new Date().getDay()] === 'Sunday' ? 'Monday' : JS_DAYS[new Date().getDay()];

export default function TimetablePage() {
  useDocumentTitle('Timetable');
  const [selectedDay, setSelectedDay] = useState(TODAY_NAME);
  const classes = DEFAULT_TIMETABLE[selectedDay] || [];

  return (
    <div>
      <div className="page-header animate-fade-up">
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Weekly Class Timetable</h2>
          <p className="page-subtitle">
            Today is highlighted automatically ({TODAY_NAME}). Select any day to view lectures &amp; labs.
          </p>
        </div>
      </div>

      {/* Day Tabs */}
      <div className="tabs-row animate-fade-up delay-100" style={{ marginBottom: '22px' }}>
        {WEEKDAYS.map((day) => {
          const isToday = day === TODAY_NAME;
          const isActive = day === selectedDay;
          return (
            <button
              key={day}
              type="button"
              className={`tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedDay(day)}
            >
              {day} {isToday ? '· Today' : ''}
            </button>
          );
        })}
      </div>

      {/* Classes Grid */}
      <div className="cards-grid-auto">
        {classes.map((cls, idx) => (
          <article
            key={cls.id}
            className={`card card-interactive animate-fade-up delay-${((idx % 4) + 1) * 100}`}
            style={{
              borderLeft:
                selectedDay === TODAY_NAME
                  ? '4px solid var(--color-primary)'
                  : '1px solid var(--border-light)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span className="badge badge-primary">{cls.type}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                <Clock size={14} /> {cls.time}
              </span>
            </div>

            <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '10px' }}>
              {cls.subject}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <UserCheck size={15} color="var(--color-primary)" /> {cls.faculty}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={15} color="var(--color-primary)" /> Room {cls.room}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
