import React from 'react';

export interface BadgeProps {
  /** 语义颜色变体 */
  type?: 'info' | 'tip' | 'warning' | 'danger' | 'neutral';
  /** 标签文本内容 */
  children: React.ReactNode;
}

const PALETTE: Record<NonNullable<BadgeProps['type']>, { bg: string; border: string; text: string }> = {
  info: {
    bg: 'rgba(2, 156, 253, 0.12)',
    border: 'rgba(2, 156, 253, 0.38)',
    text: 'var(--sb-badge-info, #0275c5)',
  },
  tip: {
    bg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.38)',
    text: 'var(--sb-badge-tip, #059669)',
  },
  warning: {
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.42)',
    text: 'var(--sb-badge-warning, #b45309)',
  },
  danger: {
    bg: 'rgba(239, 68, 68, 0.12)',
    border: 'rgba(239, 68, 68, 0.38)',
    text: 'var(--sb-badge-danger, #dc2626)',
  },
  neutral: {
    bg: 'rgba(100, 116, 139, 0.14)',
    border: 'rgba(100, 116, 139, 0.35)',
    text: 'var(--sb-badge-neutral, #475569)',
  },
};

export const Badge: React.FC<BadgeProps> = ({ type = 'info', children }) => {
  const colors = PALETTE[type] ?? PALETTE.info;
  return (
    <span
      className={`sb-bench-badge sb-bench-badge--${type}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 8px',
        marginLeft: 6,
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1.4,
        verticalAlign: 'middle',
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        color: colors.text,
      }}
    >
      {children}
    </span>
  );
};

export default Badge;
