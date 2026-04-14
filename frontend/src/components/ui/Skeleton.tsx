import type { CSSProperties } from 'react';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  style?: CSSProperties;
}

export const Skeleton = ({ width = '100%', height = 20, borderRadius = 8, style }: SkeletonProps) => (
  <div className="skeleton" style={{ width, height, borderRadius, ...style }} />
);

export const CardSkeleton = () => (
  <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Skeleton width={40} height={40} borderRadius={999} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Skeleton height={16} width="60%" />
        <Skeleton height={12} width="40%" />
      </div>
    </div>
    <Skeleton height={14} />
    <Skeleton height={14} width="80%" />
    <Skeleton height={14} width="50%" />
    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
      <Skeleton width={80} height={28} borderRadius={999} />
      <Skeleton width={60} height={28} borderRadius={999} />
    </div>
  </div>
);

export const StatSkeleton = () => (
  <div className="stat-card">
    <Skeleton height={32} width={80} />
    <Skeleton height={14} width={120} />
  </div>
);

export const TableRowSkeleton = ({ rows = 5 }: { rows?: number }) => (
  <>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'center' }}>
        <Skeleton width={36} height={36} borderRadius={8} />
        <div style={{ flex: 1 }}>
          <Skeleton height={14} width="70%" style={{ marginBottom: 6 }} />
          <Skeleton height={12} width="40%" />
        </div>
        <Skeleton width={80} height={26} borderRadius={999} />
      </div>
    ))}
  </>
);
