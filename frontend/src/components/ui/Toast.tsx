import toast from 'react-hot-toast';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

const BASE_STYLE = {
  fontFamily: 'Sora, sans-serif',
  fontWeight: 600,
  fontSize: 14,
  borderRadius: 12,
  boxShadow: '0 8px 32px rgba(27,42,107,0.15)',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '12px 16px',
  maxWidth: 380,
};

export const Toast = {
  success: (msg: string) => toast.custom(
    <div style={{ ...BASE_STYLE, background: '#fff', border: '1.5px solid rgba(10,155,106,0.3)' }}>
      <CheckCircle size={18} color="var(--success)" style={{ flexShrink: 0 }} />
      <span style={{ color: 'var(--text)' }}>{msg}</span>
    </div>
  ),

  error: (msg: string) => toast.custom(
    <div style={{ ...BASE_STYLE, background: '#fff', border: '1.5px solid rgba(229,62,62,0.3)' }}>
      <XCircle size={18} color="var(--danger)" style={{ flexShrink: 0 }} />
      <span style={{ color: 'var(--text)' }}>{msg}</span>
    </div>
  ),

  warning: (msg: string) => toast.custom(
    <div style={{ ...BASE_STYLE, background: '#fff', border: '1.5px solid rgba(214,158,46,0.3)' }}>
      <AlertTriangle size={18} color="var(--warning)" style={{ flexShrink: 0 }} />
      <span style={{ color: 'var(--text)' }}>{msg}</span>
    </div>
  ),

  info: (msg: string) => toast.custom(
    <div style={{ ...BASE_STYLE, background: '#fff', border: '1.5px solid rgba(27,42,107,0.3)' }}>
      <Info size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
      <span style={{ color: 'var(--text)' }}>{msg}</span>
    </div>
  ),

  loading: (msg: string) => toast.loading(msg, {
    style: { ...BASE_STYLE, background: '#fff', border: '1.5px solid var(--border)' },
  }),

  dismiss: toast.dismiss,
  promise: toast.promise,
};

export default Toast;
