import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { mlaApi } from '../services/api';
import { MLA } from '../types';
import { CardSkeleton } from '../components/ui/Skeleton';
import { INDIAN_STATES } from '../utils/validators';

const ScoreBar = ({ score }: { score: number }) => {
  const color = score >= 75 ? 'var(--success)' : score >= 50 ? 'var(--warning)' : 'var(--danger)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ flex: 1, height: 8, background: 'var(--border)', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${score}%`, background: color, borderRadius: 999, transition: 'width 0.6s ease' }} />
      </div>
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 15, color, minWidth: 36 }}>{score}</span>
    </div>
  );
};

const PARTY_COLORS: Record<string, string> = {
  BJP: '#FF6B00', INC: '#1B2A6B', SP: '#DD0000', BSP: '#0000CC',
  'JD(S)': '#006600', LDF: '#CC0000', JMM: '#FF8800', AAP: '#0066CC',
};

export default function MLAScorecard() {
  const { t } = useTranslation();
  const [mlas, setMlas] = useState<MLA[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [selected, setSelected] = useState<MLA | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        await mlaApi.seed();
        const res = await mlaApi.getAll();
        setMlas(res.data.data);
      } catch {
        toast.error('Failed to load MLAs');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = mlas.filter(m => {
    const q = search.toLowerCase();
    const matchSearch = !q || m.name.toLowerCase().includes(q) || m.constituency.toLowerCase().includes(q) || m.party.toLowerCase().includes(q);
    const matchState = !stateFilter || m.state === stateFilter;
    return matchSearch && matchState;
  });

  return (
    <div className="page">
      <div className="page-inner">
        {/* Header */}
        <div className="anim-fade-up" style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 30, fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}>
            {t('mla.title')}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 15 }}>{t('mla.subtitle')}</p>
        </div>

        {/* Search + filter */}
        <div className="anim-fade-up anim-d1" style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input className="input" style={{ paddingLeft: 40 }} placeholder="Search MLA, constituency, party..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="input" style={{ maxWidth: 200 }} value={stateFilter} onChange={e => setStateFilter(e.target.value)}>
            <option value="">All States</option>
            {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Top performers banner */}
        {!loading && mlas.length > 0 && (
          <div className="anim-fade-up anim-d2" style={{ display: 'flex', gap: 12, marginBottom: 28, overflowX: 'auto', paddingBottom: 4 }}>
            {mlas.sort((a,b) => b.civicScore - a.civicScore).slice(0, 3).map((m, i) => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', whiteSpace: 'nowrap', cursor: 'pointer' }} onClick={() => setSelected(m)}>
                <span style={{ fontSize: 20 }}>{['🥇','🥈','🥉'][i]}</span>
                <div>
                  <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 13 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{m.constituency} · Score: <strong style={{ color: 'var(--success)' }}>{m.civicScore}</strong></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MLA Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
          ) : filtered.length === 0 ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 60 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p style={{ color: 'var(--muted)' }}>No MLAs found matching your search.</p>
            </div>
          ) : (
            filtered.map((m, i) => {
              const partyColor = PARTY_COLORS[m.party] || 'var(--muted)';
              const isSelected = selected?.id === m.id;
              return (
                <div key={m.id} className={`card anim-fade-up anim-d${(i%4)+1}`}
                  style={{ padding: 24, cursor: 'pointer', borderColor: isSelected ? 'var(--accent)' : undefined, borderWidth: isSelected ? 2 : 1 }}
                  onClick={() => setSelected(isSelected ? null : m)}>

                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 17, marginBottom: 4 }}>{m.name}</h3>
                      <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 6 }}>{m.constituency}, {m.state}</p>
                      <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 999, background: `${partyColor}20`, color: partyColor, fontSize: 12, fontWeight: 700, fontFamily: 'Sora, sans-serif' }}>
                        {m.party}
                      </span>
                    </div>
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--border)' }} />
                    ) : (
                      <div style={{ width: 52, height: 52, borderRadius: '50%', background: `${partyColor}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, border: `3px solid ${partyColor}30` }}>
                        {m.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  {/* Civic score */}
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', fontFamily: 'Sora, sans-serif', textTransform: 'uppercase', letterSpacing: 0.5 }}>{t('mla.civic_score')}</span>
                      {m.civicScore >= 70 ? <TrendingUp size={14} color="var(--success)" /> : <TrendingDown size={14} color="var(--danger)" />}
                    </div>
                    <ScoreBar score={m.civicScore} />
                  </div>

                  {/* Stats */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ background: 'var(--success-soft)', borderRadius: 'var(--radius)', padding: '10px 14px', textAlign: 'center' }}>
                      <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--success)' }}>{m.resolvedCount}</div>
                      <div style={{ fontSize: 11, color: 'var(--success)', fontWeight: 600, marginTop: 2 }}>{t('mla.resolved')}</div>
                    </div>
                    <div style={{ background: 'var(--warning-soft)', borderRadius: 'var(--radius)', padding: '10px 14px', textAlign: 'center' }}>
                      <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--warning)' }}>{m.pendingCount}</div>
                      <div style={{ fontSize: 11, color: 'var(--warning)', fontWeight: 600, marginTop: 2 }}>{t('mla.pending')}</div>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {isSelected && m.complaintStats && (
                    <div className="anim-fade-in" style={{ marginTop: 16, padding: '12px 16px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>Complaint Breakdown</div>
                      {m.complaintStats.map(s => (
                        <div key={s.status} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
                          <span>{s.status}</span>
                          <strong>{s._count}</strong>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
