import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as t,Bt as n,Cn as r,En as i,Ht as a,Qn as o,Un as s,Wn as c,Wt as l,at as u,cn as d,et as f,fn as p,it as m,ln as h,n as g,on as _,pn as v,r as y,rn as b,un as x,vn as S,wn as C}from"./iframe-DchXDFPf.js";import{i as w,n as T}from"./d3-scale-D3DEZXet.js";import{n as E,r as D}from"./mermaid-parser.core-Bk-BOkbq.js";import{n as O,t as k}from"./chunk-JWPE2WC7-D2Jm2sBP.js";var A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{k(),g(),m(),S(),s(),t(),E(),a(),T(),A=d.pie,j={sections:new Map,showData:!1,config:A},M=j.sections,N=j.showData,P=structuredClone(A),F={getConfig:o(()=>structuredClone(P),`getConfig`),clear:o(()=>{M=new Map,N=j.showData,b()},`clear`),setDiagramTitle:i,getDiagramTitle:v,setAccTitle:C,getAccTitle:x,setAccDescription:r,getAccDescription:h,addSection:o(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);M.has(e)||(M.set(e,t),c.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:o(()=>M,`getSections`),setShowData:o(e=>{N=e},`setShowData`),getShowData:o(()=>N,`getShowData`)},I=o((e,t)=>{O(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},`populateDb`),L={parse:o(async e=>{let t=await D(`pie`,e);c.debug(t),I(t,F)},`parse`)},R=o(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,`getStyles`),z=o(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),n=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return l().value(e=>e.value).sort(null)(n)},`createPieArcs`),B={parser:L,db:F,renderer:{draw:o((e,t,r,i)=>{c.debug(`rendering pie chart
`+e);let a=i.db,o=p(),s=f(a.getConfig(),o.pie),l=y(t),d=l.append(`g`);d.attr(`transform`,`translate(225,225)`);let{themeVariables:m}=o,[h]=u(m.pieOuterStrokeWidth);h??=2;let g=s.legendPosition,v=s.textPosition,b=s.donutHole>0&&s.donutHole<=.9?s.donutHole:0,x=n().innerRadius(b*185).outerRadius(185),S=n().innerRadius(185*v).outerRadius(185*v),C=d.append(`g`);C.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+h/2).attr(`class`,`pieOuterCircle`);let T=a.getSections(),E=z(T),D=[m.pie1,m.pie2,m.pie3,m.pie4,m.pie5,m.pie6,m.pie7,m.pie8,m.pie9,m.pie10,m.pie11,m.pie12],O=0;T.forEach(e=>{O+=e});let k=E.filter(e=>(e.data.value/O*100).toFixed(0)!==`0`),A=w(D).domain([...T.keys()]);C.selectAll(`mySlices`).data(k).enter().append(`path`).attr(`d`,x).attr(`fill`,e=>A(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return s.highlightSlice===`hover`?t+=` highlightedOnHover`:s.highlightSlice===e.data.label&&(t+=` highlighted`),t}),C.selectAll(`mySlices`).data(k).enter().append(`text`).text(e=>(e.data.value/O*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+S.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let j=d.append(`text`).text(a.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),M=[...T.entries()].map(([e,t])=>({label:e,value:t})),N=d.selectAll(`.legend`).data(M).enter().append(`g`).attr(`class`,`legend`);N.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>A(e.label)).style(`stroke`,e=>A(e.label)),N.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>a.getShowData()?`${e.label} [${e.value}]`:e.label);let P=Math.max(...N.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),F=450,I=490,L=M.length*22;switch(g){case`center`:N.attr(`transform`,(e,t)=>{let n=22*M.length/2,r=-P/2-22,i=t*22-n;return`translate(`+r+`,`+i+`)`});break;case`top`:F+=L,N.attr(`transform`,(e,t)=>`translate(${-P/2-22}, ${t*22-185})`),C.attr(`transform`,()=>`translate(0, ${L+22})`);break;case`bottom`:F+=L,N.attr(`transform`,(e,t)=>{let n=-P/2-22,r=t*22- -207;return`translate(`+n+`,`+r+`)`});break;case`left`:I+=22+P,N.attr(`transform`,(e,t)=>{let n=22*M.length/2;return`translate(-207,`+(t*22-n)+`)`}),C.attr(`transform`,()=>`translate(${P+18+4}, 0)`);break;default:I+=22+P,N.attr(`transform`,(e,t)=>{let n=22*M.length/2;return`translate(216,`+(t*22-n)+`)`})}let R=j.node()?.getBoundingClientRect().width??0,B=225-R/2,V=225+R/2,H=Math.min(0,B),U=Math.max(I,V)-H;l.attr(`viewBox`,`${H} 0 ${U} ${F}`),_(l,F,U,s.useMaxWidth)},`draw`)},styles:R}})))()}V();export{B as diagram};