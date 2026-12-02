import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{d as en}from"./keyboard-test.constants-CzExugF2.js";import{D as i,c as re,d as It,a as tn}from"./timepicker.constants-CynrC_9x.js";import{w as de,e as k,u as V,a as Fe}from"./index-4rjIhT2C.js";import{r as s}from"./index-G8LIXM5I.js";import{K as an,L as nn,v as Ot,M as rn,s as Ue,w as sn,o as Ze,i as Pa,u as ln,a as on,b as cn,c as un,d as dn,f as pn,h as mn,N as se,k as gn,n as Zt,p as fn,t as Dn,q as _t,x as vn,y as st,z as yn,A as hn,B as wn,C as Xt,O as be,D as bn,P as it,G as ht,J as Jt}from"./DatePicker.stories.util-3cL_1YjD.js";import{w as kn}from"./animation-BebxwkA_.js";import{u as xn}from"./useGetOverlayLayerLevel-58-DKw2q.js";import{L as Sn,A as An}from"./Label-_Lstalw-.js";import{D as En}from"./Dropdown-C-WY_1Zk.js";import{I as In}from"./Icon-DBkoQNiA.js";import{a as _n,B as Tn,f as Oe,c as Rn}from"./picker.utils-BWjlr7Zc.js";import{w as Tt}from"./animation-DwV-fHIC.js";import{E as Rt,S as Mt,b as Xe,c as je,a as qe,A as Je,B as Mn,D as Bn}from"./keyboard.constants-D1KJQ2-m.js";import{B as Qt}from"./Button-DsgDr11R.js";import{D as Bt}from"./Divider-BVZUrQ0d.js";import{I as ke}from"./IconButton-B1jvMDIw.js";import{c as Be}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Link-mw5rZREw.js";import"./link.constants-kcvANsJQ.js";import"./RequiredIndicator-Bmv51wvd.js";import"./dom.constants-Bk0jVzGk.js";import"./keyboard.constants-DMoGODOQ.js";import"./useAnimatedMount-_zPBpYOt.js";import"./useScrollEvent-BvD0VCKE.js";import"./Overlay-BbrPNczc.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./common-button.constants-DjIinK9B.js";import"./Badge-DUkuUEsZ.js";import"./IconButton.module-CR53g8c2.js";const Va="490px",La="320px";function Nn(r){const{viewDate:p,selectedDates:l,minDate:c,maxDate:f,disabledDates:d}=r,T=an(p),j=nn(T),H=Ot(T,-j),K=rn(p),me=Ue(new Date);return Array.from({length:K}).map((v,P)=>{const b=Ot(H,P),g=sn(b,p),ie=!!(l!=null&&l[0])&&Ze(b,l[0]),E=!!(l!=null&&l[1])&&Ze(b,l[1]),J=ie||E,u=Ze(b,me),N=Cn(b,l);let I="default";return g?J?I="selected":u&&(I="today"):I="prev/next",{date:b,label:`${b.getDate()}`,cellType:I,isDisabled:Pa({date:b,minDate:c,maxDate:f,disabledDates:d}),isInRange:N}})}function Cn(r,p){if(p===null)return!1;const[l,c]=p;if(l===null||c===null)return!1;const f=Ue(l),d=Ue(c),T=Ue(r);return T>=f&&T<=d}const xe={"date-range-picker":"_date-range-picker_884f1_1","date-range-picker-dropdown":"_date-range-picker-dropdown_884f1_7","date-range-picker-inputs":"_date-range-picker-inputs_884f1_14","date-range-picker-field":"_date-range-picker-field_884f1_29","date-range-picker-separator":"_date-range-picker-separator_884f1_40","visually-hidden":"_visually-hidden_884f1_46"},On="_weekday_1fia2_85",S={"rte-datepicker-dropdown":"_rte-datepicker-dropdown_1fia2_1","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1fia2_20","nav-left":"_nav-left_1fia2_34","nav-right":"_nav-right_1fia2_35","month-label":"_month-label_1fia2_46","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1fia2_77",weekday:On,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1fia2_97","rte-datepicker-day-grid__range-links":"_rte-datepicker-day-grid__range-links_1fia2_104","rte-datepicker-day-grid__cells":"_rte-datepicker-day-grid__cells_1fia2_104","day-cell-range-links":"_day-cell-range-links_1fia2_120","rte-date-rangepicker-link":"_rte-date-rangepicker-link_1fia2_130","day-cell":"_day-cell_1fia2_120","day-cell__label":"_day-cell__label_1fia2_253","day-cell__surface":"_day-cell__surface_1fia2_257","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1fia2_377","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1fia2_391","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1fia2_392","month-cell":"_month-cell_1fia2_399","month-cell__label":"_month-cell__label_1fia2_434","year-cell":"_year-cell_1fia2_496","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1fia2_583"},Ka=({isOpen:r,currentValue:p,hasAction:l,onValidate:c,onCancel:f,minDate:d,maxDate:T,disabledDates:j,onChange:H,selectionMode:K="start",setInitialValue:me})=>{const[v,P]=s.useState(i.DAY),b=s.useRef(null),[g,ie]=s.useState(p),[E,J]=s.useState(null),[u,N]=s.useState(null),I=s.useMemo(()=>(u==null?void 0:u[0])||(g==null?void 0:g[0])||null,[u,g]),le=s.useMemo(()=>(u==null?void 0:u[1])||(g==null?void 0:g[1])||null,[u,g]);ln(b,r,v);const{viewDate:A,setViewDate:G,getNextDateForDayNavigation:Se,getNextDateForCompactNavigation:Ce}=on(I?I??new Date:new Date),[Ae,$]=s.useState(!1),[m,R]=s.useState(I?I??A:A),ge=s.useMemo(()=>({minDate:d,maxDate:T,disabledDates:j}),[d,T,j]),z=e=>{const t=Se(e);Ee(t)},W=(e,t)=>{const o=Ce(e,t);Ee(o)},Ee=e=>{const t=Dn({anchorDay:null,viewDate:e,constraints:ge});t!==null&&R(t)},fe=s.useMemo(()=>{const e=A??g??new Date,t=v;return v===i.DAY?cn(e):t===i.MONTH?un(e):dn(e)},[v,A,g]),q=s.useMemo(()=>Nn({viewDate:A,selectedDates:u??g,minDate:d,maxDate:T,disabledDates:j}),[u,g,A,d,T,j]),Q=s.useMemo(()=>pn({viewDate:A,selectedDate:u?u[0]:g?g[0]:null,minDate:d,maxDate:T,disabledDates:j}),[u,g,A,d,T,j]),ee=s.useMemo(()=>mn({viewDate:A,selectedDate:u?u[0]:g?g[0]:null,minDate:d,maxDate:T,disabledDates:j}),[u,g,A,d,T,j]),Ie=()=>{v===i.DAY?(P(i.MONTH),Te()):v===i.MONTH?(P(i.YEAR),U()):(P(i.DAY),_e())},ve=e=>{const t=fn({date:e,constraints:ge});t!==null&&(G(t),$(!0),l?(K==="start"?N([t,null]):u?t<u[0]?N([t,null]):N([u[0],t]):g&&(t>=g[0]?N([g[0],t]):N([t,null])),R(t),H==null||H(t)):(K==="start"?($(!0),N([t,null])):u&&t<u[0]?N([t,null]):($(!1),N(null),ie([u?u[0]:null,t]),c==null||c()),R(t),H==null||H(t)))},Pe=e=>{J(e)},_=e=>{const t=new Date(A.getFullYear(),e,1);G(t),R(t),P(i.DAY),_e()},De=e=>{const t=new Date(e,A.getMonth(),1);G(t),R(t),P(i.MONTH),Te()},h=()=>{J(null)},M=e=>{if(e.key==="Escape"){f==null||f();return}const t=v;t===i.DAY?te(e):t===i.MONTH?C(e):oe(e)},te=e=>{if(!Ve(e.target))return;if(e.stopPropagation(),[Rt,Mt].includes(e.key)){e.preventDefault();const o=m,y=q.find(w=>Ze(w.date,o));y&&!y.isDisabled&&ve(o);return}[Xe,je,qe,Je].includes(e.key)&&(e.preventDefault(),jt(e.key))},C=e=>{if(!wt(e.target))return;if(e.stopPropagation(),[Rt,Mt].includes(e.key)){e.preventDefault();const o=m.getMonth(),y=Q.find(w=>w.monthIndex===o);y&&!y.isDisabled&&_(o);return}[Xe,je,qe,Je].includes(e.key)&&(e.preventDefault(),qt(e.key))},oe=e=>{if(!Qe(e.target))return;if(e.stopPropagation(),[Rt,Mt].includes(e.key)){e.preventDefault();const o=m.getFullYear(),y=ee.find(w=>w.year===o);y&&!y.isDisabled&&De(o);return}[Xe,je,qe,Je].includes(e.key)&&(e.preventDefault(),Le(e.key))},Ve=e=>e instanceof HTMLElement?e.matches("button.day-cell")&&e.closest(".rte-datepicker-day-grid")!==null:!1,wt=e=>e instanceof HTMLElement?e.matches("button.month-cell")&&e.closest(".rte-datepicker-month-grid")!==null:!1,Qe=e=>e instanceof HTMLElement?e.matches("button.year-cell")&&e.closest(".rte-datepicker-year-grid")!==null:!1,jt=e=>{const t=q,o=Zt(t,m);if(o<0)return;const y=_t(e,"day"),w=Math.abs(y)===7?7:1,ue=y>0?1:-1;let O=o+y;for(;O>=0&&O<t.length&&t[O].isDisabled;)O+=ue*w;if(O<0||O>=t.length){const Y=Ue(Ot(m,y));if(ye(Y))return;Ge(Y),_e();return}const ae=t[O].date;R(ae),J(ae),_e()},qt=e=>{const t=Q,o=m.getMonth(),y=t.findIndex(he=>he.monthIndex===o);if(y<0)return;const w=_t(e,"monthYear"),ue=vn(m,w);if(ue.getFullYear()!==A.getFullYear()){Ge(ue),Te();return}const O=3,ae=t.length;let Y=st({currentIndex:y,key:e,columnCount:O,cellCount:ae}),Z=0;for(;Y!==null&&t[Y].isDisabled&&Z<ae;)Y=st({currentIndex:Y,key:e,columnCount:O,cellCount:ae}),Z+=1;if(Y===null||t[Y].isDisabled)return;const Me=t[Y].monthIndex;R(new Date(A.getFullYear(),Me,1)),Te()},Le=e=>{const t=ee,o=m.getFullYear(),y=t.findIndex(X=>X.year===o);if(y<0)return;const w=_t(e,"monthYear"),ue=o+w;if(!t.map(X=>X.year).includes(ue)){Ge(new Date(ue,0,1)),U();return}const ae=3,Y=t.length;let Z=st({currentIndex:y,key:e,columnCount:ae,cellCount:Y}),Me=0;for(;Z!==null&&t[Z].isDisabled&&Me<Y;)Z=st({currentIndex:Z,key:e,columnCount:ae,cellCount:Y}),Me+=1;if(Z===null||t[Z].isDisabled)return;const he=t[Z].year;R(new Date(he,0,1)),U()},ye=e=>Pa({date:e,...ge}),ce=e=>!I||!le||Ae?!1:K==="end"&&E?E<I?e>=I&&e<=le:!1:e>=I&&e<=le,B=e=>I?e.toDateString()===I.toDateString():!1,et=e=>le?e.toDateString()===le.toDateString():!1,Ke=e=>{if(Ae){if(!u)return!1;const[t,o]=u;if(t&&!o&&E)return E===e&&e===t?!1:e>=t&&e<=E;if(o&&t){if(E&&K==="end"){if(E===e&&e===o)return!1;if(E>=t)return e>=t&&e<=E}return e>=t&&e<=o}return!1}return!!(K==="end"&&I&&E&&e>=I&&e<=E)},tt=e=>{if(K==="start"){if(u&&u[1])return e.toDateString()===u[1].toDateString()}else if(E)return e.toDateString()===E.toDateString();return!1},at=e=>{if(K==="start"){if(E)return e.toDateString()===E.toDateString()}else if(u&&u[0])return e.toDateString()===u[0].toDateString();return!1},_e=()=>{Tt(()=>{const e=b.current,t=e==null?void 0:e.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},Te=()=>{Tt(()=>{const e=b.current,t=e==null?void 0:e.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},U=()=>{Tt(()=>{const e=b.current,t=e==null?void 0:e.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},bt=()=>{$(!1),ie([u?u[0]:null,u?u[1]:null]),c==null||c()},Re=(e,t)=>Ze(e,t)?0:-1,kt=e=>e===m.getMonth()?0:-1,nt=e=>e===m.getFullYear()?0:-1,Ge=e=>{const t=ge;let o=null;v===i.DAY?o=yn({focusTargetDay:e,constraints:t}):v===i.MONTH?o=hn({focusTargetMonthStart:e,constraints:t}):o=wn({focusTargetYear:e.getFullYear(),constraints:t}),o!==null&&(G(o.viewDate),R(o.menuInitialActiveDate))},xt=()=>{f==null||f()};return s.useEffect(()=>{ie(p)},[p]),s.useEffect(()=>{r&&((()=>{p!=null&&p[0]&&!(p!=null&&p[1])&&($(!0),N([p[0],null]))})(),v===i.DAY?_e():v===i.MONTH?Te():U())},[r,p,me,v]),s.useEffect(()=>{(()=>{if(v===i.DAY){const t=q;if(Zt(t,m)>=0)return;const y=t.find(w=>!w.isDisabled);y&&R(y.date)}else if(v===i.MONTH){const t=Q,o=m.getMonth();if(t.some(w=>w.monthIndex===o&&!w.isDisabled&&A.getFullYear()===m.getFullYear()))return;const y=t.find(w=>!w.isDisabled);y&&R(new Date(A.getFullYear(),y.monthIndex,1))}else{const t=ee,o=m.getFullYear();if(t.some(w=>w.year===o&&!w.isDisabled))return;const y=t.find(w=>!w.isDisabled);y&&R(new Date(y.year,0,1))}})()},[A,m,v,q,Q,ee]),a.jsxs("div",{ref:b,className:S["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:M,children:[a.jsxs("div",{className:S["rte-datepicker-dropdown-header"],children:[a.jsx("div",{className:S["nav-left"],children:v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx(ke,{name:"arrow-double-left",variant:"neutral",size:"s","aria-label":"Année précédente",tabIndex:se,"data-datepicker-tab":re.navPrevYear,onClick:()=>z("prevYear")}),a.jsx(ke,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Mois précédent",tabIndex:se,"data-datepicker-tab":re.navPrevMonth,onClick:()=>z("prevMonth")})]}):v===i.MONTH?a.jsx(ke,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Année précédente",tabIndex:se,"data-datepicker-tab":re.navPrevCompact,onClick:()=>W("previous","month")}):a.jsx(ke,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Décennie précédente",tabIndex:se,"data-datepicker-tab":re.navPrevCompact,onClick:()=>W("previous","year")})}),v===i.YEAR?a.jsx("span",{className:Be(S["month-label"],"month-label-static"),children:fe}):a.jsx("button",{className:S["month-label"],onClick:Ie,"aria-label":`Changer de vue, ${fe} , appuyer pour voir les ${v===i.DAY?"mois":"années"}`,tabIndex:se,"data-datepicker-tab":re.monthLabel,children:fe}),a.jsx("div",{className:S["nav-right"],children:v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx(ke,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Mois suivant",tabIndex:se,"data-datepicker-tab":re.navNextMonth,onClick:()=>z("nextMonth")}),a.jsx(ke,{name:"arrow-double-right",variant:"neutral",size:"s","aria-label":"Année suivante",tabIndex:se,"data-datepicker-tab":re.navNextYear,onClick:()=>z("nextYear")})]}):v===i.MONTH?a.jsx(ke,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Année suivante",tabIndex:se,"data-datepicker-tab":re.navNextCompact,onClick:()=>W("next","month")}):a.jsx(ke,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Décennie suivante",tabIndex:se,"data-datepicker-tab":re.navNextCompact,onClick:()=>W("next","year")})})]}),v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:S["rte-datepicker-weekdays"],"aria-hidden":"true",children:gn().map((e,t)=>a.jsx("div",{className:S.weekday,children:e},t))}),a.jsx(Bt,{appearance:"brand"}),a.jsxs("div",{className:Be(S["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[a.jsx("div",{className:S["rte-datepicker-day-grid__range-links"],"aria-hidden":"true",children:q.map((e,t)=>a.jsxs("div",{className:S["day-cell-range-links"],"data-cell-type":e.cellType,"data-in-range":ce(e.date)||void 0,"data-in-preview":Ke(e.date)||void 0,"data-first-in-preview":at(e.date)||void 0,"data-last-in-preview":tt(e.date)||void 0,"data-first-in-range":B(e.date)||void 0,"data-last-in-range":et(e.date)||void 0,"data-day-hovered":(E==null?void 0:E.toDateString())===e.date.toDateString()||void 0,children:[t%7===0&&a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"start-line"}),a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"start-cell"}),a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"end-cell"}),t%7===6&&a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"end-line"})]},e.date.toISOString()))}),a.jsx("div",{className:S["rte-datepicker-day-grid__cells"],children:q.map((e,t)=>a.jsxs("button",{type:"button",className:Be(S["day-cell"],"day-cell"),role:"gridcell",onMouseEnter:()=>Pe(e.date),onMouseLeave:()=>h(),onClick:()=>ve(e.date),"aria-selected":e.cellType==="selected"||void 0,tabIndex:Re(e.date,m),disabled:e.isDisabled,"data-cell-type":e.cellType,"data-datepicker-active":(m==null?void 0:m.toDateString())===e.date.toDateString()||void 0,"data-index":t,"data-in-range":ce(e.date)||void 0,"data-in-preview":Ke(e.date)||void 0,"data-first-in-preview":at(e.date)||void 0,"data-last-in-preview":tt(e.date)||void 0,"data-first-in-range":B(e.date)||void 0,"data-last-in-range":et(e.date)||void 0,children:[a.jsx("span",{className:S["day-cell__surface"],"aria-hidden":"true"}),a.jsx("span",{className:S["day-cell__label"],children:e.label})]},e.date.toISOString()))})]})]}):v===i.MONTH?a.jsxs(a.Fragment,{children:[a.jsx(Bt,{appearance:"brand"}),a.jsx("p",{className:S["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),a.jsx("div",{className:Be(S["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:Q.map(e=>a.jsx("button",{type:"button",className:Be(S["month-cell"],"month-cell"),role:"gridcell","aria-selected":e.isSelected,tabIndex:kt(e.monthIndex),"data-cell-month-index":e.monthIndex,"data-active-date-month":A.getMonth(),"data-active-date-year":m.getFullYear(),"data-active-view-year":A.getFullYear(),"data-datepicker-active":e.monthIndex===m.getMonth()&&A.getFullYear()===m.getFullYear()?!0:void 0,"data-current":e.isCurrent,disabled:e.isDisabled,"data-selected":e.isSelected,onClick:()=>_(e.monthIndex),children:a.jsx("span",{className:S["month-cell__label"],children:e.label})},e.monthIndex))})]}):a.jsxs(a.Fragment,{children:[a.jsx(Bt,{appearance:"brand"}),a.jsx("p",{className:S["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),a.jsx("div",{className:Be(S["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:ee.map(e=>a.jsx("button",{type:"button",className:Be(S["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(m==null?void 0:m.getFullYear())===e.year||null,"data-current":e.isCurrent,tabIndex:nt(e.year),"data-selected":e.isSelected,"aria-selected":e.isSelected,disabled:e.isDisabled,onClick:()=>De(e.year),children:e.label},e.year))})]}),l&&a.jsxs("div",{className:S["rte-datepicker-dropdown-actions"],children:[a.jsx(Qt,{label:"Annuler",size:"s",variant:"transparent",tabIndex:se,"data-datepicker-tab":re.cancel,onClick:xt}),a.jsx(Qt,{label:"Confirmer",size:"s",variant:"transparent",tabIndex:se,"data-datepicker-tab":re.confirm,onClick:bt})]})]})};Ka.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"[Date | null, Date | null] | null",elements:[{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},{name:"null"}]},description:""},hasAction:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},selectionMode:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},setInitialValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: [Date | null, Date | null]) => void",signature:{arguments:[{type:{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},name:"date"}],return:{name:"void"}}},description:""}}};const Yn=/^\d*$/,Fn=r=>r.dayDigits===""&&r.monthDigits===""&&r.yearDigits==="",Yt=({id:r,pickerInputRef:p,isFocused:l,onKeyDown:c,onMouseDown:f,onMouseUp:d,onFocus:T,onBlur:j,ariaLabelledBy:H,ariaDescribedBy:K,openButtonAriaLabel:me,value:v,onChange:P,activeSegment:b,moveToNextSegment:g,moveToPreviousSegment:ie,onOpenPicker:E,disabled:J,dateState:u,internalValue:N,increaseActiveSegmentValue:I,decreaseActiveSegmentValue:le,resetActiveSegmentValue:A,updateDateSegment:G,displayValue:Se,isError:Ce,readonly:Ae,placeholder:$,isCompact:m,onClickReset:R,showResetIcon:ge})=>{const z=s.useRef(null),W=s.useRef(P),Ee=s.useRef(v??null),fe=s.useMemo(()=>Se,[Se]),q=h=>{z.current=h},Q=()=>z.current;s.useEffect(()=>{W.current=P},[P]);const ee=h=>{const M=h.key;if(c==null||c(h),[qe,Je,Xe,je,Mn,Bn].includes(M)){h.preventDefault(),_(M);return}if(Yn.test(M))h.preventDefault(),Ie(M);else return},Ie=h=>{const M=b===i.DAY?"day":b===i.MONTH?"month":"year",te=u[`${M}Digits`];b===i.YEAR?ve(te,h):Pe(te,h)},ve=(h,M)=>{const te=Array.from(h).findIndex(C=>C!=="0");if(te===0&&q(null),Q()===i.YEAR){const C=h.slice(te)+M,oe=It[i.YEAR],Ve=Oe(Math.min(Number(C),oe),i.YEAR);G(i.YEAR,Ve)}else{q(i.YEAR);const C=Oe(Number(M),i.YEAR);G(i.YEAR,C)}},Pe=(h,M)=>{if(Array.from(h).findIndex(C=>C!=="0")===0&&q(null),b===i.MONTH)if(Q()===i.MONTH){const C=h+M,oe=Oe(Math.min(Number(C),It[i.MONTH]),i.MONTH);G(i.MONTH,oe),g()}else{q(i.MONTH);const C=Oe(Number(M),i.MONTH);G(i.MONTH,C)}else if(Q()===i.DAY){const C=h+M,oe=Oe(Math.min(Number(C),It[i.DAY]),i.DAY);G(i.DAY,oe),g()}else{q(i.DAY);const C=Oe(Number(M),i.DAY);G(i.DAY,C)}},_=h=>{[Xe,je].includes(h)?(z.current=null,h===je?g():ie()):[qe,Je].includes(h)?h===qe?I(b):le(b):A(b)},De=()=>{R==null||R()};return s.useEffect(()=>{var h,M;if(!J){if(N===null&&!Fn(u)){(h=W.current)==null||h.call(W,N);return}_n(Ee.current,N)||(Ee.current=N,(M=W.current)==null||M.call(W,N))}},[J,N,u]),a.jsx(Tn,{id:`${r}`,pickerInputRef:p,isFocused:l,onKeyDown:ee,onMouseDown:f,onMouseUp:d,onFocus:T,onBlur:j,value:fe,icon:"calendar-month",onOpenPicker:E,fixedWidth:!1,onChange:()=>{},ariaLabelledBy:H,ariaDescribedBy:K,openButtonAriaLabel:me,disabled:J,isError:Ce,readOnly:Ae,placeholder:$,isCompact:m,onClickReset:De,showResetIcon:ge})};Yt.__docgenInfo={description:"",methods:[],displayName:"DateRangeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newDate: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"newDate"}],return:{name:"void"}}},description:""},activeSegment:{required:!0,tsType:{name:"DateSegmentEnum"},description:""},moveToNextSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},moveToPreviousSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"Array",elements:[{name:"Date"}],raw:"Date[]"},description:""},dateState:{required:!0,tsType:{name:"DdMmYyyyDigitParts"},description:""},internalValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},placeholder:{required:!0,tsType:{name:"string"},description:""},increaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},decreaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},resetActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},updateDateSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum, value: string) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"},{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},isError:{required:!1,tsType:{name:"boolean"},description:""},readonly:{required:!1,tsType:{name:"boolean"},description:""},isCompact:{required:!1,tsType:{name:"boolean"},description:""},onClickReset:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}},composes:["Omit"]};const We="start",Nt="end",[$e,Ct,ea]=tn,He=({id:r,label:p,labelId:l,required:c=!1,showLabelRequirement:f=!1,value:d,defaultValue:T,onChange:j,hasAction:H=!1,onValidate:K,onCancel:me,minDate:v,maxDate:P,disabledDates:b,disabled:g=!1,assistiveTextLabel:ie,errorMessage:E,assistiveAppearance:J="description",showAssistiveIcon:u=!1,assistiveTextLink:N,isError:I=!1,readonly:le=!1,width:A=Va,isCompact:G=!1,placeholder:Se="jj / mm / aaaa",showResetIcon:Ce=!1})=>{const[Ae,$]=s.useState(!1),[m,R]=s.useState(!1),[ge,z]=s.useState(!1),[W,Ee]=s.useState(void 0),fe=s.useRef(!1),q=s.useRef("start"),Q=s.useRef(null),ee=s.useRef(null),Ie=s.useRef(null),ve=s.useRef(null),Pe=xn(ve.current),_=s.useRef(j),De=l??`${r}-label`,h=`${r}-start-label`,M=`${r}-end-label`,te=`${r}-assistive-text`,C=I&&E||ie,oe=C&&!m,Ve=`${De} ${h}`,wt=`${De} ${M}`,Qe=oe?te:void 0;s.useEffect(()=>{_.current=j},[j]);const Le=(n=>{if(!n)return null;const[D,x]=n;return[D?be(D):null,x?be(x):null]})(d!==void 0?d:T),[ye,ce]=s.useState(Le??[null,null]),B=s.useRef(Le??[null,null]),{dateState:et,internalValue:Ke,increaseActiveSegmentValue:tt,decreaseActiveSegmentValue:at,resetActiveSegmentValue:_e,updateDateSegment:Te,updateFullDate:U,displayValue:bt,updateDisplayedDate:Re}=Xt(B.current[0]?be(B.current[0]):null,{minDate:v,maxDate:P,disabledDates:b}),{dateState:kt,internalValue:nt,increaseActiveSegmentValue:Ge,decreaseActiveSegmentValue:xt,resetActiveSegmentValue:e,updateDateSegment:t,updateFullDate:o,displayValue:y,updateDisplayedDate:w}=Xt(B.current[1]?be(B.current[1]):null,{minDate:v,maxDate:P,disabledDates:b}),[ue,O]=s.useState("start"),[ae,Y]=s.useState(Le),{moveToNextSegment:Z,moveToPreviousSegment:Me,setActiveDateSegment:he,activeDateSegment:X}=bn(),rt=n=>{q.current=n},Ht=n=>{Q.current=n},Pt=()=>fe.current,St=n=>{fe.current=n},Ga=()=>{rt(We),$(!0),!Pt()&&we(X)},za=()=>{rt(Nt),$(!0),!Pt()&&we(X)},Vt=()=>{he($e),$(!1),St(!1),Ht(null),H&&ge&&Wt()},Wa=()=>{rt(We),St(!0),R(!1)},$a=()=>{rt(Nt),St(!0),R(!1)},Lt=()=>{const n=q.current,D=ee.current,x=Ie.current,F=1,ne=Rn(),ze=n===We?(D==null?void 0:D.selectionStart)??0:(x==null?void 0:x.selectionStart)??0;ze<=ne[$e][F]+1?we($e):ze<=ne[Ct][F]+1?we(Ct):we(ea),fe.current=!1},we=s.useCallback(n=>{X!==n&&he(n);const D=q.current,x=3,F=n===$e?0:n===Ct?2+x:0+2*(2+x),ne=n===ea?F+4:F+2;kn(()=>{var ze,Ut;D&&(D===We?(ze=ee.current)==null||ze.setSelectionRange(F,ne):(Ut=Ie.current)==null||Ut.setSelectionRange(F,ne))})},[X,he]),At=s.useCallback(n=>{var x;H&&m&&z(!0);const D=B.current;it(D,n)||(B.current=n,ce(n),w(n[1]),Re(n[0]),U(n[0]),o(n[1]),(x=_.current)==null||x.call(_,n))},[w,Re,o,U,H,m]),Ua=n=>{if(n)if(ue==="start"){const D=[n,null];O("end"),At(D)}else{const[D]=B.current;if(D&&n<D)At([n,null]);else{const x=[D,n];At(x),O("start"),H||(Y(x),zt())}}},Za=s.useCallback(n=>{var ne;const D=n?be(n):null,x=B.current,F=[D,x[1]];it(x,F)||(B.current=F,ce(F),(ne=_.current)==null||ne.call(_,F))},[]),Xa=s.useCallback(n=>{var ne;const D=n?be(n):null,x=B.current,F=[x[0],D];it(x,F)||(B.current=F,ce(F),(ne=_.current)==null||ne.call(_,F))},[]),Kt=()=>{we(X)},Ja=()=>{if(m&&ge&&H){Gt();return}Et()},Gt=()=>{Wt(),Et()},Qa=()=>{Y(ye),U(ye[0]),o(ye[1]),zt()},zt=()=>{K==null||K(),z(!1),Et()},Et=()=>{R(!1),$(!1),he($e),O("start"),Ht(null)},Wt=()=>{var D;const n=ae??[null,null];B.current=n,ce(n),(D=_.current)==null||D.call(_,n),me==null||me(),z(!1),Re(n[0]),w(n[1]),U(n[0]),o(n[1])},$t=()=>{var D;const n=[null,null];B.current=n,ce(n),(D=_.current)==null||D.call(_,n),z(!1),Re(null),w(null),U(null),o(null)};return s.useEffect(()=>{B.current=ye},[ye]),s.useEffect(()=>{var x;if(!g)return;const n=B.current.some(F=>F!==null),D=[null,null];B.current=D,ce(D),Y(null),z(!1),R(!1),$(!1),O("start"),U(null),o(null),n&&((x=_.current)==null||x.call(_,null))},[g,U,o]),s.useEffect(()=>{if(g||d===void 0)return;const n=d?[d[0]?be(d[0]):null,d[1]?be(d[1]):null]:[null,null];it(B.current,n)||(B.current=n,ce(n))},[g,d]),s.useEffect(()=>{we(X)},[X,we]),s.useEffect(()=>{m&&d&&d[0]&&!d[1]&&O("end")},[m,d,w,Re]),s.useEffect(()=>{const n=ve.current;if(!n)return;const D=()=>{Ee(Math.round(n.getBoundingClientRect().width))};D();const x=new ResizeObserver(D);return x.observe(n),()=>{x.disconnect()}},[A]),a.jsxs("div",{className:xe["date-range-picker"],style:{width:A,minWidth:La},children:[a.jsx(Sn,{id:De,label:p,required:c,showLabelRequirement:f}),a.jsx("div",{className:xe["date-range-picker-dropdown"],children:a.jsx(En,{style:{width:W},isList:!1,isOpen:m,onClose:Ja,offset:8,overlayLevel:Pe,hasMaxWidth:!1,autofocus:!1,trigger:a.jsxs("div",{className:xe["date-range-picker-inputs"],ref:ve,role:"group","aria-labelledby":De,"data-is-disabled":g||void 0,onMouseDownCapture:g?n=>n.preventDefault():void 0,children:[a.jsx("span",{id:h,className:xe["visually-hidden"],children:"Date de début"}),a.jsx("div",{className:xe["date-range-picker-field"],children:a.jsx(Yt,{id:`${r}-start-input`,pickerInputRef:ee,isFocused:Ae,onKeyDown:Kt,onMouseDown:Wa,onMouseUp:Lt,onFocus:Ga,onBlur:Vt,value:Ke??null,moveToNextSegment:Z,moveToPreviousSegment:Me,onChange:Za,activeSegment:X,onOpenPicker:()=>{R(!m),O("start"),q.current=We},minDate:v,maxDate:P,disabledDates:b,disabled:g,dateState:et,internalValue:Ke,increaseActiveSegmentValue:tt,decreaseActiveSegmentValue:at,resetActiveSegmentValue:_e,updateDateSegment:Te,updateFullDate:U,displayValue:bt,ariaLabelledBy:Ve,ariaDescribedBy:Qe,openButtonAriaLabel:"Ouvrir le sélecteur de date de début",isError:I,readonly:le,placeholder:Se,isCompact:G,onClickReset:$t,showResetIcon:Ce})}),a.jsx(In,{className:xe["date-range-picker-separator"],name:"arrow-double-right",size:20}),a.jsx("span",{id:M,className:xe["visually-hidden"],children:"Date de fin"}),a.jsx("div",{className:xe["date-range-picker-field"],children:a.jsx(Yt,{id:`${r}-end-input`,pickerInputRef:Ie,isFocused:Ae,onKeyDown:Kt,onMouseDown:$a,onMouseUp:Lt,onFocus:za,onBlur:Vt,value:nt??null,moveToNextSegment:Z,moveToPreviousSegment:Me,onChange:Xa,activeSegment:X,onOpenPicker:()=>{R(!m),q.current=Nt,O("end")},minDate:v,maxDate:P,disabledDates:b,disabled:g,dateState:kt,internalValue:nt,increaseActiveSegmentValue:Ge,decreaseActiveSegmentValue:xt,resetActiveSegmentValue:e,updateDateSegment:t,updateFullDate:o,displayValue:y,ariaLabelledBy:wt,ariaDescribedBy:Qe,openButtonAriaLabel:"Ouvrir le sélecteur de date de fin",isError:I,readonly:le,placeholder:Se,isCompact:G,onClickReset:$t,showResetIcon:Ce})})]}),position:"bottom",children:a.jsx(Ka,{onValidate:Qa,onCancel:Gt,minDate:v,maxDate:P,disabledDates:b,isOpen:m,currentValue:ye,onChange:Ua,hasAction:H,selectionMode:ue,setInitialValue:n=>Y(n)})})}),oe&&a.jsx("div",{id:te,children:a.jsx(An,{label:C,appearance:I?"error":J,showIcon:u,href:N})})]})};He.__docgenInfo={description:"",methods:[],displayName:"DateRangePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},hasAction:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},isError:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"490px"',computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1}}};const yr={title:"Composants/DateRangePicker/DateRangePicker",component:He,tags:["autodocs"],argTypes:{width:{control:"text"}}},ta=r=>r?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(r):"aucune",jn=r=>r?`${r[0]?ta(r[0]):"Choisir une date début"} - ${r[1]?ta(r[1]):"Choisir une date fin"}`:"aucune",pe=(r,p)=>function(c){const[f,d]=s.useState(r),T=j=>{d(j)};return a.jsxs(a.Fragment,{children:[a.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée: ",jn(f)]}),a.jsx(He,{...c,...p,onChange:T,value:f})]})},Ye=new Date,Ne=[new Date(Ye.getFullYear(),Ye.getMonth(),Ye.getDate()),new Date(Ye.getFullYear(),Ye.getMonth(),Ye.getDate()+7)],Ft=r=>r.querySelectorAll("input"),L={args:{id:"date-range-picker",label:"Période",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasAction:!0,width:Va,required:!1,showLabelRequirement:!1,isCompact:!1,placeholder:"Choisir une date",showResetIcon:!1},render:pe(Ne)},lt={args:{...L.args,value:void 0},render:r=>{const{value:p,...l}=r;return a.jsx(He,{...l,defaultValue:Ne,onChange:()=>{}})}},ot={args:{...L.args,value:null},render:r=>{const[p,l]=s.useState(Ne);return a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("button",{onClick:()=>l([new Date(2026,5,1),new Date(2026,5,10)]),children:"Set range"}),a.jsx("button",{onClick:()=>l(null),children:"Clear"})]}),a.jsx(He,{...r,value:p,onChange:l})]})}},ct={args:{...L.args,width:La},render:pe(Ne)},ut={args:{...L.args,disabled:!0},render:pe(Ne),play:async({canvasElement:r})=>{await k(de(r).getByText("Date sélectionnée: aucune")).toBeInTheDocument()}},dt={args:L.args,tags:["!autodocs"],render:function(p){const[l,c]=s.useState(!1),[f,d]=s.useState(Ne);return a.jsxs(a.Fragment,{children:[a.jsx("button",{onClick:()=>c(!l),children:"Basculer la désactivation"}),a.jsx(He,{...p,disabled:l,value:f,onChange:d})]})},play:async({canvasElement:r})=>{const l=de(r).getByRole("button",{name:"Basculer la désactivation"}),c=Ft(r);await k(c[0]).not.toHaveValue(""),await V.click(l),await k(c[0]).toBeDisabled(),await V.click(l);for(const f of c)await k(f).toBeEnabled(),await k(f).toHaveValue("")}},pt={args:{...L.args,isError:!0,assistiveTextLabel:"Champ en erreur",assistiveAppearance:"error"},render:pe(Ne),play:async({canvasElement:r})=>{const[p,l]=Ft(r);k(p).toHaveAttribute("aria-describedby","date-range-picker-assistive-text"),k(l).toHaveAttribute("aria-describedby","date-range-picker-assistive-text")}},mt={tags:["!autodocs"],args:{...L.args,value:null},render:pe([null,null]),play:async({canvasElement:r})=>{const[p,l]=Ft(r);await k(p).toHaveAttribute("placeholder","Choisir une date"),await k(l).toHaveAttribute("placeholder","Choisir une date"),k(p).toBeInTheDocument(),k(l).toBeInTheDocument(),await V.click(p);for(const c of"15062026")await V.keyboard(c);await V.click(l);for(const c of"22062026")await V.keyboard(c);k(Jt(p)).toBe("15/06/2026"),k(Jt(l)).toBe("22/06/2026")}},gt={tags:["!autodocs"],args:{...L.args,value:null,hasAction:!0},render:pe([null,null]),play:async({canvasElement:r})=>{const l=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await V.click(l[0]);const c=await ht(),f=c.querySelector("[role='dialog']");k(f).toBeInTheDocument();const d=c.querySelectorAll(".day-cell:not([disabled])");k(d.length).toBeGreaterThan(1),await V.click(d[0]),await V.click(d[1]),await V.click(de(c).getByRole("button",{name:/confirmer/i})),await Fe(()=>{k(f).not.toBeInTheDocument()})}},ft={tags:["!autodocs"],args:{...L.args,value:null,minDate:new Date(2026,4,1),maxDate:new Date(2026,5,30),hasAction:!0},render:pe([new Date(2026,4,5),new Date(2026,4,12)]),play:async({canvasElement:r})=>{const l=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await V.click(l[0]);const c=await ht(),f=c.querySelector("[role='dialog']");k(f).toBeInTheDocument(),await Fe(()=>{const T=c.querySelector('.day-cell[data-datepicker-active="true"]');k(T).toBeInTheDocument(),k(T).toHaveFocus()});const d=c.querySelectorAll(".day-cell[disabled]");k(d.length).toBeGreaterThan(0)}},Dt={tags:["!autodocs"],args:{...L.args,value:null,disabledDates:[new Date(2026,4,12),new Date(2026,4,15),new Date(2026,4,20)],hasAction:!0},render:pe([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const l=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await V.click(l[0]);const c=await ht(),f=c.querySelector("[role='dialog']");k(f).toBeInTheDocument();const d=c.querySelectorAll(".day-cell[disabled]");k(d.length).toBeGreaterThanOrEqual(3)}},vt={args:{...L.args,value:null,readonly:!0,hasAction:!0},render:pe([new Date(2026,4,10),new Date(2026,4,18)])},yt={tags:["skip-ci","!autodocs"],args:{...L.args,value:null,hasAction:!0},render:pe([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const c=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0];await V.click(c);const f=await ht(),d=f.querySelector("[role='dialog']");k(d).toBeInTheDocument(),await V.tab(),await Fe(()=>{k(de(f).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await V.tab(),await Fe(()=>{k(de(f).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await V.tab(),await Fe(()=>{k(de(f).getByRole("button",{name:/année précédente/i})).toHaveFocus()}),await V.keyboard(en),await Fe(()=>{k(f).not.toBeInTheDocument(),k(c).toHaveFocus()})}};var aa,na,ra;L.parameters={...L.parameters,docs:{...(aa=L.parameters)==null?void 0:aa.docs,source:{originalSource:`{
  args: {
    id: "date-range-picker",
    label: "Période",
    value: null,
    assistiveAppearance: "description",
    assistiveTextLabel: "Assistive text",
    showAssistiveIcon: true,
    readonly: false,
    hasAction: true,
    width: DATERANGEPICKER_DEFAULT_WIDTH,
    required: false,
    showLabelRequirement: false,
    isCompact: false,
    placeholder: "Choisir une date",
    showResetIcon: false
  },
  render: buildRender(defaultRange)
}`,...(ra=(na=L.parameters)==null?void 0:na.docs)==null?void 0:ra.source}}};var sa,ia,la;lt.parameters={...lt.parameters,docs:{...(sa=lt.parameters)==null?void 0:sa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined
  },
  render: args => {
    const {
      value: _ignored,
      ...rest
    } = args;
    void _ignored;
    return <DateRangePicker {...rest} defaultValue={defaultRange} onChange={() => {}} />;
  }
}`,...(la=(ia=lt.parameters)==null?void 0:ia.docs)==null?void 0:la.source}}};var oa,ca,ua;ot.parameters={...ot.parameters,docs:{...(oa=ot.parameters)==null?void 0:oa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null
  },
  render: args => {
    const [date, setDate] = useState<DateRangeValue>(defaultRange);
    return <>
        <div style={{
        display: "flex",
        gap: 8
      }}>
          <button onClick={() => setDate([new Date(2026, 5, 1), new Date(2026, 5, 10)])}>Set range</button>
          <button onClick={() => setDate(null)}>Clear</button>
        </div>
        <DateRangePicker {...args} value={date} onChange={setDate} />
      </>;
  }
}`,...(ua=(ca=ot.parameters)==null?void 0:ca.docs)==null?void 0:ua.source}}};var da,pa,ma;ct.parameters={...ct.parameters,docs:{...(da=ct.parameters)==null?void 0:da.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH
  },
  render: buildRender(defaultRange)
}`,...(ma=(pa=ct.parameters)==null?void 0:pa.docs)==null?void 0:ma.source}}};var ga,fa,Da;ut.parameters={...ut.parameters,docs:{...(ga=ut.parameters)==null?void 0:ga.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: buildRender(defaultRange),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("Date sélectionnée: aucune")).toBeInTheDocument();
  }
}`,...(Da=(fa=ut.parameters)==null?void 0:fa.docs)==null?void 0:Da.source}}};var va,ya,ha;dt.parameters={...dt.parameters,docs:{...(va=dt.parameters)==null?void 0:va.docs,source:{originalSource:`{
  args: Default.args,
  tags: ["!autodocs"],
  render: function Render(args) {
    const [disabled, setDisabled] = useState(false);
    const [value, setValue] = useState<DateRangeValue>(defaultRange);
    return <>
        <button onClick={() => setDisabled(!disabled)}>Basculer la désactivation</button>
        <DateRangePicker {...args} disabled={disabled} value={value} onChange={setValue} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", {
      name: "Basculer la désactivation"
    });
    const fields = getRangeInputs(canvasElement);
    await expect(fields[0]).not.toHaveValue("");
    await userEvent.click(toggle);
    await expect(fields[0]).toBeDisabled();
    await userEvent.click(toggle);
    for (const field of fields) {
      await expect(field).toBeEnabled();
      await expect(field).toHaveValue("");
    }
  }
}`,...(ha=(ya=dt.parameters)==null?void 0:ya.docs)==null?void 0:ha.source}}};var wa,ba,ka;pt.parameters={...pt.parameters,docs:{...(wa=pt.parameters)==null?void 0:wa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    assistiveTextLabel: "Champ en erreur",
    assistiveAppearance: "error"
  },
  render: buildRender(defaultRange),
  play: async ({
    canvasElement
  }) => {
    const [startInput, endInput] = getRangeInputs(canvasElement);
    expect(startInput).toHaveAttribute("aria-describedby", "date-range-picker-assistive-text");
    expect(endInput).toHaveAttribute("aria-describedby", "date-range-picker-assistive-text");
  }
}`,...(ka=(ba=pt.parameters)==null?void 0:ba.docs)==null?void 0:ka.source}}};var xa,Sa,Aa;mt.parameters={...mt.parameters,docs:{...(xa=mt.parameters)==null?void 0:xa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null
  },
  render: buildRender([null, null]),
  play: async ({
    canvasElement
  }) => {
    const [startInput, endInput] = getRangeInputs(canvasElement);
    await expect(startInput).toHaveAttribute("placeholder", "Choisir une date");
    await expect(endInput).toHaveAttribute("placeholder", "Choisir une date");
    expect(startInput).toBeInTheDocument();
    expect(endInput).toBeInTheDocument();
    await userEvent.click(startInput as HTMLElement);
    for (const digit of "15062026") {
      await userEvent.keyboard(digit);
    }
    await userEvent.click(endInput as HTMLElement);
    for (const digit of "22062026") {
      await userEvent.keyboard(digit);
    }
    expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe("15/06/2026");
    expect(normalizedDateInputValue(endInput as HTMLInputElement)).toBe("22/06/2026");
  }
}`,...(Aa=(Sa=mt.parameters)==null?void 0:Sa.docs)==null?void 0:Aa.source}}};var Ea,Ia,_a;gt.parameters={...gt.parameters,docs:{...(Ea=gt.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasAction: true
  },
  render: buildRender([null, null]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    await userEvent.click(openButtons[0]);
    const dropdown = await getDropdown();
    const datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    const dayButtons = dropdown.querySelectorAll(".day-cell:not([disabled])");
    expect(dayButtons.length).toBeGreaterThan(1);
    await userEvent.click(dayButtons[0] as HTMLElement);
    await userEvent.click(dayButtons[1] as HTMLElement);
    await userEvent.click(within(dropdown).getByRole("button", {
      name: /confirmer/i
    }));
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
    });
  }
}`,...(_a=(Ia=gt.parameters)==null?void 0:Ia.docs)==null?void 0:_a.source}}};var Ta,Ra,Ma;ft.parameters={...ft.parameters,docs:{...(Ta=ft.parameters)==null?void 0:Ta.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    minDate: new Date(2026, 4, 1),
    maxDate: new Date(2026, 5, 30),
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 5), new Date(2026, 4, 12)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    await userEvent.click(openButtons[0]);
    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBeGreaterThan(0);
  }
}`,...(Ma=(Ra=ft.parameters)==null?void 0:Ra.docs)==null?void 0:Ma.source}}};var Ba,Na,Ca;Dt.parameters={...Dt.parameters,docs:{...(Ba=Dt.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    disabledDates: [new Date(2026, 4, 12), new Date(2026, 4, 15), new Date(2026, 4, 20)],
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    await userEvent.click(openButtons[0]);
    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBeGreaterThanOrEqual(3);
  }
}`,...(Ca=(Na=Dt.parameters)==null?void 0:Na.docs)==null?void 0:Ca.source}}};var Oa,Ya,Fa;vt.parameters={...vt.parameters,docs:{...(Oa=vt.parameters)==null?void 0:Oa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)])
}`,...(Fa=(Ya=vt.parameters)==null?void 0:Ya.docs)==null?void 0:Fa.source}}};var ja,qa,Ha;yt.parameters={...yt.parameters,docs:{...(ja=yt.parameters)==null?void 0:ja.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const openButtons = canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    });
    const firstOpenButton = openButtons[0];
    await userEvent.click(firstOpenButton);
    const dropdown = await getDropdown();
    const dialog = dropdown.querySelector("[role='dialog']");
    expect(dialog).toBeInTheDocument();
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /^annuler$/i
      })).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /^confirmer$/i
      })).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /année précédente/i
      })).toHaveFocus();
    });
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(firstOpenButton).toHaveFocus();
    });
  }
}`,...(Ha=(qa=yt.parameters)==null?void 0:qa.docs)==null?void 0:Ha.source}}};const hr=["Default","UncontrolledDefaultValue","ControlledPropUpdate","MinWidth","Disabled","ClearsRangeOnDisable","Error","EmptyValue","WithAction","WithMinMax","DisabledDates","Readonly","TabNavigation"];export{dt as ClearsRangeOnDisable,ot as ControlledPropUpdate,L as Default,ut as Disabled,Dt as DisabledDates,mt as EmptyValue,pt as Error,ct as MinWidth,vt as Readonly,yt as TabNavigation,lt as UncontrolledDefaultValue,gt as WithAction,ft as WithMinMax,hr as __namedExportsOrder,yr as default};
