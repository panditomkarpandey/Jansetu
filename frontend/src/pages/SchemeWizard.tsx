import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sparkles, ExternalLink, AlertCircle, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { schemeApi } from '../services/api';
import { Scheme } from '../types';
import { useAuthStore } from '../store/authStore';
import { CardSkeleton } from '../components/ui/Skeleton';

const CATEGORY_ICONS: Record<string, string> = {
  agriculture: '🌾', housing: '🏠', health: '🏥', education: '📚',
  savings: '💰', livelihood: '💼', insurance: '🛡️', pension: '👴',
};

export default function SchemeWizard() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuthStore();
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(false);
  const [matched, setMatched] = useState(false);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const res = await schemeApi.getAll();
      setSchemes(res.data.data);
    } catch {
      toast.error('Failed to load schemes');
    } finally {
      setLoading(false);
    }
  };

  const handleMatch = async () => {
    if (!isAuthenticated) { toast.error('Please login to match schemes'); return; }
    const hasProfile = user?.age || user?.income || user?.occupation;
    if (!hasProfile) {
      toast.error('Complete your profile for better matches');
      return;
    }
    setLoading(true);
    setMatched(false);
    try {
      const res = await schemeApi.matchForUser();
      setSchemes(res.data.data);
      setMatched(true);
      toast.success(`Found ${res.data.data.length} matching schemes!`);
    } catch {
      toast.error('Failed to match schemes');
    } finally {
      setLoading(false);
    }
  };

  const profileComplete = isAuthenticated && (user?.age || user?.income || user?.occupation);

  return (
    <div className="page">
      <div className="page-inner">
        {/* Header */}
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)', borderRadius: 999, padding: '6px 16px', marginBottom: 16 }}>
            <Sparkles size={14} color="var(--accent)" />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)', fontFamily: 'Sora, sans-serif' }}>AI-Powered Matching</span>
          </div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 32, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>
            {t('scheme.title')}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 16, maxWidth: 500, margin: '0 auto 24px' }}>
            {t('scheme.subtitle')}
          </p>

          {!profileComplete ? (
            <div style={{ display: 'inline-flex', gap: 12, alignItems: 'center', background: 'var(--warning-soft)', border: '1px solid rgba(214,158,46,0.3)', borderRadius: 'var(--radius-lg)', padding: '12px 20px', marginBottom: 20 }}>
              <AlertCircle size={16} color="var(--warning)" />
              <span style={{ fontSize: 14, color: 'var(--warning)', fontWeight: 600 }}>
                {t('scheme.complete_profile')}{' '}
                <Link to="/profile" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Update now →</Link>
              </span>
            </div>
          ) : null}

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={handleMatch} disabled={loading}>
              {loading ? <><div className="spinner" /> {t('scheme.finding')}</> : <><Sparkles size={18} /> {t('scheme.find_schemes')}</>}
            </button>
            {!isAuthenticated && (
              <Link to="/login" className="btn btn-secondary btn-lg">
                <User size={18} /> Login for personalized matches
              </Link>
            )}
          </div>
        </div>

        {/* Schemes grid */}
        {matched && (
          <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--success-soft)', borderRadius: 999, padding: '8px 20px', fontSize: 14, fontWeight: 600, color: 'var(--success)' }}>
              ✓ Showing {schemes.length} schemes matched to your profile
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
          ) : schemes.length === 0 ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 60 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p style={{ color: 'var(--muted)' }}>{t('scheme.no_results')}</p>
            </div>
          ) : (
            schemes.map((s, i) => (
              <div key={s.id} className={`card anim-fade-up anim-d${(i % 4) + 1}`} style={{ padding: 24, display: 'flex', flexDirection: 'column' }}>
                {/* Match score badge */}
                {s.aiScore !== undefined && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 4,
                      padding: '4px 10px', borderRadius: 999,
                      background: s.aiScore >= 80 ? 'var(--success-soft)' : s.aiScore >= 60 ? 'var(--warning-soft)' : 'var(--surface)',
                      color: s.aiScore >= 80 ? 'var(--success)' : s.aiScore >= 60 ? 'var(--warning)' : 'var(--muted)',
                      fontSize: 12, fontWeight: 700, fontFamily: 'Sora, sans-serif',
                    }}>
                      <Sparkles size={11} />
                      {s.aiScore}% match
                    </div>
                  </div>
                )}

                {/* Icon + title */}
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ fontSize: 32, lineHeight: 1, flexShrink: 0 }}>
                    {CATEGORY_ICONS[s.category] || '📋'}
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{s.name}</h3>
                    {s.nameHi && <p style={{ fontSize: 13, color: 'var(--muted)' }}>{s.nameHi}</p>}
                  </div>
                </div>

                <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.6, marginBottom: 12, flex: 1 }}>{s.description}</p>

                {/* AI reason */}
                {s.aiReason && (
                  <div style={{ background: 'var(--primary-pale)', borderRadius: 'var(--radius)', padding: '8px 12px', marginBottom: 12, fontSize: 12, color: 'var(--primary)', fontStyle: 'italic', borderLeft: '3px solid var(--primary)' }}>
                    {s.aiReason}
                  </div>
                )}

                {/* Benefits */}
                <div style={{ background: 'var(--success-soft)', borderRadius: 'var(--radius)', padding: '10px 14px', marginBottom: 16 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--success)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>Benefits</div>
                  <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 600 }}>{s.benefits}</div>
                </div>

                {/* Meta */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                  <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 999, background: 'var(--surface)', color: 'var(--muted)', border: '1px solid var(--border)' }}>{s.ministry}</span>
                  {s.state && <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 999, background: 'var(--primary-pale)', color: 'var(--primary)', border: '1px solid rgba(27,42,107,0.15)' }}>{s.state}</span>}
                  {s.maxIncome && <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 999, background: 'var(--warning-soft)', color: 'var(--warning)', border: '1px solid rgba(214,158,46,0.2)' }}>Income ≤ ₹{s.maxIncome.toLocaleString('en-IN')}</span>}
                </div>

                {s.applyUrl && (
                  <a href={s.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" style={{ textDecoration: 'none', justifyContent: 'center' }}>
                    {t('scheme.apply_now')} <ExternalLink size={13} />
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
