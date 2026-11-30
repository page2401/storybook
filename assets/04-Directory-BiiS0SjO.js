import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Tr as t,cr as n,dr as r,fr as i,sr as a}from"./iframe-DchXDFPf.js";import{n as o,t as s}from"./Callout-CL34BC91.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(a,{title:`Benchmark/04. 目录结构与路由取舍`}),`
`,(0,u.jsx)(t.h1,{id:`04-目录结构与路由取舍storybook-虚拟故事树与双层路由派生版`,children:`04. 目录结构与路由取舍（Storybook 虚拟故事树与双层路由派生版）`}),`
`,(0,u.jsxs)(t.p,{children:[`本章节在 `,(0,u.jsx)(t.code,{children:`src/docs/`}),` 与 `,(0,u.jsx)(t.code,{children:`src/docs/nested/`}),` 下还原母版的多级嵌套目录结构，用于检验组件研发工作台 `,(0,u.jsxs)(t.strong,{children:[`Storybook v10 (`,(0,u.jsx)(t.code,{children:`10.6.9`}),`)`]}),` 与传统文件系统路由 SSG 的本质分野：`]}),`
`,(0,u.jsxs)(t.ol,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`物理路径与逻辑侧栏完全解耦（`,(0,u.jsx)(t.code,{children:`<Meta title="..." />`}),` 虚拟树）`]}),`：`,`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`Storybook 仅通过 `,(0,u.jsx)(t.code,{children:`.storybook/main.ts`}),` 中的 Glob（`,(0,u.jsx)(t.code,{children:`../src/docs/**/*.mdx`}),` 与 `,(0,u.jsx)(t.code,{children:`../src/components/**/*.stories.@(ts|tsx)`}),`）扫描入口文件；`]}),`
`,(0,u.jsxs)(t.li,{children:[`物理目录层级不会直接决定侧边栏结构——每篇文档必须显式通过 `,(0,u.jsx)(t.code,{children:`/`}),` 分隔的 `,(0,u.jsx)(t.code,{children:`<Meta title="Benchmark/04. 目录结构与路由取舍/Nested/..." />`}),` 声明虚拟树坐标，再配合 `,(0,u.jsx)(t.code,{children:`.storybook/preview.tsx`}),` 的 `,(0,u.jsx)(t.code,{children:`options.storySort.order`}),` 控制精确顺序。`]}),`
`]}),`
`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`双层架构导致非标准查询串路由（Manager Shell vs Preview `,(0,u.jsx)(t.code,{children:`iframe.html`}),`）`]}),`：`,`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`工作台外壳路由（Manager）`}),`：`,(0,u.jsx)(t.code,{children:`?path=/docs/<story-id>`}),`（加载约 `,(0,u.jsx)(t.code,{children:`4.6 MB`}),` 的 `,(0,u.jsx)(t.code,{children:`sb-manager`}),` 左侧导航树、搜索框与工具栏，正文嵌套在 `,(0,u.jsx)(t.code,{children:`#storybook-preview-iframe`}),` 内）；`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`独立画布路由（Preview Iframe）`}),`：`,(0,u.jsx)(t.code,{children:`iframe.html?id=<story-id>&viewMode=docs`}),`（直接渲染纯净 MDX 正文与组件实例，但内置 `,(0,u.jsx)(t.code,{children:`<base target="_parent" />`}),`，站内内联跳转需显式声明 `,(0,u.jsx)(t.code,{children:`target="_self"`}),`）；`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsxs)(t.strong,{children:[`v10 Unicode Story ID（`,(0,u.jsx)(t.code,{children:`index.json`}),` v5）`]}),`：不同于早期版本剥离非 ASCII 字符，Storybook v10 在生成 Story ID 时直接保留中文 Unicode 字符（例如 `,(0,u.jsx)(t.code,{children:`benchmark-04-目录结构与路由取舍-nested-01-排序前缀与-url--docs`}),`），在线上 URL 中需经过标准百分号编码传输。`]}),`
`]}),`
`]}),`
`]}),`
`,(0,u.jsx)(s,{type:`note`,title:`对比 dumi v2 的目录哲学`,children:(0,u.jsxs)(t.p,{children:[`蚂蚁 `,(0,u.jsx)(`code`,{children:`dumi`}),` 采用约定式文件系统路由（`,(0,u.jsx)(`code`,{children:`docs/`}),` 综合文档 + `,(0,u.jsx)(`code`,{children:`src/`}),` 组件同级 Markdown 自动映射 Clean URL），而 Storybook 将一切文档与组件统一抽象为扁平 `,(0,u.jsx)(`code`,{children:`index.json`}),` 故事注册表中的 `,(0,u.jsx)(`code`,{children:`StoryId`}),`。`]})}),`
`,(0,u.jsx)(t.h2,{id:`嵌套子文档入口`,children:`嵌套子文档入口`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(`a`,{href:`./iframe.html?id=benchmark-04-目录结构与路由取舍-nested-01-排序前缀与-url--docs&viewMode=docs`,target:`_self`,children:`进入子文档 A：01. 排序前缀与 URL 纯净度权衡`}),`（物理文件：`,(0,u.jsx)(t.code,{children:`src/docs/nested/01-OrderAndUrl.mdx`}),`）`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(`a`,{href:`./iframe.html?id=benchmark-04-目录结构与路由取舍-nested-02-多级子目录与侧栏--docs&viewMode=docs`,target:`_self`,children:`进入子文档 B：02. 多级子目录与侧边栏同步机制`}),`（物理文件：`,(0,u.jsx)(t.code,{children:`src/docs/nested/02-SidebarSync.mdx`}),`）`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),r(),n(),o()})))()}d();export{l as default};