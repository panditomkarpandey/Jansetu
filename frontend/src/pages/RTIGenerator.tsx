import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FileText, Download, Clock, CheckCircle, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { rtiApi } from '../services/api';
import { RTIRequest } from '../types';
import { rtiSchema, INDIAN_STATES } from '../utils/validators';
import { TableRowSkeleton } from '../components/ui/Skeleton';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';
import { z } from 'zod';

type FormData = z.infer<typeof rtiSchema>;

const COMMON_DEPTS = [
  'Municipal Corporation', 'Public Works Department (PWD)', 'State Election Commission',
  'District Collector Office', 'Police Department', 'Education Department',
  'Health Department', 'Revenue Department', 'Transport Department',
  'Water & Sanitation Board', 'Electricity Board', 'Food & Civil Supplies',
];

const STATUS_CONFIG: Record<string, { color: string; icon: string }> = {
  DRAFT:        { color: 'var(--muted)',    icon: '📝' },
  FILED:        { color: 'var(--primary)',  icon: '📤' },
  ACKNOWLEDGED: { color: 'var(--warning)',  icon: '📋' },
  RESPONDED:    { color: 'var(--success)',  icon: '✅' },
};

export default function RTIGenerator() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();
  const [myRTIs, setMyRTIs] = useState<RTIRequest[]>([]);
  const [rtisLoading, setRtisLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<RTIRequest | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(rtiSchema),
  });

  const detailsValue = watch('details');

  useEffect(() => {
    if (isAuthenticated) loadMyRTIs();
  }, [isAuthenticated]);

  const loadMyRTIs = async () => {
    setRtisLoading(true);
    try {
      const res = await rtiApi.getMy();
      setMyRTIs(res.data.data);
    } catch { /* ignore */ } finally {
      setRtisLoading(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    setGenerating(true);
    setGenerated(null);
    try {
      const res = await rtiApi.generate(data);
      setGenerated(res.data.data);
      setMyRTIs(prev => [res.data.data, ...prev]);
      toast.success('RTI application generated!');
      reset();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to generate RTI');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = async (id: string, subject: string) => {
    setDownloadingId(id);
    try {
      const res = await rtiApi.downloadPdf(id);
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `RTI_${subject.slice(0, 30).replace(/\s/g, '_')}.pdf`; a.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error('Failed to download PDF');
    } finally {
      setDownloadingId(null);
    }
  };

  const markFiled = async (id: string) => {
    try {
      await rtiApi.updateStatus(id, 'FILED');
      setMyRTIs(prev => prev.map(r => r.id === id ? { ...r, status: 'FILED' as const, filedAt: new Date().toISOString() } : r));
      toast.success('Marked as filed!');
    } catch {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="page">
      <div className="page-inner">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 0.9fr)', gap: 32, alignItems: 'start' }}>

          {/* Left: Form */}
          <div>
            <div className="anim-fade-up" style={{ marginBottom: 28 }}>
              <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}>
                {t('rti.title')}
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: 15 }}>{t('rti.subtitle')}</p>
            </div>

            {!isAuthenticated ? (
              <div className="card" style={{ padding: 32, textAlign: 'center' }}>
                <FileText size={40} color="var(--muted)" style={{ margin: '0 auto 16px' }} />
                <p style={{ color: 'var(--muted)', marginBottom: 16 }}>Please login to generate RTI applications.</p>
                <Link to="/login" className="btn btn-primary">Login to Continue</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="card anim-fade-up anim-d1" style={{ padding: 28 }}>
                  <div className="input-group" style={{ marginBottom: 16 }}>
                    <label className="input-label">{t('rti.subject_label')} *</label>
                    <input className="input" {...register('subject')} placeholder={t('rti.subject_placeholder')} />
                    {errors.subject && <span className="input-error">{errors.subject.message}</span>}
                  </div>

                  <div className="input-group" style={{ marginBottom: 16 }}>
                    <label className="input-label">{t('rti.dept_label')} *</label>
                    <input className="input" list="dept-list" {...register('department')} placeholder={t('rti.dept_placeholder')} />
                    <datalist id="dept-list">
                      {COMMON_DEPTS.map(d => <option key={d} value={d} />)}
                    </datalist>
                    {errors.department && <span className="input-error">{errors.department.message}</span>}
                  </div>

                  <div className="input-group" style={{ marginBottom: 16 }}>
                    <label className="input-label">{t('rti.state_label')} *</label>
                    <select className="input" {...register('state')}>
                      <option value="">Select state</option>
                      {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.state && <span className="input-error">{errors.state.message}</span>}
                  </div>

                  <div className="input-group" style={{ marginBottom: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label className="input-label">{t('rti.details_label')} *</label>
                      <span style={{ fontSize: 12, color: 'var(--muted)' }}>{detailsValue?.length || 0}/2000</span>
                    </div>
                    <textarea className="input" {...register('details')} placeholder={t('rti.details_placeholder')} rows={5} />
                    {errors.details && <span className="input-error">{errors.details.message}</span>}
                  </div>

                  <div style={{ background: 'var(--primary-pale)', borderRadius: 'var(--radius)', padding: '10px 14px', marginBottom: 16, fontSize: 13, color: 'var(--primary)' }}>
                    ✨ AI will generate a legally valid RTI application in formal language under RTI Act 2005.
                  </div>

                  <button type="submit" className="btn btn-primary btn-full" disabled={generating}>
                    {generating ? <><div className="spinner" /> {t('rti.generating')}</> : <><Send size={16} /> {t('rti.generate')}</>}
                  </button>
                </div>
              </form>
            )}

            {/* Generated RTI preview */}
            {generated && (
              <div className="card anim-fade-up" style={{ padding: 24, marginTop: 20, border: '2px solid var(--success)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <CheckCircle size={20} color="var(--success)" />
                    <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, color: 'var(--success)' }}>RTI Application Ready</h3>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => handleDownload(generated.id, generated.subject)} disabled={downloadingId === generated.id}>
                    {downloadingId === generated.id ? <><div className="spinner" /> Generating...</> : <><Download size={14} /> {t('rti.download_pdf')}</>}
                  </button>
                </div>
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: 16, maxHeight: 300, overflowY: 'auto' }}>
                  <pre style={{ fontFamily: 'Noto Sans, sans-serif', fontSize: 13, color: 'var(--text)', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
                    {generated.draftText}
                  </pre>
                </div>
                {generated.dueDate && (
                  <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--warning)', fontWeight: 600 }}>
                    <Clock size={14} />
                    Response due: {new Date(generated.dueDate).toLocaleDateString('en-IN')}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: My RTIs */}
          <div className="anim-fade-up anim-d2">
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 20, fontWeight: 700, marginBottom: 20 }}>{t('rti.my_rtis')}</h2>

            {!isAuthenticated ? (
              <div className="card" style={{ padding: 24, textAlign: 'center' }}>
                <p style={{ color: 'var(--muted)' }}>Login to see your RTI history</p>
              </div>
            ) : (
              <div className="card" style={{ overflow: 'hidden' }}>
                {rtisLoading ? (
                  <TableRowSkeleton rows={3} />
                ) : myRTIs.length === 0 ? (
                  <div style={{ padding: 40, textAlign: 'center' }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📄</div>
                    <p style={{ color: 'var(--muted)', fontSize: 14 }}>No RTI applications yet. Generate your first one!</p>
                  </div>
                ) : (
                  myRTIs.map((rti, i) => {
                    const cfg = STATUS_CONFIG[rti.status];
                    return (
                      <div key={rti.id} style={{ padding: '16px 20px', borderBottom: i < myRTIs.length - 1 ? '1px solid var(--border)' : 'none' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                          <h4 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 14, flex: 1 }}>{rti.subject}</h4>
                          <span style={{ fontSize: 12, color: cfg.color, fontWeight: 600, whiteSpace: 'nowrap' }}>{cfg.icon} {rti.status}</span>
                        </div>
                        <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 10 }}>{rti.department} · {rti.state}</p>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => handleDownload(rti.id, rti.subject)} disabled={downloadingId === rti.id}>
                            {downloadingId === rti.id ? '...' : <><Download size={12} /> PDF</>}
                          </button>
                          {rti.status === 'DRAFT' && (
                            <button className="btn btn-primary btn-sm" onClick={() => markFiled(rti.id)}>
                              <Send size={12} /> {t('rti.filed')}
                            </button>
                          )}
                          {rti.dueDate && (
                            <span style={{ fontSize: 11, color: 'var(--warning)', alignSelf: 'center', fontWeight: 600 }}>
                              <Clock size={11} style={{ display: 'inline', marginRight: 3 }} />
                              Due: {new Date(rti.dueDate).toLocaleDateString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile stacking */}
        <style>{`
          @media (max-width: 900px) {
            .rti-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
