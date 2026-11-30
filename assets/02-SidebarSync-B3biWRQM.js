import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Tr as t,cr as n,dr as r,fr as i,sr as a}from"./iframe-DchXDFPf.js";function o(e){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Benchmark/04. 目录结构与路由取舍/Nested/02. 多级子目录与侧栏`}),`
`,(0,c.jsx)(t.h1,{id:`嵌套子页-b多级子目录与侧边栏同步机制`,children:`嵌套子页 B：多级子目录与侧边栏同步机制`}),`
`,(0,c.jsxs)(t.p,{children:[`在纯 Markdown 母版仓库中，新增一篇子目录文档无需修改任何外部配置文件；而在 `,(0,c.jsxs)(t.strong,{children:[`Storybook v10 (`,(0,c.jsx)(t.code,{children:`10.6.9`}),`)`]}),` 中：`]}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`只要新建 `,(0,c.jsx)(t.code,{children:`.mdx`}),` 文件匹配 `,(0,c.jsx)(t.code,{children:`.storybook/main.ts`}),` 的 `,(0,c.jsx)(t.code,{children:`../src/docs/**/*.mdx`}),` 通配符，Storybook 便会自动将其编入 `,(0,c.jsx)(t.code,{children:`storybook-static/index.json`}),` 索引，无需手工在配置中逐条注册路由（防“孤岛页”）；`]}),`
`,(0,c.jsxs)(t.li,{children:[`多级分组名直接写在文档自身的 `,(0,c.jsx)(t.code,{children:`<Meta title="Benchmark/04. 目录结构与路由取舍/Nested/02. 多级子目录与侧栏" />`}),` 中，无需散落 `,(0,c.jsx)(t.code,{children:`_category_.json`}),` 或 `,(0,c.jsx)(t.code,{children:`_sidebar.md`}),` 控制文件；`]}),`
`,(0,c.jsxs)(t.li,{children:[`若需精确指定跨分组排序，则在 `,(0,c.jsx)(t.code,{children:`.storybook/preview.tsx`}),` 的 `,(0,c.jsx)(t.code,{children:`parameters.options.storySort.order`}),` 数组中统一声明。`]}),`
`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(`a`,{href:`./iframe.html?id=benchmark-04-目录结构与路由取舍-nested-01-排序前缀与-url--docs&viewMode=docs`,target:`_self`,children:`返回上一篇：《嵌套子页 A：排序前缀与 URL 纯净度权衡》`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(`a`,{href:`./iframe.html?id=benchmark-04-目录结构与路由取舍--docs&viewMode=docs&chapter=04-directory`,target:`_self`,children:`返回《04. 目录结构与路由取舍》`}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),n()})))()}l();export{s as default};