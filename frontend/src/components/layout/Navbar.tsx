import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LogOut, User, Menu, X, Globe, Trophy, ChevronDown, PlusCircle } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const NAV_LINKS = [
  { path: '/dashboard',   label: 'nav.dashboard' },
  { path: '/map',         label: 'nav.complaints' },
  { path: '/schemes',     label: 'nav.schemes' },
  { path: '/mla',         label: 'nav.mla' },
  { path: '/rti',         label: 'nav.rti' },
  { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
];

const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'hi', label: 'हि', name: 'हिंदी' },
  { code: 'ta', label: 'த',  name: 'தமிழ்' },
  { code: 'bn', label: 'বাং', name: 'বাংলা' },
];

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location    = useLocation();
  const navigate    = useNavigate();
  const { isAuthenticated, logout, user } = useAuthStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen,   setLangOpen]   = useState(false);
  const [userOpen,   setUserOpen]   = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const changeLang = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem('jansetu-lang', code);
    setLangOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className="glass"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: 'var(--nav-height)',
          borderBottom: '1px solid rgba(227,232,240,0.8)',
        }}
      >
        <div
          style={{
            maxWidth: 1200, margin: '0 auto', padding: '0 20px',
            height: '100%', display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', gap: 16,
          }}
        >
          {/* ── Logo ── */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(27,42,107,0.25)',
            }}>
              <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 14, color: 'white' }}>JS</span>
            </div>
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 17, color: 'var(--primary)' }}>JanSetu</div>
              <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 1 }}>जनसेतु</div>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <div id="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, justifyContent: 'center' }}>
            {NAV_LINKS.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  textDecoration: 'none',
                  padding: '7px 13px',
                  borderRadius: 'var(--radius)',
                  fontFamily: 'Sora, sans-serif',
                  fontWeight: 600,
                  fontSize: 13.5,
                  display: 'flex', alignItems: 'center', gap: 5,
                  color: isActive(link.path) ? 'var(--accent)' : 'var(--text)',
                  background: isActive(link.path) ? 'var(--accent-soft)' : 'transparent',
                  transition: 'all 0.15s',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.icon && <link.icon size={13} />}
                {t(link.label)}
              </Link>
            ))}
          </div>

          {/* ── Right cluster ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>

            {/* Language switcher */}
            <div ref={langRef} style={{ position: 'relative' }}>
              <button
                onClick={() => { setLangOpen(!langOpen); setUserOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '6px 10px', borderRadius: 'var(--radius)',
                  border: '1.5px solid var(--border)', background: 'transparent',
                  cursor: 'pointer', fontFamily: 'Sora, sans-serif',
                  fontWeight: 700, fontSize: 12, color: 'var(--text)',
                  transition: 'all 0.15s',
                }}
              >
                <Globe size={13} color="var(--muted)" />
                {i18n.language.toUpperCase().slice(0, 2)}
                <ChevronDown size={11} color="var(--muted)" style={{ transform: langOpen ? 'rotate(180deg)' : undefined, transition: 'transform 0.2s' }} />
              </button>

              {langOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 6px)', right: 0,
                  background: 'var(--card)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)',
                  padding: 6, zIndex: 200, minWidth: 140,
                  animation: 'fadeInUp 0.15s ease',
                }}>
                  {LANGUAGES.map(l => (
                    <button
                      key={l.code}
                      onClick={() => changeLang(l.code)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        width: '100%', padding: '8px 12px',
                        background: i18n.language === l.code ? 'var(--primary-pale)' : 'transparent',
                        border: 'none', borderRadius: 8, cursor: 'pointer',
                        fontFamily: 'Sora, sans-serif', fontWeight: 600, fontSize: 13,
                        color: i18n.language === l.code ? 'var(--primary)' : 'var(--text)',
                      }}
                    >
                      <span>{l.name}</span>
                      <span style={{ color: 'var(--muted)', fontSize: 11 }}>{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                {/* Karma chip */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '6px 12px', borderRadius: 'var(--radius)',
                  background: 'var(--primary-pale)', cursor: 'default',
                }}>
                  <span style={{ fontSize: 14 }}>⚡</span>
                  <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 13, color: 'var(--primary)' }}>
                    {user?.karmaPoints ?? 0}
                  </span>
                </div>

                {/* File complaint CTA */}
                <Link to="/complaints/new" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                  <PlusCircle size={13} /> File
                </Link>

                {/* User dropdown */}
                <div ref={userRef} style={{ position: 'relative' }}>
                  <button
                    onClick={() => { setUserOpen(!userOpen); setLangOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '5px 10px', borderRadius: 'var(--radius)',
                      border: '1.5px solid var(--border)', background: 'transparent',
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}
                  >
                    <div style={{
                      width: 26, height: 26, borderRadius: '50%',
                      background: 'var(--primary)', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'Sora, sans-serif', fontWeight: 800,
                      fontSize: 11, color: 'white', flexShrink: 0,
                    }}>
                      {(user?.name || user?.phone || 'U').charAt(0).toUpperCase()}
                    </div>
                    <ChevronDown size={12} color="var(--muted)" style={{ transform: userOpen ? 'rotate(180deg)' : undefined, transition: 'transform 0.2s' }} />
                  </button>

                  {userOpen && (
                    <div style={{
                      position: 'absolute', top: 'calc(100% + 6px)', right: 0,
                      background: 'var(--card)', border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)',
                      padding: 6, zIndex: 200, minWidth: 180,
                      animation: 'fadeInUp 0.15s ease',
                    }}>
                      {/* User info */}
                      <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
                        <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 14 }}>
                          {user?.name || 'Citizen'}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{user?.phone}</div>
                      </div>

                      {[
                        { to: '/profile',     icon: User,    label: 'My Profile' },
                        { to: '/dashboard',   icon: null,    label: '📊 Dashboard' },
                        { to: '/leaderboard', icon: Trophy,  label: '🏆 Leaderboard' },
                      ].map(item => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setUserOpen(false)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            padding: '8px 12px', borderRadius: 8, textDecoration: 'none',
                            color: 'var(--text)', fontSize: 13,
                            fontWeight: 600, fontFamily: 'Sora, sans-serif',
                            transition: 'background 0.1s',
                          }}
                          onMouseOver={e => (e.currentTarget.style.background = 'var(--surface)')}
                          onMouseOut={e => (e.currentTarget.style.background = 'transparent')}
                        >
                          {item.icon ? <item.icon size={14} color="var(--muted)" /> : null}
                          {item.label}
                        </Link>
                      ))}

                      <div style={{ borderTop: '1px solid var(--border)', marginTop: 4, paddingTop: 4 }}>
                        <button
                          onClick={handleLogout}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 8, width: '100%',
                            padding: '8px 12px', borderRadius: 8, border: 'none',
                            background: 'transparent', cursor: 'pointer',
                            color: 'var(--danger)', fontSize: 13, fontWeight: 600,
                            fontFamily: 'Sora, sans-serif', transition: 'background 0.1s',
                          }}
                          onMouseOver={e => (e.currentTarget.style.background = 'var(--danger-soft)')}
                          onMouseOut={e => (e.currentTarget.style.background = 'transparent')}
                        >
                          <LogOut size={14} /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                {t('nav.login')}
              </Link>
            )}

            {/* Mobile hamburger */}
            <button
              id="hamburger-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                display: 'none',
                padding: 8, borderRadius: 'var(--radius)',
                border: '1.5px solid var(--border)', background: 'transparent',
                cursor: 'pointer', alignItems: 'center', justifyContent: 'center',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ── */}
        {mobileOpen && (
          <div style={{
            position: 'fixed', top: 'var(--nav-height)', left: 0, right: 0,
            background: 'var(--card)', borderBottom: '1px solid var(--border)',
            padding: '12px 16px 20px',
            display: 'flex', flexDirection: 'column', gap: 4,
            zIndex: 99, boxShadow: 'var(--shadow-md)',
            animation: 'slideUp 0.2s ease',
          }}>
            {NAV_LINKS.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  textDecoration: 'none', padding: '11px 16px',
                  borderRadius: 'var(--radius)',
                  fontFamily: 'Sora, sans-serif', fontWeight: 600, fontSize: 15,
                  display: 'flex', alignItems: 'center', gap: 8,
                  color: isActive(link.path) ? 'var(--accent)' : 'var(--text)',
                  background: isActive(link.path) ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                {link.icon && <link.icon size={15} />}
                {t(link.label)}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
                <Link to="/profile" style={{ textDecoration: 'none', padding: '11px 16px', borderRadius: 'var(--radius)', fontFamily: 'Sora, sans-serif', fontWeight: 600, fontSize: 15, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <User size={15} /> Profile
                </Link>
                <button onClick={handleLogout} style={{ padding: '11px 16px', borderRadius: 'var(--radius)', border: 'none', background: 'transparent', fontFamily: 'Sora, sans-serif', fontWeight: 600, fontSize: 15, color: 'var(--danger)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, width: '100%', textAlign: 'left' }}>
                  <LogOut size={15} /> Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary" style={{ textDecoration: 'none', marginTop: 8 }}>
                Login / Sign Up
              </Link>
            )}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 900px) {
          #desktop-nav { display: none !important; }
          #hamburger-btn { display: flex !important; }
        }
        @media (max-width: 600px) {
          #karma-chip { display: none !important; }
        }
      `}</style>
    </>
  );
};
