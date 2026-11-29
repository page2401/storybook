import { CodeOrSourceMdx } from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import 'katex/dist/katex.min.css';
import React from 'react';
import { MermaidDiagram } from '../src/components/MermaidDiagram';
import './styles.css';

function CustomMdxCode(props: { className?: string; children?: React.ReactNode; [key: string]: unknown }) {
  const { className, children, ...rest } = props;
  if (typeof className === 'string' && className.includes('language-mermaid')) {
    const rawChart = Array.isArray(children) ? children.join('') : String(children ?? '');
    return <MermaidDiagram chart={rawChart} />;
  }
  return <CodeOrSourceMdx className={className} {...rest}>{children}</CodeOrSourceMdx>;
}

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: [
          'Benchmark',
          [
            '00. 基准总览',
            '01. 专属标注与元数据',
            '02. 流程图与时序图',
            '03. 数学公式排版',
            '04. 目录结构与路由取舍',
            ['Docs', 'Nested', ['01. 排序前缀与 URL', '02. 多级子目录与侧栏']],
            '05. 高阶代码块与语法高亮',
          ],
          'Components',
          ['Callout', 'CodeTabs'],
        ],
      },
    },
    docs: {
      toc: {
        headingSelector: 'h2, h3',
        title: '本页目录',
      },
      components: {
        code: CustomMdxCode,
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
