import type { ReactNode } from 'react';
import { ComplaintStatus, Priority } from '../../types';

interface BadgeProps {
  children: ReactNode;
  variant?: 'open' | 'resolved' | 'progress' | 'escalated' | 'review' | 'rejected' | 'draft' | 'default';
  size?: 'sm' | 'md';
}

export const Badge = ({ children, variant = 'default', size = 'md' }: BadgeProps) => {
  const cls = variant === 'default' ? 'badge badge-draft' : `badge badge-${variant}`;
  return <span className={cls} style={size === 'sm' ? { fontSize: '11px', padding: '2px 8px' } : {}}>{children}</span>;
};

export const StatusBadge = ({ status }: { status: ComplaintStatus }) => {
  const map: Record<ComplaintStatus, { variant: BadgeProps['variant']; label: string }> = {
    OPEN:        { variant: 'open',        label: '🔴 Open' },
    IN_REVIEW:   { variant: 'review',      label: '🔵 In Review' },
    IN_PROGRESS: { variant: 'progress',    label: '🟡 In Progress' },
    RESOLVED:    { variant: 'resolved',    label: '🟢 Resolved' },
    REJECTED:    { variant: 'rejected',    label: '⛔ Rejected' },
    ESCALATED:   { variant: 'escalated',   label: '⚡ Escalated' },
  };
  const { variant, label } = map[status] || { variant: 'default', label: status };
  return <Badge variant={variant}>{label}</Badge>;
};

export const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const map: Record<Priority, { color: string; label: string }> = {
    LOW:      { color: '#38A169', label: 'Low' },
    MEDIUM:   { color: '#D69E2E', label: 'Medium' },
    HIGH:     { color: '#DD6B20', label: 'High' },
    CRITICAL: { color: '#E53E3E', label: '🚨 Critical' },
  };
  const { color, label } = map[priority] || { color: '#6B7C93', label: priority };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 10px', borderRadius: 999,
      background: `${color}18`, color, fontSize: 12, fontWeight: 600,
      fontFamily: 'Sora, sans-serif',
    }}>
      {label}
    </span>
  );
};
