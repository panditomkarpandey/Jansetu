import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, User, MapPin, Heart, Globe } from 'lucide-react';
import toast from 'react-hot-toast';
import { profileSchema, INDIAN_STATES, LIFE_EVENTS } from '../utils/validators';
import { authApi } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';

type FormData = z.infer<typeof profileSchema>;

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'bn', label: 'বাংলা' },
];

const INCOME_RANGES = [
  'Below ₹1 lakh', '₹1–2.5 lakh', '₹2.5–5 lakh', '₹5–10 lakh', 'Above ₹10 lakh',
];

const OCCUPATIONS = [
  'farmer', 'student', 'salaried employee', 'self-employed', 'vendor', 'daily wage worker',
  'homemaker', 'retired', 'unemployed', 'other',
];

const CASTES = ['SC', 'ST', 'OBC', 'GENERAL', 'MINORITY'];

export default function Profile() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, updateUser, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
  }, [isAuthenticated]);

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      state: user?.state || '',
      district: user?.district || '',
      ward: user?.ward || '',
      pincode: user?.pincode || '',
      age: user?.age,
      income: user?.income || '',
      occupation: user?.occupation || '',
      caste: user?.caste || '',
      gender: user?.gender,
      lifeEvents: user?.lifeEvents || [],
      language: user?.language || 'en',
    },
  });

  const lifeEventsValue = watch('lifeEvents') || [];

  const toggleLifeEvent = (event: string) => {
    const current = lifeEventsValue;
    const next = current.includes(event) ? current.filter(e => e !== event) : [...current, event];
    setValue('lifeEvents', next);
  };

  const onSubmit = async (data: FormData) => {
    try {
      const clean: any = {};
      Object.entries(data).forEach(([k, v]) => { if (v !== '' && v !== undefined) clean[k] = v; });
      const res = await authApi.updateProfile(clean);
      updateUser(res.data.data);
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile');
    }
  };

  return (
    <div className="page bg-pattern">
      <div className="page-inner" style={{ maxWidth: 700 }}>
        <div className="anim-fade-up" style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}>
            {t('profile.title')}
          </h1>
          <p style={{ color: 'var(--muted)' }}>{t('profile.complete_prompt')}</p>
        </div>

        {/* Karma card */}
        <div className="anim-fade-up anim-d1" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #2D4099 100%)', borderRadius: 'var(--radius-xl)', padding: 24, marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 'var(--shadow-md)' }}>
          <div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>Civic Karma Points</div>
            <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 36, color: 'white' }}>
              ⚡ {user?.karmaPoints || 0}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
              Earn points by filing complaints and RTIs
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>📞 {user?.phone}</div>
            <div style={{ fontSize: 11, padding: '4px 12px', background: 'rgba(255,255,255,0.15)', borderRadius: 999, color: 'white', fontWeight: 600 }}>
              {user?.role}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Personal info */}
          <div className="card anim-fade-up anim-d2" style={{ padding: 28, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <User size={18} color="var(--primary)" />
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700 }}>Personal Information</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="input-group">
                <label className="input-label">{t('profile.name')}</label>
                <input className="input" {...register('name')} placeholder="Your full name" />
                {errors.name && <span className="input-error">{errors.name.message}</span>}
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.email')}</label>
                <input className="input" type="email" {...register('email')} placeholder="email@example.com" />
                {errors.email && <span className="input-error">{errors.email.message}</span>}
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.age')}</label>
                <input className="input" type="number" {...register('age', { valueAsNumber: true })} placeholder="Your age" min={1} max={120} />
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.gender')}</label>
                <select className="input" {...register('gender')}>
                  <option value="">Select gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.income')}</label>
                <select className="input" {...register('income')}>
                  <option value="">Select income range</option>
                  {INCOME_RANGES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.occupation')}</label>
                <select className="input" {...register('occupation')}>
                  <option value="">Select occupation</option>
                  {OCCUPATIONS.map(o => <option key={o} value={o} style={{ textTransform: 'capitalize' }}>{o}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.caste')}</label>
                <select className="input" {...register('caste')}>
                  <option value="">Select category</option>
                  {CASTES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="card anim-fade-up anim-d3" style={{ padding: 28, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <MapPin size={18} color="var(--accent)" />
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700 }}>Location</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="input-group">
                <label className="input-label">{t('profile.state')}</label>
                <select className="input" {...register('state')}>
                  <option value="">Select state</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.district')}</label>
                <input className="input" {...register('district')} placeholder="Your district" />
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.ward')}</label>
                <input className="input" {...register('ward')} placeholder="Ward number or name" />
              </div>
              <div className="input-group">
                <label className="input-label">{t('profile.pincode')}</label>
                <input className="input" {...register('pincode')} placeholder="6-digit pincode" inputMode="numeric" maxLength={6} />
                {errors.pincode && <span className="input-error">{errors.pincode.message}</span>}
              </div>
            </div>
          </div>

          {/* Life events */}
          <div className="card anim-fade-up anim-d4" style={{ padding: 28, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Heart size={18} color="var(--danger)" />
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700 }}>Life Events</h3>
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 16 }}>Select events that apply to you — helps us find relevant welfare schemes.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {LIFE_EVENTS.map(ev => {
                const active = lifeEventsValue.includes(ev);
                return (
                  <button key={ev} type="button" onClick={() => toggleLifeEvent(ev)}
                    style={{ padding: '6px 14px', borderRadius: 999, border: `1.5px solid ${active ? 'var(--primary)' : 'var(--border)'}`, background: active ? 'var(--primary-pale)' : 'transparent', color: active ? 'var(--primary)' : 'var(--muted)', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'Sora, sans-serif', transition: 'all 0.15s', textTransform: 'capitalize' }}>
                    {active && '✓ '}{ev}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language */}
          <div className="card anim-fade-up anim-d5" style={{ padding: 28, marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <Globe size={18} color="var(--success)" />
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700 }}>Language Preference</h3>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {LANGS.map(l => {
                const active = watch('language') === l.code;
                return (
                  <button key={l.code} type="button" onClick={() => setValue('language', l.code as any)}
                    style={{ padding: '10px 20px', borderRadius: 'var(--radius)', border: `2px solid ${active ? 'var(--primary)' : 'var(--border)'}`, background: active ? 'var(--primary)' : 'transparent', color: active ? 'white' : 'var(--text)', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Sora, sans-serif', transition: 'all 0.15s' }}>
                    {l.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={isSubmitting}>
            {isSubmitting ? <><div className="spinner" /> {t('profile.saving')}</> : <><Save size={18} /> {t('profile.save')}</>}
          </button>
        </form>
      </div>
    </div>
  );
}
