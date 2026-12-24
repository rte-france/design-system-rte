import{j as l,I as Nt,r as B}from"./iframe-DyJFz-GI.js";import{T as A,c as k}from"./keyboard-test.constants-mVyFz077.js";import{f as Pt}from"./testing.utils-DWJWtQDP.js";import{l as se}from"./log-handlers-BBbCh0Xp.js";import{T as zt}from"./Tooltip-C1Y_k7N1.js";import"./preload-helper-Dp1pzeXC.js";const Ft=t=>t.id??t.name,Ut=t=>{if(t.length<2)return"The component requires at least 2 icon buttons.";if(t.some(e=>e.trim().length===0))return"Icon button IDs must not be empty.";if(new Set(t).size!==t.length)return"Icon button IDs must be unique."},Kt=({ids:t,selectedIds:e,selectionMode:a})=>{if(new Set(e).size!==e.length)return"Selected IDs must be unique.";if(e.some(i=>!t.includes(i)))return"Selected IDs must belong to the icon button group.";if(a==="single-strict"&&e.length!==1)return"In single-strict mode, exactly one icon button must be selected.";if(a==="single"&&e.length>1)return"In single mode, at most one icon button must be selected."},Ot=({isControlled:t,selectionMode:e,controlledSelection:a})=>t&&(e==="multiple"?!Array.isArray(a):a!==null&&typeof a!="string")?e==="multiple"?"In multiple mode, selectedIds must be an array.":"In single modes, selectedId must be a string or null.":void 0,me=({ids:t,selectedIds:e,selectionMode:a})=>{const i=t.filter(o=>e.includes(o));return a==="multiple"?i:i.length>0?i.slice(0,1):a==="single-strict"?t.slice(0,1):[]},$t=({ids:t,selectedIds:e,clickedId:a,selectionMode:i})=>t.includes(a)?i==="single-strict"?[a]:i==="single"?e.includes(a)?[]:[a]:t.filter(o=>o===a?!e.includes(o):e.includes(o)):[...e],Yt=({isCurrentAndLastActive:t,isDisabled:e,appearance:a})=>e?"var(--border-disabled)":t?"var(--background-default)":a==="neutral"?"var(--border-divider)":"var(--border-brand-default)",Jt=({orientation:t="horizontal",...e})=>{const a=t==="vertical";return{boxSizing:"border-box",zIndex:1,alignSelf:"stretch",backgroundColor:Yt(e),height:a?"1px":"auto",width:a?"auto":"1px"}},At={"rte-icon-button-group":"_rte-icon-button-group_dpytw_1","rte-icon-button-group__item":"_rte-icon-button-group__item_dpytw_33"},Dt=({button:t,buttonId:e,isDisabled:a,computedTooltipPosition:i,isCompact:o,index:s,isLast:r,orientation:c,appearance:p,isIconActive:b,isAllDisabled:g,onClick:d})=>{const{name:f,label:R}=t,H=()=>{d(e)};return l.jsx(l.Fragment,{children:l.jsx(zt,{label:R,shouldFocusTrigger:!1,preventOpening:a||g,position:i,children:l.jsx("button",{className:At["rte-icon-button-group__item"],type:"button","data-compact-spacing":o,"data-first":s===0,"data-last":r,"data-orientation":c,"aria-label":R,"aria-pressed":b,disabled:a||g,"data-active":b,"data-appearance":p,"data-is-all-disabled":g,onClick:H,children:l.jsx(Nt,{name:f,size:o?20:24,appearance:b?"filled":"outlined"})})})})};Dt.__docgenInfo={description:"",methods:[],displayName:"IconButtonGroupItem",props:{button:{required:!0,tsType:{name:"IconButtonItem"},description:""},buttonId:{required:!0,tsType:{name:"string"},description:""},isDisabled:{required:!1,tsType:{name:"boolean"},description:""},computedTooltipPosition:{required:!0,tsType:{name:"union",raw:'"auto" | "top" | "bottom" | "left" | "right"',elements:[{name:"literal",value:'"auto"'},{name:"literal",value:'"top"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'},{name:"literal",value:'"right"'}]},description:""},isCompact:{required:!1,tsType:{name:"boolean"},description:""},index:{required:!0,tsType:{name:"number"},description:""},isLast:{required:!0,tsType:{name:"boolean"},description:""},orientation:{required:!0,tsType:{name:"Orientation"},description:""},appearance:{required:!1,tsType:{name:"union",raw:'"brand" | "neutral"',elements:[{name:"literal",value:'"brand"'},{name:"literal",value:'"neutral"'}]},description:""},isIconActive:{required:!0,tsType:{name:"boolean"},description:""},isNextIconActive:{required:!0,tsType:{name:"boolean"},description:""},isAllDisabled:{required:!1,tsType:{name:"boolean"},description:""},dividerAppearance:{required:!1,tsType:{name:"union",raw:'"brand" | "neutral" | "inverse"',elements:[{name:"literal",value:'"brand"'},{name:"literal",value:'"neutral"'},{name:"literal",value:'"inverse"'}]},description:""},onClick:{required:!0,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""}}};const Qt=({leftActive:t,rightActive:e,leftDisabled:a,rightDisabled:i,isDisabled:o,appearance:s})=>a&&i||o?"neutral":t&&e?"inverse":s,C=B.forwardRef(({iconButtons:t,selectedId:e,defaultSelectedId:a,selectedIds:i,defaultSelectedIds:o,onSelectionChange:s,selectionMode:r,isDisabled:c,orientation:p="horizontal",tooltipPosition:b="top",isCompact:g=!1,appearance:d="brand",["aria-label"]:f,...R},H)=>{const y=t.map(Ft),oe=r==="multiple"?i:e,ce=r==="multiple"?o:a,q=oe!==void 0,ue=I=>I==null?[]:typeof I=="string"?[I]:I,[ie,de]=B.useState(()=>me({ids:y,selectedIds:ue(ce),selectionMode:r})),S=q?ue(oe):me({ids:y,selectedIds:ie,selectionMode:r});!q&&(ie.length!==S.length||ie.some((I,E)=>I!==S[E]))&&de(S),q&&ce!==void 0&&se("IconButtonGroup",r==="multiple"?"Use selectedIds or defaultSelectedIds, not both. selectedIds takes precedence.":"Use selectedId or defaultSelectedId, not both. selectedId takes precedence.");const Mt=Ut(y),Vt=Ot({isControlled:q,selectionMode:r,controlledSelection:oe}),_t=Kt({ids:y,selectedIds:S,selectionMode:r}),pe=Mt??Vt??_t;if(pe)return se("IconButtonGroup",pe),null;((f==null?void 0:f.trim())===""||f===void 0)&&se("IconButtonGroup","Missing required aria-label for accessibility.");const Wt=p==="vertical"&&b==="auto"?"left":b,Gt=I=>{if(c)return;const E=$t({ids:y,selectedIds:S,clickedId:I,selectionMode:r});E.length===S.length&&E.every(h=>S.includes(h))||(q||de(E),r==="multiple"?s==null||s([...E]):s==null||s(E[0]??null))};return l.jsx("div",{ref:H,className:At["rte-icon-button-group"],role:"group","data-is-disabled":c,"data-orientation":p,"data-compact-spacing":g,"data-appearance":d,"aria-label":f,...R,children:t.map(({isDisabled:I,...E},h)=>l.jsxs(B.Fragment,{children:[l.jsx(Dt,{button:E,buttonId:y[h],isAllDisabled:c,isDisabled:I||c,computedTooltipPosition:Wt,isCompact:g,index:h,isLast:h===t.length-1,orientation:p,appearance:d,isIconActive:S.includes(y[h]),isNextIconActive:S.includes(y[h+1]),dividerAppearance:Qt({leftDisabled:I,rightDisabled:t[h+1]?t[h+1].isDisabled:!1,leftActive:S.includes(y[h]),rightActive:S.includes(y[h+1]),isDisabled:c,appearance:d}),onClick:Gt}),h<t.length-1&&l.jsx("div",{style:Jt({isCurrentAndLastActive:S.includes(y[h])&&S.includes(y[h+1]),isDisabled:c,appearance:d,orientation:p})})]},y[h]))})});C.__docgenInfo={description:"",methods:[],displayName:"IconButtonGroup",props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1},tooltipPosition:{defaultValue:{value:'"top"',computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1}}};const{expect:n,fn:w,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__,cn={title:"Composants/IconButtonGroup/IconButtonGroup",component:C,tags:["autodocs"],argTypes:{selectionMode:{control:{type:"radio"},options:["single","single-strict","multiple"]},isDisabled:{control:{type:"boolean"}},isCompact:{control:{type:"boolean"}},appearance:{control:{type:"radio"},options:["brand","neutral"]}}},te=["single","single-strict","multiple"],ne=[{name:"format-align-left",label:"Align Left"},{name:"format-align-center",label:"Align Center"},{name:"format-align-right",label:"Align Right"},{name:"format-align-justify",label:"Align Justify"}],ae=[{name:"visibility-show",label:"Read only"},{name:"edit",label:"Edit"}],re=[{name:"mic",label:"Microphone"},{name:"volume-up",label:"Volume"},{name:"video-camera",label:"Video Camera"}],kt={single:ae,"single-strict":ne,multiple:re},m={args:{iconButtons:ae,selectionMode:"single",isDisabled:!1,isCompact:!1,appearance:"brand","aria-label":"Icon selection",defaultSelectedId:"visibility-show",onSelectionChange:w()}},j={args:{...m.args,iconButtons:ne,selectionMode:"single-strict",defaultSelectedId:"format-align-left"}},L={args:{...m.args,iconButtons:re,selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["mic"]}},M={args:{...m.args,iconButtons:ae,isDisabled:!0,onSelectionChange:w()},play:async({canvasElement:t,args:e})=>{const a=v(t).getAllByRole("button");for(const i of a)await n(i).toBeDisabled(),await u.click(i),i.focus(),await n(i).not.toHaveFocus(),await u.keyboard(A+k);await u.tab();for(const i of a)await n(i).not.toHaveFocus();await n(e.onSelectionChange).not.toHaveBeenCalled()}},D={args:{...m.args,iconButtons:ne.map((t,e)=>({...t,isDisabled:e===1||e===3})),defaultSelectedId:"format-align-left",onSelectionChange:w()},play:async({canvasElement:t,args:e})=>{const a=v(t),i=a.getByRole("button",{name:"Align Left"}),o=a.getByRole("button",{name:"Align Center"}),s=a.getByRole("button",{name:"Align Right"});await n(i).toBeEnabled(),await n(o).toBeDisabled(),await n(s).toBeEnabled(),await u.click(o),o.focus(),await n(o).not.toHaveFocus(),await n(o).toHaveAttribute("aria-pressed","false"),await n(e.onSelectionChange).not.toHaveBeenCalled(),i.focus(),await u.tab(),await n(s).toHaveFocus(),await u.keyboard(A),await n(s).toHaveAttribute("aria-pressed","true"),await n(e.onSelectionChange).toHaveBeenCalledTimes(1),await n(e.onSelectionChange).toHaveBeenLastCalledWith(e.selectionMode==="multiple"?["format-align-left","format-align-right"]:"format-align-right")}},V={...D,args:{...D.args,selectionMode:"single-strict",onSelectionChange:w()}},_={...D,args:{...D.args,selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["format-align-left"],onSelectionChange:w()}},W={args:{...m.args,orientation:"vertical",tooltipPosition:"left"}},G={args:{...m.args,appearance:"neutral"}},N={args:{...m.args,isCompact:!0}},Tt=t=>Array.from(t.querySelectorAll(":scope > div:not(:has(button))")),Xt=async(t,e)=>{const a=e==="vertical",i=v(t).getAllByRole("button");for(const[o,s]of i.entries()){const r=o===0?"1px":"0px",c=o===i.length-1?"1px":"0px",{borderTopWidth:p,borderRightWidth:b,borderBottomWidth:g,borderLeftWidth:d}=getComputedStyle(s);await n([d,b]).toEqual(a?["1px","1px"]:[r,c]),await n([p,g]).toEqual(a?[r,c]:["1px","1px"])}},P={args:{...j.args},render:t=>l.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:24},children:["horizontal","vertical"].flatMap(e=>[!1,!0].map(a=>l.jsx("div",{style:{display:"flex",height:240},children:l.jsx(C,{...t,orientation:e,isCompact:a,"aria-label":`${e} ${a?"compact":"standard"}`})},`${e}-${a}`)))}),play:async({canvasElement:t})=>{var a;const e=v(t);for(const i of["horizontal","vertical"])for(const o of[!1,!0]){const s=e.getByRole("group",{name:`${i} ${o?"compact":"standard"}`}),r=o?32:40,c=r*4+3,p=s.getBoundingClientRect();await n(p.width).toBe(i==="horizontal"?c:r),await n(p.height).toBe(i==="vertical"?c:r);for(const d of v(s).getAllByRole("button")){const f=d.getBoundingClientRect();await n(f.width).toBe(r),await n(f.height).toBe(r),await n((a=d.querySelector("svg"))==null?void 0:a.getBoundingClientRect().width).toBe(o?20:24)}await Xt(s,i);const b=r-2,g=Tt(s);await n(g).toHaveLength(3);for(const d of g){const f=d.getBoundingClientRect();await n(f.width).toBe(i==="horizontal"?1:b),await n(f.height).toBe(i==="vertical"?1:b)}}}},z={tags:["!autodocs"],args:{...m.args},render:t=>{const[e,a]=B.useState(!0);return l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",onClick:()=>a(!1),children:"Remove group label"}),l.jsx(C,{...t,"aria-label":e?t["aria-label"]:void 0})]})},play:async({canvasElement:t})=>{const e=v(t);await x(()=>u.click(e.getByRole("button",{name:"Remove group label"})),"Missing required aria-label for accessibility.");const a=e.getByRole("group");await n(a).not.toHaveAttribute("aria-label"),await n(v(a).getAllByRole("button")).toHaveLength(2)}},F={tags:["!autodocs"],args:{...m.args},render:t=>l.jsxs("div",{style:{display:"flex",gap:"16px",flexDirection:"column",alignItems:"flex-start"},children:[l.jsx("div",{"data-testid":"icon-button-group-single",children:l.jsx(C,{...t})}),l.jsx("div",{"data-testid":"icon-button-group-strict",children:l.jsx(C,{...t,iconButtons:ne,selectionMode:"single-strict",selectedIds:void 0,defaultSelectedIds:void 0,defaultSelectedId:"format-align-left",onSelectionChange:w()})}),l.jsx("div",{"data-testid":"icon-button-group-multiple",children:l.jsx(C,{...t,iconButtons:re,selectionMode:"multiple",selectedId:void 0,defaultSelectedId:void 0,defaultSelectedIds:["mic"],onSelectionChange:w()})})]}),play:async({canvasElement:t})=>{const e=v(t),a=await e.getByTestId("icon-button-group-single"),i=await e.getByTestId("icon-button-group-strict"),o=await e.getByTestId("icon-button-group-multiple"),s=v(a).getAllByRole("button"),r=v(i).getAllByRole("button"),c=v(o).getAllByRole("button");await Pt(),n(s[0]).toHaveAttribute("data-active","true"),n(s[1]).toHaveAttribute("data-active","false"),await u.tab(),n(s[0]).toHaveFocus(),await u.tab(),n(s[1]).toHaveFocus(),await u.keyboard(A),n(s[0]).toHaveAttribute("data-active","false"),n(s[1]).toHaveAttribute("data-active","true"),await u.keyboard(k),n(s[1]).toHaveAttribute("data-active","false"),await u.tab(),n(r[0]).toHaveFocus(),await u.tab(),n(r[1]).toHaveFocus(),await u.keyboard(k),n(r[0]).toHaveAttribute("data-active","false"),n(r[1]).toHaveAttribute("data-active","true"),await u.keyboard(A),n(r[1]).toHaveAttribute("data-active","true"),await u.tab(),await u.keyboard(A),n(r[1]).toHaveAttribute("data-active","false"),n(r[2]).toHaveAttribute("data-active","true"),await u.tab(),await u.tab(),n(c[0]).toHaveFocus(),await u.tab(),n(c[1]).toHaveFocus(),await u.keyboard(k),n(c[0]).toHaveAttribute("data-active","true"),n(c[1]).toHaveAttribute("data-active","true"),await u.keyboard(A),n(c[0]).toHaveAttribute("data-active","true"),n(c[1]).toHaveAttribute("data-active","false")}},Zt=t=>{const[e,a]=B.useState(t.selectedId??null),[i,o]=B.useState(t.selectedIds??[]);return t.selectionMode==="multiple"?l.jsx(C,{...t,selectedIds:i,onSelectionChange:s=>{var r;o(s),(r=t.onSelectionChange)==null||r.call(t,s)}}):l.jsx(C,{...t,selectedId:e,onSelectionChange:s=>{var r;a(s),(r=t.onSelectionChange)==null||r.call(t,s)}})},U={args:{...m.args,defaultSelectedId:void 0,selectedId:"visibility-show",onSelectionChange:w()},render:t=>l.jsx(Zt,{...t})},K={args:{...m.args,onSelectionChange:w()}},qt=({mode:t,controlled:e,onSelectionChange:a})=>{const i=kt[t],[o,s]=B.useState([i[0].name]),r=t==="multiple"?{selectionMode:t,selectedIds:e?o:void 0,defaultSelectedIds:e?void 0:[i[0].name],onSelectionChange:c=>{e&&s(c),a==null||a(c)}}:{selectionMode:t,selectedId:e?o[0]??null:void 0,defaultSelectedId:e?void 0:i[0].name,onSelectionChange:c=>{e&&s(c===null?[]:[c]),a==null||a(c)}};return l.jsx(C,{...r,iconButtons:i,"aria-label":t})},jt=async({canvasElement:t,args:e,step:a})=>{const i=v(t);let o=0;await n(e.onSelectionChange).not.toHaveBeenCalled();for(const s of te)await a(s,async()=>{const r=v(i.getByRole("group",{name:s})),c=kt[s],[p,b,...g]=r.getAllByRole("button"),[d,f,...R]=c.map(H=>H.name);await n(p).toHaveAttribute("aria-pressed","true"),p.focus(),await u.keyboard(A),await n(p).toHaveAttribute("aria-pressed",String(s==="single-strict")),s!=="single-strict"&&o++,await n(e.onSelectionChange).toHaveBeenCalledTimes(o),s==="single"&&await n(e.onSelectionChange).toHaveBeenLastCalledWith(null),await u.keyboard(k),await n(p).toHaveAttribute("aria-pressed","true"),s!=="single-strict"&&o++,await u.tab(),await n(b).toHaveFocus(),await n(b).toHaveAttribute("aria-pressed","false"),await u.keyboard(A),o++,await n(b).toHaveAttribute("aria-pressed","true"),await n(p).toHaveAttribute("aria-pressed",String(s==="multiple")),await n(e.onSelectionChange).toHaveBeenLastCalledWith(s==="multiple"?[d,f]:f),await u.keyboard(k),s!=="single-strict"&&o++,await n(b).toHaveAttribute("aria-pressed",String(s==="single-strict"));for(const[H,y]of g.entries())await u.tab(),await n(y).toHaveFocus(),await u.keyboard(k),o++,await n(y).toHaveAttribute("aria-pressed","true"),await n(e.onSelectionChange).toHaveBeenLastCalledWith(s==="multiple"?[d,...R.slice(0,H+1)]:R[H]);await u.click(p),o++,await n(e.onSelectionChange).toHaveBeenLastCalledWith(s==="multiple"?R:d),await n(e.onSelectionChange).toHaveBeenCalledTimes(o)})},O={tags:["!autodocs"],args:{...m.args,onSelectionChange:w()},render:t=>l.jsx("div",{style:{display:"grid",gap:"16px",justifyItems:"start"},children:te.map(e=>l.jsx(qt,{mode:e,controlled:!0,onSelectionChange:t.onSelectionChange},e))}),play:jt},$={tags:["!autodocs"],args:{...m.args,onSelectionChange:w()},render:t=>l.jsx("div",{style:{display:"grid",gap:"16px",justifyItems:"start"},children:te.map(e=>l.jsx(qt,{mode:e,controlled:!1,onSelectionChange:t.onSelectionChange},e))}),play:jt},T=[{id:"microphone",name:"mic",label:"Microphone"},{id:"volume",name:"volume-up",label:"Volume"},{id:"video",name:"video-camera",label:"Video Camera"}],en=t=>{const[e,a]=B.useState(T),[i,o]=B.useState("multiple"),[s,r]=B.useState(["microphone"]),[c,p]=B.useState(!1),b=t.onSelectionChange,g=i==="multiple"?{selectionMode:i,defaultSelectedIds:c?void 0:s,selectedIds:c?["microphone"]:void 0,onSelectionChange:b}:{selectionMode:i,defaultSelectedId:c?void 0:s[0]??null,selectedId:c?"microphone":void 0,onSelectionChange:b};return l.jsxs("div",{children:[l.jsx(C,{...g,iconButtons:e,"aria-label":"Dynamic selection"}),l.jsxs("div",{children:[l.jsx("button",{type:"button",onClick:()=>a(e.map(d=>({...d}))),children:"Refresh items"}),l.jsx("button",{type:"button",onClick:()=>r(["video"]),children:"Change defaults"}),l.jsx("button",{type:"button",onClick:()=>a([...e].reverse()),children:"Reverse items"}),l.jsx("button",{type:"button",onClick:()=>a(e.filter(d=>d.id!=="volume")),children:"Remove volume"}),l.jsx("button",{type:"button",onClick:()=>a(e.filter(d=>d.id!=="video")),children:"Remove video"}),l.jsx("button",{type:"button",onClick:()=>a([]),children:"Clear items"}),l.jsx("button",{type:"button",onClick:()=>a(T),children:"Restore items"}),l.jsx("button",{type:"button",onClick:()=>a(e.map(d=>d.id==="microphone"?{...d,name:"edit",label:"Edited microphone"}:d)),children:"Change icon"}),l.jsx("button",{type:"button",onClick:()=>a(ae),children:"Replace items"}),l.jsx("button",{type:"button",onClick:()=>p(!0),children:"Provide controlled value"}),l.jsx("button",{type:"button",onClick:()=>p(!1),children:"Restore uncontrolled mode"}),l.jsx("select",{"aria-label":"Selection mode",value:i,onChange:d=>o(d.target.value),children:te.map(d=>l.jsx("option",{value:d,children:d},d))})]})]})},x=async(t,e)=>{const a=console.warn,i=w();console.warn=i;try{await t(),await n(i).toHaveBeenCalledWith(`[IconButtonGroup] ${e}`)}finally{console.warn=a}},Y={tags:["!autodocs"],args:{...m.args,onSelectionChange:w()},render:t=>l.jsx(en,{...t}),play:async({canvasElement:t,args:e})=>{const a=v(t),i=()=>v(a.getByRole("group",{name:"Dynamic selection"})),o=c=>u.click(a.getByRole("button",{name:c})),s=()=>i().getAllByRole("button",{pressed:!0}).map(c=>c.getAttribute("aria-label"));await u.click(i().getByRole("button",{name:"Volume"})),await n(s()).toEqual(["Microphone","Volume"]),await o("Refresh items"),await o("Change defaults"),await n(s()).toEqual(["Microphone","Volume"]),await o("Reverse items"),await n(s()).toEqual(["Volume","Microphone"]),await o("Remove video"),await x(()=>o("Remove volume"),"The component requires at least 2 icon buttons."),await n(a.queryByRole("group",{name:"Dynamic selection"})).not.toBeInTheDocument(),await o("Restore items"),await n(s()).toEqual(["Microphone"]),await x(()=>o("Clear items"),"The component requires at least 2 icon buttons."),await n(a.queryByRole("group",{name:"Dynamic selection"})).not.toBeInTheDocument(),await o("Restore items"),await n(i().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await u.click(i().getByRole("button",{name:"Volume"})),await o("Reverse items");const r=a.getByRole("combobox",{name:"Selection mode"});await u.selectOptions(r,"single"),await n(s()).toEqual(["Volume"]),await u.selectOptions(r,"single-strict"),await o("Remove volume"),await n(s()).toEqual(["Video Camera"]),await o("Restore items"),await n(s()).toEqual(["Video Camera"]),await u.selectOptions(r,"multiple"),await o("Remove video"),await n(i().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await o("Restore items"),await n(i().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await u.selectOptions(r,"single-strict"),await n(s()).toEqual(["Microphone"]),await o("Change icon"),await n(s()).toEqual(["Edited microphone"]),await n(e.onSelectionChange).toHaveBeenCalledTimes(2),await o("Provide controlled value"),await n(s()).toEqual(["Edited microphone"]),await o("Restore uncontrolled mode"),await n(s()).toEqual(["Edited microphone"]),await o("Replace items"),await n(s()).toEqual(["Read only"]),await u.click(i().getByRole("button",{name:"Edit"})),await n(e.onSelectionChange).toHaveBeenLastCalledWith("edit"),await n(e.onSelectionChange).toHaveBeenCalledTimes(3)}},tn=t=>{const[e,a]=B.useState("microphone"),[i,o]=B.useState(T),[s,r]=B.useState("single"),[c,p]=B.useState(),b={selectionMode:s,selectedId:s==="multiple"?void 0:e,selectedIds:s==="multiple"?e:void 0,defaultSelectedId:s==="multiple"||c==null?void 0:c[0],defaultSelectedIds:s==="multiple"?c:void 0,onSelectionChange:t.onSelectionChange};return l.jsxs("div",{children:[l.jsx(C,{...b,iconButtons:i,"aria-label":"Controlled updates"}),l.jsxs("div",{children:[l.jsx("button",{type:"button",onClick:()=>a(s==="multiple"?["volume"]:"volume"),children:"Select volume"}),l.jsx("button",{type:"button",onClick:()=>a(s==="multiple"?[]:null),children:"Clear selection"}),l.jsx("button",{type:"button",onClick:()=>a(s==="multiple"?["unknown"]:"unknown"),children:"Select unknown"}),l.jsx("button",{type:"button",onClick:()=>a(["microphone","microphone"]),children:"Duplicate selection"}),l.jsx("button",{type:"button",onClick:()=>a(["microphone","volume"]),children:"Select two"}),l.jsx("button",{type:"button",onClick:()=>a("volume"),children:"Provide scalar"}),l.jsx("button",{type:"button",onClick:()=>a(null),children:"Provide null"}),l.jsx("button",{type:"button",onClick:()=>r("single-strict"),children:"Use strict mode"}),l.jsx("button",{type:"button",onClick:()=>r("single"),children:"Use single mode"}),l.jsx("button",{type:"button",onClick:()=>{a(g=>typeof g=="string"?[g]:g===null?[]:g),r("multiple")},children:"Use multiple mode"}),l.jsx("button",{type:"button",onClick:()=>o(i.filter(g=>g.id!=="volume")),children:"Remove volume"}),l.jsx("button",{type:"button",onClick:()=>o(T),children:"Restore items"}),l.jsx("button",{type:"button",onClick:()=>o([T[0],{...T[1],id:"microphone"}]),children:"Duplicate IDs"}),l.jsx("button",{type:"button",onClick:()=>a(void 0),children:"Remove controlled value"}),l.jsx("button",{type:"button",onClick:()=>p(["microphone"]),children:"Mix defaults"})]})]})},J={tags:["!autodocs"],args:{...m.args,onSelectionChange:w()},render:t=>l.jsx(tn,{...t}),play:async({canvasElement:t,args:e})=>{const a=v(t),i=()=>v(a.getByRole("group",{name:"Controlled updates"})),o=s=>u.click(a.getByRole("button",{name:s}));await u.click(i().getByRole("button",{name:"Volume"})),await n(e.onSelectionChange).toHaveBeenCalledTimes(1),await n(e.onSelectionChange).toHaveBeenCalledWith("volume"),await n(i().getByRole("button",{name:"Microphone"})).toHaveAttribute("aria-pressed","true"),await n(i().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","false"),await o("Select volume"),await n(i().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","true"),await o("Clear selection"),await n(i().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await u.click(i().getByRole("button",{name:"Volume"})),await n(i().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await n(e.onSelectionChange).toHaveBeenCalledTimes(2),await n(e.onSelectionChange).toHaveBeenLastCalledWith("volume");for(const[s,r]of[["Select unknown","Selected IDs must belong to the icon button group."],["Duplicate selection","In single modes, selectedId must be a string or null."],["Select two","In single modes, selectedId must be a string or null."]])await x(()=>o(s),r),await n(a.queryByRole("group",{name:"Controlled updates"})).not.toBeInTheDocument(),await o("Clear selection");await x(()=>o("Use strict mode"),"In single-strict mode, exactly one icon button must be selected."),await o("Select volume"),await n(i().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","true"),await x(()=>o("Select two"),"In single modes, selectedId must be a string or null."),await o("Use multiple mode"),await n(i().getAllByRole("button",{pressed:!0})).toHaveLength(2);for(const s of["Provide scalar","Provide null"])await x(()=>o(s),"In multiple mode, selectedIds must be an array."),await n(a.queryByRole("group",{name:"Controlled updates"})).not.toBeInTheDocument(),await o("Select two");await o("Clear selection"),await n(i().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await x(()=>o("Duplicate selection"),"Selected IDs must be unique."),await o("Select two"),await x(()=>o("Use single mode"),"In single modes, selectedId must be a string or null."),await o("Select volume"),await x(()=>o("Remove volume"),"Selected IDs must belong to the icon button group."),await o("Restore items"),await x(()=>o("Duplicate IDs"),"Icon button IDs must be unique."),await o("Restore items"),await o("Remove controlled value"),await n(i().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await o("Select volume"),await x(()=>o("Mix defaults"),"Use selectedId or defaultSelectedId, not both. selectedId takes precedence."),await n(i().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","true"),await n(e.onSelectionChange).toHaveBeenCalledTimes(2)}},Q={tags:["!autodocs"],args:{...m.args,iconButtons:[{id:"first-edit",name:"edit",label:"Edit first"},{id:"second-edit",name:"edit",label:"Edit second"}],defaultSelectedIds:["first-edit"],defaultSelectedId:void 0,selectionMode:"multiple",onSelectionChange:w()},render:t=>l.jsx("form",{"aria-label":"Editor",onSubmit:w(),children:l.jsx(C,{...t})}),play:async({canvasElement:t,args:e})=>{const a=v(t),i=a.getByRole("form",{name:"Editor"}),o=w(s=>s.preventDefault());i.addEventListener("submit",o);try{await u.click(a.getByRole("button",{name:"Edit second"})),await n(e.onSelectionChange).toHaveBeenLastCalledWith(["first-edit","second-edit"]),await u.click(a.getByRole("button",{name:"Edit first"})),await n(e.onSelectionChange).toHaveBeenLastCalledWith(["second-edit"]),await n(a.getByRole("button",{name:"Edit second"})).toHaveAttribute("aria-pressed","true"),await n(o).not.toHaveBeenCalled()}finally{i.removeEventListener("submit",o)}}},le=t=>{const e=document.createElement("span");e.style.color=`var(${t})`,document.body.append(e);const{color:a}=getComputedStyle(e);return e.remove(),a},Lt=async(t,e)=>{const a=le(e),i=v(t).getAllByRole("button").map(o=>getComputedStyle(o));for(const{borderLeftColor:o,borderRightColor:s}of i)await n(o).toBe(a),await n(s).toBe(a);await n(i[0].borderTopColor).toBe(a),await n(i[i.length-1].borderBottomColor).toBe(a)},X={tags:["!autodocs"],args:{...m.args,appearance:"neutral",isDisabled:!0},play:async({canvasElement:t})=>{const e=v(t).getByRole("button",{name:"Read only"}),{backgroundColor:a,color:i}=getComputedStyle(e);await n(a).toBe(le("--background-disabled")),await n(i).toBe(le("--content-disabled"))}},Z={tags:["!autodocs"],args:{...m.args,appearance:"neutral",orientation:"vertical"},play:async({canvasElement:t})=>{await Lt(t,"--border-divider");const[e]=Tt(v(t).getByRole("group"));await n(e.style.backgroundColor).toBe("var(--border-divider)")}},ee={tags:["!autodocs"],args:{...m.args,isDisabled:!0,orientation:"vertical"},play:async({canvasElement:t})=>{await Lt(t,"--border-disabled")}};var ge,be,ve;m.parameters={...m.parameters,docs:{...(ge=m.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  args: {
    iconButtons: iconButtonSingle,
    selectionMode: "single",
    isDisabled: false,
    isCompact: false,
    appearance: "brand",
    "aria-label": "Icon selection",
    defaultSelectedId: "visibility-show",
    onSelectionChange: fn()
  }
} satisfies Story`,...(ve=(be=m.parameters)==null?void 0:be.docs)==null?void 0:ve.source}}};var we,fe,ye;j.parameters={...j.parameters,docs:{...(we=j.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: iconButtonStrict,
    selectionMode: "single-strict",
    defaultSelectedId: "format-align-left"
  }
}`,...(ye=(fe=j.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var he,Be,Se;L.parameters={...L.parameters,docs:{...(he=L.parameters)==null?void 0:he.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: iconButtonMultiple,
    selectionMode: "multiple",
    defaultSelectedId: undefined,
    defaultSelectedIds: ["mic"]
  }
}`,...(Se=(Be=L.parameters)==null?void 0:Be.docs)==null?void 0:Se.source}}};var Ce,xe,Ie;M.parameters={...M.parameters,docs:{...(Ce=M.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: iconButtonSingle,
    isDisabled: true,
    onSelectionChange: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const buttons = within(canvasElement).getAllByRole("button");
    for (const button of buttons) {
      await expect(button).toBeDisabled();
      await userEvent.click(button);
      button.focus();
      await expect(button).not.toHaveFocus();
      await userEvent.keyboard(TESTING_ENTER_KEY + TESTING_SPACE_KEY);
    }
    await userEvent.tab();
    for (const button of buttons) await expect(button).not.toHaveFocus();
    await expect(args.onSelectionChange).not.toHaveBeenCalled();
  }
}`,...(Ie=(xe=M.parameters)==null?void 0:xe.docs)==null?void 0:Ie.source}}};var Ee,Re,He;D.parameters={...D.parameters,docs:{...(Ee=D.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    iconButtons: iconButtonStrict.map((button, index) => ({
      ...button,
      isDisabled: index === 1 || index === 3
    })),
    defaultSelectedId: "format-align-left",
    onSelectionChange: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const firstButton = canvas.getByRole("button", {
      name: "Align Left"
    });
    const disabledButton = canvas.getByRole("button", {
      name: "Align Center"
    });
    const nextButton = canvas.getByRole("button", {
      name: "Align Right"
    });
    await expect(firstButton).toBeEnabled();
    await expect(disabledButton).toBeDisabled();
    await expect(nextButton).toBeEnabled();
    await userEvent.click(disabledButton);
    disabledButton.focus();
    await expect(disabledButton).not.toHaveFocus();
    await expect(disabledButton).toHaveAttribute("aria-pressed", "false");
    await expect(args.onSelectionChange).not.toHaveBeenCalled();
    firstButton.focus();
    await userEvent.tab();
    await expect(nextButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await expect(nextButton).toHaveAttribute("aria-pressed", "true");
    await expect(args.onSelectionChange).toHaveBeenCalledTimes(1);
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith(args.selectionMode === "multiple" ? ["format-align-left", "format-align-right"] : "format-align-right");
  }
} satisfies Story`,...(He=(Re=D.parameters)==null?void 0:Re.docs)==null?void 0:He.source}}};var Ae,De,ke;V.parameters={...V.parameters,docs:{...(Ae=V.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  ...PartiallyDisabled,
  args: {
    ...PartiallyDisabled.args,
    selectionMode: "single-strict",
    onSelectionChange: fn()
  }
}`,...(ke=(De=V.parameters)==null?void 0:De.docs)==null?void 0:ke.source}}};var Te,qe,je;_.parameters={..._.parameters,docs:{...(Te=_.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  ...PartiallyDisabled,
  args: {
    ...PartiallyDisabled.args,
    selectionMode: "multiple",
    defaultSelectedId: undefined,
    defaultSelectedIds: ["format-align-left"],
    onSelectionChange: fn()
  }
}`,...(je=(qe=_.parameters)==null?void 0:qe.docs)==null?void 0:je.source}}};var Le,Me,Ve;W.parameters={...W.parameters,docs:{...(Le=W.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    orientation: "vertical",
    tooltipPosition: "left"
  }
}`,...(Ve=(Me=W.parameters)==null?void 0:Me.docs)==null?void 0:Ve.source}}};var _e,We,Ge;G.parameters={...G.parameters,docs:{...(_e=G.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral"
  }
}`,...(Ge=(We=G.parameters)==null?void 0:We.docs)==null?void 0:Ge.source}}};var Ne,Pe,ze;N.parameters={...N.parameters,docs:{...(Ne=N.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  }
}`,...(ze=(Pe=N.parameters)==null?void 0:Pe.docs)==null?void 0:ze.source}}};var Fe,Ue,Ke;P.parameters={...P.parameters,docs:{...(Fe=P.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  args: {
    ...SingleStrict.args
  },
  render: args => <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: 24
  }}>
      {(["horizontal", "vertical"] as const).flatMap(orientation => [false, true].map(isCompact => <div key={\`\${orientation}-\${isCompact}\`} style={{
      display: "flex",
      height: 240
    }}>
            <IconButtonGroup {...args} orientation={orientation} isCompact={isCompact} aria-label={\`\${orientation} \${isCompact ? "compact" : "standard"}\`} />
          </div>))}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const orientation of ["horizontal", "vertical"]) {
      for (const isCompact of [false, true]) {
        const group = canvas.getByRole("group", {
          name: \`\${orientation} \${isCompact ? "compact" : "standard"}\`
        });
        const itemSize = isCompact ? 32 : 40;
        const groupLength = itemSize * 4 + 3;
        const bounds = group.getBoundingClientRect();
        await expect(bounds.width).toBe(orientation === "horizontal" ? groupLength : itemSize);
        await expect(bounds.height).toBe(orientation === "vertical" ? groupLength : itemSize);
        for (const button of within(group).getAllByRole("button")) {
          const buttonBounds = button.getBoundingClientRect();
          await expect(buttonBounds.width).toBe(itemSize);
          await expect(buttonBounds.height).toBe(itemSize);
          await expect(button.querySelector("svg")?.getBoundingClientRect().width).toBe(isCompact ? 20 : 24);
        }
        await expectOuterBorders(group, orientation);
        const innerSize = itemSize - 2;
        const dividers = getDividers(group);
        await expect(dividers).toHaveLength(3);
        for (const divider of dividers) {
          const dividerBounds = divider.getBoundingClientRect();
          await expect(dividerBounds.width).toBe(orientation === "horizontal" ? 1 : innerSize);
          await expect(dividerBounds.height).toBe(orientation === "vertical" ? 1 : innerSize);
        }
      }
    }
  }
}`,...(Ke=(Ue=P.parameters)==null?void 0:Ue.docs)==null?void 0:Ke.source}}};var Oe,$e,Ye;z.parameters={...z.parameters,docs:{...(Oe=z.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => {
    const [showLabel, setShowLabel] = useState(true);
    return <>
        <button type="button" onClick={() => setShowLabel(false)}>
          Remove group label
        </button>
        <IconButtonGroup {...args} aria-label={showLabel ? args["aria-label"] : undefined} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expectSelectionWarning(() => userEvent.click(canvas.getByRole("button", {
      name: "Remove group label"
    })), "Missing required aria-label for accessibility.");
    const group = canvas.getByRole("group");
    await expect(group).not.toHaveAttribute("aria-label");
    await expect(within(group).getAllByRole("button")).toHaveLength(2);
  }
}`,...(Ye=($e=z.parameters)==null?void 0:$e.docs)==null?void 0:Ye.source}}};var Je,Qe,Xe;F.parameters={...F.parameters,docs:{...(Je=F.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: "16px",
      flexDirection: "column",
      alignItems: "flex-start"
    }}>
        <div data-testid="icon-button-group-single">
          <IconButtonGroup {...args} />
        </div>
        <div data-testid="icon-button-group-strict">
          <IconButtonGroup {...args} iconButtons={iconButtonStrict} selectionMode="single-strict" selectedIds={undefined} defaultSelectedIds={undefined} defaultSelectedId="format-align-left" onSelectionChange={fn()} />
        </div>
        <div data-testid="icon-button-group-multiple">
          <IconButtonGroup {...args} iconButtons={iconButtonMultiple} selectionMode="multiple" selectedId={undefined} defaultSelectedId={undefined} defaultSelectedIds={["mic"]} onSelectionChange={fn()} />
        </div>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const singleGroup = await canvas.getByTestId("icon-button-group-single");
    const strictGroup = await canvas.getByTestId("icon-button-group-strict");
    const multipleGroup = await canvas.getByTestId("icon-button-group-multiple");
    const singleButtons = within(singleGroup).getAllByRole("button");
    const strictButtons = within(strictGroup).getAllByRole("button");
    const multipleButtons = within(multipleGroup).getAllByRole("button");
    await focusElementBeforeComponent();
    expect(singleButtons[0]).toHaveAttribute("data-active", "true");
    expect(singleButtons[1]).toHaveAttribute("data-active", "false");
    await userEvent.tab();
    expect(singleButtons[0]).toHaveFocus();
    await userEvent.tab();
    expect(singleButtons[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(singleButtons[0]).toHaveAttribute("data-active", "false");
    expect(singleButtons[1]).toHaveAttribute("data-active", "true");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(singleButtons[1]).toHaveAttribute("data-active", "false");
    await userEvent.tab();
    expect(strictButtons[0]).toHaveFocus();
    await userEvent.tab();
    expect(strictButtons[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(strictButtons[0]).toHaveAttribute("data-active", "false");
    expect(strictButtons[1]).toHaveAttribute("data-active", "true");
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(strictButtons[1]).toHaveAttribute("data-active", "true");
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(strictButtons[1]).toHaveAttribute("data-active", "false");
    expect(strictButtons[2]).toHaveAttribute("data-active", "true");
    await userEvent.tab();
    await userEvent.tab();
    expect(multipleButtons[0]).toHaveFocus();
    await userEvent.tab();
    expect(multipleButtons[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(multipleButtons[0]).toHaveAttribute("data-active", "true");
    expect(multipleButtons[1]).toHaveAttribute("data-active", "true");
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(multipleButtons[0]).toHaveAttribute("data-active", "true");
    expect(multipleButtons[1]).toHaveAttribute("data-active", "false");
  }
}`,...(Xe=(Qe=F.parameters)==null?void 0:Qe.docs)==null?void 0:Xe.source}}};var Ze,et,tt;U.parameters={...U.parameters,docs:{...(Ze=U.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    defaultSelectedId: undefined,
    selectedId: "visibility-show",
    onSelectionChange: fn()
  },
  render: args => <ControlledExample {...args} />
}`,...(tt=(et=U.parameters)==null?void 0:et.docs)==null?void 0:tt.source}}};var nt,at,ot;K.parameters={...K.parameters,docs:{...(nt=K.parameters)==null?void 0:nt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    onSelectionChange: fn()
  }
}`,...(ot=(at=K.parameters)==null?void 0:at.docs)==null?void 0:ot.source}}};var it,st,lt;O.parameters={...O.parameters,docs:{...(it=O.parameters)==null?void 0:it.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    onSelectionChange: fn()
  },
  render: args => <div style={{
    display: "grid",
    gap: "16px",
    justifyItems: "start"
  }}>
      {selectionModes.map(mode => <SelectionExample key={mode} mode={mode} controlled onSelectionChange={args.onSelectionChange as SelectionChangeHandler} />)}
    </div>,
  play: selectionModeTests
}`,...(lt=(st=O.parameters)==null?void 0:st.docs)==null?void 0:lt.source}}};var rt,ct,ut;$.parameters={...$.parameters,docs:{...(rt=$.parameters)==null?void 0:rt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    onSelectionChange: fn()
  },
  render: args => <div style={{
    display: "grid",
    gap: "16px",
    justifyItems: "start"
  }}>
      {selectionModes.map(mode => <SelectionExample key={mode} mode={mode} controlled={false} onSelectionChange={args.onSelectionChange as SelectionChangeHandler} />)}
    </div>,
  play: selectionModeTests
}`,...(ut=(ct=$.parameters)==null?void 0:ct.docs)==null?void 0:ut.source}}};var dt,pt,mt;Y.parameters={...Y.parameters,docs:{...(dt=Y.parameters)==null?void 0:dt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    onSelectionChange: fn()
  },
  render: args => <ListUpdatesExample {...args} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const group = () => within(canvas.getByRole("group", {
      name: "Dynamic selection"
    }));
    const action = (name: string) => userEvent.click(canvas.getByRole("button", {
      name
    }));
    const selected = () => group().getAllByRole("button", {
      pressed: true
    }).map(button => button.getAttribute("aria-label"));
    await userEvent.click(group().getByRole("button", {
      name: "Volume"
    }));
    await expect(selected()).toEqual(["Microphone", "Volume"]);
    await action("Refresh items");
    await action("Change defaults");
    await expect(selected()).toEqual(["Microphone", "Volume"]);
    await action("Reverse items");
    await expect(selected()).toEqual(["Volume", "Microphone"]);
    await action("Remove video");
    await expectSelectionWarning(() => action("Remove volume"), "The component requires at least 2 icon buttons.");
    await expect(canvas.queryByRole("group", {
      name: "Dynamic selection"
    })).not.toBeInTheDocument();
    await action("Restore items");
    await expect(selected()).toEqual(["Microphone"]);
    await expectSelectionWarning(() => action("Clear items"), "The component requires at least 2 icon buttons.");
    await expect(canvas.queryByRole("group", {
      name: "Dynamic selection"
    })).not.toBeInTheDocument();
    await action("Restore items");
    await expect(group().queryAllByRole("button", {
      pressed: true
    })).toHaveLength(0);
    await userEvent.click(group().getByRole("button", {
      name: "Volume"
    }));
    await action("Reverse items");
    const mode = canvas.getByRole("combobox", {
      name: "Selection mode"
    });
    await userEvent.selectOptions(mode, "single");
    await expect(selected()).toEqual(["Volume"]);
    await userEvent.selectOptions(mode, "single-strict");
    await action("Remove volume");
    await expect(selected()).toEqual(["Video Camera"]);
    await action("Restore items");
    await expect(selected()).toEqual(["Video Camera"]);
    await userEvent.selectOptions(mode, "multiple");
    await action("Remove video");
    await expect(group().queryAllByRole("button", {
      pressed: true
    })).toHaveLength(0);
    await action("Restore items");
    await expect(group().queryAllByRole("button", {
      pressed: true
    })).toHaveLength(0);
    await userEvent.selectOptions(mode, "single-strict");
    await expect(selected()).toEqual(["Microphone"]);
    await action("Change icon");
    await expect(selected()).toEqual(["Edited microphone"]);
    await expect(args.onSelectionChange).toHaveBeenCalledTimes(2);
    await action("Provide controlled value");
    await expect(selected()).toEqual(["Edited microphone"]);
    await action("Restore uncontrolled mode");
    await expect(selected()).toEqual(["Edited microphone"]);
    await action("Replace items");
    await expect(selected()).toEqual(["Read only"]);
    await userEvent.click(group().getByRole("button", {
      name: "Edit"
    }));
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith("edit");
    await expect(args.onSelectionChange).toHaveBeenCalledTimes(3);
  }
}`,...(mt=(pt=Y.parameters)==null?void 0:pt.docs)==null?void 0:mt.source}}};var gt,bt,vt;J.parameters={...J.parameters,docs:{...(gt=J.parameters)==null?void 0:gt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    onSelectionChange: fn()
  },
  render: args => <ControlledUpdatesExample {...args} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const group = () => within(canvas.getByRole("group", {
      name: "Controlled updates"
    }));
    const action = (name: string) => userEvent.click(canvas.getByRole("button", {
      name
    }));
    await userEvent.click(group().getByRole("button", {
      name: "Volume"
    }));
    await expect(args.onSelectionChange).toHaveBeenCalledTimes(1);
    await expect(args.onSelectionChange).toHaveBeenCalledWith("volume");
    await expect(group().getByRole("button", {
      name: "Microphone"
    })).toHaveAttribute("aria-pressed", "true");
    await expect(group().getByRole("button", {
      name: "Volume"
    })).toHaveAttribute("aria-pressed", "false");
    await action("Select volume");
    await expect(group().getByRole("button", {
      name: "Volume"
    })).toHaveAttribute("aria-pressed", "true");
    await action("Clear selection");
    await expect(group().queryAllByRole("button", {
      pressed: true
    })).toHaveLength(0);
    await userEvent.click(group().getByRole("button", {
      name: "Volume"
    }));
    await expect(group().queryAllByRole("button", {
      pressed: true
    })).toHaveLength(0);
    await expect(args.onSelectionChange).toHaveBeenCalledTimes(2);
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith("volume");
    for (const [name, message] of [["Select unknown", "Selected IDs must belong to the icon button group."], ["Duplicate selection", "In single modes, selectedId must be a string or null."], ["Select two", "In single modes, selectedId must be a string or null."]]) {
      await expectSelectionWarning(() => action(name), message);
      await expect(canvas.queryByRole("group", {
        name: "Controlled updates"
      })).not.toBeInTheDocument();
      await action("Clear selection");
    }
    await expectSelectionWarning(() => action("Use strict mode"), "In single-strict mode, exactly one icon button must be selected.");
    await action("Select volume");
    await expect(group().getByRole("button", {
      name: "Volume"
    })).toHaveAttribute("aria-pressed", "true");
    await expectSelectionWarning(() => action("Select two"), "In single modes, selectedId must be a string or null.");
    await action("Use multiple mode");
    await expect(group().getAllByRole("button", {
      pressed: true
    })).toHaveLength(2);
    for (const name of ["Provide scalar", "Provide null"]) {
      await expectSelectionWarning(() => action(name), "In multiple mode, selectedIds must be an array.");
      await expect(canvas.queryByRole("group", {
        name: "Controlled updates"
      })).not.toBeInTheDocument();
      await action("Select two");
    }
    await action("Clear selection");
    await expect(group().queryAllByRole("button", {
      pressed: true
    })).toHaveLength(0);
    await expectSelectionWarning(() => action("Duplicate selection"), "Selected IDs must be unique.");
    await action("Select two");
    await expectSelectionWarning(() => action("Use single mode"), "In single modes, selectedId must be a string or null.");
    await action("Select volume");
    await expectSelectionWarning(() => action("Remove volume"), "Selected IDs must belong to the icon button group.");
    await action("Restore items");
    await expectSelectionWarning(() => action("Duplicate IDs"), "Icon button IDs must be unique.");
    await action("Restore items");
    await action("Remove controlled value");
    await expect(group().queryAllByRole("button", {
      pressed: true
    })).toHaveLength(0);
    await action("Select volume");
    await expectSelectionWarning(() => action("Mix defaults"), "Use selectedId or defaultSelectedId, not both. selectedId takes precedence.");
    await expect(group().getByRole("button", {
      name: "Volume"
    })).toHaveAttribute("aria-pressed", "true");
    await expect(args.onSelectionChange).toHaveBeenCalledTimes(2);
  }
}`,...(vt=(bt=J.parameters)==null?void 0:bt.docs)==null?void 0:vt.source}}};var wt,ft,yt;Q.parameters={...Q.parameters,docs:{...(wt=Q.parameters)==null?void 0:wt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    iconButtons: [{
      id: "first-edit",
      name: "edit",
      label: "Edit first"
    }, {
      id: "second-edit",
      name: "edit",
      label: "Edit second"
    }],
    defaultSelectedIds: ["first-edit"],
    defaultSelectedId: undefined,
    selectionMode: "multiple",
    onSelectionChange: fn()
  },
  render: args => <form aria-label="Editor" onSubmit={fn()}>
      <IconButtonGroup {...args} />
    </form>,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const form = canvas.getByRole("form", {
      name: "Editor"
    });
    const submit = fn((event: Event) => event.preventDefault());
    form.addEventListener("submit", submit);
    try {
      await userEvent.click(canvas.getByRole("button", {
        name: "Edit second"
      }));
      await expect(args.onSelectionChange).toHaveBeenLastCalledWith(["first-edit", "second-edit"]);
      await userEvent.click(canvas.getByRole("button", {
        name: "Edit first"
      }));
      await expect(args.onSelectionChange).toHaveBeenLastCalledWith(["second-edit"]);
      await expect(canvas.getByRole("button", {
        name: "Edit second"
      })).toHaveAttribute("aria-pressed", "true");
      await expect(submit).not.toHaveBeenCalled();
    } finally {
      form.removeEventListener("submit", submit);
    }
  }
}`,...(yt=(ft=Q.parameters)==null?void 0:ft.docs)==null?void 0:yt.source}}};var ht,Bt,St;X.parameters={...X.parameters,docs:{...(ht=X.parameters)==null?void 0:ht.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "neutral",
    isDisabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const selectedButton = within(canvasElement).getByRole("button", {
      name: "Read only"
    });
    const {
      backgroundColor,
      color
    } = getComputedStyle(selectedButton);
    await expect(backgroundColor).toBe(getTokenColor("--background-disabled"));
    await expect(color).toBe(getTokenColor("--content-disabled"));
  }
}`,...(St=(Bt=X.parameters)==null?void 0:Bt.docs)==null?void 0:St.source}}};var Ct,xt,It;Z.parameters={...Z.parameters,docs:{...(Ct=Z.parameters)==null?void 0:Ct.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "neutral",
    orientation: "vertical"
  },
  play: async ({
    canvasElement
  }) => {
    await expectVerticalBorderColor(canvasElement, "--border-divider");
    const [divider] = getDividers(within(canvasElement).getByRole("group"));
    await expect(divider.style.backgroundColor).toBe("var(--border-divider)");
  }
}`,...(It=(xt=Z.parameters)==null?void 0:xt.docs)==null?void 0:It.source}}};var Et,Rt,Ht;ee.parameters={...ee.parameters,docs:{...(Et=ee.parameters)==null?void 0:Et.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    isDisabled: true,
    orientation: "vertical"
  },
  play: async ({
    canvasElement
  }) => {
    await expectVerticalBorderColor(canvasElement, "--border-disabled");
  }
}`,...(Ht=(Rt=ee.parameters)==null?void 0:Rt.docs)==null?void 0:Ht.source}}};const un=["Default","SingleStrict","Multiple","Disabled","PartiallyDisabled","PartiallyDisabledSingleStrict","PartiallyDisabledMultiple","Vertical","Neutral","Compact","LayoutVariants","MissingGroupLabel","KeyboardInteraction","Controlled","Uncontrolled","ControlledKeyboardInteraction","UncontrolledKeyboardInteraction","ListUpdates","ControlledUpdates","SameIconDifferentIds","NeutralDisabledSelected","VerticalNeutral","VerticalDisabled"];export{N as Compact,U as Controlled,O as ControlledKeyboardInteraction,J as ControlledUpdates,m as Default,M as Disabled,F as KeyboardInteraction,P as LayoutVariants,Y as ListUpdates,z as MissingGroupLabel,L as Multiple,G as Neutral,X as NeutralDisabledSelected,D as PartiallyDisabled,_ as PartiallyDisabledMultiple,V as PartiallyDisabledSingleStrict,Q as SameIconDifferentIds,j as SingleStrict,K as Uncontrolled,$ as UncontrolledKeyboardInteraction,W as Vertical,ee as VerticalDisabled,Z as VerticalNeutral,un as __namedExportsOrder,cn as default};
