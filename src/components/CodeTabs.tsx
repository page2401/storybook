import React, { useState } from 'react';

export interface CodeTabItem {
  /** 标签页显示名称 */
  label: string;
  /** 语言标识 */
  language?: string;
  /** 可选配置文件路径说明 */
  filename?: string;
  /** 命令或源码内容 */
  code: string;
}

export interface CodeTabsProps {
  /** 多语言命令或代码组配置 */
  items: CodeTabItem[];
  /** 默认激活的标签索引 */
  defaultIndex?: number;
}

export const CodeTabs: React.FC<CodeTabsProps> = ({ items, defaultIndex = 0 }) => {
  const safeDefault =
    defaultIndex >= 0 && defaultIndex < items.length ? defaultIndex : 0;
  const [activeIndex, setActiveIndex] = useState<number>(safeDefault);
  const [copied, setCopied] = useState<boolean>(false);

  if (!items.length) return null;
  const current = items[activeIndex] ?? items[0];

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(current.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }
    } catch {
      // Ignore clipboard permission errors in headless sandboxes
    }
  };

  return (
    <div
      className="sb-unstyled sb-code-tabs"
      style={{
        margin: '16px 0',
        borderRadius: 10,
        border: '1px solid var(--sb-code-border, #cbd5e1)',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
        overflow: 'hidden',
        fontFamily:
          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
      }}
    >
      <div
        role="tablist"
        aria-label="多语言运行时命令切换"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
          padding: '6px 10px',
          backgroundColor: '#1e293b',
          borderBottom: '1px solid #334155',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.label}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setCopied(false);
                }}
                style={{
                  padding: '5px 11px',
                  borderRadius: 6,
                  border: active ? '1px solid #38bdf8' : '1px solid transparent',
                  backgroundColor: active ? 'rgba(56, 189, 248, 0.16)' : 'transparent',
                  color: active ? '#7dd3fc' : '#94a3b8',
                  fontSize: 12.5,
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                  fontFamily:
                    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans SC", sans-serif',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {current.filename ? (
            <span style={{ fontSize: 11.5, color: '#94a3b8' }}>{current.filename}</span>
          ) : null}
          <button
            type="button"
            onClick={handleCopy}
            style={{
              padding: '3px 8px',
              borderRadius: 5,
              border: '1px solid #475569',
              backgroundColor: '#0f172a',
              color: '#cbd5e1',
              fontSize: 11.5,
              cursor: 'pointer',
            }}
          >
            {copied ? '已复制' : 'Copy'}
          </button>
        </div>
      </div>
      <pre
        style={{
          margin: 0,
          padding: '14px 16px',
          overflowX: 'auto',
          fontSize: 13,
          lineHeight: 1.65,
          backgroundColor: '#0f172a',
          color: '#f8fafc',
        }}
      >
        <code className={current.language ? `language-${current.language}` : undefined}>
          {current.code}
        </code>
      </pre>
    </div>
  );
};

export default CodeTabs;
