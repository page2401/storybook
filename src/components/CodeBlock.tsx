import React, { useMemo } from 'react';

export interface CodeBlockProps {
  /** 源码字符串 */
  code: string;
  /** 语言标识（如 ts / json / diff / bash） */
  language?: string;
  /** 可选顶部文件名标题栏 */
  title?: string;
  /** 需要高亮聚焦的行号数组（1-indexed） */
  highlightLines?: number[];
  /** 是否显示行号 */
  showLineNumbers?: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'text',
  title,
  highlightLines = [],
  showLineNumbers = true,
}) => {
  const highlightSet = useMemo(() => new Set(highlightLines), [highlightLines]);
  const lines = useMemo(() => code.replace(/\n$/, '').split('\n'), [code]);
  const isDiff = language === 'diff';

  return (
    <div
      className="sb-unstyled sb-code-block"
      style={{
        margin: '16px 0',
        borderRadius: 10,
        border: '1px solid #334155',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
        overflow: 'hidden',
        fontFamily:
          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
      }}
    >
      {title ? (
        <div
          className="sb-code-block__header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '7px 14px',
            backgroundColor: '#1e293b',
            borderBottom: '1px solid #334155',
            fontSize: 12.5,
            color: '#cbd5e1',
          }}
        >
          <span style={{ fontWeight: 600 }}>{title}</span>
          <span
            style={{
              textTransform: 'uppercase',
              fontSize: 11,
              color: '#94a3b8',
              letterSpacing: '0.04em',
            }}
          >
            {language}
          </span>
        </div>
      ) : null}
      <pre
        style={{
          margin: 0,
          padding: '12px 0',
          overflowX: 'auto',
          fontSize: 13,
          lineHeight: 1.65,
          backgroundColor: '#0f172a',
        }}
      >
        <code className={`language-${language}`} style={{ display: 'block' }}>
          {lines.map((line, index) => {
            const lineNum = index + 1;
            const isHighlighted = highlightSet.has(lineNum);
            const isAdded = isDiff && line.startsWith('+');
            const isRemoved = isDiff && line.startsWith('-');

            let rowBg = 'transparent';
            let borderColor = 'transparent';
            let textColor = '#f1f5f9';

            if (isAdded) {
              rowBg = 'rgba(16, 185, 129, 0.16)';
              borderColor = '#10b981';
              textColor = '#6ee7b7';
            } else if (isRemoved) {
              rowBg = 'rgba(239, 68, 68, 0.16)';
              borderColor = '#ef4444';
              textColor = '#fca5a5';
            } else if (isHighlighted) {
              rowBg = 'rgba(56, 189, 248, 0.16)';
              borderColor = '#38bdf8';
            }

            return (
              <div
                key={lineNum}
                data-line={lineNum}
                data-highlighted={isHighlighted ? 'true' : undefined}
                style={{
                  display: 'flex',
                  padding: '0 16px 0 12px',
                  backgroundColor: rowBg,
                  borderLeft: `3px solid ${borderColor}`,
                  color: textColor,
                }}
              >
                {showLineNumbers ? (
                  <span
                    aria-hidden="true"
                    style={{
                      userSelect: 'none',
                      minWidth: 28,
                      paddingRight: 12,
                      textAlign: 'right',
                      color: isHighlighted ? '#7dd3fc' : '#64748b',
                      fontSize: 12,
                    }}
                  >
                    {lineNum}
                  </span>
                ) : null}
                <span style={{ whiteSpace: 'pre', flex: 1 }}>{line || ' '}</span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
