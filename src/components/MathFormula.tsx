import katex from 'katex';
import React, { useMemo } from 'react';

export interface MathFormulaProps {
  /** LaTeX 数学表达式源码（推荐使用 String.raw`...` 传入含花括号的公式） */
  tex: string;
  /** 是否以块级居中模式渲染 */
  display?: boolean;
}

export const MathFormula: React.FC<MathFormulaProps> = ({ tex, display = false }) => {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
      }),
    [tex, display]
  );

  if (display) {
    return (
      <div
        className="sb-unstyled sb-katex-block"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className="sb-unstyled sb-katex-inline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default MathFormula;
