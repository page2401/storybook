# page2401/storybook

独立静态站点对比子模块 —— **Storybook v10 (`10.6.9` · `@storybook/react-vite` + `@storybook/addon-docs`)**（业界最广泛使用的 UI 组件研发工作台与 MDX 3 受控组件文档系统）。

- **线上预览地址**：`https://page.2401.xyz/storybook/`
- **对比总站地址**：`https://page.2401.xyz/`
- **分支模型**：
  - `main`：仅保存纯工程源码、React 组件故事（`*.stories.tsx`）与派生版 `*.mdx` 基准文档（挂载为主仓库 `sites/storybook` 子模块）
  - `page`：由 GitHub Actions 自动构建并强制覆盖的纯静态产物孤儿分支（供 GitHub Pages 发布，内置 `scripts/postbuild.mjs` 剥离外链字体确保 `strictZeroCdn: true`）

## 精确锁定依赖版本

- `storybook`: `10.6.9`
- `@storybook/react-vite`: `10.6.9`
- `@storybook/addon-docs`: `10.6.9`
- `react` / `react-dom`: `19.3.1`
- `vite` / `@vitejs/plugin-react`: `8.4.0` / `6.3.0`
- `katex`: `0.19.1`
- `mermaid`: `12.3.0`
- `remark-gfm`: `4.0.1`
- `remark-math`: `6.0.0`
- `rehype-katex`: `7.0.1`
- `typescript`: `5.9.3`

## 本地开发与独立部署

```bash
npm install
npm run dev      # 本地工作台预览 (storybook dev -p 6006 --no-open)
npm run build    # 构建至 storybook-static/ 并执行 postbuild 零外链净化与 .nojekyll 生成
```
