import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { validateLoginForm } from '../utils/validators';
import FormInput from '../components/FormInput';

export default function LoginPage() {
  useDocumentTitle('Sign In');
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please fix the highlighted form errors.', 'error');
      return;
    }
    login(form.email, form.password);
    showToast('Welcome back to UniSmart!', 'success');
    navigate(redirectTo, { replace: true });
  };

  const handleDemoLogin = () => {
    login('aarav.sharma@unismart.edu');
    showToast('Signed in with Demo Student Account.', 'success');
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-card animate-fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <span className="brand-mark" aria-hidden="true">
            <GraduationCap size={20} />
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem' }}>
            UniSmart
          </span>
        </div>

        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '6px' }}>
          Sign in to your portal
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
          Access your attendance, timetable, CGPA, and AI study tools.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            id="login-email"
            label="University Email"
            type="email"
            placeholder="aarav.sharma@unismart.edu"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            required
          />
          <FormInput
            id="login-password"
            label="Password"
            type="password"
            placeholder="Minimum 6 characters"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            required
          />

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '6px' }}>
            <LogIn size={17} /> Sign In
          </button>
        </form>

        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%', marginTop: '10px' }}
          onClick={handleDemoLogin}
        >
          Instant Demo Student Login
        </button>

        <p
          style={{
            marginTop: '16px',
            padding: '10px 12px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-page)',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}
        >
          <strong>Academic Note:</strong> Authentication uses browser LocalStorage for
          frontend demonstration only—not production security.
        </p>

        <p style={{ marginTop: '18px', fontSize: '0.875rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          New student?{' '}
          <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
