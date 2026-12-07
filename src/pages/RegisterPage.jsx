import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { validateRegisterForm } from '../utils/validators';
import FormInput from '../components/FormInput';

export default function RegisterPage() {
  useDocumentTitle('Register');
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    rollNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateRegisterForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please fix the errors in your registration form.', 'error');
      return;
    }
    register(form);
    showToast('Account created! Welcome to UniSmart.', 'success');
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-card animate-fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
          <span className="brand-mark" aria-hidden="true">
            <GraduationCap size={20} />
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem' }}>
            UniSmart
          </span>
        </div>

        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '6px' }}>
          Create student account
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Register your B.Tech profile to personalize your campus workspace.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            id="reg-name"
            label="Full Name"
            placeholder="Aarav Sharma"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            required
          />
          <FormInput
            id="reg-roll"
            label="University Roll Number"
            placeholder="22BCS1042"
            value={form.rollNumber}
            onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
            error={errors.rollNumber}
            required
          />
          <FormInput
            id="reg-email"
            label="University Email"
            type="email"
            placeholder="aarav.sharma@unismart.edu"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            required
          />
          <FormInput
            id="reg-password"
            label="Password"
            type="password"
            placeholder="Minimum 6 characters"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            required
          />
          <FormInput
            id="reg-confirm"
            label="Confirm Password"
            type="password"
            placeholder="Re-enter password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            required
          />

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '4px' }}>
            <UserPlus size={17} /> Create Account
          </button>
        </form>

        <p style={{ marginTop: '18px', fontSize: '0.875rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Already registered?{' '}
          <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
