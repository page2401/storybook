import React from 'react';

export type CalloutVariant = 'note' | 'tip' | 'warning' | 'caution' | 'important';

export interface CalloutProps {
  /** 语义提示级别（对齐 GFM Alerts 与主流 SSG Admonitions） */
  type?: CalloutVariant;
  /** 可选自定义标题；省略时回退至默认语义标题 */
  title?: string;
  /** 提示框正文内容 */
  children: React.ReactNode;
}

const VARIANT_META: Record<
  CalloutVariant,
  { defaultTitle: string; accent: string; bg: string; icon: string }
> = {
  note: {
    defaultTitle: 'NOTE · 信息提示',
    accent: '#0284c7',
    bg: 'rgba(2, 132, 199, 0.08)',
    icon: 'ℹ️',
  },
  tip: {
    defaultTitle: 'TIP · 最佳实践',
    accent: '#059669',
    bg: 'rgba(5, 150, 105, 0.08)',
    icon: '💡',
  },
  important: {
    defaultTitle: 'IMPORTANT · 关键说明',
    accent: '#7c3aed',
    bg: 'rgba(124, 58, 237, 0.08)',
    icon: '📌',
  },
  warning: {
    defaultTitle: 'WARNING · 边界注意',
    accent: '#d97706',
    bg: 'rgba(217, 119, 6, 0.09)',
    icon: '⚠️',
  },
  caution: {
    defaultTitle: 'CAUTION · 高危操作警告',
    accent: '#dc2626',
    bg: 'rgba(220, 38, 38, 0.09)',
    icon: '🚨',
  },
};

export const Callout: React.FC<CalloutProps> = ({ type = 'note', title, children }) => {
  const meta = VARIANT_META[type] ?? VARIANT_META.note;
  const heading = title ?? meta.defaultTitle;

  return (
    <aside
      role="note"
      className={`sb-unstyled sb-bench-callout sb-bench-callout--${type}`}
      style={{
        margin: '16px 0',
        padding: '14px 16px',
        borderRadius: 8,
        borderLeft: `4px solid ${meta.accent}`,
        backgroundColor: meta.bg,
        color: 'var(--sb-prose-fg, #1e293b)',
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans SC", sans-serif',
        fontSize: 14,
        lineHeight: 1.68,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontWeight: 700,
          color: meta.accent,
          marginBottom: 6,
          fontSize: 13.5,
        }}
      >
        <span aria-hidden="true">{meta.icon}</span>
        <span>{heading}</span>
      </div>
      <div className="sb-bench-callout__body" style={{ margin: 0 }}>
        {children}
      </div>
    </aside>
  );
};

export default Callout;
