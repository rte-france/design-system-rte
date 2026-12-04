import{j as l}from"./jsx-runtime-Cf8x2fCZ.js";import{a as A,T as D}from"./keyboard-test.constants-BLfu6vvq.js";import{f as w,w as b,e as n,u as c}from"./index-4rjIhT2C.js";import{r as h}from"./index-G8LIXM5I.js";import{f as Wt}from"./testing.utils-DmLcTX3r.js";import"./timepicker.constants-5FRc0ceV.js";import{a as se}from"./log-handlers-Hz0GUguM.js";import{I as Nt}from"./Icon-SJxAb3-7.js";import{T as Pt}from"./Tooltip-DKNtMEyG.js";import"./index-yBjzXJbu.js";import"./keyboard.constants-DMoGODOQ.js";import"./_commonjsHelpers-CqkleIqs.js";import"./useGetOverlayLayerLevel-58-DKw2q.js";import"./useAnimatedMount-_zPBpYOt.js";import"./Overlay-CrHinNo6.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./index-DJ8f9STe.js";const Ft=t=>t.id??t.name,zt=t=>{if(t.length<2)return"The component requires at least 2 icon buttons.";if(t.some(e=>e.trim().length===0))return"Icon button IDs must not be empty.";if(new Set(t).size!==t.length)return"Icon button IDs must be unique."},Ut=({ids:t,selectedIds:e,selectionMode:a})=>{if(new Set(e).size!==e.length)return"Selected IDs must be unique.";if(e.some(s=>!t.includes(s)))return"Selected IDs must belong to the icon button group.";if(a==="single-strict"&&e.length!==1)return"In single-strict mode, exactly one icon button must be selected.";if(a==="single"&&e.length>1)return"In single mode, at most one icon button must be selected."},Kt=({isControlled:t,selectionMode:e,controlledSelection:a})=>t&&(e==="multiple"?!Array.isArray(a):a!==null&&typeof a!="string")?e==="multiple"?"In multiple mode, selectedIds must be an array.":"In single modes, selectedId must be a string or null.":void 0,me=({ids:t,selectedIds:e,selectionMode:a})=>{const s=t.filter(o=>e.includes(o));return a==="multiple"?s:s.length>0?s.slice(0,1):a==="single-strict"?t.slice(0,1):[]},$t=({ids:t,selectedIds:e,clickedId:a,selectionMode:s})=>t.includes(a)?s==="single-strict"?[a]:s==="single"?e.includes(a)?[]:[a]:t.filter(o=>o===a?!e.includes(o):e.includes(o)):[...e],Ot=({isCurrentAndLastActive:t,isDisabled:e,appearance:a,isCompact:s,orientation:o})=>{const i={boxSizing:"border-box",zIndex:1,backgroundColor:e?"var(--border-disabled)":t?"var(--background-default)":a==="neutral"?"var(--border-disabled)":"var(--border-brand-default)"};return s?{...i,height:o==="horizontal"?"32px":"1px",width:o==="vertical"?"32px":"1px"}:{...i,height:o==="horizontal"?"38px":"1px",width:o==="vertical"?"38px":"1px"}},At={"rte-icon-button-group":"_rte-icon-button-group_5r3mz_1","rte-icon-button-group__item":"_rte-icon-button-group__item_5r3mz_33"},kt=({button:t,buttonId:e,isDisabled:a,computedTooltipPosition:s,isCompact:o,index:i,isLast:r,orientation:u,appearance:m,isIconActive:g,isAllDisabled:v,onClick:d})=>{const{name:I,label:R}=t,H=()=>{d(e)};return l.jsx(l.Fragment,{children:l.jsx(Pt,{label:R,shouldFocusTrigger:!1,preventOpening:a||v,position:s,children:l.jsx("button",{className:At["rte-icon-button-group__item"],type:"button","data-compact-spacing":o,"data-first":i===0,"data-last":r,"data-orientation":u,"aria-label":R,"aria-pressed":g,disabled:a||v,"data-active":g,"data-appearance":m,"data-is-all-disabled":v,onClick:H,children:l.jsx(Nt,{name:I,size:o?20:24,appearance:g?"filled":"outlined"})})})})};kt.__docgenInfo={description:"",methods:[],displayName:"IconButtonGroupItem",props:{button:{required:!0,tsType:{name:"IconButtonItem"},description:""},buttonId:{required:!0,tsType:{name:"string"},description:""},isDisabled:{required:!1,tsType:{name:"boolean"},description:""},computedTooltipPosition:{required:!0,tsType:{name:"union",raw:'"auto" | "top" | "bottom" | "left" | "right"',elements:[{name:"literal",value:'"auto"'},{name:"literal",value:'"top"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'},{name:"literal",value:'"right"'}]},description:""},isCompact:{required:!1,tsType:{name:"boolean"},description:""},index:{required:!0,tsType:{name:"number"},description:""},isLast:{required:!0,tsType:{name:"boolean"},description:""},orientation:{required:!0,tsType:{name:"Orientation"},description:""},appearance:{required:!1,tsType:{name:"union",raw:'"brand" | "neutral"',elements:[{name:"literal",value:'"brand"'},{name:"literal",value:'"neutral"'}]},description:""},isIconActive:{required:!0,tsType:{name:"boolean"},description:""},isNextIconActive:{required:!0,tsType:{name:"boolean"},description:""},isAllDisabled:{required:!1,tsType:{name:"boolean"},description:""},dividerAppearance:{required:!1,tsType:{name:"union",raw:'"brand" | "neutral" | "inverse"',elements:[{name:"literal",value:'"brand"'},{name:"literal",value:'"neutral"'},{name:"literal",value:'"inverse"'}]},description:""},onClick:{required:!0,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""}}};const Yt=({leftActive:t,rightActive:e,leftDisabled:a,rightDisabled:s,isDisabled:o,appearance:i})=>a&&s||o?"neutral":t&&e?"inverse":i,S=h.forwardRef(({iconButtons:t,selectedId:e,defaultSelectedId:a,selectedIds:s,defaultSelectedIds:o,onSelectionChange:i,selectionMode:r,isDisabled:u,orientation:m="horizontal",tooltipPosition:g="top",isCompact:v=!1,appearance:d="brand",["aria-label"]:I,...R},H)=>{const f=t.map(Ft),oe=r==="multiple"?s:e,ce=r==="multiple"?o:a,q=oe!==void 0,ue=x=>x==null?[]:typeof x=="string"?[x]:x,[ie,de]=h.useState(()=>me({ids:f,selectedIds:ue(ce),selectionMode:r})),B=q?ue(oe):me({ids:f,selectedIds:ie,selectionMode:r});!q&&(ie.length!==B.length||ie.some((x,E)=>x!==B[E]))&&de(B),q&&ce!==void 0&&se("IconButtonGroup",r==="multiple"?"Use selectedIds or defaultSelectedIds, not both. selectedIds takes precedence.":"Use selectedId or defaultSelectedId, not both. selectedId takes precedence.");const Lt=zt(f),Mt=Kt({isControlled:q,selectionMode:r,controlledSelection:oe}),Vt=Ut({ids:f,selectedIds:B,selectionMode:r}),pe=Lt??Mt??Vt;if(pe)return se("IconButtonGroup",pe),null;((I==null?void 0:I.trim())===""||I===void 0)&&se("IconButtonGroup","Missing required aria-label for accessibility.");const _t=m==="vertical"&&g==="auto"?"left":g,Gt=x=>{if(u)return;const E=$t({ids:f,selectedIds:B,clickedId:x,selectionMode:r});E.length===B.length&&E.every(y=>B.includes(y))||(q||de(E),r==="multiple"?i==null||i([...E]):i==null||i(E[0]??null))};return l.jsx("div",{ref:H,className:At["rte-icon-button-group"],role:"group","data-is-disabled":u,"data-orientation":m,"data-compact-spacing":v,"data-appearance":d,"aria-label":I,...R,children:t.map(({isDisabled:x,...E},y)=>l.jsxs(h.Fragment,{children:[l.jsx(kt,{button:E,buttonId:f[y],isAllDisabled:u,isDisabled:x||u,computedTooltipPosition:_t,isCompact:v,index:y,isLast:y===t.length-1,orientation:m,appearance:d,isIconActive:B.includes(f[y]),isNextIconActive:B.includes(f[y+1]),dividerAppearance:Yt({leftDisabled:x,rightDisabled:t[y+1]?t[y+1].isDisabled:!1,leftActive:B.includes(f[y]),rightActive:B.includes(f[y+1]),isDisabled:u,appearance:d}),onClick:Gt}),y<t.length-1&&l.jsx("div",{style:Ot({isCurrentAndLastActive:B.includes(f[y])&&B.includes(f[y+1]),isDisabled:u,appearance:d,isCompact:v,orientation:m})})]},f[y]))})});S.__docgenInfo={description:"",methods:[],displayName:"IconButtonGroup",props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1},tooltipPosition:{defaultValue:{value:'"top"',computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1}}};const fn={title:"Composants/IconButtonGroup/IconButtonGroup",component:S,tags:["autodocs"],argTypes:{selectionMode:{control:{type:"radio"},options:["single","single-strict","multiple"]},isDisabled:{control:{type:"boolean"}},isCompact:{control:{type:"boolean"}},appearance:{control:{type:"radio"},options:["brand","neutral"]}}},te=["single","single-strict","multiple"],ne=[{name:"format-align-left",label:"Align Left"},{name:"format-align-center",label:"Align Center"},{name:"format-align-right",label:"Align Right"},{name:"format-align-justify",label:"Align Justify"}],ae=[{name:"visibility-show",label:"Read only"},{name:"edit",label:"Edit"}],re=[{name:"mic",label:"Microphone"},{name:"volume-up",label:"Volume"},{name:"video-camera",label:"Video Camera"}],Dt={single:ae,"single-strict":ne,multiple:re},p={args:{iconButtons:ae,selectionMode:"single",isDisabled:!1,isCompact:!1,appearance:"brand","aria-label":"Icon selection",defaultSelectedId:"visibility-show",onSelectionChange:w()}},j={args:{...p.args,iconButtons:ne,selectionMode:"single-strict",defaultSelectedId:"format-align-left"}},L={args:{...p.args,iconButtons:re,selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["mic"]}},M={args:{...p.args,iconButtons:ae,isDisabled:!0,onSelectionChange:w()},play:async({canvasElement:t,args:e})=>{const a=b(t).getAllByRole("button");for(const s of a)await n(s).toBeDisabled(),await c.click(s),s.focus(),await n(s).not.toHaveFocus(),await c.keyboard(A+D);await c.tab();for(const s of a)await n(s).not.toHaveFocus();await n(e.onSelectionChange).not.toHaveBeenCalled()}},k={args:{...p.args,iconButtons:ne.map((t,e)=>({...t,isDisabled:e===1||e===3})),defaultSelectedId:"format-align-left",onSelectionChange:w()},play:async({canvasElement:t,args:e})=>{const a=b(t),s=a.getByRole("button",{name:"Align Left"}),o=a.getByRole("button",{name:"Align Center"}),i=a.getByRole("button",{name:"Align Right"});await n(s).toBeEnabled(),await n(o).toBeDisabled(),await n(i).toBeEnabled(),await c.click(o),o.focus(),await n(o).not.toHaveFocus(),await n(o).toHaveAttribute("aria-pressed","false"),await n(e.onSelectionChange).not.toHaveBeenCalled(),s.focus(),await c.tab(),await n(i).toHaveFocus(),await c.keyboard(A),await n(i).toHaveAttribute("aria-pressed","true"),await n(e.onSelectionChange).toHaveBeenCalledTimes(1),await n(e.onSelectionChange).toHaveBeenLastCalledWith(e.selectionMode==="multiple"?["format-align-left","format-align-right"]:"format-align-right")}},V={...k,args:{...k.args,selectionMode:"single-strict",onSelectionChange:w()}},_={...k,args:{...k.args,selectionMode:"multiple",defaultSelectedId:void 0,defaultSelectedIds:["format-align-left"],onSelectionChange:w()}},G={args:{...p.args,orientation:"vertical",tooltipPosition:"left"}},W={args:{...p.args,appearance:"neutral"}},N={args:{...p.args,isCompact:!0}},P={args:{...j.args},render:t=>l.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:24},children:["horizontal","vertical"].flatMap(e=>[!1,!0].map(a=>l.jsx("div",{style:{display:"flex",height:240},children:l.jsx(S,{...t,orientation:e,isCompact:a,"aria-label":`${e} ${a?"compact":"standard"}`})},`${e}-${a}`)))}),play:async({canvasElement:t})=>{const e=b(t);for(const a of["horizontal","vertical"])for(const s of[!1,!0]){const o=e.getByRole("group",{name:`${a} ${s?"compact":"standard"}`}),i=s?32:40,r=i*4+3,u=o.getBoundingClientRect();await n(u.width).toBe(a==="horizontal"?r:i),await n(u.height).toBe(a==="vertical"?r:i);for(const m of b(o).getAllByRole("button")){const g=m.getBoundingClientRect();await n(g.width).toBe(i),await n(g.height).toBe(i)}}}},F={tags:["!autodocs"],args:{...p.args},render:t=>{const[e,a]=h.useState(!0);return l.jsxs(l.Fragment,{children:[l.jsx("button",{type:"button",onClick:()=>a(!1),children:"Remove group label"}),l.jsx(S,{...t,"aria-label":e?t["aria-label"]:void 0})]})},play:async({canvasElement:t})=>{const e=b(t);await C(()=>c.click(e.getByRole("button",{name:"Remove group label"})),"Missing required aria-label for accessibility.");const a=e.getByRole("group");await n(a).not.toHaveAttribute("aria-label"),await n(b(a).getAllByRole("button")).toHaveLength(2)}},z={tags:["!autodocs"],args:{...p.args},render:t=>l.jsxs("div",{style:{display:"flex",gap:"16px",flexDirection:"column",alignItems:"flex-start"},children:[l.jsx("div",{"data-testid":"icon-button-group-single",children:l.jsx(S,{...t})}),l.jsx("div",{"data-testid":"icon-button-group-strict",children:l.jsx(S,{...t,iconButtons:ne,selectionMode:"single-strict",selectedIds:void 0,defaultSelectedIds:void 0,defaultSelectedId:"format-align-left",onSelectionChange:w()})}),l.jsx("div",{"data-testid":"icon-button-group-multiple",children:l.jsx(S,{...t,iconButtons:re,selectionMode:"multiple",selectedId:void 0,defaultSelectedId:void 0,defaultSelectedIds:["mic"],onSelectionChange:w()})})]}),play:async({canvasElement:t})=>{const e=b(t),a=await e.getByTestId("icon-button-group-single"),s=await e.getByTestId("icon-button-group-strict"),o=await e.getByTestId("icon-button-group-multiple"),i=b(a).getAllByRole("button"),r=b(s).getAllByRole("button"),u=b(o).getAllByRole("button");await Wt(),n(i[0]).toHaveAttribute("data-active","true"),n(i[1]).toHaveAttribute("data-active","false"),await c.tab(),n(i[0]).toHaveFocus(),await c.tab(),n(i[1]).toHaveFocus(),await c.keyboard(A),n(i[0]).toHaveAttribute("data-active","false"),n(i[1]).toHaveAttribute("data-active","true"),await c.keyboard(D),n(i[1]).toHaveAttribute("data-active","false"),await c.tab(),n(r[0]).toHaveFocus(),await c.tab(),n(r[1]).toHaveFocus(),await c.keyboard(D),n(r[0]).toHaveAttribute("data-active","false"),n(r[1]).toHaveAttribute("data-active","true"),await c.keyboard(A),n(r[1]).toHaveAttribute("data-active","true"),await c.tab(),await c.keyboard(A),n(r[1]).toHaveAttribute("data-active","false"),n(r[2]).toHaveAttribute("data-active","true"),await c.tab(),await c.tab(),n(u[0]).toHaveFocus(),await c.tab(),n(u[1]).toHaveFocus(),await c.keyboard(D),n(u[0]).toHaveAttribute("data-active","true"),n(u[1]).toHaveAttribute("data-active","true"),await c.keyboard(A),n(u[0]).toHaveAttribute("data-active","true"),n(u[1]).toHaveAttribute("data-active","false")}},Jt=t=>{const[e,a]=h.useState(t.selectedId??null),[s,o]=h.useState(t.selectedIds??[]);return t.selectionMode==="multiple"?l.jsx(S,{...t,selectedIds:s,onSelectionChange:i=>{var r;o(i),(r=t.onSelectionChange)==null||r.call(t,i)}}):l.jsx(S,{...t,selectedId:e,onSelectionChange:i=>{var r;a(i),(r=t.onSelectionChange)==null||r.call(t,i)}})},U={args:{...p.args,defaultSelectedId:void 0,selectedId:"visibility-show",onSelectionChange:w()},render:t=>l.jsx(Jt,{...t})},K={args:{...p.args,onSelectionChange:w()}},Tt=({mode:t,controlled:e,onSelectionChange:a})=>{const s=Dt[t],[o,i]=h.useState([s[0].name]),r=t==="multiple"?{selectionMode:t,selectedIds:e?o:void 0,defaultSelectedIds:e?void 0:[s[0].name],onSelectionChange:u=>{e&&i(u),a==null||a(u)}}:{selectionMode:t,selectedId:e?o[0]??null:void 0,defaultSelectedId:e?void 0:s[0].name,onSelectionChange:u=>{e&&i(u===null?[]:[u]),a==null||a(u)}};return l.jsx(S,{...r,iconButtons:s,"aria-label":t})},qt=async({canvasElement:t,args:e,step:a})=>{const s=b(t);let o=0;await n(e.onSelectionChange).not.toHaveBeenCalled();for(const i of te)await a(i,async()=>{const r=b(s.getByRole("group",{name:i})),u=Dt[i],[m,g,...v]=r.getAllByRole("button"),[d,I,...R]=u.map(H=>H.name);await n(m).toHaveAttribute("aria-pressed","true"),m.focus(),await c.keyboard(A),await n(m).toHaveAttribute("aria-pressed",String(i==="single-strict")),i!=="single-strict"&&o++,await n(e.onSelectionChange).toHaveBeenCalledTimes(o),i==="single"&&await n(e.onSelectionChange).toHaveBeenLastCalledWith(null),await c.keyboard(D),await n(m).toHaveAttribute("aria-pressed","true"),i!=="single-strict"&&o++,await c.tab(),await n(g).toHaveFocus(),await n(g).toHaveAttribute("aria-pressed","false"),await c.keyboard(A),o++,await n(g).toHaveAttribute("aria-pressed","true"),await n(m).toHaveAttribute("aria-pressed",String(i==="multiple")),await n(e.onSelectionChange).toHaveBeenLastCalledWith(i==="multiple"?[d,I]:I),await c.keyboard(D),i!=="single-strict"&&o++,await n(g).toHaveAttribute("aria-pressed",String(i==="single-strict"));for(const[H,f]of v.entries())await c.tab(),await n(f).toHaveFocus(),await c.keyboard(D),o++,await n(f).toHaveAttribute("aria-pressed","true"),await n(e.onSelectionChange).toHaveBeenLastCalledWith(i==="multiple"?[d,...R.slice(0,H+1)]:R[H]);await c.click(m),o++,await n(e.onSelectionChange).toHaveBeenLastCalledWith(i==="multiple"?R:d),await n(e.onSelectionChange).toHaveBeenCalledTimes(o)})},$={tags:["!autodocs"],args:{...p.args,onSelectionChange:w()},render:t=>l.jsx("div",{style:{display:"grid",gap:"16px",justifyItems:"start"},children:te.map(e=>l.jsx(Tt,{mode:e,controlled:!0,onSelectionChange:t.onSelectionChange},e))}),play:qt},O={tags:["!autodocs"],args:{...p.args,onSelectionChange:w()},render:t=>l.jsx("div",{style:{display:"grid",gap:"16px",justifyItems:"start"},children:te.map(e=>l.jsx(Tt,{mode:e,controlled:!1,onSelectionChange:t.onSelectionChange},e))}),play:qt},T=[{id:"microphone",name:"mic",label:"Microphone"},{id:"volume",name:"volume-up",label:"Volume"},{id:"video",name:"video-camera",label:"Video Camera"}],Qt=t=>{const[e,a]=h.useState(T),[s,o]=h.useState("multiple"),[i,r]=h.useState(["microphone"]),[u,m]=h.useState(!1),g=t.onSelectionChange,v=s==="multiple"?{selectionMode:s,defaultSelectedIds:u?void 0:i,selectedIds:u?["microphone"]:void 0,onSelectionChange:g}:{selectionMode:s,defaultSelectedId:u?void 0:i[0]??null,selectedId:u?"microphone":void 0,onSelectionChange:g};return l.jsxs("div",{children:[l.jsx(S,{...v,iconButtons:e,"aria-label":"Dynamic selection"}),l.jsxs("div",{children:[l.jsx("button",{type:"button",onClick:()=>a(e.map(d=>({...d}))),children:"Refresh items"}),l.jsx("button",{type:"button",onClick:()=>r(["video"]),children:"Change defaults"}),l.jsx("button",{type:"button",onClick:()=>a([...e].reverse()),children:"Reverse items"}),l.jsx("button",{type:"button",onClick:()=>a(e.filter(d=>d.id!=="volume")),children:"Remove volume"}),l.jsx("button",{type:"button",onClick:()=>a(e.filter(d=>d.id!=="video")),children:"Remove video"}),l.jsx("button",{type:"button",onClick:()=>a([]),children:"Clear items"}),l.jsx("button",{type:"button",onClick:()=>a(T),children:"Restore items"}),l.jsx("button",{type:"button",onClick:()=>a(e.map(d=>d.id==="microphone"?{...d,name:"edit",label:"Edited microphone"}:d)),children:"Change icon"}),l.jsx("button",{type:"button",onClick:()=>a(ae),children:"Replace items"}),l.jsx("button",{type:"button",onClick:()=>m(!0),children:"Provide controlled value"}),l.jsx("button",{type:"button",onClick:()=>m(!1),children:"Restore uncontrolled mode"}),l.jsx("select",{"aria-label":"Selection mode",value:s,onChange:d=>o(d.target.value),children:te.map(d=>l.jsx("option",{value:d,children:d},d))})]})]})},C=async(t,e)=>{const a=console.warn,s=w();console.warn=s;try{await t(),await n(s).toHaveBeenCalledWith(`[IconButtonGroup] ${e}`)}finally{console.warn=a}},Y={tags:["!autodocs"],args:{...p.args,onSelectionChange:w()},render:t=>l.jsx(Qt,{...t}),play:async({canvasElement:t,args:e})=>{const a=b(t),s=()=>b(a.getByRole("group",{name:"Dynamic selection"})),o=u=>c.click(a.getByRole("button",{name:u})),i=()=>s().getAllByRole("button",{pressed:!0}).map(u=>u.getAttribute("aria-label"));await c.click(s().getByRole("button",{name:"Volume"})),await n(i()).toEqual(["Microphone","Volume"]),await o("Refresh items"),await o("Change defaults"),await n(i()).toEqual(["Microphone","Volume"]),await o("Reverse items"),await n(i()).toEqual(["Volume","Microphone"]),await o("Remove video"),await C(()=>o("Remove volume"),"The component requires at least 2 icon buttons."),await n(a.queryByRole("group",{name:"Dynamic selection"})).not.toBeInTheDocument(),await o("Restore items"),await n(i()).toEqual(["Microphone"]),await C(()=>o("Clear items"),"The component requires at least 2 icon buttons."),await n(a.queryByRole("group",{name:"Dynamic selection"})).not.toBeInTheDocument(),await o("Restore items"),await n(s().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await c.click(s().getByRole("button",{name:"Volume"})),await o("Reverse items");const r=a.getByRole("combobox",{name:"Selection mode"});await c.selectOptions(r,"single"),await n(i()).toEqual(["Volume"]),await c.selectOptions(r,"single-strict"),await o("Remove volume"),await n(i()).toEqual(["Video Camera"]),await o("Restore items"),await n(i()).toEqual(["Video Camera"]),await c.selectOptions(r,"multiple"),await o("Remove video"),await n(s().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await o("Restore items"),await n(s().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await c.selectOptions(r,"single-strict"),await n(i()).toEqual(["Microphone"]),await o("Change icon"),await n(i()).toEqual(["Edited microphone"]),await n(e.onSelectionChange).toHaveBeenCalledTimes(2),await o("Provide controlled value"),await n(i()).toEqual(["Edited microphone"]),await o("Restore uncontrolled mode"),await n(i()).toEqual(["Edited microphone"]),await o("Replace items"),await n(i()).toEqual(["Read only"]),await c.click(s().getByRole("button",{name:"Edit"})),await n(e.onSelectionChange).toHaveBeenLastCalledWith("edit"),await n(e.onSelectionChange).toHaveBeenCalledTimes(3)}},Xt=t=>{const[e,a]=h.useState("microphone"),[s,o]=h.useState(T),[i,r]=h.useState("single"),[u,m]=h.useState(),g={selectionMode:i,selectedId:i==="multiple"?void 0:e,selectedIds:i==="multiple"?e:void 0,defaultSelectedId:i==="multiple"||u==null?void 0:u[0],defaultSelectedIds:i==="multiple"?u:void 0,onSelectionChange:t.onSelectionChange};return l.jsxs("div",{children:[l.jsx(S,{...g,iconButtons:s,"aria-label":"Controlled updates"}),l.jsxs("div",{children:[l.jsx("button",{type:"button",onClick:()=>a(i==="multiple"?["volume"]:"volume"),children:"Select volume"}),l.jsx("button",{type:"button",onClick:()=>a(i==="multiple"?[]:null),children:"Clear selection"}),l.jsx("button",{type:"button",onClick:()=>a(i==="multiple"?["unknown"]:"unknown"),children:"Select unknown"}),l.jsx("button",{type:"button",onClick:()=>a(["microphone","microphone"]),children:"Duplicate selection"}),l.jsx("button",{type:"button",onClick:()=>a(["microphone","volume"]),children:"Select two"}),l.jsx("button",{type:"button",onClick:()=>a("volume"),children:"Provide scalar"}),l.jsx("button",{type:"button",onClick:()=>a(null),children:"Provide null"}),l.jsx("button",{type:"button",onClick:()=>r("single-strict"),children:"Use strict mode"}),l.jsx("button",{type:"button",onClick:()=>r("single"),children:"Use single mode"}),l.jsx("button",{type:"button",onClick:()=>{a(v=>typeof v=="string"?[v]:v===null?[]:v),r("multiple")},children:"Use multiple mode"}),l.jsx("button",{type:"button",onClick:()=>o(s.filter(v=>v.id!=="volume")),children:"Remove volume"}),l.jsx("button",{type:"button",onClick:()=>o(T),children:"Restore items"}),l.jsx("button",{type:"button",onClick:()=>o([T[0],{...T[1],id:"microphone"}]),children:"Duplicate IDs"}),l.jsx("button",{type:"button",onClick:()=>a(void 0),children:"Remove controlled value"}),l.jsx("button",{type:"button",onClick:()=>m(["microphone"]),children:"Mix defaults"})]})]})},J={tags:["!autodocs"],args:{...p.args,onSelectionChange:w()},render:t=>l.jsx(Xt,{...t}),play:async({canvasElement:t,args:e})=>{const a=b(t),s=()=>b(a.getByRole("group",{name:"Controlled updates"})),o=i=>c.click(a.getByRole("button",{name:i}));await c.click(s().getByRole("button",{name:"Volume"})),await n(e.onSelectionChange).toHaveBeenCalledTimes(1),await n(e.onSelectionChange).toHaveBeenCalledWith("volume"),await n(s().getByRole("button",{name:"Microphone"})).toHaveAttribute("aria-pressed","true"),await n(s().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","false"),await o("Select volume"),await n(s().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","true"),await o("Clear selection"),await n(s().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await c.click(s().getByRole("button",{name:"Volume"})),await n(s().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await n(e.onSelectionChange).toHaveBeenCalledTimes(2),await n(e.onSelectionChange).toHaveBeenLastCalledWith("volume");for(const[i,r]of[["Select unknown","Selected IDs must belong to the icon button group."],["Duplicate selection","In single modes, selectedId must be a string or null."],["Select two","In single modes, selectedId must be a string or null."]])await C(()=>o(i),r),await n(a.queryByRole("group",{name:"Controlled updates"})).not.toBeInTheDocument(),await o("Clear selection");await C(()=>o("Use strict mode"),"In single-strict mode, exactly one icon button must be selected."),await o("Select volume"),await n(s().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","true"),await C(()=>o("Select two"),"In single modes, selectedId must be a string or null."),await o("Use multiple mode"),await n(s().getAllByRole("button",{pressed:!0})).toHaveLength(2);for(const i of["Provide scalar","Provide null"])await C(()=>o(i),"In multiple mode, selectedIds must be an array."),await n(a.queryByRole("group",{name:"Controlled updates"})).not.toBeInTheDocument(),await o("Select two");await o("Clear selection"),await n(s().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await C(()=>o("Duplicate selection"),"Selected IDs must be unique."),await o("Select two"),await C(()=>o("Use single mode"),"In single modes, selectedId must be a string or null."),await o("Select volume"),await C(()=>o("Remove volume"),"Selected IDs must belong to the icon button group."),await o("Restore items"),await C(()=>o("Duplicate IDs"),"Icon button IDs must be unique."),await o("Restore items"),await o("Remove controlled value"),await n(s().queryAllByRole("button",{pressed:!0})).toHaveLength(0),await o("Select volume"),await C(()=>o("Mix defaults"),"Use selectedId or defaultSelectedId, not both. selectedId takes precedence."),await n(s().getByRole("button",{name:"Volume"})).toHaveAttribute("aria-pressed","true"),await n(e.onSelectionChange).toHaveBeenCalledTimes(2)}},Q={tags:["!autodocs"],args:{...p.args,iconButtons:[{id:"first-edit",name:"edit",label:"Edit first"},{id:"second-edit",name:"edit",label:"Edit second"}],defaultSelectedIds:["first-edit"],defaultSelectedId:void 0,selectionMode:"multiple",onSelectionChange:w()},render:t=>l.jsx("form",{"aria-label":"Editor",onSubmit:w(),children:l.jsx(S,{...t})}),play:async({canvasElement:t,args:e})=>{const a=b(t),s=a.getByRole("form",{name:"Editor"}),o=w(i=>i.preventDefault());s.addEventListener("submit",o);try{await c.click(a.getByRole("button",{name:"Edit second"})),await n(e.onSelectionChange).toHaveBeenLastCalledWith(["first-edit","second-edit"]),await c.click(a.getByRole("button",{name:"Edit first"})),await n(e.onSelectionChange).toHaveBeenLastCalledWith(["second-edit"]),await n(a.getByRole("button",{name:"Edit second"})).toHaveAttribute("aria-pressed","true"),await n(o).not.toHaveBeenCalled()}finally{s.removeEventListener("submit",o)}}},le=t=>{const e=document.createElement("span");e.style.color=`var(${t})`,document.body.append(e);const{color:a}=getComputedStyle(e);return e.remove(),a},jt=async(t,e)=>{const a=le(e),s=b(t).getAllByRole("button").map(o=>getComputedStyle(o));for(const{borderLeftColor:o,borderRightColor:i}of s)await n(o).toBe(a),await n(i).toBe(a);await n(s[0].borderTopColor).toBe(a),await n(s[s.length-1].borderBottomColor).toBe(a)},X={tags:["!autodocs"],args:{...p.args,appearance:"neutral",isDisabled:!0},play:async({canvasElement:t})=>{const e=b(t).getByRole("button",{name:"Read only"}),{backgroundColor:a,color:s}=getComputedStyle(e);await n(a).toBe(le("--background-disabled")),await n(s).toBe(le("--content-disabled"))}},Z={tags:["!autodocs"],args:{...p.args,appearance:"neutral",orientation:"vertical"},play:async({canvasElement:t})=>{await jt(t,"--border-divider")}},ee={tags:["!autodocs"],args:{...p.args,isDisabled:!0,orientation:"vertical"},play:async({canvasElement:t})=>{await jt(t,"--border-disabled")}};var ge,be,ve;p.parameters={...p.parameters,docs:{...(ge=p.parameters)==null?void 0:ge.docs,source:{originalSource:`{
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
} satisfies Story`,...(ve=(be=p.parameters)==null?void 0:be.docs)==null?void 0:ve.source}}};var we,fe,ye;j.parameters={...j.parameters,docs:{...(we=j.parameters)==null?void 0:we.docs,source:{originalSource:`{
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
}`,...(Ie=(xe=M.parameters)==null?void 0:xe.docs)==null?void 0:Ie.source}}};var Ee,Re,He;k.parameters={...k.parameters,docs:{...(Ee=k.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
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
} satisfies Story`,...(He=(Re=k.parameters)==null?void 0:Re.docs)==null?void 0:He.source}}};var Ae,ke,De;V.parameters={...V.parameters,docs:{...(Ae=V.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  ...PartiallyDisabled,
  args: {
    ...PartiallyDisabled.args,
    selectionMode: "single-strict",
    onSelectionChange: fn()
  }
}`,...(De=(ke=V.parameters)==null?void 0:ke.docs)==null?void 0:De.source}}};var Te,qe,je;_.parameters={..._.parameters,docs:{...(Te=_.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  ...PartiallyDisabled,
  args: {
    ...PartiallyDisabled.args,
    selectionMode: "multiple",
    defaultSelectedId: undefined,
    defaultSelectedIds: ["format-align-left"],
    onSelectionChange: fn()
  }
}`,...(je=(qe=_.parameters)==null?void 0:qe.docs)==null?void 0:je.source}}};var Le,Me,Ve;G.parameters={...G.parameters,docs:{...(Le=G.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    orientation: "vertical",
    tooltipPosition: "left"
  }
}`,...(Ve=(Me=G.parameters)==null?void 0:Me.docs)==null?void 0:Ve.source}}};var _e,Ge,We;W.parameters={...W.parameters,docs:{...(_e=W.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral"
  }
}`,...(We=(Ge=W.parameters)==null?void 0:Ge.docs)==null?void 0:We.source}}};var Ne,Pe,Fe;N.parameters={...N.parameters,docs:{...(Ne=N.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  }
}`,...(Fe=(Pe=N.parameters)==null?void 0:Pe.docs)==null?void 0:Fe.source}}};var ze,Ue,Ke;P.parameters={...P.parameters,docs:{...(ze=P.parameters)==null?void 0:ze.docs,source:{originalSource:`{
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
        }
      }
    }
  }
}`,...(Ke=(Ue=P.parameters)==null?void 0:Ue.docs)==null?void 0:Ke.source}}};var $e,Oe,Ye;F.parameters={...F.parameters,docs:{...($e=F.parameters)==null?void 0:$e.docs,source:{originalSource:`{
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
}`,...(Ye=(Oe=F.parameters)==null?void 0:Oe.docs)==null?void 0:Ye.source}}};var Je,Qe,Xe;z.parameters={...z.parameters,docs:{...(Je=z.parameters)==null?void 0:Je.docs,source:{originalSource:`{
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
}`,...(Xe=(Qe=z.parameters)==null?void 0:Qe.docs)==null?void 0:Xe.source}}};var Ze,et,tt;U.parameters={...U.parameters,docs:{...(Ze=U.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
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
}`,...(ot=(at=K.parameters)==null?void 0:at.docs)==null?void 0:ot.source}}};var it,st,lt;$.parameters={...$.parameters,docs:{...(it=$.parameters)==null?void 0:it.docs,source:{originalSource:`{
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
}`,...(lt=(st=$.parameters)==null?void 0:st.docs)==null?void 0:lt.source}}};var rt,ct,ut;O.parameters={...O.parameters,docs:{...(rt=O.parameters)==null?void 0:rt.docs,source:{originalSource:`{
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
}`,...(ut=(ct=O.parameters)==null?void 0:ct.docs)==null?void 0:ut.source}}};var dt,pt,mt;Y.parameters={...Y.parameters,docs:{...(dt=Y.parameters)==null?void 0:dt.docs,source:{originalSource:`{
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
}`,...(Ht=(Rt=ee.parameters)==null?void 0:Rt.docs)==null?void 0:Ht.source}}};const yn=["Default","SingleStrict","Multiple","Disabled","PartiallyDisabled","PartiallyDisabledSingleStrict","PartiallyDisabledMultiple","Vertical","Neutral","Compact","LayoutVariants","MissingGroupLabel","KeyboardInteraction","Controlled","Uncontrolled","ControlledKeyboardInteraction","UncontrolledKeyboardInteraction","ListUpdates","ControlledUpdates","SameIconDifferentIds","NeutralDisabledSelected","VerticalNeutral","VerticalDisabled"];export{N as Compact,U as Controlled,$ as ControlledKeyboardInteraction,J as ControlledUpdates,p as Default,M as Disabled,z as KeyboardInteraction,P as LayoutVariants,Y as ListUpdates,F as MissingGroupLabel,L as Multiple,W as Neutral,X as NeutralDisabledSelected,k as PartiallyDisabled,_ as PartiallyDisabledMultiple,V as PartiallyDisabledSingleStrict,Q as SameIconDifferentIds,j as SingleStrict,K as Uncontrolled,O as UncontrolledKeyboardInteraction,G as Vertical,ee as VerticalDisabled,Z as VerticalNeutral,yn as __namedExportsOrder,fn as default};
