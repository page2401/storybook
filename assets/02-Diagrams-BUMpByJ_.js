import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Tr as t,cr as n,dr as r,fr as i,sr as a}from"./iframe-DchXDFPf.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Benchmark/02. 流程图与时序图`}),`
`,(0,c.jsx)(t.h1,{id:`02-流程图与时序图storybook-docs--mermaid-12-本地渲染实测`,children:`02. 流程图与时序图（Storybook Docs + Mermaid 12 本地渲染实测）`}),`
`,(0,c.jsxs)(t.p,{children:[`Storybook `,(0,c.jsx)(t.code,{children:`@storybook/addon-docs`}),` 默认使用内置 `,(0,c.jsx)(t.code,{children:`CodeOrSourceMdx`}),` 将所有围栏代码块交给 Prism 语法高亮器静态展示。本子站在 `,(0,c.jsx)(t.code,{children:`.storybook/preview.tsx`}),` 的 `,(0,c.jsx)(t.code,{children:`parameters.docs.components.code`}),` 中拦截 `,(0,c.jsx)(t.code,{children:`language-mermaid`}),` 类名并转发至本地打包的 `,(0,c.jsx)(t.code,{children:`<MermaidDiagram />`}),`（底层绑定 `,(0,c.jsx)(t.code,{children:`mermaid@12.3.0`}),`），使得正文中的标准 `,(0,c.jsx)(t.code,{children:"```mermaid"}),` 代码块无需任何语法改写即可零 CDN 异步渲染为矢量 `,(0,c.jsx)(t.code,{children:`<svg>`}),` 并自动响应亮暗主题切换。`]}),`
`,(0,c.jsxs)(t.h2,{id:`1-复杂子图与架构流程图flowchart-td`,children:[`1. 复杂子图与架构流程图（`,(0,c.jsx)(t.code,{children:`flowchart TD`}),`）`]}),`
`,(0,c.jsxs)(t.p,{children:[`测试中文节点标签、子图嵌套（`,(0,c.jsx)(t.code,{children:`subgraph`}),`）、虚线边与条件分支：`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-mermaid`,children:`flowchart TD
    subgraph MainRepo["主仓库 page2401.github.io"]
        Master["母版 docs/*.md (Pure GFM)"]
        SubPtr["Git Submodule 指针 (sites/*)"]
        Workbench["对比工作台源码 (main)"]
    end

    subgraph SubRepo["各独立派生子仓库 (sites/<id>)"]
        SrcBranch["main 分支: 框架配置 + 派生适配版 *.md"]
        Actions{"GitHub Actions 构建"}
        PageBranch["page 孤儿分支: 纯静态产物 + .nojekyll"]
        SrcBranch --> Actions
        Actions -->|"自动构建发布"| PageBranch
    end

    Master -.->|"按各框架方言派生"| SrcBranch
    SubPtr -.->|"跟踪 main 分支"| SrcBranch
    Workbench -->|"对比母版与各派生版差异"| Portal["https://page.2401.xyz/"]
    PageBranch -->|"GitHub Organization Pages"| SubSite["https://page.2401.xyz/<id>/"]
`})}),`
`,(0,c.jsxs)(t.h2,{id:`2-编译管线交互时序图sequencediagram`,children:[`2. 编译管线交互时序图（`,(0,c.jsx)(t.code,{children:`sequenceDiagram`}),`）`]}),`
`,(0,c.jsxs)(t.p,{children:[`测试多参与者生命线、`,(0,c.jsx)(t.code,{children:`alt`}),` 分支块及激活框（`,(0,c.jsx)(t.code,{children:`activate`}),`/`,(0,c.jsx)(t.code,{children:`deactivate`}),`）：`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-mermaid`,children:`sequenceDiagram
    autonumber
    actor Author as 文档作者
    participant Master as 主仓母版 docs/*.md
    participant SubGit as 子模块 main 分支
    participant CI as GitHub Actions (Node 22)
    participant Pages as GitHub Pages (page 分支)

    Author->>Master: 编写标准 GFM 基准母版
    Master->>SubGit: 派生适配特定 SSG 版本语法
    SubGit->>CI: 触发 deploy-page.yml 工作流
    activate CI
    alt 编译型 SSG (VitePress / VuePress / Starlight)
        CI->>CI: 预编译静态 HTML + 公式 + 图表挂载点
    else 运行时引擎 (Docsify v4 / v5)
        CI->>CI: 组装原始 *.md + _sidebar.md + 锁定版本 vendor
    end
    CI->>Pages: force_orphan 推送至孤儿分支 page
    deactivate CI
    Pages-->>Author: 同源子路径 /<id>/ 即刻生效
`})}),`
`,(0,c.jsxs)(t.h2,{id:`3-子模块同步状态机statediagram-v2`,children:[`3. 子模块同步状态机（`,(0,c.jsx)(t.code,{children:`stateDiagram-v2`}),`）`]}),`
`,(0,c.jsx)(t.p,{children:`测试状态机语法与状态迁移说明标签：`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-mermaid`,children:`stateDiagram-v2
    [*] --> MasterEdited: 更新主仓母版 docs/*.md
    MasterEdited --> SubmoduleDerived: 同步派生适配至各子模块 *.md
    SubmoduleDerived --> SubmodulePushed: 子模块 commit & push origin main
    SubmodulePushed --> PageDeploying: 子仓库 Actions 自动更新 page 分支
    SubmodulePushed --> MainRepoUpdated: 主仓库更新子模块指针并构建对比数据
    PageDeploying --> LiveSynced: 线上渲染与母版源码差异视图全部就绪
    MainRepoUpdated --> LiveSynced: 计算相对母版改动行数完成
    LiveSynced --> [*]
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),n()})))()}l();export{s as default};