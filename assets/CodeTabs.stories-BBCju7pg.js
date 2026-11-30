import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Gr as r,Tr as i}from"./iframe-DchXDFPf.js";var a,o,s;function c(){return(c=t((()=>{a=e(r(),1),o=i(),s=({items:e,defaultIndex:t=0})=>{let n=t>=0&&t<e.length?t:0,[r,i]=(0,a.useState)(n),[s,c]=(0,a.useState)(!1);if(!e.length)return null;let l=e[r]??e[0];return(0,o.jsxs)(`div`,{className:`sb-unstyled sb-code-tabs`,style:{margin:`16px 0`,borderRadius:10,border:`1px solid var(--sb-code-border, #cbd5e1)`,backgroundColor:`#0f172a`,color:`#e2e8f0`,overflow:`hidden`,fontFamily:`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`},children:[(0,o.jsxs)(`div`,{role:`tablist`,"aria-label":`多语言运行时命令切换`,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:6,padding:`6px 10px`,backgroundColor:`#1e293b`,borderBottom:`1px solid #334155`},children:[(0,o.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:4},children:e.map((e,t)=>{let n=t===r;return(0,o.jsx)(`button`,{role:`tab`,type:`button`,"aria-selected":n,onClick:()=>{i(t),c(!1)},style:{padding:`5px 11px`,borderRadius:6,border:n?`1px solid #38bdf8`:`1px solid transparent`,backgroundColor:n?`rgba(56, 189, 248, 0.16)`:`transparent`,color:n?`#7dd3fc`:`#94a3b8`,fontSize:12.5,fontWeight:n?600:500,cursor:`pointer`,fontFamily:`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans SC", sans-serif`},children:e.label},e.label)})}),(0,o.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8},children:[l.filename?(0,o.jsx)(`span`,{style:{fontSize:11.5,color:`#94a3b8`},children:l.filename}):null,(0,o.jsx)(`button`,{type:`button`,onClick:async()=>{try{typeof navigator<`u`&&navigator.clipboard&&(await navigator.clipboard.writeText(l.code),c(!0),setTimeout(()=>c(!1),1400))}catch{}},style:{padding:`3px 8px`,borderRadius:5,border:`1px solid #475569`,backgroundColor:`#0f172a`,color:`#cbd5e1`,fontSize:11.5,cursor:`pointer`},children:s?`已复制`:`Copy`})]})]}),(0,o.jsx)(`pre`,{style:{margin:0,padding:`14px 16px`,overflowX:`auto`,fontSize:13,lineHeight:1.65,backgroundColor:`#0f172a`,color:`#f8fafc`},children:(0,o.jsx)(`code`,{className:l.language?`language-${l.language}`:void 0,children:l.code})})]})},s.__docgenInfo={description:``,methods:[],displayName:`CodeTabs`,props:{items:{required:!0,tsType:{name:`Array`,elements:[{name:`CodeTabItem`}],raw:`CodeTabItem[]`},description:`多语言命令或代码组配置`},defaultIndex:{required:!1,tsType:{name:`number`},description:`默认激活的标签索引`,defaultValue:{value:`0`,computed:!1}}}}})))()}var l=n({RuntimeCommands:()=>d,StorybookBuildPipeline:()=>f,__namedExportsOrder:()=>p,default:()=>u}),u,d,f,p;function m(){return(m=t((()=>{c(),u={title:`Components/CodeTabs`,component:s,tags:[`autodocs`]},d={args:{defaultIndex:0,items:[{label:`Node.js (package.json)`,language:`bash`,filename:`package.json`,code:`npm ci && npm run build`},{label:`Deno 2 (deno.json)`,language:`bash`,filename:`deno.json`,code:`deno task build`},{label:`Python (requirements.txt)`,language:`bash`,filename:`requirements.txt`,code:`pip install -r requirements.txt && sphinx-build -b dirhtml . _build/dirhtml`},{label:`Ruby (Gemfile)`,language:`bash`,filename:`Gemfile`,code:`bundle install && bundle exec jekyll build`}]}},f={args:{defaultIndex:0,items:[{label:`Storybook v10 Static Build`,language:`bash`,filename:`package.json`,code:`storybook build -o storybook-static && node scripts/postbuild.mjs`},{label:`dumi v2 Static Build`,language:`bash`,filename:`package.json`,code:`dumi build`}]}},p=[`RuntimeCommands`,`StorybookBuildPipeline`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    defaultIndex: 0,
    items: [{
      label: 'Node.js (package.json)',
      language: 'bash',
      filename: 'package.json',
      code: 'npm ci && npm run build'
    }, {
      label: 'Deno 2 (deno.json)',
      language: 'bash',
      filename: 'deno.json',
      code: 'deno task build'
    }, {
      label: 'Python (requirements.txt)',
      language: 'bash',
      filename: 'requirements.txt',
      code: 'pip install -r requirements.txt && sphinx-build -b dirhtml . _build/dirhtml'
    }, {
      label: 'Ruby (Gemfile)',
      language: 'bash',
      filename: 'Gemfile',
      code: 'bundle install && bundle exec jekyll build'
    }]
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    defaultIndex: 0,
    items: [{
      label: 'Storybook v10 Static Build',
      language: 'bash',
      filename: 'package.json',
      code: 'storybook build -o storybook-static && node scripts/postbuild.mjs'
    }, {
      label: 'dumi v2 Static Build',
      language: 'bash',
      filename: 'package.json',
      code: 'dumi build'
    }]
  }
}`,...f.parameters?.docs?.source}}}})))()}export{c as a,s as i,d as n,m as r,l as t};