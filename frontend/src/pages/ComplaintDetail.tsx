import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ThumbsUp, MapPin, Calendar, Building, User, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { complaintApi } from '../services/api';
import { Complaint } from '../types';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge';
import { CardSkeleton, Skeleton } from '../components/ui/Skeleton';
import { CATEGORY_COLORS } from '../components/map/WardMap';
import { CATEGORY_LABELS } from '../utils/validators';
import { useAuthStore } from '../store/authStore';
import { Modal } from '../components/ui/Modal';
import { WardMap } from '../components/map/WardMap';

export default function ComplaintDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting]   = useState(false);
  const [photoModal, setPhotoModal] = useState<string | null>(null);
  const [statusModal, setStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [statusMsg, setStatusMsg]   = useState('');
  const [updating, setUpdating]     = useState(false);

  useEffect(() => {
    if (!id) return;
    complaintApi.getById(id)
      .then(res => setComplaint(res.data.data))
      .catch(() => { toast.error('Complaint not found'); navigate('/map'); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleVote = async () => {
    if (!isAuthenticated) { toast.error('Please login to vote'); return; }
    if (!complaint) return;
    setVoting(true);
    try {
      const res = await complaintApi.vote(complaint.id);
      const voted = res.data.data.voted;
      setComplaint(prev => prev ? { ...prev, voteCount: prev.voteCount + (voted ? 1 : -1) } : prev);
      toast.success(voted ? 'Vote recorded!' : 'Vote removed');
    } catch {
      toast.error('Failed to vote');
    } finally {
      setVoting(false);
    }
  };

  const handleUpdateStatus = async () => {
    if (!newStatus || !statusMsg.trim()) { toast.error('Please fill all fields'); return; }
    setUpdating(true);
    try {
      const res = await complaintApi.updateStatus(complaint!.id, { status: newStatus, message: statusMsg });
      setComplaint(res.data.data);
      setStatusModal(false);
      setNewStatus(''); setStatusMsg('');
      toast.success('Status updated!');
    } catch {
      toast.error('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const isAdmin = user?.role === 'ADMIN';
  const isOwner = user?.id === complaint?.userId;

  if (loading) {
    return (
      <div className="page">
        <div className="page-inner" style={{ maxWidth: 800 }}>
          <Skeleton height={32} width={200} style={{ marginBottom: 24 }} />
          <CardSkeleton />
          <div style={{ marginTop: 20 }}><CardSkeleton /></div>
        </div>
      </div>
    );
  }

  if (!complaint) return null;

  const catColor = CATEGORY_COLORS[complaint.category] || '#718096';

  return (
    <div className="page">
      <div className="page-inner" style={{ maxWidth: 800 }}>

        {/* Back button */}
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 20, padding: '6px 0' }}>
          <ArrowLeft size={16} /> Back to Map
        </button>

        {/* Main card */}
        <div className="card anim-fade-up" style={{ padding: 32, marginBottom: 20 }}>
          {/* Category stripe */}
          <div style={{ height: 4, background: catColor, borderRadius: 99, marginBottom: 24, width: 60 }} />

          {/* Title + badges */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              <StatusBadge status={complaint.status} />
              <PriorityBadge priority={complaint.priority} />
              <span style={{ padding: '4px 10px', borderRadius: 999, background: `${catColor}18`, color: catColor, fontSize: 12, fontWeight: 600, fontFamily: 'Sora, sans-serif' }}>
                {CATEGORY_LABELS[complaint.category]}
              </span>
            </div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 24, fontWeight: 800, color: 'var(--primary)', lineHeight: 1.3 }}>
              {complaint.title}
            </h1>
          </div>

          {/* Meta row */}
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 20, padding: '16px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
            {[
              { icon: MapPin,    label: `${complaint.ward}, ${complaint.district}, ${complaint.state}` },
              { icon: Building,  label: complaint.department || 'Department TBD' },
              { icon: Calendar,  label: new Date(complaint.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) },
              { icon: User,      label: complaint.user?.name || 'Anonymous Citizen' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--muted)' }}>
                <Icon size={14} />
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <p style={{ color: 'var(--text)', lineHeight: 1.75, fontSize: 15, marginBottom: 24 }}>
            {complaint.description}
          </p>

          {/* Photos */}
          {complaint.photoUrls.length > 0 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
              {complaint.photoUrls.map((url, i) => (
                <img
                  key={i} src={url} alt={`Evidence ${i + 1}`}
                  onClick={() => setPhotoModal(url)}
                  style={{ width: 160, height: 120, objectFit: 'cover', borderRadius: 'var(--radius)', border: '2px solid var(--border)', cursor: 'pointer', transition: 'transform 0.2s' }}
                  onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.03)')}
                  onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
              ))}
            </div>
          )}

          {/* Map snippet */}
          {complaint.lat && complaint.lng && (
            <div style={{ height: 220, borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 24, boxShadow: 'var(--shadow-sm)' }}>
              <WardMap
                points={[{ id: complaint.id, lat: complaint.lat, lng: complaint.lng, category: complaint.category, title: complaint.title, status: complaint.status }]}
                center={[complaint.lat, complaint.lng]}
                zoom={15}
              />
            </div>
          )}

          {/* Vote + actions */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${voting ? 'btn-secondary' : 'btn-secondary'}`}
              onClick={handleVote}
              disabled={voting}
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            >
              {voting ? <div className="spinner spinner-dark" /> : <ThumbsUp size={14} />}
              Support this issue
              <span style={{ background: 'var(--primary-pale)', color: 'var(--primary)', padding: '1px 8px', borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
                {complaint.voteCount}
              </span>
            </button>

            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                navigator.share?.({
                  title: complaint.title,
                  text: `Help resolve: ${complaint.title} in ${complaint.district}`,
                  url: window.location.href,
                }).catch(() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success('Link copied!');
                });
              }}
            >
              Share
            </button>

            {(isAdmin || isOwner) && (
              <button className="btn btn-primary btn-sm" onClick={() => setStatusModal(true)}>
                Update Status
              </button>
            )}
          </div>
        </div>

        {/* Updates timeline */}
        {complaint.updates && complaint.updates.length > 0 && (
          <div className="card anim-fade-up anim-d2" style={{ padding: 28 }}>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>
              Update Timeline ({complaint.updates.length})
            </h2>
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{ position: 'absolute', left: 16, top: 8, bottom: 8, width: 2, background: 'var(--border)' }} />

              {complaint.updates.map((update, i) => (
                <div key={update.id} style={{ display: 'flex', gap: 16, marginBottom: i < complaint.updates!.length - 1 ? 24 : 0 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', background: i === 0 ? 'var(--primary)' : 'var(--card)',
                    border: `2px solid ${i === 0 ? 'var(--primary)' : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, zIndex: 1,
                    color: i === 0 ? 'white' : 'var(--muted)', fontSize: 12, fontWeight: 700,
                  }}>
                    {i === 0 ? '✓' : i + 1}
                  </div>
                  <div style={{ flex: 1, paddingBottom: 4 }}>
                    <p style={{ color: 'var(--text)', fontSize: 14, lineHeight: 1.6, marginBottom: 6 }}>
                      {update.message}
                    </p>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: 'var(--muted)' }}>
                      <Clock size={11} />
                      {new Date(update.createdAt).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {complaint.updates?.length === 0 && (
          <div className="card anim-fade-up anim-d2" style={{ padding: 32, textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>📬</div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>No updates yet. The department has been notified.</p>
          </div>
        )}
      </div>

      {/* Photo lightbox */}
      <Modal isOpen={!!photoModal} onClose={() => setPhotoModal(null)} size="lg">
        <div style={{ padding: 0 }}>
          <img src={photoModal || ''} alt="Evidence" style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', display: 'block' }} />
        </div>
      </Modal>

      {/* Status update modal */}
      <Modal isOpen={statusModal} onClose={() => setStatusModal(false)} title="Update Complaint Status">
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="input-group">
            <label className="input-label">New Status</label>
            <select className="input" value={newStatus} onChange={e => setNewStatus(e.target.value)}>
              <option value="">Select status</option>
              {['IN_REVIEW','IN_PROGRESS','RESOLVED','REJECTED','ESCALATED'].map(s => (
                <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Update Message</label>
            <textarea
              className="input" rows={3}
              placeholder="Describe what action has been taken..."
              value={statusMsg} onChange={e => setStatusMsg(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setStatusModal(false)}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={handleUpdateStatus} disabled={updating}>
              {updating ? <><div className="spinner" />Updating...</> : 'Update Status'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
