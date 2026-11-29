import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeTabs } from './CodeTabs';

const meta = {
  title: 'Components/CodeTabs',
  component: CodeTabs,
  tags: ['autodocs'],
} satisfies Meta<typeof CodeTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RuntimeCommands: Story = {
  args: {
    defaultIndex: 0,
    items: [
      {
        label: 'Node.js (package.json)',
        language: 'bash',
        filename: 'package.json',
        code: 'npm ci && npm run build',
      },
      {
        label: 'Deno 2 (deno.json)',
        language: 'bash',
        filename: 'deno.json',
        code: 'deno task build',
      },
      {
        label: 'Python (requirements.txt)',
        language: 'bash',
        filename: 'requirements.txt',
        code: 'pip install -r requirements.txt && sphinx-build -b dirhtml . _build/dirhtml',
      },
      {
        label: 'Ruby (Gemfile)',
        language: 'bash',
        filename: 'Gemfile',
        code: 'bundle install && bundle exec jekyll build',
      },
    ],
  },
};

export const StorybookBuildPipeline: Story = {
  args: {
    defaultIndex: 0,
    items: [
      {
        label: 'Storybook v10 Static Build',
        language: 'bash',
        filename: 'package.json',
        code: 'storybook build -o storybook-static && node scripts/postbuild.mjs',
      },
      {
        label: 'dumi v2 Static Build',
        language: 'bash',
        filename: 'package.json',
        code: 'dumi build',
      },
    ],
  },
};
