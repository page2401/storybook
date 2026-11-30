import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Tr as t,cr as n,dr as r,fr as i,sr as a}from"./iframe-DchXDFPf.js";function o(e){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Benchmark/04. 目录结构与路由取舍/Nested/01. 排序前缀与 URL`}),`
`,(0,c.jsx)(t.h1,{id:`嵌套子页-a排序前缀与-url-纯净度权衡`,children:`嵌套子页 A：排序前缀与 URL 纯净度权衡`}),`
`,(0,c.jsxs)(t.p,{children:[`在母版目录 `,(0,c.jsx)(t.code,{children:`docs/04-directory/nested/`}),` 中，文件名使用 `,(0,c.jsx)(t.code,{children:`01-order-and-url.md`}),` 以保证在 Git 与代码编辑器中按阅读先后顺序排列。当派生至 `,(0,c.jsxs)(t.strong,{children:[`Storybook v10 (`,(0,c.jsx)(t.code,{children:`src/docs/nested/01-OrderAndUrl.mdx`}),`)`]}),` 时，呈现出独特的工程权衡：`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`物理文件名不进入线上 URL`}),`：线上查询串路由完全由 `,(0,c.jsx)(t.code,{children:`<Meta title="Benchmark/04. 目录结构与路由取舍/Nested/01. 排序前缀与 URL" />`}),` 生成（对应 Story ID 为 `,(0,c.jsx)(t.code,{children:`benchmark-04-目录结构与路由取舍-nested-01-排序前缀与-url--docs`}),`）；`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`侧栏标题与 ID 强耦合`}),`：由于 `,(0,c.jsx)(t.code,{children:`<Meta title>`}),` 同时决定了左侧树节点文案与 URL 中的 `,(0,c.jsx)(t.code,{children:`id`}),` 参数，若在标题中保留 `,(0,c.jsx)(t.code,{children:`01.`}),` 序号以便读者定位，该序号也会连同中文标题一并编码进 `,(0,c.jsx)(t.code,{children:`?path=/docs/...`}),` 与 `,(0,c.jsx)(t.code,{children:`iframe.html?id=...`}),` 查询参数中。`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(`a`,{href:`./iframe.html?id=benchmark-04-目录结构与路由取舍--docs&viewMode=docs&chapter=04-directory`,target:`_self`,children:`返回《04. 目录结构与路由取舍》`}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`
`,(0,c.jsx)(`a`,{href:`./iframe.html?id=benchmark-04-目录结构与路由取舍-nested-02-多级子目录与侧栏--docs&viewMode=docs`,target:`_self`,children:`下一篇：《嵌套子页 B：多级子目录与侧边栏同步机制》`}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),n()})))()}l();export{s as default};