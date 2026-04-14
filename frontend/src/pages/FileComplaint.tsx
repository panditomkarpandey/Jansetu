import { useState, useRef } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mic, MicOff, MapPin, Camera, X, ArrowLeft, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { complaintSchema, INDIAN_STATES } from '../utils/validators';
import { complaintApi } from '../services/api';
import { useVoice } from '../hooks/useVoice';
import { useAppStore } from '../store/appStore';
import { z } from 'zod';

type FormData = z.infer<typeof complaintSchema>;

export default function FileComplaint() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { userLocation, setUserLocation } = useAppStore();
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(complaintSchema),
  });

  const titleValue = watch('title');

  const { isListening, startListening, stopListening, isSupported } = useVoice({
    onResult: (text) => {
      const current = watch('description') || '';
      setValue('description', current ? `${current} ${text}` : text);
    },
  });

  const handleGetLocation = () => {
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoLoading(false);
        toast.success('Location captured!');
      },
      () => { toast.error('Could not get location'); setGeoLoading(false); },
      { timeout: 8000 }
    );
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (photos.length + files.length > 3) { toast.error('Maximum 3 photos allowed'); return; }
    const newFiles = files.slice(0, 3 - photos.length);
    setPhotos(prev => [...prev, ...newFiles]);
    newFiles.forEach(f => {
      const reader = new FileReader();
      reader.onload = (ev) => setPreviews(prev => [...prev, ev.target?.result as string]);
      reader.readAsDataURL(f);
    });
  };

  const removePhoto = (idx: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== idx));
    setPreviews(prev => prev.filter((_, i) => i !== idx));
  };

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => { if (v !== undefined && v !== '') fd.append(k, String(v)); });
      if (userLocation) {
        fd.append('lat', String(userLocation.lat));
        fd.append('lng', String(userLocation.lng));
      }
      photos.forEach(p => fd.append('photos', p));

      await complaintApi.create(fd);
      toast.success(t('complaint.success'));
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to submit complaint');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page bg-pattern">
      <div className="page-inner" style={{ maxWidth: 680 }}>
        {/* Header */}
        <div className="anim-fade-up" style={{ marginBottom: 28 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 12, padding: '6px 0' }}>
            <ArrowLeft size={16} /> Back
          </button>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>
            {t('complaint.file')}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 14 }}>
            AI will automatically categorize your complaint and route it to the right department.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="card anim-fade-up anim-d1" style={{ padding: 28, marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, marginBottom: 20 }}>Complaint Details</h3>

            {/* Email */}
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label">Email Address *</label>
              <input className="input" type="email" {...register('email')} placeholder="your.email@example.com" />
              {errors.email && <span className="input-error">{errors.email.message}</span>}
              <span style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, display: 'block' }}>📧 We'll send complaint confirmation and status updates to this email</span>
            </div>

            {/* Title */}
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label">{t('complaint.title_label')} *</label>
              <input className="input" {...register('title')} placeholder={t('complaint.title_placeholder')} />
              {errors.title && <span className="input-error">{errors.title.message}</span>}
              {titleValue && <span className="input-hint">{titleValue.length}/200</span>}
            </div>

            {/* Description with voice */}
            <div className="input-group" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="input-label">{t('complaint.desc_label')} *</label>
                {isSupported && (
                  <button type="button" onClick={isListening ? stopListening : startListening}
                    style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: isListening ? 'var(--danger)' : 'var(--primary)', background: isListening ? 'var(--danger-soft)' : 'var(--primary-pale)', border: 'none', borderRadius: 999, padding: '4px 12px', cursor: 'pointer' }}>
                    {isListening ? <><MicOff size={13} /> Stop</> : <><Mic size={13} /> Voice</>}
                  </button>
                )}
              </div>
              <textarea className="input" {...register('description')} placeholder={t('complaint.desc_placeholder')} rows={4}
                style={{ resize: 'vertical', background: isListening ? 'rgba(229,62,62,0.03)' : undefined, borderColor: isListening ? 'var(--danger)' : undefined }} />
              {isListening && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--danger)', marginTop: 4 }}>
                  <span className="live-dot" style={{ background: 'var(--danger)' }} /> Listening... speak now
                </div>
              )}
              {errors.description && <span className="input-error">{errors.description.message}</span>}
            </div>

            {/* Photos */}
            <div className="input-group">
              <label className="input-label">{t('complaint.photos_label')}</label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {previews.map((p, i) => (
                  <div key={i} style={{ position: 'relative', width: 80, height: 80 }}>
                    <img src={p} alt={`Photo ${i+1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius)', border: '2px solid var(--border)' }} />
                    <button type="button" onClick={() => removePhoto(i)} style={{ position: 'absolute', top: -6, right: -6, width: 20, height: 20, borderRadius: '50%', background: 'var(--danger)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                      <X size={11} />
                    </button>
                  </div>
                ))}
                {photos.length < 3 && (
                  <button type="button" onClick={() => fileInputRef.current?.click()}
                    style={{ width: 80, height: 80, border: '2px dashed var(--border)', borderRadius: 'var(--radius)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, color: 'var(--muted)', transition: 'all 0.15s' }}>
                    <Camera size={20} />
                    <span style={{ fontSize: 10 }}>Add Photo</span>
                  </button>
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={handlePhotoChange} />
            </div>
          </div>

          {/* Location */}
          <div className="card anim-fade-up anim-d2" style={{ padding: 28, marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, marginBottom: 20 }}>Location</h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              <div className="input-group">
                <label className="input-label">{t('complaint.state_label')} *</label>
                <select className="input" {...register('state')}>
                  <option value="">Select state</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && <span className="input-error">{errors.state.message}</span>}
              </div>
              <div className="input-group">
                <label className="input-label">{t('complaint.district_label')} *</label>
                <input className="input" {...register('district')} placeholder="e.g. Patna" />
                {errors.district && <span className="input-error">{errors.district.message}</span>}
              </div>
            </div>

            <div className="input-group" style={{ marginBottom: 12 }}>
              <label className="input-label">{t('complaint.ward_label')} *</label>
              <input className="input" {...register('ward')} placeholder="e.g. Ward 14, Kankarbagh" />
              {errors.ward && <span className="input-error">{errors.ward.message}</span>}
            </div>

            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label">{t('complaint.address_label')}</label>
              <input className="input" {...register('address')} placeholder="Street address or landmark" />
            </div>

            <button type="button" className="btn btn-secondary btn-sm" onClick={handleGetLocation} disabled={geoLoading}>
              {geoLoading ? <><div className="spinner spinner-dark" /> Getting location...</> : <><MapPin size={14} /> {t('complaint.use_location')}</>}
            </button>
            {userLocation && (
              <span style={{ fontSize: 12, color: 'var(--success)', marginLeft: 12, fontWeight: 600 }}>
                ✓ Location captured ({userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)})
              </span>
            )}
          </div>

          {/* Submit */}
          <div className="anim-fade-up anim-d3">
            <div style={{ background: 'var(--primary-pale)', border: '1px solid rgba(27,42,107,0.15)', borderRadius: 'var(--radius)', padding: '12px 16px', marginBottom: 16, fontSize: 13, color: 'var(--primary)' }}>
              ✨ <strong>AI-powered:</strong> Your complaint will be automatically categorized, assigned to the right department, and given a priority level.
            </div>
            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={submitting}>
              {submitting ? <><div className="spinner" /> {t('complaint.submitting')}</> : <><Send size={18} /> {t('complaint.submit')}</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
