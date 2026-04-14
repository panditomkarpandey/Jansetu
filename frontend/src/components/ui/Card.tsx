import type { ReactNode, CSSProperties } from 'react';

interface CardProps {
  children: ReactNode;
  padding?: number | string;
  style?: CSSProperties;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  flat?: boolean;
}

export const Card = ({ children, padding = 24, style, className = '', onClick, hoverable = false, flat = false }: CardProps) => (
  <div
    className={`${flat ? 'card-flat' : 'card'} ${hoverable ? 'card-hoverable' : ''} ${className}`}
    style={{ padding, cursor: onClick ? 'pointer' : undefined, ...style }}
    onClick={onClick}
  >
    {children}
  </div>
);

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export const CardHeader = ({ title, subtitle, action, icon }: CardHeaderProps) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
      {icon && (
        <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--primary-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {icon}
        </div>
      )}
      <div>
        <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700, fontSize: 17, marginBottom: subtitle ? 4 : 0 }}>{title}</h3>
        {subtitle && <p style={{ fontSize: 13, color: 'var(--muted)' }}>{subtitle}</p>}
      </div>
    </div>
    {action && <div style={{ flexShrink: 0 }}>{action}</div>}
  </div>
);
