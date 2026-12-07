import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import attendanceReducer from '../redux/attendanceSlice';
import plannerReducer from '../redux/plannerSlice';
import academicsReducer from '../redux/academicsSlice';
import { ToastProvider } from '../context/ToastContext';
import DashboardCard from '../components/DashboardCard';
import ProgressBar from '../components/ProgressBar';
import AttendanceCard from '../components/AttendanceCard';
import PlannerPage from '../pages/PlannerPage';

function renderWithProviders(ui) {
  const testStore = configureStore({
    reducer: {
      attendance: attendanceReducer,
      planner: plannerReducer,
      academics: academicsReducer,
    },
  });
  return render(
    <Provider store={testStore}>
      <ToastProvider>{ui}</ToastProvider>
    </Provider>
  );
}

describe('Reusable Components & Study Planner', () => {
  test('renders DashboardCard with title, value, and subtitle', () => {
    render(
      <DashboardCard
        title="Current CGPA"
        value="8.92"
        subtitle="Semester IV"
      />
    );
    expect(screen.getByText('Current CGPA')).toBeInTheDocument();
    expect(screen.getByText('8.92')).toBeInTheDocument();
    expect(screen.getByText('Semester IV')).toBeInTheDocument();
  });

  test('renders ProgressBar with accessible progressbar role', () => {
    render(<ProgressBar value={75} max={100} label="Attendance" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '75');
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  test('AttendanceCard displays below-75% warning and triggers callbacks', () => {
    const onPresent = jest.fn();
    const onAbsent = jest.fn();
    const onEdit = jest.fn();
    render(
      <AttendanceCard
        item={{
          id: '1',
          code: 'CS403',
          subject: 'Operating Systems',
          faculty: 'Dr. Iyer',
          attended: 14,
          total: 20,
        }}
        onMarkPresent={onPresent}
        onMarkAbsent={onAbsent}
        onEdit={onEdit}
      />
    );

    expect(screen.getByText('Below 75%')).toBeInTheDocument();
    expect(screen.getByText(/Attend 4 consecutive classes/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /present/i }));
    expect(onPresent).toHaveBeenCalledWith('1');
  });

  test('Study Planner filters and adds a new task', () => {
    renderWithProviders(<PlannerPage />);
    expect(screen.getByText('Study Planner')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /add study task/i }));
    fireEvent.change(screen.getByLabelText(/task title/i), {
      target: { value: 'Practice Jest Unit Tests' },
    });
    fireEvent.change(screen.getByLabelText(/subject/i), {
      target: { value: 'Front End Engineering II' },
    });
    fireEvent.change(screen.getByLabelText(/deadline/i), {
      target: { value: '2026-12-20' },
    });

    fireEvent.click(screen.getByRole('button', { name: /^add task$/i }));
    expect(screen.getByText('Practice Jest Unit Tests')).toBeInTheDocument();
  });
});
