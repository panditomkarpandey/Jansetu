import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PlusCircle, Map, Sparkles, FileText, TrendingUp, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useAuthStore } from '../store/authStore';
import { complaintApi, userApi } from '../services/api';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge';
import { CardSkeleton, StatSkeleton, Skeleton } from '../components/ui/Skeleton';
import { Complaint, UserStats, ComplaintStats } from '../types';
import { CATEGORY_COLORS } from '../components/map/WardMap';
import toast from 'react-hot-toast';

const QUICK_ACTIONS = [
  { to: '/complaints/new', icon: PlusCircle, label: 'File Complaint',  color: '#FF6B00', bg: 'rgba(255,107,0,0.08)' },
  { to: '/map',            icon: Map,         label: 'View Map',        color: '#3182CE', bg: 'rgba(49,130,206,0.08)' },
  { to: '/schemes',        icon: Sparkles,    label: 'Find Schemes',    color: '#0A9B6A', bg: 'rgba(10,155,106,0.08)' },
  { to: '/rti',            icon: FileText,    label: 'RTI Request',     color: '#805AD5', bg: 'rgba(128,90,213,0.08)' },
];

const STATUS_COLORS: Record<string, string> = {
  OPEN: '#E53E3E', IN_REVIEW: '#3182CE', IN_PROGRESS: '#D69E2E',
  RESOLVED: '#0A9B6A', REJECTED: '#718096', ESCALATED: '#FF6B00',
};

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 14px', boxShadow: 'var(--shadow-md)' }}>
      <p style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ fontSize: 12, color: p.fill || p.color }}><strong>{p.value}</strong> complaints</p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const [myComplaints, setMyComplaints] = useState<Complaint[]>([]);
  const [stats,        setStats]        = useState<UserStats | null>(null);
  const [globalStats,  setGlobalStats]  = useState<ComplaintStats | null>(null);
  const [loading,      setLoading]      = useState(true);

  useEffect(() => {
    Promise.all([complaintApi.getMy(), userApi.getStats(), complaintApi.getStats()])
      .then(([cRes, sRes, gRes]) => {
        setMyComplaints(cRes.data.data.slice(0, 5));
        setStats(sRes.data.data);
        setGlobalStats(gRes.data.data);
      })
      .catch(() => toast.error('Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  const categoryData = (globalStats?.byCategory || []).slice(0, 7).map(({ category, _count }) => ({
    name: category.charAt(0) + category.slice(1).toLowerCase(),
    count: _count,
    fill: CATEGORY_COLORS[category] || '#718096',
  }));

  const statusData = (globalStats?.byStatus || []).map(({ status, _count }) => ({
    name: status.replace(/_/g, ' '),
    value: _count,
    fill: STATUS_COLORS[status] || '#718096',
  }));

  return (
    <div className="page">
      <div className="page-inner">

        {/* Header */}
        <div className="anim-fade-up" style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>
              {t('dashboard.welcome')}{user?.name ? `, ${user.name.split(' ')[0]}` : ''} 👋
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: 15 }}>
              {user?.district ? `📍 ${user.district}${user.state ? `, ${user.state}` : ''}` : 'Your civic activity dashboard'}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 20px', background: 'linear-gradient(135deg, #1B2A6B, #2D4099)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
            <span style={{ fontSize: 22 }}>⚡</span>
            <div>
              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 24, color: 'white', lineHeight: 1 }}>{user?.karmaPoints || 0}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>Karma Points</div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="anim-fade-up anim-d1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 14, marginBottom: 28 }}>
          {loading ? Array.from({ length: 4 }).map((_, i) => <StatSkeleton key={i} />) : [
            { value: stats?.totalComplaints || 0,                                                  label: 'Filed',           icon: TrendingUp,    color: 'var(--primary)' },
            { value: stats?.resolvedComplaints || 0,                                               label: 'Resolved',        icon: CheckCircle2,  color: 'var(--success)' },
            { value: (stats?.totalComplaints || 0) - (stats?.resolvedComplaints || 0),             label: 'Pending',         icon: Clock,         color: 'var(--warning)' },
            { value: `${stats?.resolutionRate || 0}%`,                                             label: 'Resolution Rate', icon: AlertTriangle, color: 'var(--accent)'  },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <s.icon size={16} color={s.color} />
              <div className="stat-value" style={{ color: s.color, fontSize: 26 }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="anim-fade-up anim-d2" style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Quick Actions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {QUICK_ACTIONS.map(a => (
              <Link key={a.to} to={a.to} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '18px 12px', textAlign: 'center' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                    <a.icon size={22} color={a.color} />
                  </div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 600, fontSize: 12 }}>{a.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Charts */}
        <div className="anim-fade-up anim-d3" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20, marginBottom: 28 }}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>
              National Complaint Breakdown
              {globalStats && <span style={{ fontSize: 12, fontWeight: 400, color: 'var(--muted)', marginLeft: 8 }}>({globalStats.total} total)</span>}
            </h3>
            {loading ? <Skeleton height={200} /> : categoryData.length === 0 ? (
              <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: 14 }}>No data yet</div>
            ) : (
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={categoryData} margin={{ top: 0, right: 0, left: -28, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: 'Sora, sans-serif', fill: 'var(--muted)' }} />
                  <YAxis tick={{ fontSize: 10, fill: 'var(--muted)' }} />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(27,42,107,0.04)' }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Complaints">
                    {categoryData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Status Distribution</h3>
            {loading ? <Skeleton height={200} /> : statusData.length === 0 ? (
              <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: 14 }}>No data yet</div>
            ) : (
              <ResponsiveContainer width="100%" height={210}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="42%" innerRadius={48} outerRadius={76} paddingAngle={3} dataKey="value">
                    {statusData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                  </Pie>
                  <Tooltip formatter={(v) => [v, 'complaints']} contentStyle={{ fontFamily: 'Sora, sans-serif', fontSize: 12, borderRadius: 10 }} />
                  <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 10, fontFamily: 'Sora, sans-serif' }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* My recent complaints */}
        <div className="anim-fade-up anim-d4">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 17, fontWeight: 700 }}>{t('dashboard.my_complaints')}</h2>
            <Link to="/complaints/new" className="btn btn-primary btn-sm"><PlusCircle size={13} /> New</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {loading ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />) :
              myComplaints.length === 0 ? (
                <div className="card" style={{ padding: 48, textAlign: 'center' }}>
                  <div style={{ fontSize: 48, marginBottom: 14 }}>📋</div>
                  <p style={{ color: 'var(--muted)', marginBottom: 16 }}>No complaints filed yet.</p>
                  <Link to="/complaints/new" className="btn btn-primary btn-sm">File your first complaint</Link>
                </div>
              ) : myComplaints.map(c => (
                <Link key={c.id} to={`/complaints/${c.id}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
                      <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 15, flex: 1, color: 'var(--text)' }}>{c.title}</h3>
                      <StatusBadge status={c.status} />
                    </div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                      <PriorityBadge priority={c.priority} />
                      {c.department && <span style={{ fontSize: 12, color: 'var(--muted)' }}>🏛️ {c.department}</span>}
                      <span style={{ fontSize: 12, color: 'var(--muted)' }}>📍 {c.district}</span>
                      <span style={{ fontSize: 12, color: 'var(--muted)' }}>👍 {c.voteCount}</span>
                      <span style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 'auto' }}>
                        {new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    {c.updates && c.updates.length > 0 && (
                      <div style={{ marginTop: 10, padding: '8px 12px', background: 'var(--surface)', borderRadius: 'var(--radius)', fontSize: 13, color: 'var(--muted)', borderLeft: '3px solid var(--primary)' }}>
                        📢 {c.updates[c.updates.length - 1].message}
                      </div>
                    )}
                  </div>
                </Link>
              ))
            }
          </div>

          {myComplaints.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <Link to="/map" className="btn btn-secondary btn-sm">{t('common.view_all')} →</Link>
            </div>
          )}
        </div>

        <style>{`
          @media (max-width: 700px) {
            .page-inner > div:nth-child(3) > div { grid-template-columns: repeat(2, 1fr) !important; }
            .page-inner > div:nth-child(5) { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
