import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('404 Not Found');

  return (
    <div className="auth-page">
      <div className="auth-card animate-fade-up" style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '4rem',
            fontWeight: 800,
            color: 'var(--color-primary)',
            lineHeight: 1,
            marginBottom: '12px',
          }}
        >
          404
        </div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>
          Page not found
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
          The campus portal route you requested does not exist or has moved.
        </p>
        <Link to="/dashboard" className="btn btn-primary">
          <Home size={16} /> Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
