import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PlusCircle, Filter, X } from 'lucide-react';
import { complaintApi } from '../services/api';
import { WardMap, CATEGORY_COLORS } from '../components/map/WardMap';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge';
import { CardSkeleton } from '../components/ui/Skeleton';
import { Complaint, ComplaintStats } from '../types';
import { CATEGORIES, CATEGORY_LABELS, INDIAN_STATES } from '../utils/validators';
import toast from 'react-hot-toast';

export default function ComplaintMap() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<ComplaintStats | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selected, setSelected] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [listLoading, setListLoading] = useState(false);
  const [filters, setFilters] = useState({ district: '', category: '', status: '', state: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadStats();
    loadComplaints(1, true);
  }, []);

  useEffect(() => {
    loadComplaints(1, true);
  }, [filters]);

  const loadStats = async () => {
    try {
      const res = await complaintApi.getStats(filters.district ? { district: filters.district } : {});
      setStats(res.data.data);
    } catch { /* ignore */ }
  };

  const loadComplaints = async (pg: number, reset = false) => {
    setListLoading(true);
    if (reset) setLoading(true);
    try {
      const params: any = { page: pg, limit: 20 };
      if (filters.district) params.district = filters.district;
      if (filters.category) params.category = filters.category;
      if (filters.status) params.status = filters.status;
      if (filters.state) params.state = filters.state;

      const res = await complaintApi.getAll(params);
      const data = res.data;
      if (reset) setComplaints(data.data);
      else setComplaints(prev => [...prev, ...data.data]);
      setHasMore(data.pagination.hasNext);
      setPage(pg);
    } catch {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
      setListLoading(false);
    }
  };

  const handleSelectMap = async (id: string) => {
    try {
      const res = await complaintApi.getById(id);
      setSelected(res.data.data);
    } catch { /* ignore */ }
  };

  const handleVote = async (id: string) => {
    try {
      await complaintApi.vote(id);
      setComplaints(prev => prev.map(c => c.id === id ? { ...c, voteCount: c.voteCount + 1 } : c));
      if (selected?.id === id) setSelected(prev => prev ? { ...prev, voteCount: prev.voteCount + 1 } : prev);
      toast.success('Vote recorded!');
    } catch {
      toast.error('Please login to vote');
    }
  };

  const mapPoints = stats?.mapPoints || [];

  return (
    <div className="page">
      <div className="page-inner" style={{ padding: '24px 20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 24, fontWeight: 800, color: 'var(--primary)' }}>{t('nav.complaints')}</h1>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>
              {stats ? `${stats.total.toLocaleString()} complaints across India` : 'Loading...'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter size={14} /> Filters
            </button>
            <Link to="/complaints/new" className="btn btn-primary btn-sm">
              <PlusCircle size={14} /> File Complaint
            </Link>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="card anim-fade-up" style={{ padding: 20, marginBottom: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
              <select className="input" value={filters.state} onChange={e => setFilters(f => ({ ...f, state: e.target.value }))}>
                <option value="">All States</option>
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <input className="input" placeholder="District" value={filters.district} onChange={e => setFilters(f => ({ ...f, district: e.target.value }))} />
              <select className="input" value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}>
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
              </select>
              <select className="input" value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
                <option value="">All Statuses</option>
                {['OPEN','IN_REVIEW','IN_PROGRESS','RESOLVED','REJECTED','ESCALATED'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <button className="btn btn-ghost btn-sm" onClick={() => setFilters({ district:'', category:'', status:'', state:'' })}>
                <X size={14} /> Clear
              </button>
            </div>
          </div>
        )}

        {/* Category stats */}
        {stats && stats.byCategory && (
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 20, paddingBottom: 4 }}>
            {stats.byCategory.slice(0, 6).map(({ category, _count }) => (
              <button key={category} onClick={() => setFilters(f => ({ ...f, category: f.category === category ? '' : category }))}
                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 999, border: `2px solid ${filters.category === category ? CATEGORY_COLORS[category] : 'var(--border)'}`, background: filters.category === category ? `${CATEGORY_COLORS[category]}15` : 'var(--card)', cursor: 'pointer', whiteSpace: 'nowrap', fontSize: 13, fontWeight: 600, fontFamily: 'Sora, sans-serif', color: filters.category === category ? CATEGORY_COLORS[category] : 'var(--text)', transition: 'all 0.15s' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: CATEGORY_COLORS[category] }} />
                {CATEGORY_LABELS[category]} <span style={{ color: 'var(--muted)', fontWeight: 400 }}>({_count})</span>
              </button>
            ))}
          </div>
        )}

        {/* Map + List layout */}
        <div className="map-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)', gap: 20, alignItems: 'start' }}>
          {/* Map */}
          <div style={{ position: 'sticky', top: 'calc(var(--nav-height) + 16px)', height: 520, borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            <WardMap points={mapPoints} onSelect={handleSelectMap} />
          </div>

          {/* List */}
          <div>
            {selected && (
              <div className="card anim-fade-up" style={{ padding: 20, marginBottom: 16, borderLeft: '4px solid var(--accent)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 16 }}>{selected.title}</h3>
                  <button className="btn btn-ghost btn-icon" style={{ padding: 4 }} onClick={() => setSelected(null)}>
                    <X size={16} />
                  </button>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 12 }}>{selected.description}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                  <StatusBadge status={selected.status} />
                  <PriorityBadge priority={selected.priority} />
                </div>
                {selected.photoUrls && selected.photoUrls.length > 0 && (
                  <img src={selected.photoUrls[0]} alt="complaint" style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 'var(--radius)', marginBottom: 12 }} />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>👍 {selected.voteCount} votes</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleVote(selected.id)}>
                      Support
                    </button>
                    <Link to={`/complaints/${selected.id}`} className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                      View Detail →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: selected ? 340 : 520, overflowY: 'auto', paddingRight: 4 }}>
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
              ) : complaints.map(c => (
                <div
                  key={c.id}
                  className="card"
                  style={{ padding: 16, cursor: 'pointer', borderLeft: `3px solid ${CATEGORY_COLORS[c.category] || '#718096'}` }}
                  onClick={() => setSelected(c)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                    <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 14, flex: 1 }}>{c.title}</h3>
                    <StatusBadge status={c.status} />
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: CATEGORY_COLORS[c.category], fontWeight: 600 }}>{CATEGORY_LABELS[c.category]}</span>
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>📍 {c.district}</span>
                    <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 'auto' }}>👍 {c.voteCount}</span>
                  </div>
                </div>
              ))}
              {hasMore && !loading && (
                <button className="btn btn-secondary btn-sm btn-full" onClick={() => loadComplaints(page + 1)} disabled={listLoading}>
                  {listLoading ? 'Loading...' : 'Load more'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile stacked layout override */}
        <style>{`
          @media (max-width: 900px) {
            .map-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
