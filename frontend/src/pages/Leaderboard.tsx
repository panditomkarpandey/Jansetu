import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Trophy, Zap } from 'lucide-react';
import { authApi } from '../services/api';
import { TableRowSkeleton } from '../components/ui/Skeleton';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

interface LeaderboardEntry {
  id: string;
  name?: string;
  district?: string;
  karmaPoints: number;
  createdAt: string;
}

const MEDALS = ['🥇', '🥈', '🥉'];

const getRank = (i: number) => {
  if (i < 3) return MEDALS[i];
  return `#${i + 1}`;
};

const getBgColor = (i: number) => {
  if (i === 0) return 'linear-gradient(135deg, rgba(255,215,0,0.12), rgba(255,215,0,0.04))';
  if (i === 1) return 'linear-gradient(135deg, rgba(192,192,192,0.12), rgba(192,192,192,0.04))';
  if (i === 2) return 'linear-gradient(135deg, rgba(205,127,50,0.12), rgba(205,127,50,0.04))';
  return undefined;
};

export default function Leaderboard() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authApi.getLeaderboard()
      .then(res => setEntries(res.data.data))
      .catch(() => toast.error('Failed to load leaderboard'))
      .finally(() => setLoading(false));
  }, []);

  const userRank = entries.findIndex(e => e.id === user?.id);

  return (
    <div className="page">
      <div className="page-inner" style={{ maxWidth: 700 }}>

        {/* Header */}
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,0,0.1)', borderRadius: 999, padding: '6px 16px', marginBottom: 16 }}>
            <Trophy size={14} color="var(--accent)" />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)', fontFamily: 'Sora, sans-serif' }}>Civic Champions</span>
          </div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 30, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>
            Karma Leaderboard
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 15 }}>
            Top citizens driving civic change across India.
            Earn ⚡ karma by filing complaints (+10), RTIs (+15), and getting issues resolved (+5).
          </p>
        </div>

        {/* User's own rank (if logged in and ranked) */}
        {user && userRank >= 0 && (
          <div className="anim-fade-up anim-d1" style={{
            background: 'linear-gradient(135deg, var(--primary), #2D4099)',
            borderRadius: 'var(--radius-lg)', padding: '16px 20px', marginBottom: 24,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            boxShadow: 'var(--shadow-md)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 24 }}>{getRank(userRank)}</span>
              <div>
                <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, color: 'white', fontSize: 15 }}>
                  You — {user.name || 'Anonymous'}
                </div>
                {user.district && (
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>📍 {user.district}</div>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Zap size={18} color="#FFD700" />
              <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 22, color: '#FFD700' }}>
                {user.karmaPoints}
              </span>
            </div>
          </div>
        )}

        {/* Leaderboard table */}
        <div className="card anim-fade-up anim-d2" style={{ overflow: 'hidden' }}>
          {loading ? (
            <TableRowSkeleton rows={10} />
          ) : entries.length === 0 ? (
            <div style={{ padding: 60, textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🏆</div>
              <p style={{ color: 'var(--muted)' }}>No rankings yet. Be the first civic champion!</p>
            </div>
          ) : (
            entries.map((entry, i) => {
              const isCurrentUser = entry.id === user?.id;
              return (
                <div
                  key={entry.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    padding: '16px 20px',
                    borderBottom: i < entries.length - 1 ? '1px solid var(--border)' : 'none',
                    background: isCurrentUser
                      ? 'var(--primary-pale)'
                      : getBgColor(i),
                    transition: 'background 0.15s',
                  }}
                >
                  {/* Rank */}
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: i < 3 ? 20 : 15,
                    background: i < 3 ? 'transparent' : 'var(--surface)',
                    color: 'var(--muted)', flexShrink: 0,
                    border: i < 3 ? 'none' : '1px solid var(--border)',
                  }}>
                    {getRank(i)}
                  </div>

                  {/* Avatar */}
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                    background: `hsl(${(entry.name?.charCodeAt(0) || 65) * 10}, 50%, 85%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 16,
                    color: `hsl(${(entry.name?.charCodeAt(0) || 65) * 10}, 50%, 35%)`,
                  }}>
                    {(entry.name || 'A').charAt(0).toUpperCase()}
                  </div>

                  {/* Name + location */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 15, color: isCurrentUser ? 'var(--primary)' : 'var(--text)' }}>
                      {entry.name || 'Anonymous Citizen'}
                      {isCurrentUser && <span style={{ fontSize: 11, marginLeft: 8, color: 'var(--primary)', fontWeight: 600 }}>• You</span>}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                      {entry.district ? `📍 ${entry.district}` : '🇮🇳 India'}
                      <span style={{ marginLeft: 8 }}>
                        Member since {new Date(entry.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>

                  {/* Karma */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                    <span style={{ fontSize: 16 }}>⚡</span>
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
                      fontSize: 18, color: i === 0 ? '#B7791F' : i === 1 ? '#718096' : i === 2 ? '#9C4221' : 'var(--primary)',
                    }}>
                      {entry.karmaPoints.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Earn karma guide */}
        <div className="card anim-fade-up anim-d3" style={{ padding: 24, marginTop: 24 }}>
          <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, marginBottom: 16 }}>How to earn Karma ⚡</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
            {[
              { emoji: '📋', action: 'File a complaint',      points: '+10' },
              { emoji: '📄', action: 'Generate an RTI',        points: '+15' },
              { emoji: '✅', action: 'Complaint resolved',     points: '+5'  },
              { emoji: '👍', action: 'Vote on a complaint',    points: '+2'  },
            ].map(({ emoji, action, points }) => (
              <div key={action} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                <span style={{ fontSize: 20 }}>{emoji}</span>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{action}</div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, color: 'var(--success)', fontSize: 14 }}>{points} karma</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
