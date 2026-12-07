import { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Award, TrendingUp } from 'lucide-react';
import { updateSubjectMarks } from '../redux/academicsSlice';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  getGradeFromMarks,
  calculateSGPA,
  calculateCGPA,
} from '../utils/calculations';
import DashboardCard from '../components/DashboardCard';
import ProgressBar from '../components/ProgressBar';

export default function AcademicsPage() {
  useDocumentTitle('Academic Progress');
  const { subjects, semesters } = useSelector((state) => state.academics);
  const dispatch = useDispatch();

  const currentSGPA = useMemo(() => calculateSGPA(subjects), [subjects]);

  const semesterHistory = useMemo(
    () =>
      semesters.map((sem, idx) =>
        idx === semesters.length - 1 ? { ...sem, sgpa: currentSGPA } : sem
      ),
    [semesters, currentSGPA]
  );

  const cgpa = useMemo(() => calculateCGPA(semesterHistory), [semesterHistory]);

  return (
    <div>
      <div className="page-header animate-fade-up">
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
            Academic Progress &amp; CGPA Calculator
          </h2>
          <p className="page-subtitle">
            Adjust subject marks to simulate your Semester IV SGPA and cumulative CGPA in real time.
          </p>
        </div>
      </div>

      <section className="stats-grid">
        <DashboardCard
          title="Current Semester SGPA"
          value={currentSGPA.toFixed(2)}
          subtitle="10-point B.Tech grading scale"
          accent="primary"
          icon={<TrendingUp size={22} />}
          delayClass="delay-100"
        />
        <DashboardCard
          title="Cumulative CGPA"
          value={cgpa.toFixed(2)}
          subtitle={`Averaged across ${semesterHistory.length} semesters`}
          accent="success"
          icon={<Award size={22} />}
          delayClass="delay-200"
        />
      </section>

      <div className="dashboard-grid-2">
        {/* Subject Marks & Grade Table */}
        <section className="card animate-fade-up delay-200">
          <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '14px' }}>
            Subject-Wise Marks &amp; Grades
          </h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Credits</th>
                  <th>Marks (0–100)</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((sub) => {
                  const { grade } = getGradeFromMarks(sub.marks);
                  return (
                    <tr key={sub.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{sub.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {sub.code}
                        </div>
                      </td>
                      <td>{sub.credits}</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={sub.marks}
                          aria-label={`Marks for ${sub.name}`}
                          className="form-control"
                          style={{ width: '86px', padding: '6px 10px' }}
                          onChange={(e) =>
                            dispatch(
                              updateSubjectMarks({ id: sub.id, marks: e.target.value })
                            )
                          }
                        />
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            grade === 'F'
                              ? 'badge-danger'
                              : grade === 'O' || grade === 'A+'
                              ? 'badge-success'
                              : 'badge-primary'
                          }`}
                        >
                          {grade}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Visual Semester Performance Chart */}
        <section className="card animate-fade-up delay-300" style={{ alignSelf: 'start' }}>
          <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '16px' }}>
            Semester GPA Trend
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {semesterHistory.map((sem) => (
              <div key={sem.semester}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    marginBottom: '6px',
                  }}
                >
                  <span>{sem.semester}</span>
                  <span style={{ color: 'var(--color-primary)' }}>{sem.sgpa.toFixed(2)} / 10</span>
                </div>
                <ProgressBar
                  value={sem.sgpa}
                  max={10}
                  variant="primary"
                  showPercentage={false}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
