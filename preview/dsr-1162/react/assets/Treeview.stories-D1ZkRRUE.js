import{r as y,j as i,c as U,C as wn,I as X,B as kn,f as yn,g as Tn}from"./iframe-Cdpd9jCV.js";import{h as Te,i as Ie,b as O,a as S,T as P}from"./keyboard-test.constants-Dt5VS2yg.js";import{S as Ne,E as Ee,e as In,c as Pe,d as Nn,a as We,A as En}from"./keyboard.constants-BbEVZD1I.js";import"./preload-helper-Dp1pzeXC.js";const be="data-treeview-focusable",_n=["checkbox","chevron","content","action"];function Ut(t){return Array.from(t.querySelectorAll("li.treeview-item[role='treeitem']")).filter(Rn).map(n=>({rowElement:n,focusables:On(n)}))}function $t(t){return t.hasAttribute(be)}function Cn(t,e){const n={rowIndex:-1,focusableIndex:-1};return t.map((s,r)=>({rowIndex:r,focusableIndex:s.focusables.indexOf(e)})).find(s=>s.focusableIndex!==-1)??n}function Ge(t,e,n,a){if(a){let o=e.rowIndex+n;for(;o>=0&&o<t.length;){const u=t[o];if(!De(u.rowElement)){const f=qt(u);return f?{rowIndex:o,focusableIndex:u.focusables.indexOf(f)}:null}o+=n}return null}const s=t[e.rowIndex];if(!s)return null;let r=e.focusableIndex+n;for(;r>=0&&r<s.focusables.length;){const o=s.focusables[r];if(!M(o))return{rowIndex:e.rowIndex,focusableIndex:r};r+=n}return null}function _e(t,e){zt(t).forEach(n=>n.setAttribute("tabindex",n===e?"0":"-1"))}function Yt(t){zt(t).forEach(n=>n.setAttribute("tabindex","-1"));const e=Ut(t);if(e.length){const n=qt(e[0]);n&&n.setAttribute("tabindex","0")}}function A(t){return!!(t!=null&&t.length)}function Sn(t,e,n){const a=z(e),s=new Set(t),r=q(e);return a.length?An(e,t)?a.forEach(o=>s.delete(o)):(a.forEach(o=>s.add(o)),n!=null&&n.length&&Ce(s,n)):t.has(r)?s.delete(r):(s.add(r),n!=null&&n.length&&Ce(s,n)),n!=null&&n.length?Bn(s,n):s}function Mt(t,e){const a=z(t).slice(1);return!!a.length&&(a==null?void 0:a.every(s=>e.has(s)))}function Dn(t){return t.trim()?t.split("-").map(e=>parseInt(e.trim(),10)).filter(e=>!Number.isNaN(e)&&e>=0):[]}function Ht(t,e){if(!e.length||!t.length)return;const[n,...a]=e,s=t[n];if(s===void 0)return;if(!a.length)return s;const r=s.items??[];return Ht(r,a)}function De(t){return(t==null?void 0:t.classList.contains("disabled"))||(t==null?void 0:t.getAttribute("data-disabled"))==="true"}function M(t){const e=t.closest("li.treeview-item");return!!e&&De(e)}function Rn(t){let e=t;for(;e;){const n=e.parentElement;if(!n)break;if(n.classList.contains("treeview-item-children")&&!n.classList.contains("treeview-item-children-open"))return!1;e=n}return!0}function On(t){return De(t)?[]:_n.map(e=>Array.from(t.querySelectorAll(`[${be}="${e}"]`)).find(a=>a.closest("li.treeview-item")===t)??null).filter(e=>e!==null)}function qt(t){const e=t.focusables.find(a=>a.getAttribute(be)==="content");return e&&!M(e)?e:t.focusables.find(a=>!M(a))??null}function zt(t){return Array.from(t.querySelectorAll(`[${be}]`))}function q(t){return t.id??t.labelText}function z(t){const e=[q(t)],n=t.items??[];for(const a of n)e.push(...z(a));return e}function An(t,e){const n=A(t.items);return Mt(t,e)||e.has(q(t))&&!n}function Ce(t,e){for(const n of e){A(n.items)&&Ce(t,n.items);const a=q(n);if(!A(n.items))continue;z(n).slice(1).every(o=>t.has(o))&&t.add(a)}}function Vt(t,e){for(const n of e){A(n.items)&&Vt(t,n.items);const a=q(n);if(!t.has(a)||!A(n.items))continue;z(n).slice(1).some(o=>t.has(o))||t.delete(a)}}function Bn(t,e){const n=new Set(t);return Vt(n,e),n}const Xt="phase2-inuit-1-indice-1-active",Fn=[{id:"dem0265433-reflecto",labelText:"DEM0265433-Reflecto_P.ORG-RC",icon:"folder",isOpen:!0,items:[{id:"phase0-so-sur-t",labelText:"Phase0-SO-SUR-T",disabled:!0,isOpen:!1,items:[{id:"phase0-indice-1",labelText:"Indice 1",disabled:!0}]},{id:"phase1-so-sur-t",labelText:"Phase1-SO-SUR-T",disabled:!0,isOpen:!0,items:[{id:"phase1-indice-1",labelText:"Indice 1",disabled:!0,isOpen:!0,items:[{id:"phase1-indice-1-child",labelText:"Indice 1",disabled:!0}]}]},{id:"phase2-inuit-1",labelText:"Phase2-SO-INUIT",isOpen:!0,items:[{id:"phase2-inuit-1-indice-1-disabled",labelText:"Indice 1",disabled:!0},{id:"phase2-inuit-1-indice-2-disabled",labelText:"Indice 2",disabled:!0},{id:Xt,labelText:"Indice 1",isOpen:!0,items:[{id:"phase2-inuit-1-rejouer-nested",labelText:"Rejouer",icon:"play-circle"}]},{id:"phase2-inuit-1-indice-3",labelText:"Indice 3"},{id:"phase2-inuit-1-rejouer",labelText:"Rejouer",icon:"play-circle"}]},{id:"phase2-inuit-2",labelText:"Phase2-SO-INUIT",isOpen:!1,items:[{id:"phase2-inuit-2-indice-1",labelText:"Indice 1"}]},{id:"phase2-inuit-3",labelText:"Phase2-SO-INUIT",isOpen:!1,items:[{id:"phase2-inuit-3-indice-1",labelText:"Indice 1"}]},{id:"phase2-inuit-4",labelText:"Phase2-SO-INUIT",isOpen:!1,items:[{id:"phase2-inuit-4-indice-1",labelText:"Indice 1"}]},{id:"nouvelle-ait",labelText:"Nouvelle AIT",icon:"add-circle",actionIcon:"add-circle"}]}],Jt=16,Qt=32,Ln=24,W={viewBox:"0 0 16 32",width:Jt,height:Qt},jn={vertical:{...W,elements:[{kind:"path",d:"M8 32L8 0"}]},branch:{...W,elements:[{kind:"path",d:"M8 32L8 0"},{kind:"line",x1:8,y1:15.5,x2:16,y2:15.5}]},corner:{...W,elements:[{kind:"path",d:"M8 16L8 0"},{kind:"line",x1:8,y1:15.5,x2:16,y2:15.5}]},horizontal:{...W,elements:[{kind:"line",x1:0,y1:15.5,x2:16,y2:15.5}]},spacer:{...W,elements:[]}},G={viewBox:"0 0 16 24",width:Jt,height:Ln},Kn={vertical:{...G,elements:[{kind:"path",d:"M8 24L8 0"}]},branch:{...G,elements:[{kind:"path",d:"M8 24L8 0"},{kind:"line",x1:8,y1:11.5,x2:16,y2:11.5}]},corner:{...G,elements:[{kind:"path",d:"M8 12L8 0"},{kind:"line",x1:8,y1:11.5,x2:16,y2:11.5}]},horizontal:{...G,elements:[{kind:"line",x1:0,y1:11.5,x2:16,y2:11.5}]},spacer:{...G,elements:[]}},Pn=2e3,Wn=15,Zt=Math.ceil(Pn/Qt)+Wn,Gn=Math.ceil(Zt/2);function Se(t,e="leaf"){return Array.from({length:t},(n,a)=>{const s=a+1;return{id:`${e}-${s}`,labelText:`${e}-${String(s).padStart(3,"0")}`}})}function Un(t=Zt){return[{id:"dem0265433-reflecto",labelText:"DEM0265433-Reflecto_P.ORG-RC",icon:"folder",isOpen:!0,items:[{id:"phase2-inuit-many-indices",labelText:"Phase2-SO-INUIT",icon:"folder",isOpen:!0,items:Se(t,"CM-Indice")},{id:"cm-sibling-after-large-branch",labelText:"CM-SiblingAfterLargeBranch",icon:"folder"},{id:"cm-sibling-second",labelText:"CM-SecondSibling",icon:"folder"},{id:"nouvelle-ait",labelText:"Nouvelle AIT",icon:"add-circle",actionIcon:"add-circle"}]}]}const $n=Un();function Yn(t=Gn){return[{id:"nested-root",labelText:"Nested large expansion",icon:"folder",isOpen:!0,items:[{id:"nested-level-1",labelText:"Level 1 (many children)",icon:"folder",isOpen:!0,items:Se(t,"L1-Item")},{id:"nested-level-1-sibling",labelText:"CM-Level1-Sibling",icon:"folder",isOpen:!0,items:[{id:"nested-level-2",labelText:"Level 2 (many children)",icon:"folder",isOpen:!0,items:Se(t,"L2-Item")},{id:"nested-level-2-sibling",labelText:"CM-Level2-Sibling",icon:"folder"}]}]}]}const Mn=Yn(),Hn=(t,e,n)=>{const[a,s]=y.useState(t||null),r=y.useCallback((o,u)=>{const _=Dn(o),f=Ht(u,_),p=(f==null?void 0:f.id)??(f==null?void 0:f.labelText);s(p||null)},[]);return y.useEffect(()=>{t?s(t):e&&n&&r(e,n)},[t,e,n,r]),{internalSelectedId:a,setInternalSelectedId:s}},qn={"rte-treeview":"_rte-treeview_gnncd_1"};function D(t){return!!(t!=null&&t.length)}function zn(t){const{depth:e=0,isCompact:n,resolvedBorderTypes:a=[],hasChildren:s}=t;if(n)return Array(e).fill("spacer");const r=[];for(let o=0;o<a.length;o++){const u=o===a.length-1;r.push(u?a[o]:ta(a[o]))}return e&&r.length&&!s&&r.push("horizontal"),r}function Vn(t,e){const n=e?"corner":"branch";return[...t,n]}function Xn(t,e){return t&&!e}function Jn(t,e){const a=en(t).slice(1);if(!a.length)return!1;const s=a.filter(r=>e.has(r)).length;return!!s&&s<a.length}function Qn(t){return`treeview-checkbox-${t}`}function Zn({treeId:t,path:e,itemId:n}){const a=e.join("-"),s=`${t}__${a}`;return n?`${s}__${n}`:s}function ea(t){return t.id??t.labelText}function en(t){const e=[ea(t)],n=t.items??[];for(const a of n)e.push(...en(a));return e}function ta(t){return t==="corner"?"spacer":"vertical"}const J={"rte-treeview-item-border-container":"_rte-treeview-item-border-container_11urv_1","rte-treeview-item-border":"_rte-treeview-item-border_11urv_1","rte-treeview-item-border-path":"_rte-treeview-item-border-path_11urv_18"},tn=({isCompact:t,borderType:e})=>{const n=()=>(t?Kn:jn)[e];return i.jsx("div",{className:J["rte-treeview-item-border-container"],"data-is-compact":t,children:i.jsx("svg",{className:U(J["rte-treeview-item-border"]),fill:"none","aria-hidden":"true",width:n().width,height:n().height,viewBox:n().viewBox,children:n().elements.map((a,s)=>i.jsx(i.Fragment,{children:a.kind==="path"?i.jsx("path",{className:J["rte-treeview-item-border-path"],d:a.d},s):i.jsx("line",{className:J["rte-treeview-item-border-path"],x1:a.x1,y1:a.y1,x2:a.x2,y2:a.y2},s)},s))})})};tn.__docgenInfo={description:"",methods:[],displayName:"TreeviewItemBorder",props:{isCompact:{required:!0,tsType:{name:"boolean"},description:""},borderType:{required:!0,tsType:{name:"TreeviewBorderType"},description:""}}};const na=(t,e,n,a)=>{const s=a?new Set(a):new Set,r={id:t,labelText:e,items:n},o=A(n);return Mt(r,s)||s.has(r.id)&&!o},h={"rte-treeview-item":"_rte-treeview-item_1uvn0_1","rte-treeview-item-checkbox":"_rte-treeview-item-checkbox_1uvn0_9","rte-treeview-item-borders-container":"_rte-treeview-item-borders-container_1uvn0_12","rte-treeview-item-row":"_rte-treeview-item-row_1uvn0_18","rte-treeview-item-main-content":"_rte-treeview-item-main-content_1uvn0_21","rte-treeview-item-chevron":"_rte-treeview-item-chevron_1uvn0_25","rte-treeview-item-content":"_rte-treeview-item-content_1uvn0_42","rte-treeview-item-icon":"_rte-treeview-item-icon_1uvn0_43","rte-treeview-item-content-wrapper":"_rte-treeview-item-content-wrapper_1uvn0_92","rte-treeview-item-action-button":"_rte-treeview-item-action-button_1uvn0_116","rte-treeview-item-action":"_rte-treeview-item-action_1uvn0_116","rte-treeview-item-label":"_rte-treeview-item-label_1uvn0_236","rte-treeview-item-children":"_rte-treeview-item-children_1uvn0_250","rte-treeview-item-children-open":"_rte-treeview-item-children-open_1uvn0_263","rte-treeview-item-children-list":"_rte-treeview-item-children-list_1uvn0_267"},Re=({id:t,treeId:e,itemIndex:n,labelText:a,icon:s,disabled:r,isCompact:o,hasCheckbox:u,isOpen:_,hasBadge:f,items:p,borderTypes:R,actionIcon:F,actionMenuItems:V,depth:we,onOpenChange:l,onClickElement:m,onActionIconClick:T,onCheckedIdsChange:C,selectedId:I,checkedIds:L})=>{const[j]=y.useState(we||0),[N,rn]=y.useState(_||!1),[on,ke]=y.useState(!1),x=t||a,Fe=na(x,a,p??[],L??[]),Le=Jn({id:x,labelText:a,items:p??[]},new Set(L)),cn=c=>{c.stopPropagation(),c.preventDefault(),!r&&(T==null||T(x))},dn=c=>{if(c.key==="Enter"||c.key===" "){if(c.preventDefault(),c.stopPropagation(),r)return;T==null||T(x)}},ln=c=>{r||(c.stopPropagation(),m==null||m(x))},je=()=>R||[],un=zn({depth:j,isCompact:o,resolvedBorderTypes:je(),hasChildren:D(p)}),hn=()=>{Xn(D(p),!!r)&&(rn(c=>!c),l==null||l(x,!N))},pn=c=>{c.stopPropagation(),c.preventDefault(),!r&&ke(!0)},mn=c=>{if([Ne,Ee].includes(c.key)){if(c.stopPropagation(),c.preventDefault(),r)return;ke(!0)}},bn=Qn(Zn({treeId:e,path:[n],itemId:x})),gn=c=>{if([Ne,Ee].includes(c.key)){if(c.preventDefault(),r)return;Ke()}},Ke=()=>{r||C==null||C({id:x,labelText:a,items:p})},fn=c=>{if([Ne,Ee].includes(c.key)){if(c.preventDefault(),r)return;m==null||m(x)}};return i.jsxs("li",{className:U(h["rte-treeview-item"],"treeview-item"),"data-disabled":r,"data-item-id":x,"data-has-children":D(p),"data-is-expanded":N&&D(p),"data-is-compact":o,"data-root-depth":j===0,"data-is-selected":I===x,"data-depth":j,role:"treeitem","aria-disabled":r?!0:void 0,"aria-expanded":D(p)?N:void 0,"aria-selected":I===x,"aria-level":j+1,"data-has-checked-items":L&&L.length>0,children:[i.jsxs("div",{className:h["rte-treeview-item-row"],children:[u&&i.jsx("div",{className:h["rte-treeview-item-checkbox"],role:"input","data-treeview-focusable":"checkbox","aria-checked":Le?"mixed":Fe?"true":"false","aria-label":a,tabIndex:-1,onKeyDown:gn,children:i.jsx(wn,{id:bn,labelText:"","aria-label":a,tabIndex:-1,isDisabled:r,onChange:Ke,checked:Fe,indeterminate:Le})}),i.jsxs("div",{className:h["rte-treeview-item-borders-container"],children:[un.map((c,K)=>i.jsx(tn,{isCompact:!!o,borderType:c},K)),D(p)&&i.jsx("button",{type:"button",className:U(h["rte-treeview-item-chevron"],N?h["rte-treeview-item-chevron-open"]:""),onClick:hn,"aria-label":`${N?"Fermer":"Ouvrir"} les enfants de ${a}`,disabled:r,tabIndex:-1,"data-treeview-focusable":"chevron",children:i.jsx(X,{name:N?"arrow-chevron-down":"arrow-chevron-right",size:16})})]}),i.jsx("div",{className:h["rte-treeview-item-content-wrapper"],children:i.jsxs("div",{className:h["rte-treeview-item-main-content"],onClick:ln,onKeyDown:fn,"data-testid":`treeview-item-main-content-${t}`,children:[s&&!o&&i.jsx(X,{name:s,className:h["rte-treeview-item-icon"],size:16}),i.jsx("div",{className:U(h["rte-treeview-item-content"],o?h["rte-treeview-item-content-compact"]:""),"data-treeview-focusable":"content",tabIndex:-1,children:i.jsxs("span",{className:h["rte-treeview-item-label"],children:[" ",a," "]})}),f&&i.jsx(kn,{badgeType:"indicator",content:"empty",size:"s"}),F&&i.jsx(i.Fragment,{children:V?i.jsx("div",{className:h["rte-treeview-item-action"],children:i.jsx(yn,{dropdownId:`${x}-action-menu`,isOpen:on,autoClose:!0,onClose:()=>{ke(!1)},trigger:i.jsx("button",{type:"button",className:h["rte-treeview-item-action-button"],"data-treeview-focusable":"action",tabIndex:-1,"aria-label":`Action pour ${a}`,disabled:r,onClick:pn,onKeyDown:mn,children:i.jsx(X,{name:F,size:16})}),children:V.map(({label:c,leftIcon:K,hasSeparator:ye,onClick:vn},xn)=>i.jsx(Tn,{label:c,leftIcon:K,hasSeparator:ye,onClick:vn,disabled:r},xn))})}):i.jsx("button",{type:"button",className:h["rte-treeview-item-action-button"],"data-treeview-focusable":"action",tabIndex:-1,"aria-label":`Actions pour ${a}`,disabled:r,onClick:cn,onKeyDown:dn,children:i.jsx(X,{name:F,size:16})})})]})})]}),D(p)&&i.jsx("div",{className:U(h["rte-treeview-item-children"],N?h["rte-treeview-item-children-open"]:"","treeview-item-children",N?"treeview-item-children-open":""),role:"group","data-open":_,children:i.jsx("ul",{className:h["rte-treeview-item-children-list"],children:p.map((c,K)=>i.jsx(Re,{...c,depth:j+1,borderTypes:Vn(je(),K===p.length-1),isCompact:o,onClickElement:ye=>m==null?void 0:m(ye),selectedId:I,hasCheckbox:c.hasCheckbox??u,onCheckedIdsChange:C,checkedIds:L,onActionIconClick:c.onActionIconClick},c.id))})})]})};Re.__docgenInfo={description:"",methods:[],displayName:"TreeviewItem",props:{onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string, isOpen: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"id"},{type:{name:"boolean"},name:"isOpen"}],return:{name:"void"}}},description:""},onClickElement:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},isSelected:{required:!1,tsType:{name:"boolean"},description:""},selectedId:{required:!1,tsType:{name:"string"},description:""},onActionIconClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},itemIndex:{required:!1,tsType:{name:"number"},description:""},onCheckedIdsChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(node: TreeviewItemProps) => void",signature:{arguments:[{type:{name:"TreeviewItemProps"},name:"node"}],return:{name:"void"}}},description:""},checkedIds:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},isChecked:{required:!1,tsType:{name:"boolean"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""}},composes:["coreTreeviewItem","Omit"]};const aa=(t,e)=>{t.altKey||t.ctrlKey||t.metaKey||In.includes(t.key)&&sa(e,t)},sa=(t,e)=>{const n=e.target;if(!t.contains(n)||!$t(n)||M(n))return;const a=Ut(t);if(a.length===0)return;const s=Cn(a,n);if(!(s.rowIndex===-1||s.focusableIndex===-1)){if([Pe,Nn].includes(e.key)){const r=e.key===Pe?-1:1,o=Ge(a,s,r,!0);if(o){const u=a[o.rowIndex].focusables[o.focusableIndex];e.preventDefault(),_e(t,u),u.focus()}else e.preventDefault();return}if([We,En].includes(e.key)){const r=e.key===We?-1:1,o=Ge(a,s,r,!1);if(o){const u=a[o.rowIndex].focusables[o.focusableIndex];e.preventDefault(),_e(t,u),u.focus()}else e.preventDefault()}}},ra=(t,e)=>{const n=e.target;t.contains(n)&&$t(n)&&!M(n)&&_e(t,n)},ia=(t,e)=>{const n=e.relatedTarget;n&&t.contains(n)||Yt(t)},H=({items:t,isCompact:e,selectedId:n,onSelectionChange:a,selectedPath:s,hasCheckbox:r,id:o="treeview"})=>{const{internalSelectedId:u,setInternalSelectedId:_}=Hn(n,s,t),[f,p]=y.useState([]),R=y.useRef(null),F=l=>{const m=Array.from(Sn(new Set(f),l,t));p(m)};y.useEffect(()=>{if(R.current){const l=R.current;Yt(l);const m=I=>{aa(I,l)},T=I=>{ra(l,I)},C=I=>{ia(l,I)};return l.addEventListener("keydown",m,!0),l.addEventListener("focusin",T),l.addEventListener("focusout",C),()=>{l.removeEventListener("keydown",m,!0),l.removeEventListener("focusin",T),l.removeEventListener("focusout",C)}}},[]);const V=()=>!1,we=l=>{_(l),a==null||a(l)};return i.jsx("ul",{className:qn["rte-treeview"],"data-compact":e,"data-has-checked-items":V(),role:"tree",ref:R,children:t.map((l,m)=>i.jsx(y.Fragment,{children:i.jsx(Re,{treeId:o,...l,isCompact:e,onClickElement:we,selectedId:u,hasCheckbox:l.hasCheckbox??r,onCheckedIdsChange:F,checkedIds:f},l.id)},(l.id||l.labelText)+m))})};H.__docgenInfo={description:"",methods:[],displayName:"Treeview",props:{id:{defaultValue:{value:'"treeview"',computed:!1},required:!1}},composes:["CoreTreeViewProps","Omit"]};const{userEvent:d,within:B,expect:g}=__STORYBOOK_MODULE_TEST__,Ta={title:"Composants/Treeview/Treeview",component:H,decorators:[t=>i.jsx("div",{style:{minWidth:"200px"},children:i.jsx(t,{})})]},oa=[{id:"home",labelText:"Accueil",icon:"home"},{id:"settings",labelText:"Paramètres",icon:"settings"}],Oe=[{id:"documents",labelText:"Documents",icon:"folder",isOpen:!0,items:[{id:"work",labelText:"Work",icon:"folder",items:[{id:"project-a",labelText:"Project A"},{id:"project-b",labelText:"Project B"}]},{id:"personal",labelText:"Personal",icon:"folder"}]}],Ae=(t,e,n)=>t.map(a=>({...a,actionIcon:e,onActionIconClick:s=>{alert(`Action clicked for item: ${s}`)},...n&&{actionMenuItems:n},...a.items&&{items:Ae(a.items,e,n)}})),nn=[{label:"Edit",leftIcon:"edit",hasSeparator:!0},{label:"Duplicate",leftIcon:"copy"},{label:"Delete",leftIcon:"delete",hasSeparator:!0},{label:"Rename",leftIcon:"edit"}],ca=Ae(Oe,"more-horiz",nn),da=Ae(Oe,"info-i"),an=[{id:"home",labelText:"Home",icon:"home"},...Oe],la=[{id:"settings",labelText:"Label",icon:"settings",hasBadge:!0,actionIcon:"more-horiz",actionMenuItems:nn}],ge=[{id:"nesting-1",labelText:"Nesting 1 (check toggles all descendants)",isOpen:!0,items:[{id:"nesting-2a",labelText:"Nesting 2a",isOpen:!0,items:[{id:"nesting-3a",labelText:"Nesting 3a"},{id:"nesting-3b",labelText:"Nesting 3b"}]},{id:"nesting-2b",labelText:"Nesting 2b",isOpen:!0,items:[{id:"nesting-3c",labelText:"Nesting 3c"}]}]}],ua=[{id:"folder",labelText:"Folder",icon:"folder",isOpen:!0,hasCheckbox:!0,actionIcon:"info-i",items:[{id:"subfolder",labelText:"Subfolder",icon:"folder",isOpen:!0,hasCheckbox:!0,actionIcon:"info-i",hasBadge:!0,items:[{id:"file",labelText:"File",icon:"file-copy",hasCheckbox:!0,actionIcon:"info-i"}]}]}];function sn(t={}){const{middleOpen:e=!0}=t;return[{id:"root",labelText:"Root",icon:"folder",isOpen:!0,items:[{id:"first",labelText:"First (branch/T-shape)",icon:"folder",isOpen:!0,items:[{id:"first-1",labelText:"First-1 (branch)",icon:"folder",isOpen:!0},{id:"first-2",labelText:"First-2 (corner/L-shape)",icon:"folder",isOpen:!0,items:[{id:"first-2-a",labelText:"First-2-a (level 4)",icon:"folder"}]}]},{id:"middle",labelText:"Middle (branch/T-shape)",icon:"folder",isOpen:e,items:[{id:"middle-1",labelText:"Middle-1 (corner/L-shape)",icon:"folder"}]},{id:"last",labelText:"Last (corner/L-shape)",icon:"folder"}]}]}const Q={tags:["skip-ci"],args:{items:oa}},Z={tags:["skip-ci"],args:{items:sn({middleOpen:!0})},parameters:{docs:{description:{story:"Nested structure with 4 levels of depth. Demonstrates branch/T-shape and corner/L-shape connector lines across multi-level hierarchy."}}}},ee={tags:["skip-ci"],args:{items:an,isCompact:!0}},te={tags:["skip-ci"],args:{items:sn({middleOpen:!1}),selectedId:"first-2"},parameters:{docs:{description:{story:"Item first-2 is preselected (highlighted). Selection is independent from check state. Use selectedPath input as alternative to select by index path (e.g. '0-1-0')."}}}},ne={tags:["skip-ci"],args:{items:an},play:async({canvasElement:t})=>{const e=B(t);await Ue(e,"Home","home"),$e(e,"Home"),await Ue(e,"Documents","documents"),ha(e,"Home"),$e(e,"Documents")},parameters:{docs:{description:{story:"Selection is exclusive: clicking an item selects it; clicking another item deselects the first and selects the new one."}}}},ae={tags:["skip-ci"],args:{items:ca},parameters:{docs:{description:{story:"Each item has an action icon (more-horiz) that opens a dropdown menu with Edit, Duplicate, Delete, and Rename options. Click the icon to show or hide the menu."}}}},se={tags:["skip-ci"],args:{items:da},parameters:{docs:{description:{story:"Each item has an info icon as action icon. Clicking the icon triggers a custom behavior (console log) instead of opening a dropdown."}}}},re={tags:["skip-ci"],args:{items:la},parameters:{docs:{description:{story:"Item with a red indicator badge (size S) between the label and the action icon. The badge is a fixed design: no configuration options."}}}},ie={args:{items:[]},render:()=>{const t=Ye("left"),e=Ye("right");return i.jsxs("div",{style:{display:"flex",gap:"2rem",flexWrap:"wrap"},children:[i.jsxs("div",{children:[i.jsx("h3",{style:{margin:"0 0 0.5rem 0"},children:"Left tree"}),i.jsx(H,{items:t})]}),i.jsxs("div",{children:[i.jsx("h3",{style:{margin:"0 0 0.5rem 0"},children:"Right tree"}),i.jsx(H,{items:e})]})]})}},oe={args:{items:ge,hasCheckbox:!0},parameters:{docs:{description:{story:"Checkboxes with nested hierarchy. Checking a parent checks all descendants. Checkboxes are hidden by default; hover or focus to reveal. Once any item is checked, all become visible. When hasCheckbox is false, a spacer preserves layout alignment. Use checkedIdsChange to receive the set of checked ids."}}}},ce={args:{items:ge,hasCheckbox:!0},play:async({canvasElement:t})=>{const e=B(t);await w(e,"Nesting 3b"),b(e,"Nesting 3b"),$(e,"Nesting 2a"),$(e,"Nesting 1"),k(e,"Nesting 2b"),k(e,"Nesting 3a"),k(e,"Nesting 3c"),await w(e,"Nesting 3c"),b(e,"Nesting 3c"),b(e,"Nesting 3b"),b(e,"Nesting 2b"),$(e,"Nesting 1"),$(e,"Nesting 2a"),k(e,"Nesting 3a")},parameters:{docs:{description:{story:"Click leaf Nesting 3b: parent Nesting 2a and root Nesting 1 become indeterminate. Click sibling Nesting 3c: Nesting 2b checked, Nesting 1 still indeterminate."}}}},de={args:{items:ge,hasCheckbox:!0},play:async({canvasElement:t})=>{const e=B(t);await w(e,"Nesting 1");for(const n of Y)b(e,n);await w(e,"Nesting 1");for(const n of Y)k(e,n);await w(e,"Nesting 3c"),b(e,"Nesting 2b"),b(e,"Nesting 3c"),$(e,"Nesting 1"),await w(e,"Nesting 3a"),await w(e,"Nesting 3b"),b(e,"Nesting 2a"),b(e,"Nesting 3a"),b(e,"Nesting 3b"),b(e,"Nesting 1");for(const n of Y)b(e,n)},parameters:{docs:{description:{story:"Parent-to-children: click Nesting 1 to check all. Children-to-parent: check Nesting 3c then Nesting 3a and Nesting 3b to auto-check Nesting 2a and Nesting 1."}}}},le={args:{items:ge,hasCheckbox:!0},play:async({canvasElement:t})=>{const e=B(t);await w(e,"Nesting 1");for(const n of Y)b(e,n);await w(e,"Nesting 1");for(const n of Y)k(e,n);await w(e,"Nesting 2a"),b(e,"Nesting 2a"),b(e,"Nesting 3a"),b(e,"Nesting 3b"),await w(e,"Nesting 3a"),await w(e,"Nesting 3b"),k(e,"Nesting 1"),k(e,"Nesting 2a"),k(e,"Nesting 3a"),k(e,"Nesting 3b")},parameters:{docs:{description:{story:"Toggle parent off: all unchecked. Check Nesting 2a (cascades to 3a, 3b), then uncheck 3a and 3b: Nesting 2a and descendants unchecked."}}}},ue={args:{items:ua.map(t=>({...t,onActionIconClick:e=>{window.lastActionIconClick=e}})),hasCheckbox:!0,id:"treeview-keyboard-nav"},render:t=>i.jsxs("div",{style:{display:"flex",gap:"1rem",minWidth:"280px",flexDirection:"column"},children:[i.jsx("button",{"data-testid":"before-tree",children:"Before tree"}),i.jsx(H,{...t}),i.jsx("button",{"data-testid":"after-tree",children:"After tree"})]}),play:async({canvasElement:t})=>{const e=B(t),n=e.getByTestId("before-tree"),a=e.getByTestId("after-tree");await d.click(n),g(n).toHaveFocus(),await d.tab(),E(e,"folder"),await d.keyboard(Te),E(e,"subfolder"),await d.keyboard(Te),E(e,"file"),await d.keyboard(Te),E(e,"file"),await d.keyboard(Ie),E(e,"subfolder"),await d.keyboard(Ie),E(e,"folder"),await d.keyboard(Ie),E(e,"folder"),await d.keyboard(O),v(e,"folder","chevron"),await d.keyboard(O),v(e,"folder","checkbox"),await d.keyboard(O),v(e,"folder","checkbox"),await d.keyboard(S),v(e,"folder","chevron"),await d.keyboard(S),v(e,"folder","content"),await d.keyboard(S),v(e,"folder","action"),await d.keyboard(S),v(e,"folder","action"),await d.keyboard(O),v(e,"folder","content"),await d.keyboard(P),ga(e,"folder"),await d.keyboard(O),v(e,"folder","chevron"),await d.keyboard(P);const s=xe(e,"folder");g(s.getAttribute("aria-expanded")).toBe("false"),await d.keyboard(P),g(s.getAttribute("aria-expanded")).toBe("true"),await d.keyboard(O),v(e,"folder","checkbox"),await d.keyboard(P),fa(e,"folder"),await d.keyboard(S),v(e,"folder","chevron"),await d.keyboard(S),v(e,"folder","content"),await d.keyboard(S),v(e,"folder","action"),await d.keyboard(P),g(window.lastActionIconClick).toBe("folder"),await d.tab(),g(a).toHaveFocus(),await d.tab({shift:!0}),E(e,"folder")},parameters:{docs:{description:{story:"Keyboard navigation: Tab enters tree (first content focused). ArrowUp/Down move between rows (stay at boundaries). ArrowLeft/Right move within row (checkbox→chevron→content→action). Space on content selects, on chevron expands/collapses, on checkbox toggles, on action emits. Tab exits; re-entry focuses first item."}}}},Be=t=>i.jsx("div",{style:{minWidth:"420px",maxHeight:"520px",overflow:"auto"},children:i.jsx(t,{})}),he={args:{items:Fn,selectedId:Xt,hasCheckbox:!0,id:"treeview-disabled-items-scenario"},decorators:[Be],parameters:{docs:{description:{story:"Reproduces a business scenario with mixed enabled and disabled items (phases and indices). Uses the treeview checkbox system. Disabled nodes use disabled: true — they appear greyed out and must not be selectable, clickable, or checkable. Use this story to manually verify mouse and keyboard interaction on disabled items."}}}},pe={tags:["!autodocs"],args:{items:$n,hasCheckbox:!0,id:"treeview-large-expansion-overlap"},decorators:[Be],parameters:{docs:{description:{story:"Debug story for Concorde ticket: Phase2 branch expanded with many indices. Siblings such as CM-SiblingAfterLargeBranch should render below the branch with correct scroll height."}}}},me={tags:["!autodocs"],args:{items:Mn,id:"treeview-large-expansion-nested-overlap"},decorators:[Be],parameters:{docs:{description:{story:"Two expanded levels each with many children, to reproduce cumulative max-height limits per nested `<ul>`."}}}},Ue=(t,e,n)=>{const a=t.getByRole("treeitem",{name:new RegExp(e,"i")}),s=B(a).getByTestId("treeview-item-main-content-"+n);return d.click(s)},$e=(t,e)=>{const n=t.getByRole("treeitem",{name:new RegExp(e,"i")});g(n.getAttribute("aria-selected")).toBe("true")},ha=(t,e)=>{const n=t.getByRole("treeitem",{name:new RegExp(e,"i")});g(n.getAttribute("aria-selected")).toBe("false")},Ye=t=>[{id:`${t}-a`,labelText:`${t} A`,icon:"folder",isOpen:!0,items:[{id:`${t}-a1`,labelText:`${t} A1`,icon:"folder"},{id:`${t}-a2`,labelText:`${t} A2`,icon:"folder"}]},{id:`${t}-b`,labelText:`${t} B`,icon:"folder",items:[{id:`${t}-b1`,labelText:`${t} B1`,icon:"folder"}]}],Y=["Nesting 1","Nesting 2a","Nesting 2b","Nesting 3a","Nesting 3b","Nesting 3c"],pa={"Nesting 1":"nesting-1","Nesting 2a":"nesting-2a","Nesting 2b":"nesting-2b","Nesting 3a":"nesting-3a","Nesting 3b":"nesting-3b","Nesting 3c":"nesting-3c"};function fe(t,e){const n=pa[e];if(n){const o=t.getByRole("tree").querySelector(`[data-item-id="${n}"]`);if(o)return o}const a=t.getAllByRole("treeitem",{name:new RegExp(e,"i")}),s=a.find(r=>!r.querySelector('[role="treeitem"]'));return a.length===1?a[0]:s??a[0]}function ma(t){const e=t.children[0];if(!e)throw new Error("Row not found");return e.querySelector("input[type='checkbox']")}function ve(t){return t.querySelector('input[type="checkbox"]')}function w(t,e){const n=fe(t,e),a=n.children[0];return d.hover(a).then(()=>d.click(ma(n)))}function b(t,e){const n=ve(fe(t,e));g(n.checked).toBe(!0),g(n.indeterminate).toBe(!1)}function $(t,e){const n=ve(fe(t,e));g(n.indeterminate).toBe(!0)}function k(t,e){const n=ve(fe(t,e));g(n.checked).toBe(!1),g(n.indeterminate).toBe(!1)}function xe(t,e){const a=t.getByRole("tree").querySelector(`[data-item-id="${e}"]`);if(!a)throw new Error(`Treeitem with data-item-id="${e}" not found`);return a}function ba(t,e){const n=t.querySelector(`[data-treeview-focusable="${e}"]`);if(!n)throw new Error(`Focusable "${e}" not found in treeitem`);return n}function v(t,e,n){const a=xe(t,e),s=ba(a,n);g(document.activeElement).toBe(s)}function E(t,e){v(t,e,"content")}function ga(t,e){const n=xe(t,e);g(n.getAttribute("aria-selected")).toBe("true")}function fa(t,e){const n=xe(t,e),a=ve(n);g(a.checked).toBe(!0),g(a.indeterminate).toBe(!1)}var Me,He,qe;Q.parameters={...Q.parameters,docs:{...(Me=Q.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: simpleArborescence
  }
}`,...(qe=(He=Q.parameters)==null?void 0:He.docs)==null?void 0:qe.source}}};var ze,Ve,Xe;Z.parameters={...Z.parameters,docs:{...(ze=Z.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: createConnectorLinesData({
      middleOpen: true
    })
  },
  parameters: {
    docs: {
      description: {
        story: "Nested structure with 4 levels of depth. Demonstrates branch/T-shape and corner/L-shape connector lines across multi-level hierarchy."
      }
    }
  }
}`,...(Xe=(Ve=Z.parameters)==null?void 0:Ve.docs)==null?void 0:Xe.source}}};var Je,Qe,Ze;ee.parameters={...ee.parameters,docs:{...(Je=ee.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: navigationData,
    isCompact: true
  }
}`,...(Ze=(Qe=ee.parameters)==null?void 0:Qe.docs)==null?void 0:Ze.source}}};var et,tt,nt;te.parameters={...te.parameters,docs:{...(et=te.parameters)==null?void 0:et.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: createConnectorLinesData({
      middleOpen: false
    }),
    selectedId: "first-2"
  },
  parameters: {
    docs: {
      description: {
        story: "Item first-2 is preselected (highlighted). Selection is independent from check state. Use selectedPath input as alternative to select by index path (e.g. '0-1-0')."
      }
    }
  }
}`,...(nt=(tt=te.parameters)==null?void 0:tt.docs)==null?void 0:nt.source}}};var at,st,rt;ne.parameters={...ne.parameters,docs:{...(at=ne.parameters)==null?void 0:at.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: navigationData
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await clickTreeItem(canvas, "Home", "home");
    expectTreeItemSelected(canvas, "Home");
    await clickTreeItem(canvas, "Documents", "documents");
    expectTreeItemNotSelected(canvas, "Home");
    expectTreeItemSelected(canvas, "Documents");
  },
  parameters: {
    docs: {
      description: {
        story: "Selection is exclusive: clicking an item selects it; clicking another item deselects the first and selects the new one."
      }
    }
  }
}`,...(rt=(st=ne.parameters)==null?void 0:st.docs)==null?void 0:rt.source}}};var it,ot,ct;ae.parameters={...ae.parameters,docs:{...(it=ae.parameters)==null?void 0:it.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: actionIconDropdownData
  },
  parameters: {
    docs: {
      description: {
        story: "Each item has an action icon (more-horiz) that opens a dropdown menu with Edit, Duplicate, Delete, and Rename options. Click the icon to show or hide the menu."
      }
    }
  }
}`,...(ct=(ot=ae.parameters)==null?void 0:ot.docs)==null?void 0:ct.source}}};var dt,lt,ut;se.parameters={...se.parameters,docs:{...(dt=se.parameters)==null?void 0:dt.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: actionIconCustomBehaviorData
  },
  parameters: {
    docs: {
      description: {
        story: "Each item has an info icon as action icon. Clicking the icon triggers a custom behavior (console log) instead of opening a dropdown."
      }
    }
  }
}`,...(ut=(lt=se.parameters)==null?void 0:lt.docs)==null?void 0:ut.source}}};var ht,pt,mt;re.parameters={...re.parameters,docs:{...(ht=re.parameters)==null?void 0:ht.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    items: badgeData
  },
  parameters: {
    docs: {
      description: {
        story: "Item with a red indicator badge (size S) between the label and the action icon. The badge is a fixed design: no configuration options."
      }
    }
  }
}`,...(mt=(pt=re.parameters)==null?void 0:pt.docs)==null?void 0:mt.source}}};var bt,gt,ft;ie.parameters={...ie.parameters,docs:{...(bt=ie.parameters)==null?void 0:bt.docs,source:{originalSource:`{
  args: {
    items: []
  },
  render: () => {
    const leftItems = createSelectionTrees("left");
    const rightItems = createSelectionTrees("right");
    return <div style={{
      display: "flex",
      gap: "2rem",
      flexWrap: "wrap"
    }}>
        <div>
          <h3 style={{
          margin: "0 0 0.5rem 0"
        }}>Left tree</h3>
          <Treeview items={leftItems} />
        </div>
        <div>
          <h3 style={{
          margin: "0 0 0.5rem 0"
        }}>Right tree</h3>
          <Treeview items={rightItems} />
        </div>
      </div>;
  }
}`,...(ft=(gt=ie.parameters)==null?void 0:gt.docs)==null?void 0:ft.source}}};var vt,xt,wt;oe.parameters={...oe.parameters,docs:{...(vt=oe.parameters)==null?void 0:vt.docs,source:{originalSource:`{
  args: {
    items: checkboxCascadeData,
    hasCheckbox: true
  },
  parameters: {
    docs: {
      description: {
        story: "Checkboxes with nested hierarchy. Checking a parent checks all descendants. Checkboxes are hidden by default; hover or focus to reveal. Once any item is checked, all become visible. When hasCheckbox is false, a spacer preserves layout alignment. Use checkedIdsChange to receive the set of checked ids."
      }
    }
  }
}`,...(wt=(xt=oe.parameters)==null?void 0:xt.docs)==null?void 0:wt.source}}};var kt,yt,Tt;ce.parameters={...ce.parameters,docs:{...(kt=ce.parameters)==null?void 0:kt.docs,source:{originalSource:`{
  args: {
    items: checkboxCascadeData,
    hasCheckbox: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await clickCheckbox(canvas, "Nesting 3b");
    expectChecked(canvas, "Nesting 3b");
    expectIndeterminate(canvas, "Nesting 2a");
    expectIndeterminate(canvas, "Nesting 1");
    expectUnchecked(canvas, "Nesting 2b");
    expectUnchecked(canvas, "Nesting 3a");
    expectUnchecked(canvas, "Nesting 3c");
    await clickCheckbox(canvas, "Nesting 3c");
    expectChecked(canvas, "Nesting 3c");
    expectChecked(canvas, "Nesting 3b");
    expectChecked(canvas, "Nesting 2b");
    expectIndeterminate(canvas, "Nesting 1");
    expectIndeterminate(canvas, "Nesting 2a");
    expectUnchecked(canvas, "Nesting 3a");
  },
  parameters: {
    docs: {
      description: {
        story: "Click leaf Nesting 3b: parent Nesting 2a and root Nesting 1 become indeterminate. Click sibling Nesting 3c: Nesting 2b checked, Nesting 1 still indeterminate."
      }
    }
  }
}`,...(Tt=(yt=ce.parameters)==null?void 0:yt.docs)==null?void 0:Tt.source}}};var It,Nt,Et;de.parameters={...de.parameters,docs:{...(It=de.parameters)==null?void 0:It.docs,source:{originalSource:`{
  args: {
    items: checkboxCascadeData,
    hasCheckbox: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await clickCheckbox(canvas, "Nesting 1");
    for (const label of checkboxScenarioLabels) {
      expectChecked(canvas, label);
    }
    await clickCheckbox(canvas, "Nesting 1");
    for (const label of checkboxScenarioLabels) {
      expectUnchecked(canvas, label);
    }
    await clickCheckbox(canvas, "Nesting 3c");
    expectChecked(canvas, "Nesting 2b");
    expectChecked(canvas, "Nesting 3c");
    expectIndeterminate(canvas, "Nesting 1");
    await clickCheckbox(canvas, "Nesting 3a");
    await clickCheckbox(canvas, "Nesting 3b");
    expectChecked(canvas, "Nesting 2a");
    expectChecked(canvas, "Nesting 3a");
    expectChecked(canvas, "Nesting 3b");
    expectChecked(canvas, "Nesting 1");
    for (const label of checkboxScenarioLabels) {
      expectChecked(canvas, label);
    }
  },
  parameters: {
    docs: {
      description: {
        story: "Parent-to-children: click Nesting 1 to check all. Children-to-parent: check Nesting 3c then Nesting 3a and Nesting 3b to auto-check Nesting 2a and Nesting 1."
      }
    }
  }
}`,...(Et=(Nt=de.parameters)==null?void 0:Nt.docs)==null?void 0:Et.source}}};var _t,Ct,St;le.parameters={...le.parameters,docs:{...(_t=le.parameters)==null?void 0:_t.docs,source:{originalSource:`{
  args: {
    items: checkboxCascadeData,
    hasCheckbox: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await clickCheckbox(canvas, "Nesting 1");
    for (const label of checkboxScenarioLabels) {
      expectChecked(canvas, label);
    }
    await clickCheckbox(canvas, "Nesting 1");
    for (const label of checkboxScenarioLabels) {
      expectUnchecked(canvas, label);
    }
    await clickCheckbox(canvas, "Nesting 2a");
    expectChecked(canvas, "Nesting 2a");
    expectChecked(canvas, "Nesting 3a");
    expectChecked(canvas, "Nesting 3b");
    await clickCheckbox(canvas, "Nesting 3a");
    await clickCheckbox(canvas, "Nesting 3b");
    expectUnchecked(canvas, "Nesting 1");
    expectUnchecked(canvas, "Nesting 2a");
    expectUnchecked(canvas, "Nesting 3a");
    expectUnchecked(canvas, "Nesting 3b");
  },
  parameters: {
    docs: {
      description: {
        story: "Toggle parent off: all unchecked. Check Nesting 2a (cascades to 3a, 3b), then uncheck 3a and 3b: Nesting 2a and descendants unchecked."
      }
    }
  }
}`,...(St=(Ct=le.parameters)==null?void 0:Ct.docs)==null?void 0:St.source}}};var Dt,Rt,Ot;ue.parameters={...ue.parameters,docs:{...(Dt=ue.parameters)==null?void 0:Dt.docs,source:{originalSource:`{
  args: {
    items: keyboardNavigationData.map(item => ({
      ...item,
      onActionIconClick: (itemId: string) => {
        (window as unknown as {
          lastActionIconClick?: string;
        }).lastActionIconClick = itemId;
      }
    })),
    hasCheckbox: true,
    id: "treeview-keyboard-nav"
  },
  render: args => <div style={{
    display: "flex",
    gap: "1rem",
    minWidth: "280px",
    flexDirection: "column"
  }}>
      <button data-testid="before-tree">Before tree</button>
      <Treeview {...args} />
      <button data-testid="after-tree">After tree</button>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const beforeTree = canvas.getByTestId("before-tree");
    const afterTree = canvas.getByTestId("after-tree");
    await userEvent.click(beforeTree);
    expect(beforeTree).toHaveFocus();
    await userEvent.tab();
    expectFocusedContent(canvas, "folder");
    await userEvent.keyboard(TESTING_DOWN_KEY);
    expectFocusedContent(canvas, "subfolder");
    await userEvent.keyboard(TESTING_DOWN_KEY);
    expectFocusedContent(canvas, "file");
    await userEvent.keyboard(TESTING_DOWN_KEY);
    expectFocusedContent(canvas, "file");
    await userEvent.keyboard(TESTING_UP_KEY);
    expectFocusedContent(canvas, "subfolder");
    await userEvent.keyboard(TESTING_UP_KEY);
    expectFocusedContent(canvas, "folder");
    await userEvent.keyboard(TESTING_UP_KEY);
    expectFocusedContent(canvas, "folder");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expectFocusedElement(canvas, "folder", "chevron");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expectFocusedElement(canvas, "folder", "checkbox");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expectFocusedElement(canvas, "folder", "checkbox");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expectFocusedElement(canvas, "folder", "chevron");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expectFocusedElement(canvas, "folder", "content");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expectFocusedElement(canvas, "folder", "action");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expectFocusedElement(canvas, "folder", "action");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expectFocusedElement(canvas, "folder", "content");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expectTreeItemSelectedById(canvas, "folder");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expectFocusedElement(canvas, "folder", "chevron");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    const folderTreeitem = getTreeitemByDataId(canvas, "folder");
    expect(folderTreeitem.getAttribute("aria-expanded")).toBe("false");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(folderTreeitem.getAttribute("aria-expanded")).toBe("true");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    expectFocusedElement(canvas, "folder", "checkbox");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expectCheckedById(canvas, "folder");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expectFocusedElement(canvas, "folder", "chevron");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expectFocusedElement(canvas, "folder", "content");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    expectFocusedElement(canvas, "folder", "action");
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect((window as unknown as {
      lastActionIconClick?: string;
    }).lastActionIconClick).toBe("folder");
    await userEvent.tab();
    expect(afterTree).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expectFocusedContent(canvas, "folder");
  },
  parameters: {
    docs: {
      description: {
        story: "Keyboard navigation: Tab enters tree (first content focused). ArrowUp/Down move between rows (stay at boundaries). ArrowLeft/Right move within row (checkbox→chevron→content→action). Space on content selects, on chevron expands/collapses, on checkbox toggles, on action emits. Tab exits; re-entry focuses first item."
      }
    }
  }
}`,...(Ot=(Rt=ue.parameters)==null?void 0:Rt.docs)==null?void 0:Ot.source}}};var At,Bt,Ft;he.parameters={...he.parameters,docs:{...(At=he.parameters)==null?void 0:At.docs,source:{originalSource:`{
  args: {
    items: disabledItemsScenarioData,
    selectedId: disabledItemsScenarioSelectedId,
    hasCheckbox: true,
    id: "treeview-disabled-items-scenario"
  },
  decorators: [scrollableTreeviewStoryDecorator],
  parameters: {
    docs: {
      description: {
        story: "Reproduces a business scenario with mixed enabled and disabled items (phases and indices). Uses the treeview checkbox system. Disabled nodes use disabled: true — they appear greyed out and must not be selectable, clickable, or checkable. Use this story to manually verify mouse and keyboard interaction on disabled items."
      }
    }
  }
}`,...(Ft=(Bt=he.parameters)==null?void 0:Bt.docs)==null?void 0:Ft.source}}};var Lt,jt,Kt;pe.parameters={...pe.parameters,docs:{...(Lt=pe.parameters)==null?void 0:Lt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: largeExpansionScenarioData,
    hasCheckbox: true,
    id: "treeview-large-expansion-overlap"
  },
  decorators: [scrollableTreeviewStoryDecorator],
  parameters: {
    docs: {
      description: {
        story: "Debug story for Concorde ticket: Phase2 branch expanded with many indices. Siblings such as CM-SiblingAfterLargeBranch should render below the branch with correct scroll height."
      }
    }
  }
}`,...(Kt=(jt=pe.parameters)==null?void 0:jt.docs)==null?void 0:Kt.source}}};var Pt,Wt,Gt;me.parameters={...me.parameters,docs:{...(Pt=me.parameters)==null?void 0:Pt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: largeExpansionNestedScenarioData,
    id: "treeview-large-expansion-nested-overlap"
  },
  decorators: [scrollableTreeviewStoryDecorator],
  parameters: {
    docs: {
      description: {
        story: "Two expanded levels each with many children, to reproduce cumulative max-height limits per nested \`<ul>\`."
      }
    }
  }
}`,...(Gt=(Wt=me.parameters)==null?void 0:Wt.docs)==null?void 0:Gt.source}}};const Ia=["Default","NestedItems","Compact","PreselectedState","SelectionExclusive","ActionIconDropdown","ActionIconCustomBehavior","WithBadge","SelectionIndependence","CheckboxNesting","CheckboxIndeterminate","CheckboxCascadeChecked","CheckboxCascadeUnchecked","KeyboardNavigation","DisabledItemsScenario","LargeExpansionOverlap","LargeExpansionNestedOverlap"];export{se as ActionIconCustomBehavior,ae as ActionIconDropdown,de as CheckboxCascadeChecked,le as CheckboxCascadeUnchecked,ce as CheckboxIndeterminate,oe as CheckboxNesting,ee as Compact,Q as Default,he as DisabledItemsScenario,ue as KeyboardNavigation,me as LargeExpansionNestedOverlap,pe as LargeExpansionOverlap,Z as NestedItems,te as PreselectedState,ne as SelectionExclusive,ie as SelectionIndependence,re as WithBadge,Ia as __namedExportsOrder,Ta as default};
