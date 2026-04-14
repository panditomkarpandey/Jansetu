import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="page bg-pattern" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', padding: '40px 20px', maxWidth: 480 }} className="anim-fade-up">
        <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 96, fontWeight: 800, color: 'var(--primary)', lineHeight: 1, marginBottom: 8, opacity: 0.15 }}>
          404
        </div>
        <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--primary)', marginBottom: 12 }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 16, marginBottom: 32 }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => window.history.back()} className="btn btn-secondary">
            <ArrowLeft size={16} /> Go Back
          </button>
          <Link to="/" className="btn btn-primary">
            <Home size={16} /> Home
          </Link>
        </div>
      </div>
    </div>
  );
}
