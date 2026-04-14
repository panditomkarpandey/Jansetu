import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Map, Sparkles, Users, FileText, ArrowRight, CheckCircle, Zap, Shield } from 'lucide-react';
import { Footer } from '../components/layout/Footer';

const STATS = [
  { value: '12,400+', label: 'landing.stats_complaints' },
  { value: '8,200+',  label: 'landing.stats_resolved' },
  { value: '150+',    label: 'landing.stats_schemes' },
];

const FEATURES = [
  {
    icon: Map,
    color: '#E53E3E',
    bg: 'rgba(229,62,62,0.08)',
    title: 'landing.feature_complaint',
    desc: 'landing.feature_complaint_desc',
    link: '/map',
  },
  {
    icon: Sparkles,
    color: '#FF6B00',
    bg: 'rgba(255,107,0,0.08)',
    title: 'landing.feature_scheme',
    desc: 'landing.feature_scheme_desc',
    link: '/schemes',
  },
  {
    icon: Users,
    color: '#1B2A6B',
    bg: 'rgba(27,42,107,0.08)',
    title: 'landing.feature_mla',
    desc: 'landing.feature_mla_desc',
    link: '/mla',
  },
  {
    icon: FileText,
    color: '#0A9B6A',
    bg: 'rgba(10,155,106,0.08)',
    title: 'landing.feature_rti',
    desc: 'landing.feature_rti_desc',
    link: '/rti',
  },
];

export default function Landing() {
  const { t } = useTranslation();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hero */}
      <section className="bg-pattern" style={{ paddingTop: 'calc(var(--nav-height) + 80px)', paddingBottom: 80, overflow: 'hidden', position: 'relative' }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: 60, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,0,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: -60, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(27,42,107,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
          <div className="anim-fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)', borderRadius: 999, padding: '6px 16px', marginBottom: 24 }}>
            <span className="live-dot" />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)', fontFamily: 'Sora, sans-serif' }}>Live · Thousands of complaints tracked daily</span>
          </div>

          <h1 className="anim-fade-up anim-d1" style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(40px, 7vw, 72px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 8, color: 'var(--primary)' }}>
            {t('landing.hero_title')}
          </h1>
          <h1 className="anim-fade-up anim-d2" style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(40px, 7vw, 72px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 28, background: 'linear-gradient(135deg, var(--accent), #ff9a00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {t('landing.hero_title2')}
          </h1>

          <p className="anim-fade-up anim-d3" style={{ fontSize: 'clamp(16px, 2.5vw, 20px)', color: 'var(--muted)', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7 }}>
            {t('landing.hero_subtitle')}
          </p>

          <div className="anim-fade-up anim-d4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            <Link to="/login" className="btn btn-primary btn-lg">
              {t('landing.cta_primary')} <ArrowRight size={18} />
            </Link>
            <Link to="/map" className="btn btn-secondary btn-lg">
              {t('landing.cta_secondary')} <Map size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className="anim-fade-up anim-d5" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {STATS.map(s => (
              <div key={s.label} style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)', padding: '20px 32px', textAlign: 'center',
                boxShadow: 'var(--shadow-sm)',
              }}>
                <div style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>{s.value}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{t(s.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 20px', background: 'var(--surface)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: 'var(--primary)', marginBottom: 12 }}>
              Everything you need to be heard
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: 17, maxWidth: 500, margin: '0 auto' }}>
              A complete civic toolkit designed for every Indian citizen.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {FEATURES.map((f, i) => (
              <Link key={f.title} to={f.link} style={{ textDecoration: 'none' }}>
                <div
                  className={`card anim-fade-up anim-d${i + 1}`}
                  style={{ padding: 28, cursor: 'pointer', height: '100%' }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                    <f.icon size={24} color={f.color} />
                  </div>
                  <h3 style={{ fontFamily: 'Sora, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 10, color: 'var(--text)' }}>{t(f.title)}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.7 }}>{t(f.desc)}</p>
                  <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 6, color: f.color, fontWeight: 600, fontSize: 14, fontFamily: 'Sora, sans-serif' }}>
                    Get started <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section style={{ background: 'var(--primary)', padding: '48px 20px' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            {[
              { icon: Zap, text: '100% Free — No hidden costs ever' },
              { icon: Shield, text: 'Secured with Firebase & Cloudflare' },
              { icon: CheckCircle, text: 'RTI Act 2005 compliant' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.85)' }}>
                <Icon size={18} color='#FF6B00' />
                <span style={{ fontSize: 14, fontWeight: 600, fontFamily: 'Sora, sans-serif' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
