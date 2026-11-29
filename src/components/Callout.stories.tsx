import type { Meta, StoryObj } from '@storybook/react-vite';
import { Callout } from './Callout';

const meta = {
  title: 'Components/Callout',
  component: Callout,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['note', 'tip', 'important', 'warning', 'caution'],
    },
    title: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Note: Story = {
  args: {
    type: 'note',
    title: '默认信息提示块',
    children:
      '静态站点对比平台的每个子模块均独立维护 main（源码）与 page（构建产物）双分支，互不污染提交历史。',
  },
};

export const Tip: Story = {
  args: {
    type: 'tip',
    title: '性能优化建议（自定义标题语义）',
    children:
      '在 Storybook MDX 3 中通过组件化 <Callout type="tip" title="..."> 取代私有 ::: 三冒号方言，天然获得 TypeScript Props 类型推导与 Controls 实时调参能力。',
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    title: '版本边界注意',
    children:
      '注意区分各派系关键字命名——VitePress 与 VuePress 使用 warning，Starlight 使用 caution，Docsify 传统语法使用 !>，而 Storybook Docs 直接挂载受控 React 组件 <Callout />。',
  },
};

export const Caution: Story = {
  args: {
    type: 'caution',
    title: '不可逆分支覆盖警告',
    children:
      '自动化流水线在向 page 分支推送构建产物时会启用 force_orphan: true，切勿在 page 分支直接手工修改代码！',
  },
};
