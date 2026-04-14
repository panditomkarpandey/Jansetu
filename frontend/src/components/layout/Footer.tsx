import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => (
  <footer style={{
    background: 'var(--primary)',
    color: 'rgba(255,255,255,0.8)',
    padding: 'clamp(40px, 8vw, 60px) 20px 20px',
    marginTop: 'auto',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  }}>
    <div className="container">
      {/* Main Footer Content */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: 'clamp(30px, 5vw, 50px)', 
        marginBottom: 'clamp(30px, 5vw, 50px)',
      }}>
        {/* Brand Section */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 16,
            }}>JS</div>
            <div>
              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 'clamp(14px, 3vw, 18px)', color: 'white' }}>JanSetu</div>
              <div style={{ fontSize: 'clamp(10px, 2vw, 11px)', opacity: 0.7 }}>जनसेतु</div>
            </div>
          </div>
          <p style={{ fontSize: 'clamp(12px, 2vw, 13px)', lineHeight: 1.8, maxWidth: 280, opacity: 0.8 }}>
            India's civic intelligence platform — bridging citizens and government for accountable, transparent, and responsive governance.
          </p>
          <p style={{ fontSize: 12, marginTop: 16, opacity: 0.6 }}>
            Made with ❤️ for India
          </p>
        </div>

        {/* Platform Links */}
        <div>
          <h4 style={{ fontFamily: 'Sora, sans-serif', color: 'white', marginBottom: 20, fontSize: 'clamp(12px, 3vw, 13px)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Platform</h4>
          {[
            { to: '/map', label: 'Complaint Map' },
            { to: '/schemes', label: 'Scheme Wizard' },
            { to: '/mla', label: 'MLA Scorecard' },
            { to: '/rti', label: 'RTI Generator' },
            { to: '/leaderboard', label: 'Leaderboard' },
          ].map(l => (
            <Link key={l.to} to={l.to} style={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 'clamp(12px, 2vw, 13px)', marginBottom: 12, transition: 'color 0.2s' }}
              onMouseOver={e => (e.currentTarget.style.color = 'white')}
              onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Legal & Policies */}
        <div>
          <h4 style={{ fontFamily: 'Sora, sans-serif', color: 'white', marginBottom: 20, fontSize: 'clamp(12px, 3vw, 13px)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Legal</h4>
          {[
            { to: '/privacy-policy', label: 'Privacy Policy' },
            { to: '/terms-of-service', label: 'Terms of Service' },
            { to: '/rti-act-2005', label: 'RTI Act 2005' },
            { to: '/grievance-policy', label: 'Grievance Policy' },
          ].map(l => (
            <Link key={l.to} to={l.to} style={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 'clamp(12px, 2vw, 13px)', marginBottom: 12, transition: 'color 0.2s' }}
              onMouseOver={e => (e.currentTarget.style.color = 'white')}
              onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Support Contact */}
        <div>
          <h4 style={{ fontFamily: 'Sora, sans-serif', color: 'white', marginBottom: 20, fontSize: 'clamp(12px, 3vw, 13px)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Support</h4>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 16 }}>
            <Mail size={16} style={{ marginTop: 2, opacity: 0.7, flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: 'clamp(11px, 2vw, 12px)', opacity: 0.7, margin: '0 0 4px 0' }}>Email</p>
              <a href="mailto:support@jansetu.app" style={{ fontSize: 'clamp(12px, 2vw, 13px)', color: 'white', textDecoration: 'none' }}>
                support@jansetu.app
              </a>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 16 }}>
            <Phone size={16} style={{ marginTop: 2, opacity: 0.7, flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: 'clamp(11px, 2vw, 12px)', opacity: 0.7, margin: '0 0 4px 0' }}>Phone</p>
              <a href="tel:+91-1234567890" style={{ fontSize: 'clamp(12px, 2vw, 13px)', color: 'white', textDecoration: 'none' }}>
                +91-XXXX-XXXXXX
              </a>
            </div>
          </div>
        </div>
        </div>

      {/* Disclaimer & Copyright Section */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 'clamp(30px, 5vw, 40px)', marginTop: 'clamp(30px, 5vw, 50px)' }}>
        {/* Disclaimer */}
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: 'clamp(12px, 3vw, 16px)', marginBottom: 'clamp(20px, 4vw, 24px)' }}>
          <p style={{ fontSize: 'clamp(11px, 2vw, 12px)', opacity: 0.9, lineHeight: 1.8, margin: 0 }}>
            <strong>Disclaimer:</strong> JanSetu is a civic engagement platform designed to facilitate communication between citizens and government authorities. We do not guarantee complaint resolution and are not responsible for government inaction. Information provided is on an "as-is" basis. The platform may contain third-party links. For complaints about services, contact support@jansetu.app. All disputes subject to Indian law.
          </p>
        </div>

        {/* Bottom Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'clamp(12px, 3vw, 20px)', fontSize: 'clamp(11px, 2vw, 12px)' }}>
          <div style={{ opacity: 0.8 }}>
            <p style={{ margin: 0, marginBottom: 4 }}>© 2025 JanSetu. All rights reserved.</p>
            <p style={{ margin: 0, fontSize: 'clamp(10px, 1.5vw, 11px)', opacity: 0.7 }}>Built for India 🇮🇳 · Empowering Citizens · Transparent Governance</p>
          </div>
          
          <div style={{ display: 'flex', gap: 'clamp(16px, 3vw, 24px)', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end', opacity: 0.8 }}>
            <a href="https://twitter.com/jansetu" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 'clamp(11px, 2vw, 12px)', transition: 'color 0.2s' }}
              onMouseOver={e => (e.currentTarget.style.color = 'white')}
              onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}>
              Twitter
            </a>
            <a href="https://facebook.com/jansetu" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 'clamp(11px, 2vw, 12px)', transition: 'color 0.2s' }}
              onMouseOver={e => (e.currentTarget.style.color = 'white')}
              onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}>
              Facebook
            </a>
            <a href="https://instagram.com/jansetu" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 'clamp(11px, 2vw, 12px)', transition: 'color 0.2s' }}
              onMouseOver={e => (e.currentTarget.style.color = 'white')}
              onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}>
              Instagram
            </a>
          </div>
        </div>

        {/* Accessibility Notice */}
        <div style={{ fontSize: 'clamp(10px, 1.5vw, 11px)', opacity: 0.6, marginTop: 'clamp(16px, 3vw, 20px)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 'clamp(12px, 2vw, 16px)' }}>
          <p style={{ margin: 0 }}>
            For accessibility assistance, please contact: accessibility@jansetu.app | Registered under RTI Act 2005 | Data Protection: GDPR Compliant
          </p>
        </div>
      </div>
    </div>
  </footer>
);
