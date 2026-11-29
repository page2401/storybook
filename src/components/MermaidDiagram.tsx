import mermaid from 'mermaid';
import React, { useEffect, useId, useState } from 'react';

export interface MermaidDiagramProps {
  /** Mermaid DSL 源码字符串 */
  chart: string;
  /** 可选图表说明标题 */
  caption?: string;
}

function detectDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  const root = document.documentElement;
  return (
    root.getAttribute('data-theme') === 'dark' ||
    root.classList.contains('dark') ||
    document.body?.classList.contains('dark')
  );
}

let renderCounter = 0;

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({ chart, caption }) => {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [isDark, setIsDark] = useState<boolean>(() => detectDarkMode());
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const sync = () => setIsDark(detectDarkMode());
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const source = chart.trim();
    if (!source) return;

    (async () => {
      try {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: isDark ? 'dark' : 'default',
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans SC", sans-serif',
        });
        renderCounter += 1;
        const id = `sb-mermaid-${reactId}-${renderCounter}`;
        const { svg: rendered } = await mermaid.render(id, source);
        if (!cancelled) {
          setSvg(rendered);
          setError('');
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, isDark, reactId]);

  return (
    <figure
      className="sb-unstyled sb-mermaid-figure"
      style={{
        margin: '18px 0',
        padding: '16px',
        borderRadius: 10,
        border: '1px solid var(--sb-border, rgba(148, 163, 184, 0.28))',
        backgroundColor: 'var(--sb-surface, rgba(248, 250, 252, 0.7))',
        overflowX: 'auto',
      }}
    >
      {error ? (
        <pre
          className="sb-mermaid-error"
          style={{
            margin: 0,
            padding: 12,
            color: '#dc2626',
            fontSize: 13,
            overflowX: 'auto',
          }}
        >
          <code>{error + '\n\n' + chart}</code>
        </pre>
      ) : svg ? (
        <div
          className="sb-mermaid-diagram"
          data-mermaid-rendered="true"
          style={{ display: 'flex', justifyContent: 'center' }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <pre
          className="sb-mermaid-pending"
          data-mermaid-pending="true"
          style={{ margin: 0, fontSize: 13 }}
        >
          <code>{chart}</code>
        </pre>
      )}
      {caption ? (
        <figcaption
          style={{
            marginTop: 10,
            textAlign: 'center',
            fontSize: 12.5,
            color: 'var(--sb-muted, #64748b)',
          }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
};

export default MermaidDiagram;
