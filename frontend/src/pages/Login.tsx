import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { Phone, ArrowRight, ArrowLeft, Shield } from 'lucide-react';
import { setupRecaptcha, sendOTP, verifyOTP } from '../services/firebase';
import { useAuthStore } from '../store/authStore';
import type { ConfirmationResult, RecaptchaVerifier } from 'firebase/auth';

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setToken, fetchMe, isAuthenticated } = useAuthStore();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const confirmationRef = useRef<ConfirmationResult | null>(null);
  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
    
    // Cleanup function
    return () => {
      const container = document.getElementById('recaptcha-container');
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [isAuthenticated]);

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  const handleSendOTP = async () => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      toast.error('Enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    try {
      // Clean up previous recaptcha if exists
      const container = document.getElementById('recaptcha-container');
      if (container) {
        container.innerHTML = '';
      }
      
      recaptchaRef.current = setupRecaptcha('recaptcha-container');
      confirmationRef.current = await sendOTP(cleaned, recaptchaRef.current);
      setStep('otp');
      setCountdown(30);
      toast.success(`${t('login.otp_sent')} +91${cleaned}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to send OTP');
      setStep('phone');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) { toast.error('Enter the 6-digit OTP'); return; }
    if (!confirmationRef.current) { toast.error('Session expired. Please retry.'); setStep('phone'); return; }
    setLoading(true);
    try {
      const { token } = await verifyOTP(confirmationRef.current, otp);
      setToken(token);
      await fetchMe();
      toast.success('Welcome to JanSetu! 🎉');
      navigate('/dashboard');
    } catch {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    
    // Clean up before resending
    const container = document.getElementById('recaptcha-container');
    if (container) {
      container.innerHTML = '';
    }
    
    setOtp('');
    setStep('phone');
    recaptchaRef.current = null;
    confirmationRef.current = null;
    
    // Give DOM time to update before retry
    setTimeout(handleSendOTP, 150);
  };

  return (
    <div className="bg-pattern" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px 40px' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Logo */}
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18, background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 8px 32px rgba(27,42,107,0.25)',
          }}>
            <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 20, color: 'white' }}>JS</span>
          </div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}>
            {t('login.title')}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 15 }}>{t('login.subtitle')}</p>
        </div>

        {/* Card */}
        <div className="card anim-fade-up anim-d1" style={{ padding: 32 }}>
          {step === 'phone' ? (
            <>
              <div className="input-group" style={{ marginBottom: 20 }}>
                <label className="input-label">{t('login.phone_label')}</label>
                <div style={{ position: 'relative' }}>
                  <div style={{
                    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontSize: 14, fontWeight: 600, color: 'var(--text)',
                    borderRight: '1px solid var(--border)', paddingRight: 10,
                  }}>
                    🇮🇳 +91
                  </div>
                  <input
                    className="input"
                    type="tel"
                    inputMode="numeric"
                    placeholder={t('login.phone_placeholder')}
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    onKeyDown={e => e.key === 'Enter' && handleSendOTP()}
                    style={{ paddingLeft: 80 }}
                    autoFocus
                  />
                </div>
              </div>

              <button
                className="btn btn-primary btn-full"
                onClick={handleSendOTP}
                disabled={loading || phone.length !== 10}
              >
                {loading ? (
                  <><div className="spinner" />{t('login.sending')}</>
                ) : (
                  <><Phone size={16} />{t('login.send_otp')}</>
                )}
              </button>

              <div id="recaptcha-container" />
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, padding: '12px 16px', background: 'var(--success-soft)', borderRadius: 'var(--radius)', border: '1px solid rgba(10,155,106,0.2)' }}>
                <Shield size={16} color='var(--success)' />
                <span style={{ fontSize: 13, color: 'var(--success)', fontWeight: 600 }}>
                  OTP sent to +91{phone}
                </span>
              </div>

              <div className="input-group" style={{ marginBottom: 20 }}>
                <label className="input-label">{t('login.otp_label')}</label>
                <input
                  className="input"
                  type="tel"
                  inputMode="numeric"
                  placeholder={t('login.otp_placeholder')}
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  onKeyDown={e => e.key === 'Enter' && handleVerifyOTP()}
                  style={{ letterSpacing: 8, fontSize: 20, textAlign: 'center', fontFamily: 'JetBrains Mono, monospace' }}
                  autoFocus
                />
              </div>

              <button
                className="btn btn-primary btn-full"
                onClick={handleVerifyOTP}
                disabled={loading || otp.length !== 6}
                style={{ marginBottom: 12 }}
              >
                {loading ? (
                  <><div className="spinner" />{t('login.verifying')}</>
                ) : (
                  <>{t('login.verify_otp')} <ArrowRight size={16} /></>
                )}
              </button>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => setStep('phone')}>
                  <ArrowLeft size={14} /> {t('login.change_number')}
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={handleResend}
                  disabled={countdown > 0}
                  style={{ color: countdown > 0 ? 'var(--muted)' : 'var(--primary)' }}
                >
                  {countdown > 0 ? `Resend in ${countdown}s` : t('login.resend_otp')}
                </button>
              </div>
            </>
          )}
        </div>

        <p className="anim-fade-up anim-d2" style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--muted)' }}>
          By continuing, you agree to our Terms of Service. JanSetu is 100% free.
        </p>
      </div>
    </div>
  );
}
