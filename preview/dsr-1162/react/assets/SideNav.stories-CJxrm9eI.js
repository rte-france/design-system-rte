import{s as Fn,a1 as it,l as ct,m as mn,j as o,af as gn,B as lt,I as dt,r as g,S as Je,E as Qe,aa as Nt,b as yn,a8 as qn,a6 as On,D as pe}from"./iframe-DMhjPgHI.js";import{g as hn,B as Pn,s as fn}from"./BaseSideNav-BrAgZZ9y.js";import{T as Nn,c as Ln}from"./keyboard-test.constants-XtgfM6MF.js";import{B as bn,N as xn,b as Wn,R as Vn,a as ce}from"./chunk-Z7SQORRT-B7jejHqD.js";import{f as Kn}from"./testing.utils-CqDjBm7P.js";import{N as Tn}from"./NavigationProvider-D71bE83L.js";import{T as zn}from"./Tooltip-StcmXHmf.js";import{g as Gn}from"./id.utils-DsO5Uws7.js";import"./preload-helper-Dp1pzeXC.js";const bt={HEADER_CONFIG_AND_CUSTOM:"SideNav: Both headerConfig and a custom header were provided. The custom header takes precedence.",FOOTER_ITEMS_AND_CUSTOM:"SideNav: Both footerItems (or collapsible default footer) and a custom footer were provided. The custom footer takes precedence."},Un=[{condition:t=>t.hasCustomHeader&&t.hasHeaderConfig,issue:bt.HEADER_CONFIG_AND_CUSTOM},{condition:t=>t.hasCustomFooter&&(t.hasFooterItems||!!t.collapsible),issue:bt.FOOTER_ITEMS_AND_CUSTOM}];function Yn(t){var e;return((e=Un.find(({condition:a})=>a(t)))==null?void 0:e.issue)??null}function $n(t,n){return!t&&!!n}function Xn(t,n,e){return!t&&!!(n!=null&&n.length||e)}function Jn(t,n){return!!(t||n)}function Qn(t,n,e){return!!(t||n!=null&&n.length||e)}function Cn(t=!1,n=!1){return t?it.s:n?it.l:it.m}function Ze(t){return t?Fn({showBadge:!0,badgeContent:t.content??"number",badgeCount:t.count,badgeIcon:t.icon}):!1}function Zn(t){return t.badgeType??"indicator"}const eo="_navItemContainer_cyt4c_1",to="_navItemLeft_cyt4c_54",ao="_navItem_cyt4c_1",no="_navItemRight_cyt4c_71",oo="_srOnly_cyt4c_117",q={navItemContainer:eo,navItemLeft:to,navItem:ao,navItemRight:no,srOnly:oo},so="_navMenuContainer_n8e33_1",io="_navMenu_n8e33_1",ro="_menuContentLeft_n8e33_43",co="_menuContentRight_n8e33_48",lo="_menuIcon_n8e33_112",uo="_nestedMenu_n8e33_127",po="_icon_n8e33_150",Q={navMenuContainer:so,navMenu:io,menuContentLeft:ro,menuContentRight:co,menuIcon:lo,nestedMenu:uo,icon:po};function ut({link:t,externalLink:n,isCollapsed:e,label:a,tabIndex:s,onKeyDown:i,onFocus:d,onBlur:l,onClick:f,children:C,styleType:y="item",ariaExpanded:I,ariaControls:b,role:_}){const D=ct(),H=y==="menu"?Q:q,S=y==="menu"?H.navMenu:H.navItem,j=t?e?n?mn(a):a:void 0:a,P={className:S,tabIndex:s,...j!==void 0&&{"aria-label":j},...I!==void 0&&{"aria-expanded":I},...b&&{"aria-controls":b},..._&&{role:_},...d&&{onFocus:d},...l&&{onBlur:l},...f&&{onClick:f},...i&&{onKeyDown:i}};return t?o.jsxs(D,{href:t,to:t,target:n?"_blank":void 0,rel:n?"noopener noreferrer":void 0,...P,children:[C,n&&!e&&o.jsxs("span",{className:q.srOnly,children:[", ",gn]})]}):o.jsx("span",{...P,children:C})}ut.__docgenInfo={description:"",methods:[],displayName:"NavContentWrapper",props:{link:{required:!1,tsType:{name:"string"},description:""},externalLink:{required:!1,tsType:{name:"boolean"},description:""},isCollapsed:{required:!1,tsType:{name:"boolean"},description:""},label:{required:!0,tsType:{name:"string"},description:""},tabIndex:{required:!0,tsType:{name:"number"},description:""},onKeyDown:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: KeyboardEvent<HTMLElement>) => void",signature:{arguments:[{type:{name:"KeyboardEvent",elements:[{name:"HTMLElement"}],raw:"KeyboardEvent<HTMLElement>"},name:"e"}],return:{name:"void"}}},description:""},onFocus:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""},styleType:{required:!1,tsType:{name:"union",raw:'"item" | "menu"',elements:[{name:"literal",value:'"item"'},{name:"literal",value:'"menu"'}]},description:"",defaultValue:{value:'"item"',computed:!1}},ariaExpanded:{required:!1,tsType:{name:"boolean"},description:""},ariaControls:{required:!1,tsType:{name:"string"},description:""},role:{required:!1,tsType:{name:"literal",value:'"button"'},description:""}}};function pt({icon:t,hasLeadingIcon:n=!0,label:e,isCollapsed:a,isNested:s,styleType:i="item",badge:d}){const l=Cn(s,a),f=i==="menu"?Q:q;function C(){if(!n||!t)return null;const y=o.jsx(dt,{name:t,className:f.icon,size:l});return a&&d&&Ze(d)?o.jsx(lt,{badgeType:Zn(d),size:"xs",content:"empty",children:y}):y}return o.jsxs(o.Fragment,{children:[C(),a?null:o.jsx("span",{children:e})]})}pt.__docgenInfo={description:"",methods:[],displayName:"NavLabel",props:{icon:{required:!1,tsType:{name:"string"},description:""},hasLeadingIcon:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},label:{required:!0,tsType:{name:"string"},description:""},isCollapsed:{required:!1,tsType:{name:"boolean"},description:""},isNested:{required:!1,tsType:{name:"boolean"},description:""},styleType:{required:!1,tsType:{name:"union",raw:'"item" | "menu"',elements:[{name:"literal",value:'"item"'},{name:"literal",value:'"menu"'}]},description:"",defaultValue:{value:'"item"',computed:!1}},badge:{required:!1,tsType:{name:"BadgeProps"},description:""}}};function ve({label:t,isCollapsed:n,children:e}){return n&&t?o.jsx(zn,{label:t,position:"right",alignment:"center",arrow:!1,shouldFocusTrigger:!1,triggerStyles:{outline:"none"},gap:12,children:e}):e}ve.__docgenInfo={description:"",methods:[],displayName:"NavTooltipWrapper",props:{label:{required:!0,tsType:{name:"string"},description:""},isCollapsed:{required:!1,tsType:{name:"boolean"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};function wn(t){return t===!1?-1:0}function Bn({onEnterOrSpace:t,onEscape:n,includeArrowKeys:e=!1,includeEscape:a=!1}={}){const s=g.useCallback(l=>{[Je,Qe].includes(l.key)&&(l.preventDefault(),t==null||t()),l.key===Nt&&a&&(l.preventDefault(),n==null||n())},[t,n,a]),i=[Je,Qe,...a?[Nt]:[],...e?[qn,On]:[]],{onKeyDown:d}=yn({onKeyDown:s},{interactiveKeyCodes:i});return{onKeyDown:d}}const vt=g.forwardRef(({id:t,icon:n,hasLeadingIcon:e=!0,onClick:a,label:s,isCollapsed:i,href:d,externalLink:l,isNested:f,parentMenuOpen:C,appearance:y="brand",active:I,badge:b,onActiveItemChange:_,...D},H)=>{const S=ct(),j=g.useRef(null),P=g.useRef(null),{onKeyDown:B}=Bn({onEnterOrSpace:a});function G(){var w,L;(w=j.current)==null||w.setAttribute("data-focused","true"),(L=P.current)==null||L.setAttribute("data-focused","true")}function ee(){var w,L;(w=j.current)==null||w.removeAttribute("data-focused"),(L=P.current)==null||L.removeAttribute("data-focused")}const te=wn(C),V=o.jsxs(o.Fragment,{children:[o.jsx("div",{className:q.navItemLeft,children:o.jsx(pt,{icon:n,hasLeadingIcon:e,label:s,isCollapsed:i,isNested:f,styleType:"item",badge:b})}),o.jsx("div",{className:q.navItemRight,children:!i&&b&&Ze(b)&&o.jsx(lt,{badgeType:b.badgeType,size:b.size,content:b.content,count:b.count})})]}),ae=i&&l?mn(s):i?s:void 0,X=d?o.jsxs(S,{id:t,"aria-label":ae,className:q.navItemContainer,"data-collapsed":i,"data-appearance":y,"data-nested":f,"data-active":I,href:d,to:d,target:l?"_blank":void 0,rel:l?"noopener noreferrer":void 0,onClick:()=>_==null?void 0:_(t),onBlur:ee,ref:P,children:[V,l&&!i&&o.jsxs("span",{className:q.srOnly,children:[", ",gn]})]}):o.jsx("div",{id:t,className:q.navItemContainer,"data-collapsed":i,"data-appearance":y,"data-nested":f,"data-active":I,onClick:a,ref:w=>{j.current=w,typeof H=="function"?H(w):H&&"current"in H&&(H.current=w)},...D,children:o.jsx(ut,{label:s,tabIndex:te,onKeyDown:B,onFocus:G,onBlur:ee,styleType:"item",children:V})});return o.jsx(ve,{label:s,isCollapsed:i,children:X})});vt.__docgenInfo={description:"",methods:[],displayName:"NavItem",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},onActiveItemChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string | undefined) => void",signature:{arguments:[{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"id"}],return:{name:"void"}}},description:""},hasLeadingIcon:{defaultValue:{value:"true",computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1}},composes:["CoreNavItemProps","Omit"]};const mt=g.forwardRef(({id:t,icon:n,hasLeadingIcon:e=!0,onClick:a,label:s,isCollapsed:i,href:d,externalLink:l,items:f=[],open:C,onOpenChange:y,hasMenuIcon:I=!0,isNested:b,parentMenuOpen:_,appearance:D="brand",contrast:H="high",badge:S,hasDivider:j,active:P,onMenuOpenChange:B,getMenuOpen:G,...ee},te)=>{const V=hn(D,H),[ae,X]=g.useState(!1),w=C??ae,L=C!==void 0,me=g.useRef(Gn()),ge=`nav-menu-content-${t??me.current}`;function ye(){const c=!w,st=t||s;if(a&&a(),st&&B){B(st,c);return}L?y==null||y(c):X(c)}function ne(){if(!w)return;const c=t||s;if(c&&B){B(c,!1);return}L?y==null||y(!1):X(!1)}const{onKeyDown:at}=Bn({onEnterOrSpace:ye,onEscape:ne,includeArrowKeys:!0,includeEscape:!0}),nt=f.length,J=!i&&nt,he=w,fe=wn(_),Ne=J&&I?o.jsx(dt,{name:"arrow-chevron-right",className:Q.menuIcon,"data-open":w}):null,ot=!i&&(Ze(S)||!!Ne),x=o.jsxs(o.Fragment,{children:[o.jsx("div",{className:Q.menuContentLeft,children:o.jsx(pt,{icon:n,hasLeadingIcon:e,label:s,isCollapsed:i,isNested:b,styleType:"menu",badge:S})}),ot&&o.jsxs("div",{className:Q.menuContentRight,children:[S&&Ze(S)&&o.jsx(lt,{badgeType:S.badgeType,size:S.size,content:S.content,count:S.count}),Ne]})]}),p=o.jsxs("li",{id:t,className:Q.navMenuContainer,"data-collapsed":i,"data-appearance":D,"data-nested":b,"data-open":w,"data-active":P,ref:te,...ee,children:[o.jsx(ut,{link:d,externalLink:l,isCollapsed:i,label:s,tabIndex:fe,onClick:ye,onKeyDown:at,styleType:"menu",ariaExpanded:J?w:void 0,ariaControls:J?ge:void 0,role:J?"button":void 0,children:x}),J&&o.jsx("ul",{id:ge,className:Q.nestedMenu,"data-open":w,children:f.map(c=>{var ft;return(ft=c.items)!=null&&ft.length?o.jsx(mt,{id:c.id,label:c.label,icon:c.icon,hasLeadingIcon:c.hasLeadingIcon,isCollapsed:i,href:c.href,externalLink:c.externalLink,onClick:c.onClick,items:c.items||[],open:G?G(c):c.open,onOpenChange:c.onOpenChange,onMenuOpenChange:B,getMenuOpen:G,active:c.active,hasMenuIcon:I,hasDivider:c.hasDivider,isNested:!0,parentMenuOpen:he,appearance:D,contrast:H,badge:c.badge},c.id||c.label):o.jsxs(g.Fragment,{children:[o.jsx("li",{children:o.jsx(vt,{id:c.id,label:c.label,icon:c.icon,hasLeadingIcon:c.hasLeadingIcon,isCollapsed:i,href:c.href,externalLink:c.externalLink,onClick:c.onClick,isNested:!0,parentMenuOpen:he,appearance:D,active:c.active,badge:c.badge})}),c.hasDivider&&o.jsx(pe,{appearance:V})]},c.id||c.label)})})]}),be=o.jsx(ve,{label:s,isCollapsed:i,children:p});return o.jsxs(o.Fragment,{children:[be,j&&o.jsx(pe,{appearance:V})]})});mt.__docgenInfo={description:"",methods:[],displayName:"NavMenu",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},isNested:{required:!1,tsType:{name:"boolean"},description:""},parentMenuOpen:{required:!1,tsType:{name:"boolean"},description:""},onMenuOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(menuId: string, open: boolean) => void",signature:{arguments:[{type:{name:"string"},name:"menuId"},{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""},getMenuOpen:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: NavItemProps) => boolean | undefined",signature:{arguments:[{type:{name:"NavItemProps"},name:"item"}],return:{name:"union",raw:"boolean | undefined",elements:[{name:"boolean"},{name:"undefined"}]}}},description:""},hasLeadingIcon:{defaultValue:{value:"true",computed:!1},required:!1},items:{defaultValue:{value:"[]",computed:!1},required:!1},hasMenuIcon:{defaultValue:{value:"true",computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1},contrast:{defaultValue:{value:'"high"',computed:!1},required:!1}},composes:["CoreNavMenuProps","Omit"]};const vo="_sideNavHeaderContainer_y5fd7_1",mo="_sideNavHeader_y5fd7_1",go="_sideNavHeaderTitleContainer_y5fd7_43",yo="_sideNavHeaderTitle_y5fd7_43",ho="_sideNavHeaderIdentifier_y5fd7_52",fo="_sideNavHeaderVersion_y5fd7_129",No="_sideNavBody_y5fd7_165",bo="_sideNavFooterContainer_y5fd7_189",xo="_sideNavFooter_y5fd7_189",To="_sideNavFooterItems_y5fd7_202",Co="_collapsibleSection_y5fd7_219",wo="_collapseButton_y5fd7_234",R={sideNavHeaderContainer:vo,sideNavHeader:mo,sideNavHeaderTitleContainer:go,sideNavHeaderTitle:yo,sideNavHeaderIdentifier:ho,sideNavHeaderVersion:fo,sideNavBody:No,sideNavFooterContainer:bo,sideNavFooter:xo,sideNavFooterItems:To,collapsibleSection:Co,collapseButton:wo};function An({footerItemsContent:t,collapsible:n,isCollapsed:e,appearance:a,dividerAppearance:s,collapseIcon:i,onCollapse:d,openCollapseText:l,closeCollapseText:f}){const C=e?l:f,y=Cn(!1,e);return o.jsxs("div",{className:R.sideNavFooterContainer,children:[t&&o.jsx("div",{className:R.sideNavFooterItems,children:t}),o.jsx(pe,{appearance:s}),o.jsx("div",{className:R.sideNavFooter,children:n&&o.jsx("div",{className:R.collapsibleSection,children:o.jsx(ve,{label:C,isCollapsed:e,children:o.jsx("button",{type:"button",id:"collapse-button",className:`${q.navItemContainer} ${R.collapseButton}`,"data-collapsed":e,"data-appearance":a,"aria-label":e?C:void 0,onClick:d,children:o.jsx("span",{className:q.navItem,children:o.jsxs("div",{className:q.navItemLeft,children:[o.jsx(dt,{name:i,className:q.icon,size:y}),!e&&o.jsx("span",{children:C})]})})})})})})]})}An.__docgenInfo={description:"",methods:[],displayName:"SideNavDefaultFooter",props:{footerItemsContent:{required:!0,tsType:{name:"ReactNode"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},isCollapsed:{required:!0,tsType:{name:"boolean"},description:""},appearance:{required:!0,tsType:{name:"SideNavAppearance"},description:""},dividerAppearance:{required:!0,tsType:{name:"DividerAppearance"},description:""},collapseIcon:{required:!0,tsType:{name:"string"},description:""},onCollapse:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},openCollapseText:{required:!0,tsType:{name:"string"},description:""},closeCollapseText:{required:!0,tsType:{name:"string"},description:""}}};function gt({isCollapsed:t,appearance:n,dividerAppearance:e,isCompact:a=!1,children:s}){return o.jsxs("div",{className:R.sideNavHeaderContainer,"data-compact":a,"data-collapsed":t,children:[o.jsx("div",{className:R.sideNavHeader,"data-collapsed":t,"data-appearance":n,"data-compact":a,children:s}),o.jsx(pe,{appearance:e})]})}gt.__docgenInfo={description:"",methods:[],displayName:"SideNavHeaderContainer",props:{isCollapsed:{required:!0,tsType:{name:"boolean"},description:""},appearance:{required:!0,tsType:{name:"SideNavAppearance"},description:""},dividerAppearance:{required:!0,tsType:{name:"DividerAppearance"},description:""},isCompact:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};function En({headerConfig:t,isCollapsed:n,shouldShowTitle:e,appearance:a,dividerAppearance:s}){const i=ct(),d=S=>{var j;[Je,Qe].includes(S.key)&&(S.preventDefault(),(j=t.onClick)==null||j.call(t))},{onKeyDown:l}=yn({onKeyDown:d},{interactiveKeyCodes:[Je,Qe]}),f=o.jsxs("div",{className:R.sideNavHeaderTitle,children:[o.jsx("div",{className:R.sideNavHeaderIdentifier,children:t.identifier}),!n&&o.jsx("h1",{children:t.title})]}),C=t.ariaLabel,y=o.jsx(i,{href:t.link??"",className:R.sideNavHeaderTitleContainer,onClick:t.onClick,"aria-label":C,children:f}),I=o.jsx("div",{className:R.sideNavHeaderTitleContainer,tabIndex:0,onClick:t.onClick,onKeyDown:l,role:"button","aria-label":C,children:f}),b=o.jsx("div",{className:R.sideNavHeaderTitleContainer,children:f});function _(){return t.link?y:t.onClick?I:b}const D=g.useMemo(()=>t.tooltip??t.title??"",[t.tooltip,t.title]),H=o.jsx(ve,{label:D,isCollapsed:n,children:_()});return o.jsxs(gt,{isCollapsed:n,isCompact:!!t.isCompact,appearance:a,dividerAppearance:s,children:[H,!t.isCompact&&o.jsx("div",{className:R.sideNavHeaderVersion,"data-hidden":!e,children:o.jsx("span",{children:t.version})})]})}En.__docgenInfo={description:"",methods:[],displayName:"SideNavDefaultHeader",props:{headerConfig:{required:!0,tsType:{name:"SideNavHeaderConfig"},description:""},isCollapsed:{required:!0,tsType:{name:"boolean"},description:""},shouldShowTitle:{required:!0,tsType:{name:"boolean"},description:""},appearance:{required:!0,tsType:{name:"SideNavAppearance"},description:""},dividerAppearance:{required:!0,tsType:{name:"DividerAppearance"},description:""}}};const Bo=300,z=g.forwardRef(({size:t="m",collapsible:n,children:e,header:a,footer:s,headerConfig:i,items:d,footerItems:l,isCollapsed:f,defaultCollapsed:C=!1,onCollapsedChange:y,onActiveItemChange:I,appearance:b="brand",contrast:_="high",activeItem:D,"aria-label":H,openCollapseText:S="Ouvrir le menu",closeCollapseText:j="Réduire le menu"},P)=>{const[B,G]=g.useState(f??C),[ee,te]=g.useState(!0),[V,ae]=g.useState({}),[X,w]=g.useState(D),L=g.useCallback((x,p)=>{ae(be=>({...be,[x]:p}))},[]),me=g.useCallback(x=>{const p=x.id??x.label;return p&&p in V?V[p]:x.open},[V]),ht=g.useCallback(x=>{w(x),I==null||I(x)},[I]);g.useEffect(()=>{w(D)},[D]),g.useEffect(()=>{ae({})},[d]),g.useEffect(()=>{f!==void 0&&G(f)},[f]),g.useEffect(()=>{if(B)te(!1);else{const x=setTimeout(()=>{te(!0)},Bo);return()=>clearTimeout(x)}},[B]);const ge=()=>{const x=!B;f===void 0&&G(x),y==null||y(x)},ye=B?"arrow-double-right":"arrow-double-left",ne=hn(b,_),at=$n(a,i),nt=Xn(s,l,n),J=Jn(a,i),he=Qn(s,l,n);g.useEffect(()=>{const x=Yn({hasCustomHeader:!!a,hasHeaderConfig:!!i,hasCustomFooter:!!s,hasFooterItems:!!(l!=null&&l.length),collapsible:n});x&&console.warn(x)},[a,i,s,l,n]);function fe(x){return x!=null&&x.length?o.jsx("ul",{children:x.map(p=>{var c;return((c=p.items)==null?void 0:c.length)?o.jsx(mt,{id:p.id,badge:p.badge,label:p.label,icon:p.icon,hasLeadingIcon:p.hasLeadingIcon,isCollapsed:B,href:p.href,externalLink:p.externalLink,onClick:p.onClick,items:p.items||[],open:me(p),onMenuOpenChange:L,getMenuOpen:me,active:p.active,appearance:b,contrast:_,hasDivider:p.hasDivider},p.id):o.jsxs(g.Fragment,{children:[o.jsx("li",{children:o.jsx(vt,{id:p.id,badge:p.badge,label:p.label,icon:p.icon,hasLeadingIcon:p.hasLeadingIcon,isCollapsed:B,href:p.href,externalLink:p.externalLink,onClick:p.onClick,appearance:b,active:p.active??(p.id===X&&!!X),onActiveItemChange:ht})}),p.hasDivider&&o.jsx(pe,{appearance:ne})]},p.id)})}):null}function Ne(){return J?at&&i?o.jsx(En,{headerConfig:i,isCollapsed:B,shouldShowTitle:ee,appearance:b,dividerAppearance:ne}):o.jsx(gt,{isCollapsed:B,appearance:b,dividerAppearance:ne,children:a}):null}function ot(){return he?nt?o.jsx(An,{footerItemsContent:fe(l),collapsible:n,isCollapsed:B,appearance:b,dividerAppearance:ne,collapseIcon:ye,onCollapse:ge,openCollapseText:S,closeCollapseText:j}):s??null:null}return o.jsx(Pn,{ref:P,size:t,isCollapsed:B,appearance:b,contrast:_,"aria-label":H,header:Ne(),body:o.jsx("div",{className:R.sideNavBody,children:fe(d)}),footer:ot(),children:e})});z.__docgenInfo={description:"",methods:[],displayName:"SideNav",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},header:{required:!1,tsType:{name:"ReactNode"},description:""},footer:{required:!1,tsType:{name:"ReactNode"},description:""},defaultCollapsed:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onCollapsedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(collapsed: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"collapsed"}],return:{name:"void"}}},description:""},onActiveItemChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string | undefined) => void",signature:{arguments:[{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"id"}],return:{name:"void"}}},description:""},size:{defaultValue:{value:'"m"',computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1},contrast:{defaultValue:{value:'"high"',computed:!1},required:!1},openCollapseText:{defaultValue:{value:'"Ouvrir le menu"',computed:!1},required:!1},closeCollapseText:{defaultValue:{value:'"Réduire le menu"',computed:!1},required:!1}},composes:["Partial","Omit"]};function Sn(t,n){return t.some(e=>{var a;return e.id===n?!0:(a=e.items)!=null&&a.length?Sn(e.items,n):!1})}function Ao(t,n){if(!t.id||!n)return t.onClick;const e=()=>{n(t.id)};return t.onClick?()=>{e(),t.onClick()}:e}function In(t,n,e){return t.map(a=>{var y;const s=(y=a.items)!=null&&y.length?In(a.items,n,e):void 0,i=!!(s!=null&&s.length),d=!i&&a.id===n,l=i&&a.id===n,f=a,C=i&&(a.id===n||Sn(a.items,n));return{...a,active:d||l,open:C?!0:f.open,items:s,onClick:Ao(a,e)}})}function et(){return function(n,e){const[a,s]=g.useState(e.args.isCollapsed??!0);return o.jsx("div",{children:o.jsx(n,{args:{...e.args,isCollapsed:a,onCollapsedChange:s}})})}}function Eo(t){return function(e,a){const[s,i]=g.useState(a.args.activeItem),d=t.map(l=>({...l,onClick:()=>i(l.id),link:void 0}));return o.jsx("div",{children:o.jsx(e,{args:{...a.args,items:d,activeItem:s}})})}}function Hn(t,n){return function(a,s){const[i,d]=g.useState(n),l=g.useMemo(()=>In(t,i,d),[i,t]);return o.jsx(a,{args:{...s.args,items:l}})}}const{within:rt}=__STORYBOOK_MODULE_TEST__;function kn(t){if(!t)return null;const n=Array.from(t.children);for(const i of n)if(i.tagName==="A"||i.tagName==="SPAN"&&i.hasAttribute("tabindex"))return i;const e=t.querySelector("a");return e||Array.from(t.querySelectorAll("span")).find(i=>i.hasAttribute("tabindex"))}function m(t,n,e){const a=e?t.querySelector(e):t;if(!a)return null;const s=rt(e?a:t),i=s.queryByRole("link",{name:n});if(i)return i;const d=s.queryByText(n);if(d){const l=d.closest("li");return kn(l)}return null}function ue(t,n){const e=t.querySelector('[class*="sideNavBody"]');if(!e)return null;const s=Array.from(e.querySelectorAll("li"))[n];return kn(s)}function oe(t,n){return m(t,n,'[class*="sideNavFooterItems"]')}function Z(t,n="MA"){var i;return(i=rt(t).getByText(n).parentElement)==null?void 0:i.parentElement}function So(t,n){return t.querySelector(`#${n}`)}function ie(t){return t.querySelector("#collapse-button")}const{expect:$,waitFor:_n}=__STORYBOOK_MODULE_TEST__;function Io(t){return t.dataset.active==="true"}function k(t){$(t).not.toBeNull(),$(t).toHaveFocus()}function M(t,n){const e=m(t,n);e&&$(e).not.toHaveFocus()}function F(t,n){const e=m(t,n);e&&$(e).toHaveAttribute("tabindex","-1")}async function U(t,n){await _n(()=>{const e=m(t,n);$(e).not.toBeNull(),$(e).toHaveAttribute("tabindex","0")})}async function Dn(t,n,e){await _n(()=>{const a=t.getByRole("navigation"),s=So(a,n);if(!s){$(e).toBe(!1);return}$(Io(s)).toBe(e)})}function K(t,n){return Dn(t,n,!0)}function h(t,n){return Dn(t,n,!1)}const{within:Ho}=__STORYBOOK_MODULE_TEST__;function E(t){const n=Ho(t),e=n.getByRole("navigation");return{canvas:n,sideNav:e}}function se(t=200){return new Promise(n=>setTimeout(n,t))}const{expect:r,userEvent:u,within:W}=__STORYBOOK_MODULE_TEST__,$o={title:"Composants/SideNav/SideNav",id:"SideNav",component:z,tags:["autodocs"],decorators:[t=>o.jsx("div",{style:{height:"600px",width:"100%",display:"flex"},children:o.jsx(t,{})})],argTypes:{collapsible:{control:"boolean"},size:{control:"select",options:["s","m","l"]},appearance:{control:"select",options:["neutral","brand"]},contrast:{control:"select",options:["low","high"]},isCollapsed:{control:"boolean"},activeItem:{control:"text"}},render:t=>o.jsx(z,{size:t.size,collapsible:t.collapsible,headerConfig:t.headerConfig,appearance:t.appearance,contrast:t.contrast,items:t.items,footerItems:t.footerItems,isCollapsed:t.isCollapsed,activeItem:t.activeItem,onCollapsedChange:t.onCollapsedChange,openCollapseText:t.openCollapseText,closeCollapseText:t.closeCollapseText,children:re})},re=o.jsxs("div",{style:{padding:"2rem"},children:[o.jsx("h1",{style:{margin:"0 0 1rem 0"},children:"Dashboard"}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"Welcome to the dashboard. Use the navigation on the left to explore different sections."}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit."}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."})]}),A={hasLeadingIcon:!0},Y={size:"m",content:"number"},N=[{...A,id:"home",label:"Home",icon:"home"},{...A,id:"dashboard",label:"Dashboard",icon:"dashboard"},{...A,id:"analytics",label:"Analytics",icon:"analytics"},{...A,id:"settings",label:"Settings",icon:"settings"},{...A,id:"profile",label:"Profile",icon:"user",link:"/profile"}],ko=[{...A,id:"home",label:"Home",icon:"home",href:"/"},{...A,id:"dashboard",label:"Dashboard",icon:"dashboard",href:"/dashboard"},{...A,id:"analytics",label:"Analytics",icon:"analytics",href:"/analytics"},{...A,id:"settings",label:"Settings",icon:"settings",href:"/settings"},{...A,id:"profile",label:"Profile",icon:"user",href:"/profile"}],_o=[{...A,id:"home",label:"Home",icon:"home",href:"/"},{...A,id:"dashboard",label:"Dashboard",icon:"dashboard",href:"/dashboard"},{...A,id:"docs",label:"Angular docs",icon:"link",href:"https://angular.dev",externalLink:!0}],O=N,Rn=[N[0],{...N[1],items:[{id:"overview",label:"Overview"},{id:"reports",label:"Reports"},{id:"analytics-nested",label:"Analytics",icon:"analytics"}]},{...N[3],items:[{id:"general",label:"General"},{id:"privacy",label:"Privacy"},{id:"advanced",label:"Advanced",icon:"settings",items:[{id:"security",label:"Security"},{id:"api-keys",label:"API Keys"}]}]},N[4]],Do=[N[0],{...N[3],open:!0,items:[{id:"general",label:"General"},{id:"privacy",label:"Privacy"},{id:"advanced",label:"Advanced",icon:"settings",open:!0,items:[{id:"security",label:"Security",active:!0},{id:"api-keys",label:"API Keys"}]}]},N[4]],Ro=[N[0],{...N[1],open:!0,items:[{id:"overview",label:"Overview",active:!0},{id:"reports",label:"Reports"},{id:"analytics-nested",label:"Analytics",icon:"analytics"}]},{...N[3],items:[{id:"general",label:"General"},{id:"privacy",label:"Privacy"},{id:"advanced",label:"Advanced",icon:"settings",items:[{id:"security",label:"Security"},{id:"api-keys",label:"API Keys"}]}]},N[4]],tt=[N[0],{...N[1],items:[{label:"Overview"},{label:"Reports"},{label:"Analytics",icon:"analytics"}]},{...N[3],items:[{label:"General"},{label:"Privacy"},{label:"Advanced",icon:"settings",items:[{label:"Security"},{label:"API Keys"}]}]},N[4]],jo=[{...N[0],badge:{...Y,badgeType:"indicator",count:5}},{...N[1],badge:{...Y,badgeType:"indicator",count:3},items:[{label:"Overview",badge:{...Y,badgeType:"brand",count:2}},{label:"Reports"},{label:"Analytics",icon:"analytics",badge:{...Y,badgeType:"indicator",count:12}}]},{...N[3],items:[{label:"General"},{label:"Privacy",badge:{...Y,badgeType:"brand",count:1}},{label:"Advanced",icon:"settings",badge:{...Y,badgeType:"indicator",count:7},items:[{label:"Security",badge:{...Y,badgeType:"indicator",count:99}},{label:"API Keys"}]}]},{...N[4],badge:{...Y,badgeType:"brand",count:8}}],yt=[{...A,id:"footer-settings",label:"Settings",icon:"settings",onClick:()=>{console.log("Footer Settings clicked")}},{...A,id:"footer-help",label:"Help & Support",icon:"help",href:"/help"},{...A,id:"footer-account",label:"Account",icon:"user",items:[{id:"footer-profile",label:"Profile",href:"/profile",icon:"user"},{id:"footer-preferences",label:"Preferences",icon:"preferences"},{id:"footer-logout",label:"Logout",onClick:()=>console.log("Logout clicked"),icon:"logout"}]}],T={identifier:"MA",title:"My Application",version:"V1.2.3",icon:"home",link:"/"},Mo="My Application With An Extremely Long Name That Should Not Expand The Side Navigation Panel",Fo={...T},qo={...T,onClick:()=>{console.log("Header clicked")}},v={tags:["skip-ci"],args:{headerConfig:{title:"My Header",icon:"home",identifier:"MA",link:"/my-application"},items:O}},le={tags:["skip-ci"],args:{...v.args,collapsible:!0}},xe={tags:["skip-ci","!autodocs"],args:{...le.args,openCollapseText:"Ouvrir la navigation",closeCollapseText:"Fermer la navigation"},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify the custom expanded label",async()=>{const a=ie(e);r(a).toHaveTextContent("Fermer la navigation"),r(W(e).getByRole("button",{name:"Fermer la navigation"})).toBe(a)}),await n("Verify the custom collapsed label",async()=>{await u.click(ie(e));const a=ie(e);r(a).toHaveAttribute("aria-label","Ouvrir la navigation"),r(W(e).getByRole("button",{name:"Ouvrir la navigation"})).toBe(a)})}},Te={args:{...v.args,collapsible:!0,items:_o},parameters:{docs:{description:{story:"Manual accessibility check (NVDA / VoiceOver): focus **Angular docs** in the side navigation. The link should announce its name followed by « ouvre dans un nouvel onglet » and open in a new tab."}}},render:t=>o.jsx(bn,{children:o.jsx(Tn,{linkComponent:xn,children:o.jsx(z,{...t,children:re})})})},Ce={args:{...v.args,items:ko},render:t=>{const n=()=>{const e=Wn();return g.useEffect(()=>{e("/")},[]),o.jsx(z,{...t,activeItem:"home",onActiveItemChange:a=>console.log("Active item changed to:",a),children:o.jsx("div",{style:{padding:"2rem"},children:o.jsxs(Vn,{children:[o.jsx(ce,{path:"/",element:o.jsxs("div",{children:[o.jsx("h1",{style:{margin:"0 0 1rem 0"},children:"Home"}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"Welcome to the home. Use the navigation on the left to explore different sections."})]})}),o.jsx(ce,{path:"/dashboard",element:o.jsxs("div",{children:[o.jsx("h1",{style:{margin:"0 0 1rem 0"},children:"Dashboard"}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"This is the dashboard page. Here you can find an overview of your application's performance and"})]})}),o.jsx(ce,{path:"/analytics",element:o.jsxs("div",{children:[o.jsx("h1",{style:{margin:"0 0 1rem 0"},children:"Analytics"}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"This is the analytics page. Here you can find detailed insights and data visualizations about your"})]})}),o.jsx(ce,{path:"/settings",element:o.jsxs("div",{children:[o.jsx("h1",{style:{margin:"0 0 1rem 0"},children:"Settings"}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"This is the settings page. Here you can configure your application's preferences and options."})]})}),o.jsx(ce,{path:"/profile",element:o.jsxs("div",{children:[o.jsx("h1",{style:{margin:"0 0 1rem 0"},children:"Profile"}),o.jsx("p",{style:{lineHeight:"1.6",color:"#555",marginBottom:"1rem"},children:"This is the profile page. Here you can view and edit your personal information."})]})})]})})})};return o.jsx(bn,{children:o.jsx(Tn,{linkComponent:xn,children:o.jsx(n,{})})})}},we={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T}},Be={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:{...T,isCompact:!0}}},Ae={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:{...T,title:Mo},size:"m"},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Side nav keeps the fixed M panel width with a long application title",async()=>{r(e.offsetWidth).toBe(fn.m)}),await n("Title is truncated with an ellipsis within the header area",async()=>{const a=e.querySelector("h1");r(a).not.toBeNull(),r(getComputedStyle(a).textOverflow).toBe("ellipsis"),r(a.scrollWidth).toBeGreaterThan(a.clientWidth)})}},xt="Supervision des processus et des opérations en temps réel",Ee={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T,items:[{...A,id:"supervision",label:xt,icon:"dashboard"},...O.slice(1)],size:"m"},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Side nav keeps the fixed M panel width with a long item label",async()=>{r(e.offsetWidth).toBe(fn.m)}),await n("Nav item label is truncated with an ellipsis",async()=>{const a=m(e,xt);r(a).not.toBeNull();const s=a==null?void 0:a.querySelector('[class*="navItemLeft"] span:last-child');r(s).not.toBeNull(),r(getComputedStyle(s).textOverflow).toBe("ellipsis"),r(s.scrollWidth).toBeGreaterThan(s.clientWidth)})}},Se={args:{...v.args,headerConfig:T,items:tt,collapsible:!0}},Ie={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T,items:tt,collapsible:!0},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Navigate through navigation when all menus are closed",async()=>{F(e,"Overview"),F(e,"Reports"),F(e,"Analytics"),F(e,"General"),F(e,"Privacy"),F(e,"Advanced");const a=m(e,"Home");a==null||a.focus(),k(a),await u.tab();const s=m(e,"Dashboard");k(s),r(s).toHaveAttribute("role","button"),r(s).toHaveAttribute("aria-expanded","false"),r(s==null?void 0:s.getAttribute("aria-controls")).toBeTruthy(),M(e,"Overview"),M(e,"Reports"),M(e,"Analytics"),await u.tab();const i=m(e,"Settings");k(i),r(i).toHaveAttribute("role","button"),r(i).toHaveAttribute("aria-expanded","false"),M(e,"General"),M(e,"Privacy"),M(e,"Advanced"),await u.tab();const d=m(e,"Profile");k(d)}),await n("Open Dashboard menu and verify nested items are accessible",async()=>{const a=m(e,"Dashboard");await u.click(a),r(a).toHaveAttribute("aria-expanded","true"),r(document.getElementById(a.getAttribute("aria-controls"))).not.toBeNull(),U(e,"Overview"),U(e,"Reports"),U(e,"Analytics"),await u.tab();const s=m(e,"Overview");k(s),await u.tab();const i=m(e,"Reports");k(i),await u.tab();const d=m(e,"Analytics");k(d)}),await n("Close Dashboard menu and verify nested items are skipped again",async()=>{const a=m(e,"Dashboard");await u.click(a),r(a).toHaveAttribute("aria-expanded","false"),F(e,"Overview"),F(e,"Reports"),F(e,"Analytics"),await u.tab();const s=m(e,"Settings");k(s),M(e,"Overview"),M(e,"Reports"),M(e,"Analytics")}),await n("Open Settings menu and verify nested items are accessible",async()=>{const a=m(e,"Settings");await u.click(a),await U(e,"General"),await U(e,"Privacy"),await U(e,"Advanced"),F(e,"Security"),F(e,"API Keys"),await u.tab();const s=m(e,"General");k(s),await u.tab();const i=m(e,"Privacy");k(i),await u.tab();const d=m(e,"Advanced");k(d),M(e,"Security"),M(e,"API Keys")}),await n("Open Advanced menu and verify deeply nested items are accessible",async()=>{const a=m(e,"Advanced");await u.click(a),U(e,"Security"),U(e,"API Keys"),await u.tab();const s=m(e,"Security");k(s),await u.tab();const i=m(e,"API Keys");k(i)}),await n("Close Advanced menu and verify deeply nested items are skipped",async()=>{const a=m(e,"Advanced");await u.click(a),F(e,"Security"),F(e,"API Keys"),await u.tab();const s=m(e,"Profile");k(s),M(e,"Security"),M(e,"API Keys")})}},He={tags:["!autodocs"],args:{...v.args,headerConfig:T,collapsible:!0},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify collapse control is a native button with a single accessible name",async()=>{const a=ie(e);r(a).not.toBeNull(),r(a==null?void 0:a.tagName).toBe("BUTTON"),r(a).toHaveAttribute("type","button"),r(a).toHaveTextContent("Réduire le menu"),r(a).not.toHaveAttribute("aria-label"),r(W(e).getByRole("button",{name:"Réduire le menu"})).toBe(a)}),await n("Verify collapse button can be focused and activated with keyboard",async()=>{const a=ie(e);a==null||a.focus(),k(a),await u.keyboard(Nn);const s=ie(e);r(s).toHaveAttribute("aria-label","Ouvrir le menu"),r(s).not.toHaveTextContent("Réduire le menu"),r(W(e).getByRole("button",{name:"Ouvrir le menu"})).toBe(s)})}},ke={tags:["!autodocs"],args:{...v.args,headerConfig:{...T,link:null},collapsible:!0},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify header is not clickable when no link or onClick is provided",async()=>{const a=Z(e);r(a).not.toBeNull(),r(a==null?void 0:a.tagName).toBe("DIV"),r(a).not.toHaveAttribute("href"),r(a).not.toHaveAttribute("role","button"),r(a).not.toHaveAttribute("tabindex")})}},_e={tags:["!autodocs"],args:{...v.args,headerConfig:Fo,collapsible:!0},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify header is a link when link prop is provided",async()=>{const a=Z(e);r(a).not.toBeNull(),r(a==null?void 0:a.tagName).toBe("A"),r(a).toHaveAttribute("href","/"),r(a).toHaveStyle({cursor:"pointer"})}),await n("Verify header is keyboard navigable",async()=>{const a=Z(e);a==null||a.focus(),r(a).toHaveFocus()})}},De={tags:["!autodocs"],args:{...v.args,headerConfig:{...qo,link:null},collapsible:!0},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify header is clickable button when onClick is provided",async()=>{const a=Z(e);r(a).not.toBeNull(),r(a==null?void 0:a.tagName).toBe("DIV"),await u.click(a),r(a).toHaveStyle({cursor:"pointer"})}),await n("Verify header is keyboard navigable and responds to Enter/Space",async()=>{const a=Z(e);a==null||a.focus(),r(a).toHaveFocus(),await u.keyboard(Nn),await u.keyboard(Ln)})}},Re={tags:["!autodocs"],args:{...v.args,headerConfig:T,items:O,collapsible:!0,isCollapsed:!0},decorators:[et()],play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify header tooltip falls back to title when collapsed",async()=>{const a=Z(e);r(a).not.toBeNull(),a==null||a.focus(),await se();const s=W(document.body).queryByRole("tooltip",{name:"My Application"});r(s).not.toBeNull(),r(s).toHaveTextContent("My Application")}),await n("Verify tooltips appear when tabbing to navigation items",async()=>{const a=ue(e,0);r(a).not.toBeNull(),a==null||a.focus(),await se();const s=W(document.body).queryByRole("tooltip",{name:"Home"});r(s).not.toBeNull(),r(s).toHaveTextContent("Home")}),await n("Verify tooltips appear when tabbing to next navigation item",async()=>{await u.tab(),await se();const a=W(document.body).queryByRole("tooltip",{name:"Dashboard"});r(a).not.toBeNull(),r(a).toHaveTextContent("Dashboard")}),await n("Verify tooltips appear for items with links when tabbing",async()=>{await u.tab(),await u.tab(),await u.tab(),await se();const a=W(document.body).queryByRole("tooltip",{name:"Profile"});r(a).not.toBeNull(),r(a).toHaveTextContent("Profile")})}},je={tags:["!autodocs"],args:{...v.args,headerConfig:{...T,tooltip:"Custom header tooltip"},collapsible:!0,isCollapsed:!0},decorators:[et()],play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify header tooltip uses custom tooltip value when collapsed",async()=>{const a=Z(e);r(a).not.toBeNull(),a==null||a.focus(),await se();const s=W(document.body).queryByRole("tooltip",{name:"Custom header tooltip"});r(s).not.toBeNull(),r(s).toHaveTextContent("Custom header tooltip")})}},Me={tags:["!autodocs"],args:{...v.args,headerConfig:T,items:tt,collapsible:!0,isCollapsed:!0},decorators:[et()],play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify tooltips appear when tabbing to menu items",async()=>{Kn();const a=ue(e,1);r(a).not.toBeNull(),await u.tab(),await u.tab(),await u.tab(),await se();const s=W(document.body).queryByRole("tooltip",{name:"Dashboard"});r(s).not.toBeNull(),r(s).toHaveTextContent("Dashboard")})}},Fe={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T,items:Ro,collapsible:!0},play:async({canvasElement:t,step:n})=>{const{canvas:e}=E(t);await n("Verify Overview nested item is active",async()=>{K(e,"overview"),h(e,"reports")})}},qe={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T,items:Do,collapsible:!0},play:async({canvasElement:t,step:n})=>{const{canvas:e}=E(t);await n("Verify only the nested leaf is active, not parent NavMenus",async()=>{K(e,"security"),h(e,"advanced"),h(e,"settings"),h(e,"api-keys")})}},Oe={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T,collapsible:!0},decorators:[Hn(Rn,"security")],play:async({canvasElement:t,step:n})=>{const{canvas:e}=E(t);await n("Verify only Security is active, not parent NavMenus",async()=>{K(e,"security"),h(e,"advanced"),h(e,"settings"),h(e,"api-keys")}),await n("Click API Keys and verify only API Keys is active",async()=>{const a=e.getByRole("navigation"),s=m(a,"API Keys");r(s).not.toBeNull(),await u.click(s),h(e,"security"),K(e,"api-keys"),h(e,"advanced"),h(e,"settings")})}},Pe={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T,collapsible:!0},decorators:[Hn(Rn,"overview")],play:async({canvasElement:t,step:n})=>{const{canvas:e}=E(t);await n("Verify Overview leaf is active initially",async()=>{K(e,"overview"),h(e,"reports"),h(e,"advanced")}),await n("Click Reports and verify only Reports is active",async()=>{const a=e.getByRole("navigation"),s=m(a,"Reports");r(s).not.toBeNull(),await u.click(s),h(e,"overview"),K(e,"reports"),h(e,"advanced")}),await n("Click Advanced NavMenu and verify only Advanced is active",async()=>{const a=e.getByRole("navigation"),s=m(a,"Settings");r(s).not.toBeNull(),await u.click(s);const i=m(a,"Advanced");r(i).not.toBeNull(),await u.click(i),h(e,"overview"),h(e,"reports"),h(e,"security"),h(e,"api-keys"),K(e,"advanced")})}},Le={tags:["!autodocs"],args:{...v.args,headerConfig:T,items:O,activeItem:"home",collapsible:!0},decorators:[Eo(O)],play:async({canvasElement:t,step:n})=>{const{canvas:e}=E(t);await n("Verify Home has active class initially",async()=>{K(e,"home"),h(e,"dashboard"),h(e,"analytics"),h(e,"settings"),h(e,"profile")}),await n("Change active item to Dashboard and verify active class",async()=>{const a=e.getByRole("navigation"),s=m(a,"Dashboard");r(s).not.toBeNull(),await u.click(s),h(e,"home"),K(e,"dashboard"),h(e,"analytics"),h(e,"settings"),h(e,"profile")})}},We={args:{...v.args,headerConfig:T,items:O,footerItems:yt,collapsible:!0}},Ve={tags:["!autodocs"],args:{...v.args,headerConfig:T,items:O,footerItems:yt,collapsible:!1}},Ke={tags:["!autodocs"],args:{...v.args,headerConfig:T,items:tt,footerItems:yt,collapsible:!0},play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Verify footer items are rendered",async()=>{const a=oe(e,"Settings");r(a).not.toBeNull();const s=oe(e,"Help & Support");r(s).not.toBeNull();const i=oe(e,"Account");r(i).not.toBeNull()}),await n("Open Account menu in footer and verify nested items",async()=>{const a=oe(e,"Account");await u.click(a);const s=oe(e,"Preferences");r(s).not.toBeNull();const i=oe(e,"Logout");r(i).not.toBeNull()})}},de={tags:["skip-ci","!autodocs"],args:{...v.args,headerConfig:T,items:jo,collapsible:!0}},ze={tags:["!autodocs"],args:{...de.args,isCollapsed:!0},decorators:[et()],play:async({canvasElement:t,step:n})=>{const{sideNav:e}=E(t);await n("Collapsed nav items show xs indicator dot on icon",async()=>{var i;const a=ue(e,0);r(a).not.toBeNull();const s=a==null?void 0:a.querySelector('[data-size="xs"]');r(s).not.toBeNull(),r(s).toHaveAttribute("data-badge-type","indicator"),r((i=s==null?void 0:s.textContent)==null?void 0:i.trim()).toBe("")}),await n("Collapsed nav items do not show numeric badge in right column",async()=>{const a=ue(e,0);r(a==null?void 0:a.querySelector('[data-simple-badge="true"]')).toBeNull()}),await n("Collapsed menu items show xs indicator dot on icon",async()=>{var i;const a=ue(e,1);r(a).not.toBeNull();const s=a==null?void 0:a.querySelector('[data-size="xs"]');r(s).not.toBeNull(),r(s).toHaveAttribute("data-badge-type","indicator"),r((i=s==null?void 0:s.textContent)==null?void 0:i.trim()).toBe("")})}},Oo=[N[0],{...N[1],items:[{label:"Overview"},{label:"Reports",hasDivider:!0},{label:"Analytics",icon:"analytics"}]},{...N[2],hasDivider:!0},{...A,id:"reports",label:"Reports",icon:"info"},{...N[3],hasDivider:!0,items:[{label:"General"},{label:"Privacy",hasDivider:!0},{label:"Notifications",icon:"notifications"},{label:"Advanced",icon:"settings",hasDivider:!0,items:[{label:"Security"},{label:"API Keys",icon:"api-keys",hasDivider:!0},{label:"Integrations",icon:"integrations"}]}]},N[4]],Ge={tags:["!autodocs"],args:{...v.args,headerConfig:T,items:Oo,collapsible:!0}},jn=o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",padding:"0 1rem",color:"white",fontWeight:600},children:[o.jsx("span",{style:{fontSize:"1.25rem"},children:"⬡"}),o.jsx("span",{children:"My App"})]}),Mn=o.jsx("div",{style:{padding:"1rem",color:"white",fontSize:"0.875rem"},children:"Custom footer content"}),Ue={args:{items:O,appearance:"brand"},render:t=>o.jsx(z,{...t,header:jn,children:re})},Ye={args:{items:O,appearance:"brand"},render:t=>o.jsx(z,{...t,footer:Mn,children:re})},$e={args:{items:O,appearance:"brand"},render:t=>o.jsx(z,{...t,header:jn,footer:Mn,children:re})},Xe={args:{items:O,appearance:"brand",collapsible:!1},render:t=>o.jsx(z,{...t,children:re})};var Tt,Ct,wt;v.parameters={...v.parameters,docs:{...(Tt=v.parameters)==null?void 0:Tt.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    headerConfig: {
      title: "My Header",
      icon: "home",
      identifier: "MA",
      link: "/my-application"
    },
    items: navigationItems
  }
}`,...(wt=(Ct=v.parameters)==null?void 0:Ct.docs)==null?void 0:wt.source}}};var Bt,At,Et;le.parameters={...le.parameters,docs:{...(Bt=le.parameters)==null?void 0:Bt.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    ...Default.args,
    collapsible: true
  }
}`,...(Et=(At=le.parameters)==null?void 0:At.docs)==null?void 0:Et.source}}};var St,It,Ht;xe.parameters={...xe.parameters,docs:{...(St=xe.parameters)==null?void 0:St.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Collapsible.args,
    openCollapseText: "Ouvrir la navigation",
    closeCollapseText: "Fermer la navigation"
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify the custom expanded label", async () => {
      const collapseButton = getCollapseButton(sideNav);
      expect(collapseButton).toHaveTextContent("Fermer la navigation");
      expect(within(sideNav).getByRole("button", {
        name: "Fermer la navigation"
      })).toBe(collapseButton);
    });
    await step("Verify the custom collapsed label", async () => {
      await userEvent.click(getCollapseButton(sideNav)!);
      const collapseButton = getCollapseButton(sideNav);
      expect(collapseButton).toHaveAttribute("aria-label", "Ouvrir la navigation");
      expect(within(sideNav).getByRole("button", {
        name: "Ouvrir la navigation"
      })).toBe(collapseButton);
    });
  }
}`,...(Ht=(It=xe.parameters)==null?void 0:It.docs)==null?void 0:Ht.source}}};var kt,_t,Dt;Te.parameters={...Te.parameters,docs:{...(kt=Te.parameters)==null?void 0:kt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    collapsible: true,
    items: sideNavItemsWithExternalLink
  },
  parameters: {
    docs: {
      description: {
        story: "Manual accessibility check (NVDA / VoiceOver): focus **Angular docs** in the side navigation. The link should announce its name followed by « ouvre dans un nouvel onglet » and open in a new tab."
      }
    }
  },
  render: args => <BrowserRouter>
      <NavigationProvider linkComponent={NavLink}>
        <SideNav {...args}>{PageContent}</SideNav>
      </NavigationProvider>
    </BrowserRouter>
}`,...(Dt=(_t=Te.parameters)==null?void 0:_t.docs)==null?void 0:Dt.source}}};var Rt,jt,Mt;Ce.parameters={...Ce.parameters,docs:{...(Rt=Ce.parameters)==null?void 0:Rt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    items: baseNavItemsRouting
  },
  render: args => {
    const StoryComponent = () => {
      const navigate = useNavigate();
      useEffect(() => {
        navigate("/");
      }, []);
      return <SideNav {...args} activeItem="home" onActiveItemChange={id => console.log("Active item changed to:", id)}>
          <div style={{
          padding: "2rem"
        }}>
            <Routes>
              <Route path="/" element={<div>
                    <h1 style={{
                margin: "0 0 1rem 0"
              }}>Home</h1>
                    <p style={{
                lineHeight: "1.6",
                color: "#555",
                marginBottom: "1rem"
              }}>
                      Welcome to the home. Use the navigation on the left to explore different sections.
                    </p>
                  </div>} />
              <Route path="/dashboard" element={<div>
                    <h1 style={{
                margin: "0 0 1rem 0"
              }}>Dashboard</h1>
                    <p style={{
                lineHeight: "1.6",
                color: "#555",
                marginBottom: "1rem"
              }}>
                      This is the dashboard page. Here you can find an overview of your application's performance and
                    </p>
                  </div>} />
              <Route path="/analytics" element={<div>
                    <h1 style={{
                margin: "0 0 1rem 0"
              }}>Analytics</h1>
                    <p style={{
                lineHeight: "1.6",
                color: "#555",
                marginBottom: "1rem"
              }}>
                      This is the analytics page. Here you can find detailed insights and data visualizations about your
                    </p>
                  </div>} />
              <Route path="/settings" element={<div>
                    <h1 style={{
                margin: "0 0 1rem 0"
              }}>Settings</h1>
                    <p style={{
                lineHeight: "1.6",
                color: "#555",
                marginBottom: "1rem"
              }}>
                      This is the settings page. Here you can configure your application's preferences and options.
                    </p>
                  </div>} />
              <Route path="/profile" element={<div>
                    <h1 style={{
                margin: "0 0 1rem 0"
              }}>Profile</h1>
                    <p style={{
                lineHeight: "1.6",
                color: "#555",
                marginBottom: "1rem"
              }}>
                      This is the profile page. Here you can view and edit your personal information.
                    </p>
                  </div>} />
            </Routes>
          </div>
        </SideNav>;
    };
    return <BrowserRouter>
        <NavigationProvider linkComponent={NavLink}>
          <StoryComponent />
        </NavigationProvider>
      </BrowserRouter>;
  }
}`,...(Mt=(jt=Ce.parameters)==null?void 0:jt.docs)==null?void 0:Mt.source}}};var Ft,qt,Ot;we.parameters={...we.parameters,docs:{...(Ft=we.parameters)==null?void 0:Ft.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig
  }
}`,...(Ot=(qt=we.parameters)==null?void 0:qt.docs)==null?void 0:Ot.source}}};var Pt,Lt,Wt;Be.parameters={...Be.parameters,docs:{...(Pt=Be.parameters)==null?void 0:Pt.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...defaultHeaderConfig,
      isCompact: true
    }
  }
}`,...(Wt=(Lt=Be.parameters)==null?void 0:Lt.docs)==null?void 0:Wt.source}}};var Vt,Kt,zt;Ae.parameters={...Ae.parameters,docs:{...(Vt=Ae.parameters)==null?void 0:Vt.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...defaultHeaderConfig,
      title: longApplicationTitle
    },
    size: "m"
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Side nav keeps the fixed M panel width with a long application title", async () => {
      expect(sideNav.offsetWidth).toBe(sideNavPanelSize.m);
    });
    await step("Title is truncated with an ellipsis within the header area", async () => {
      const title = sideNav.querySelector("h1") as HTMLElement;
      expect(title).not.toBeNull();
      expect(getComputedStyle(title).textOverflow).toBe("ellipsis");
      expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
    });
  }
}`,...(zt=(Kt=Ae.parameters)==null?void 0:Kt.docs)==null?void 0:zt.source}}};var Gt,Ut,Yt;Ee.parameters={...Ee.parameters,docs:{...(Gt=Ee.parameters)==null?void 0:Gt.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: [{
      ...baseNavItem,
      id: "supervision",
      label: longNavItemLabel,
      icon: "dashboard"
    }, ...navigationItems.slice(1)],
    size: "m"
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Side nav keeps the fixed M panel width with a long item label", async () => {
      expect(sideNav.offsetWidth).toBe(sideNavPanelSize.m);
    });
    await step("Nav item label is truncated with an ellipsis", async () => {
      const navItem = getNavElement(sideNav, longNavItemLabel);
      expect(navItem).not.toBeNull();
      const label = navItem?.querySelector('[class*="navItemLeft"] span:last-child') as HTMLElement;
      expect(label).not.toBeNull();
      expect(getComputedStyle(label).textOverflow).toBe("ellipsis");
      expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
    });
  }
}`,...(Yt=(Ut=Ee.parameters)==null?void 0:Ut.docs)==null?void 0:Yt.source}}};var $t,Xt,Jt;Se.parameters={...Se.parameters,docs:{...($t=Se.parameters)==null?void 0:$t.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNested,
    collapsible: true
  }
}`,...(Jt=(Xt=Se.parameters)==null?void 0:Xt.docs)==null?void 0:Jt.source}}};var Qt,Zt,ea;Ie.parameters={...Ie.parameters,docs:{...(Qt=Ie.parameters)==null?void 0:Qt.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNested,
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Navigate through navigation when all menus are closed", async () => {
      expectElementToBeSkipped(sideNav, "Overview");
      expectElementToBeSkipped(sideNav, "Reports");
      expectElementToBeSkipped(sideNav, "Analytics");
      expectElementToBeSkipped(sideNav, "General");
      expectElementToBeSkipped(sideNav, "Privacy");
      expectElementToBeSkipped(sideNav, "Advanced");
      const homeElement = getNavElement(sideNav, "Home");
      homeElement?.focus();
      expectElementToHaveFocus(homeElement);
      await userEvent.tab();
      const dashboardMenu = getNavElement(sideNav, "Dashboard");
      expectElementToHaveFocus(dashboardMenu);
      expect(dashboardMenu).toHaveAttribute("role", "button");
      expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");
      expect(dashboardMenu?.getAttribute("aria-controls")).toBeTruthy();
      expectElementNotToHaveFocus(sideNav, "Overview");
      expectElementNotToHaveFocus(sideNav, "Reports");
      expectElementNotToHaveFocus(sideNav, "Analytics");
      await userEvent.tab();
      const settingsMenu = getNavElement(sideNav, "Settings");
      expectElementToHaveFocus(settingsMenu);
      expect(settingsMenu).toHaveAttribute("role", "button");
      expect(settingsMenu).toHaveAttribute("aria-expanded", "false");
      expectElementNotToHaveFocus(sideNav, "General");
      expectElementNotToHaveFocus(sideNav, "Privacy");
      expectElementNotToHaveFocus(sideNav, "Advanced");
      await userEvent.tab();
      const profileElement = getNavElement(sideNav, "Profile");
      expectElementToHaveFocus(profileElement);
    });
    await step("Open Dashboard menu and verify nested items are accessible", async () => {
      const dashboardMenu = getNavElement(sideNav, "Dashboard");
      await userEvent.click(dashboardMenu!);
      expect(dashboardMenu).toHaveAttribute("aria-expanded", "true");
      expect(document.getElementById(dashboardMenu!.getAttribute("aria-controls")!)).not.toBeNull();
      expectElementToBeAccessible(sideNav, "Overview");
      expectElementToBeAccessible(sideNav, "Reports");
      expectElementToBeAccessible(sideNav, "Analytics");
      await userEvent.tab();
      const overviewElement = getNavElement(sideNav, "Overview");
      expectElementToHaveFocus(overviewElement);
      await userEvent.tab();
      const reportsElement = getNavElement(sideNav, "Reports");
      expectElementToHaveFocus(reportsElement);
      await userEvent.tab();
      const analyticsElement = getNavElement(sideNav, "Analytics");
      expectElementToHaveFocus(analyticsElement);
    });
    await step("Close Dashboard menu and verify nested items are skipped again", async () => {
      const dashboardMenu = getNavElement(sideNav, "Dashboard");
      await userEvent.click(dashboardMenu!);
      expect(dashboardMenu).toHaveAttribute("aria-expanded", "false");
      expectElementToBeSkipped(sideNav, "Overview");
      expectElementToBeSkipped(sideNav, "Reports");
      expectElementToBeSkipped(sideNav, "Analytics");
      await userEvent.tab();
      const settingsMenu = getNavElement(sideNav, "Settings");
      expectElementToHaveFocus(settingsMenu);
      expectElementNotToHaveFocus(sideNav, "Overview");
      expectElementNotToHaveFocus(sideNav, "Reports");
      expectElementNotToHaveFocus(sideNav, "Analytics");
    });
    await step("Open Settings menu and verify nested items are accessible", async () => {
      const settingsMenu = getNavElement(sideNav, "Settings");
      await userEvent.click(settingsMenu!);
      await expectElementToBeAccessible(sideNav, "General");
      await expectElementToBeAccessible(sideNav, "Privacy");
      await expectElementToBeAccessible(sideNav, "Advanced");
      expectElementToBeSkipped(sideNav, "Security");
      expectElementToBeSkipped(sideNav, "API Keys");
      await userEvent.tab();
      const generalElement = getNavElement(sideNav, "General");
      expectElementToHaveFocus(generalElement);
      await userEvent.tab();
      const privacyElement = getNavElement(sideNav, "Privacy");
      expectElementToHaveFocus(privacyElement);
      await userEvent.tab();
      const advancedMenu = getNavElement(sideNav, "Advanced");
      expectElementToHaveFocus(advancedMenu);
      expectElementNotToHaveFocus(sideNav, "Security");
      expectElementNotToHaveFocus(sideNav, "API Keys");
    });
    await step("Open Advanced menu and verify deeply nested items are accessible", async () => {
      const advancedMenu = getNavElement(sideNav, "Advanced");
      await userEvent.click(advancedMenu!);
      expectElementToBeAccessible(sideNav, "Security");
      expectElementToBeAccessible(sideNav, "API Keys");
      await userEvent.tab();
      const securityElement = getNavElement(sideNav, "Security");
      expectElementToHaveFocus(securityElement);
      await userEvent.tab();
      const apiKeysElement = getNavElement(sideNav, "API Keys");
      expectElementToHaveFocus(apiKeysElement);
    });
    await step("Close Advanced menu and verify deeply nested items are skipped", async () => {
      const advancedMenu = getNavElement(sideNav, "Advanced");
      await userEvent.click(advancedMenu!);
      expectElementToBeSkipped(sideNav, "Security");
      expectElementToBeSkipped(sideNav, "API Keys");
      await userEvent.tab();
      const profileElement = getNavElement(sideNav, "Profile");
      expectElementToHaveFocus(profileElement);
      expectElementNotToHaveFocus(sideNav, "Security");
      expectElementNotToHaveFocus(sideNav, "API Keys");
    });
  }
}`,...(ea=(Zt=Ie.parameters)==null?void 0:Zt.docs)==null?void 0:ea.source}}};var ta,aa,na;He.parameters={...He.parameters,docs:{...(ta=He.parameters)==null?void 0:ta.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify collapse control is a native button with a single accessible name", async () => {
      const collapseButton = getCollapseButton(sideNav);
      expect(collapseButton).not.toBeNull();
      expect(collapseButton?.tagName).toBe("BUTTON");
      expect(collapseButton).toHaveAttribute("type", "button");
      expect(collapseButton).toHaveTextContent("Réduire le menu");
      expect(collapseButton).not.toHaveAttribute("aria-label");
      expect(within(sideNav).getByRole("button", {
        name: "Réduire le menu"
      })).toBe(collapseButton);
    });
    await step("Verify collapse button can be focused and activated with keyboard", async () => {
      const collapseButton = getCollapseButton(sideNav);
      collapseButton?.focus();
      expectElementToHaveFocus(collapseButton);
      await userEvent.keyboard(TESTING_ENTER_KEY);
      const collapsedButton = getCollapseButton(sideNav);
      expect(collapsedButton).toHaveAttribute("aria-label", "Ouvrir le menu");
      expect(collapsedButton).not.toHaveTextContent("Réduire le menu");
      expect(within(sideNav).getByRole("button", {
        name: "Ouvrir le menu"
      })).toBe(collapsedButton);
    });
  }
}`,...(na=(aa=He.parameters)==null?void 0:aa.docs)==null?void 0:na.source}}};var oa,sa,ia;ke.parameters={...ke.parameters,docs:{...(oa=ke.parameters)==null?void 0:oa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...defaultHeaderConfig,
      link: null
    },
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify header is not clickable when no link or onClick is provided", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      expect(headerTitleContainer?.tagName).toBe("DIV");
      expect(headerTitleContainer).not.toHaveAttribute("href");
      expect(headerTitleContainer).not.toHaveAttribute("role", "button");
      expect(headerTitleContainer).not.toHaveAttribute("tabindex");
    });
  }
}`,...(ia=(sa=ke.parameters)==null?void 0:sa.docs)==null?void 0:ia.source}}};var ra,ca,la;_e.parameters={..._e.parameters,docs:{...(ra=_e.parameters)==null?void 0:ra.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: headerConfigWithLink,
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify header is a link when link prop is provided", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      expect(headerTitleContainer?.tagName).toBe("A");
      expect(headerTitleContainer).toHaveAttribute("href", "/");
      expect(headerTitleContainer).toHaveStyle({
        cursor: "pointer"
      });
    });
    await step("Verify header is keyboard navigable", async () => {
      const headerLink = getHeaderTitleContainer(sideNav);
      headerLink?.focus();
      expect(headerLink).toHaveFocus();
    });
  }
}`,...(la=(ca=_e.parameters)==null?void 0:ca.docs)==null?void 0:la.source}}};var da,ua,pa;De.parameters={...De.parameters,docs:{...(da=De.parameters)==null?void 0:da.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...headerConfigWithOnClick,
      link: null
    },
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify header is clickable button when onClick is provided", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      expect(headerTitleContainer?.tagName).toBe("DIV");
      await userEvent.click(headerTitleContainer!);
      expect(headerTitleContainer).toHaveStyle({
        cursor: "pointer"
      });
    });
    await step("Verify header is keyboard navigable and responds to Enter/Space", async () => {
      const headerButton = getHeaderTitleContainer(sideNav);
      headerButton?.focus();
      expect(headerButton).toHaveFocus();
      await userEvent.keyboard(TESTING_ENTER_KEY);
      await userEvent.keyboard(TESTING_SPACE_KEY);
    });
  }
}`,...(pa=(ua=De.parameters)==null?void 0:ua.docs)==null?void 0:pa.source}}};var va,ma,ga;Re.parameters={...Re.parameters,docs:{...(va=Re.parameters)==null?void 0:va.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems,
    collapsible: true,
    isCollapsed: true
  },
  decorators: [createCollapsedStateDecorator()],
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify header tooltip falls back to title when collapsed", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      headerTitleContainer?.focus();
      await waitForTooltip();
      const headerTooltip = within(document.body).queryByRole("tooltip", {
        name: "My Application"
      });
      expect(headerTooltip).not.toBeNull();
      expect(headerTooltip).toHaveTextContent("My Application");
    });
    await step("Verify tooltips appear when tabbing to navigation items", async () => {
      const homeElement = getNavElementInCollapsedState(sideNav, 0);
      expect(homeElement).not.toBeNull();
      homeElement?.focus();
      await waitForTooltip();
      const tooltip = within(document.body).queryByRole("tooltip", {
        name: "Home"
      });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Home");
    });
    await step("Verify tooltips appear when tabbing to next navigation item", async () => {
      await userEvent.tab();
      await waitForTooltip();
      const tooltip = within(document.body).queryByRole("tooltip", {
        name: "Dashboard"
      });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Dashboard");
    });
    await step("Verify tooltips appear for items with links when tabbing", async () => {
      await userEvent.tab();
      await userEvent.tab();
      await userEvent.tab();
      await waitForTooltip();
      const tooltip = within(document.body).queryByRole("tooltip", {
        name: "Profile"
      });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Profile");
    });
  }
}`,...(ga=(ma=Re.parameters)==null?void 0:ma.docs)==null?void 0:ga.source}}};var ya,ha,fa;je.parameters={...je.parameters,docs:{...(ya=je.parameters)==null?void 0:ya.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: {
      ...defaultHeaderConfig,
      tooltip: "Custom header tooltip"
    },
    collapsible: true,
    isCollapsed: true
  },
  decorators: [createCollapsedStateDecorator()],
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify header tooltip uses custom tooltip value when collapsed", async () => {
      const headerTitleContainer = getHeaderTitleContainer(sideNav);
      expect(headerTitleContainer).not.toBeNull();
      headerTitleContainer?.focus();
      await waitForTooltip();
      const headerTooltip = within(document.body).queryByRole("tooltip", {
        name: "Custom header tooltip"
      });
      expect(headerTooltip).not.toBeNull();
      expect(headerTooltip).toHaveTextContent("Custom header tooltip");
    });
  }
}`,...(fa=(ha=je.parameters)==null?void 0:ha.docs)==null?void 0:fa.source}}};var Na,ba,xa;Me.parameters={...Me.parameters,docs:{...(Na=Me.parameters)==null?void 0:Na.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNested,
    collapsible: true,
    isCollapsed: true
  },
  decorators: [createCollapsedStateDecorator()],
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify tooltips appear when tabbing to menu items", async () => {
      focusElementBeforeComponent();
      const dashboardMenu = getNavElementInCollapsedState(sideNav, 1);
      expect(dashboardMenu).not.toBeNull();
      await userEvent.tab();
      await userEvent.tab();
      await userEvent.tab();
      await waitForTooltip();
      const tooltip = within(document.body).queryByRole("tooltip", {
        name: "Dashboard"
      });
      expect(tooltip).not.toBeNull();
      expect(tooltip).toHaveTextContent("Dashboard");
    });
  }
}`,...(xa=(ba=Me.parameters)==null?void 0:ba.docs)==null?void 0:xa.source}}};var Ta,Ca,wa;Fe.parameters={...Fe.parameters,docs:{...(Ta=Fe.parameters)==null?void 0:Ta.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedActivePreselected,
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      canvas
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify Overview nested item is active", async () => {
      expectNavItemToBeActive(canvas, "overview");
      expectNavItemNotToBeActive(canvas, "reports");
    });
  }
}`,...(wa=(Ca=Fe.parameters)==null?void 0:Ca.docs)==null?void 0:wa.source}}};var Ba,Aa,Ea;qe.parameters={...qe.parameters,docs:{...(Ba=qe.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedNavMenuActivePreselected,
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      canvas
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify only the nested leaf is active, not parent NavMenus", async () => {
      expectNavItemToBeActive(canvas, "security");
      expectNavItemNotToBeActive(canvas, "advanced");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "api-keys");
    });
  }
}`,...(Ea=(Aa=qe.parameters)==null?void 0:Aa.docs)==null?void 0:Ea.source}}};var Sa,Ia,Ha;Oe.parameters={...Oe.parameters,docs:{...(Sa=Oe.parameters)==null?void 0:Sa.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    collapsible: true
  },
  decorators: [createNestedActiveItemStateDecorator(navigationItemsWithNestedAndIds, "security")],
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      canvas
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify only Security is active, not parent NavMenus", async () => {
      expectNavItemToBeActive(canvas, "security");
      expectNavItemNotToBeActive(canvas, "advanced");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "api-keys");
    });
    await step("Click API Keys and verify only API Keys is active", async () => {
      const sideNav = canvas.getByRole("navigation");
      const apiKeysElement = getNavElement(sideNav, "API Keys");
      expect(apiKeysElement).not.toBeNull();
      await userEvent.click(apiKeysElement!);
      expectNavItemNotToBeActive(canvas, "security");
      expectNavItemToBeActive(canvas, "api-keys");
      expectNavItemNotToBeActive(canvas, "advanced");
      expectNavItemNotToBeActive(canvas, "settings");
    });
  }
}`,...(Ha=(Ia=Oe.parameters)==null?void 0:Ia.docs)==null?void 0:Ha.source}}};var ka,_a,Da;Pe.parameters={...Pe.parameters,docs:{...(ka=Pe.parameters)==null?void 0:ka.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    collapsible: true
  },
  decorators: [createNestedActiveItemStateDecorator(navigationItemsWithNestedAndIds, "overview")],
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      canvas
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify Overview leaf is active initially", async () => {
      expectNavItemToBeActive(canvas, "overview");
      expectNavItemNotToBeActive(canvas, "reports");
      expectNavItemNotToBeActive(canvas, "advanced");
    });
    await step("Click Reports and verify only Reports is active", async () => {
      const sideNav = canvas.getByRole("navigation");
      const reportsElement = getNavElement(sideNav, "Reports");
      expect(reportsElement).not.toBeNull();
      await userEvent.click(reportsElement!);
      expectNavItemNotToBeActive(canvas, "overview");
      expectNavItemToBeActive(canvas, "reports");
      expectNavItemNotToBeActive(canvas, "advanced");
    });
    await step("Click Advanced NavMenu and verify only Advanced is active", async () => {
      const sideNav = canvas.getByRole("navigation");
      const settingsMenu = getNavElement(sideNav, "Settings");
      expect(settingsMenu).not.toBeNull();
      await userEvent.click(settingsMenu!);
      const advancedMenu = getNavElement(sideNav, "Advanced");
      expect(advancedMenu).not.toBeNull();
      await userEvent.click(advancedMenu!);
      expectNavItemNotToBeActive(canvas, "overview");
      expectNavItemNotToBeActive(canvas, "reports");
      expectNavItemNotToBeActive(canvas, "security");
      expectNavItemNotToBeActive(canvas, "api-keys");
      expectNavItemToBeActive(canvas, "advanced");
    });
  }
}`,...(Da=(_a=Pe.parameters)==null?void 0:_a.docs)==null?void 0:Da.source}}};var Ra,ja,Ma;Le.parameters={...Le.parameters,docs:{...(Ra=Le.parameters)==null?void 0:Ra.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems,
    activeItem: "home",
    collapsible: true
  },
  decorators: [createActiveItemStateDecorator(navigationItems)],
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      canvas
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify Home has active class initially", async () => {
      expectNavItemToBeActive(canvas, "home");
      expectNavItemNotToBeActive(canvas, "dashboard");
      expectNavItemNotToBeActive(canvas, "analytics");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "profile");
    });
    await step("Change active item to Dashboard and verify active class", async () => {
      const sideNav = canvas.getByRole("navigation");
      const dashboardElement = getNavElement(sideNav, "Dashboard");
      expect(dashboardElement).not.toBeNull();
      await userEvent.click(dashboardElement!);
      expectNavItemNotToBeActive(canvas, "home");
      expectNavItemToBeActive(canvas, "dashboard");
      expectNavItemNotToBeActive(canvas, "analytics");
      expectNavItemNotToBeActive(canvas, "settings");
      expectNavItemNotToBeActive(canvas, "profile");
    });
  }
}`,...(Ma=(ja=Le.parameters)==null?void 0:ja.docs)==null?void 0:Ma.source}}};var Fa,qa,Oa;We.parameters={...We.parameters,docs:{...(Fa=We.parameters)==null?void 0:Fa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems,
    footerItems: footerItems,
    collapsible: true
  }
}`,...(Oa=(qa=We.parameters)==null?void 0:qa.docs)==null?void 0:Oa.source}}};var Pa,La,Wa;Ve.parameters={...Ve.parameters,docs:{...(Pa=Ve.parameters)==null?void 0:Pa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItems,
    footerItems: footerItems,
    collapsible: false
  }
}`,...(Wa=(La=Ve.parameters)==null?void 0:La.docs)==null?void 0:Wa.source}}};var Va,Ka,za;Ke.parameters={...Ke.parameters,docs:{...(Va=Ke.parameters)==null?void 0:Va.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNested,
    footerItems: footerItems,
    collapsible: true
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Verify footer items are rendered", async () => {
      const footerSettings = getFooterNavElement(sideNav, "Settings");
      expect(footerSettings).not.toBeNull();
      const footerHelp = getFooterNavElement(sideNav, "Help & Support");
      expect(footerHelp).not.toBeNull();
      const footerAccount = getFooterNavElement(sideNav, "Account");
      expect(footerAccount).not.toBeNull();
    });
    await step("Open Account menu in footer and verify nested items", async () => {
      const footerAccount = getFooterNavElement(sideNav, "Account");
      await userEvent.click(footerAccount!);
      const footerPreferences = getFooterNavElement(sideNav, "Preferences");
      expect(footerPreferences).not.toBeNull();
      const footerLogout = getFooterNavElement(sideNav, "Logout");
      expect(footerLogout).not.toBeNull();
    });
  }
}`,...(za=(Ka=Ke.parameters)==null?void 0:Ka.docs)==null?void 0:za.source}}};var Ga,Ua,Ya;de.parameters={...de.parameters,docs:{...(Ga=de.parameters)==null?void 0:Ga.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithNestedAndBadges,
    collapsible: true
  }
}`,...(Ya=(Ua=de.parameters)==null?void 0:Ua.docs)==null?void 0:Ya.source}}};var $a,Xa,Ja;ze.parameters={...ze.parameters,docs:{...($a=ze.parameters)==null?void 0:$a.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithBadges.args,
    isCollapsed: true
  },
  decorators: [createCollapsedStateDecorator()],
  play: async ({
    canvasElement,
    step
  }) => {
    const {
      sideNav
    } = getCanvasAndSideNav(canvasElement);
    await step("Collapsed nav items show xs indicator dot on icon", async () => {
      const homeElement = getNavElementInCollapsedState(sideNav, 0);
      expect(homeElement).not.toBeNull();
      const collapsedBadge = homeElement?.querySelector('[data-size="xs"]');
      expect(collapsedBadge).not.toBeNull();
      expect(collapsedBadge).toHaveAttribute("data-badge-type", "indicator");
      expect(collapsedBadge?.textContent?.trim()).toBe("");
    });
    await step("Collapsed nav items do not show numeric badge in right column", async () => {
      const homeElement = getNavElementInCollapsedState(sideNav, 0);
      expect(homeElement?.querySelector('[data-simple-badge="true"]')).toBeNull();
    });
    await step("Collapsed menu items show xs indicator dot on icon", async () => {
      const dashboardMenu = getNavElementInCollapsedState(sideNav, 1);
      expect(dashboardMenu).not.toBeNull();
      const collapsedBadge = dashboardMenu?.querySelector('[data-size="xs"]');
      expect(collapsedBadge).not.toBeNull();
      expect(collapsedBadge).toHaveAttribute("data-badge-type", "indicator");
      expect(collapsedBadge?.textContent?.trim()).toBe("");
    });
  }
}`,...(Ja=(Xa=ze.parameters)==null?void 0:Xa.docs)==null?void 0:Ja.source}}};var Qa,Za,en;Ge.parameters={...Ge.parameters,docs:{...(Qa=Ge.parameters)==null?void 0:Qa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    headerConfig: defaultHeaderConfig,
    items: navigationItemsWithDividers,
    collapsible: true
  }
}`,...(en=(Za=Ge.parameters)==null?void 0:Za.docs)==null?void 0:en.source}}};var tn,an,nn;Ue.parameters={...Ue.parameters,docs:{...(tn=Ue.parameters)==null?void 0:tn.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: args => <SideNav {...args} header={customHeaderContent}>
      {PageContent}
    </SideNav>
}`,...(nn=(an=Ue.parameters)==null?void 0:an.docs)==null?void 0:nn.source}}};var on,sn,rn;Ye.parameters={...Ye.parameters,docs:{...(on=Ye.parameters)==null?void 0:on.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: args => <SideNav {...args} footer={customFooterContent}>
      {PageContent}
    </SideNav>
}`,...(rn=(sn=Ye.parameters)==null?void 0:sn.docs)==null?void 0:rn.source}}};var cn,ln,dn;$e.parameters={...$e.parameters,docs:{...(cn=$e.parameters)==null?void 0:cn.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand"
  },
  render: args => <SideNav {...args} header={customHeaderContent} footer={customFooterContent}>
      {PageContent}
    </SideNav>
}`,...(dn=(ln=$e.parameters)==null?void 0:ln.docs)==null?void 0:dn.source}}};var un,pn,vn;Xe.parameters={...Xe.parameters,docs:{...(un=Xe.parameters)==null?void 0:un.docs,source:{originalSource:`{
  args: {
    items: navigationItems,
    appearance: "brand",
    collapsible: false
  },
  render: args => <SideNav {...args}>{PageContent}</SideNav>
}`,...(vn=(pn=Xe.parameters)==null?void 0:pn.docs)==null?void 0:vn.source}}};const Xo=["Default","Collapsible","CustomCollapseButtonLabels","ExternalLinkScreenReader","WithCustomRouter","HeaderWithVersion","HeaderCompact","HeaderWithLongTitle","WithLongItemLabel","WithNestedMenus","KeyboardNavigation","CollapseButtonAccessibility","HeaderClickability","HeaderWithLink","HeaderWithOnClick","CollapsedTooltip","CollapsedHeaderTooltipCustom","CollapsedTooltipWithNested","NestedItemActivePreselected","NestedNavMenuActivePreselected","NestedNavMenuActiveOnClick","NestedItemActiveOnClick","ActiveItemState","WithFooterItems","FooterItemsOnly","FooterItemsWithNested","WithBadges","CollapsedWithBadges","WithDividers","WithCustomHeader","WithCustomFooter","WithCustomHeaderAndFooter","WithoutHeaderOrFooter"];export{Le as ActiveItemState,He as CollapseButtonAccessibility,je as CollapsedHeaderTooltipCustom,Re as CollapsedTooltip,Me as CollapsedTooltipWithNested,ze as CollapsedWithBadges,le as Collapsible,xe as CustomCollapseButtonLabels,v as Default,Te as ExternalLinkScreenReader,Ve as FooterItemsOnly,Ke as FooterItemsWithNested,ke as HeaderClickability,Be as HeaderCompact,_e as HeaderWithLink,Ae as HeaderWithLongTitle,De as HeaderWithOnClick,we as HeaderWithVersion,Ie as KeyboardNavigation,Pe as NestedItemActiveOnClick,Fe as NestedItemActivePreselected,Oe as NestedNavMenuActiveOnClick,qe as NestedNavMenuActivePreselected,de as WithBadges,Ye as WithCustomFooter,Ue as WithCustomHeader,$e as WithCustomHeaderAndFooter,Ce as WithCustomRouter,Ge as WithDividers,We as WithFooterItems,Ee as WithLongItemLabel,Se as WithNestedMenus,Xe as WithoutHeaderOrFooter,Xo as __namedExportsOrder,$o as default};
