import{r as i,p as s,j as a,e as ke,q as ee,c as Be,D as Rt,x as Bt,t as an,L as nn,f as rn,I as sn,A as on,w as ln}from"./iframe-7ZJ682ZP.js";import{d as cn}from"./keyboard-test.constants-Dt5VS2yg.js";import{L as un,M as dn,v as qt,N as pn,s as $e,w as mn,o as Ue,i as Ht,u as gn,a as yn,b as fn,c as vn,d as Dn,f as wn,h as hn,O as te,k as bn,n as Xt,p as kn,t as xn,q as Mt,x as En,y as it,z as An,A as Sn,B as Tn,C as Jt,P as xe,D as _n,Q as ot,G as Ye,J as Qt}from"./DatePicker.stories.util-B0W1dZ9h.js";import{w as In}from"./animation-BebxwkA_.js";import{a as Rn,B as Bn,f as Ce,c as Mn}from"./picker.utils-jLlrZIcN.js";import{w as Ft}from"./animation-DwV-fHIC.js";import{E as jt,S as Ct,a as Ze,A as Ne,c as Oe,d as Xe,B as Fn,D as jn}from"./keyboard.constants-BbEVZD1I.js";import{B as Nt}from"./Button-DbjfTbCR.js";import"./preload-helper-Dp1pzeXC.js";const Ka="490px",za="320px";function Cn(r){const{viewDate:p,selectedDates:l,minDate:o,maxDate:y,disabledDates:d}=r,b=un(p),M=dn(b),C=qt(b,-M),V=pn(p),ue=$e(new Date);return Array.from({length:V}).map((ie,U)=>{const u=qt(C,U),K=mn(u,p),X=!!(l!=null&&l[0])&&Ue(u,l[0]),k=!!(l!=null&&l[1])&&Ue(u,l[1]),de=X||k,E=Ue(u,ue),z=Nn(u,l);let c="default";return K?de?c="selected":E&&(c="today"):c="prev/next",{date:u,label:`${u.getDate()}`,cellType:c,isDisabled:Ht({date:u,minDate:o,maxDate:y,disabledDates:d}),isInRange:z}})}function Nn(r,p){if(p===null)return!1;const[l,o]=p;if(l===null||o===null)return!1;const y=$e(l),d=$e(o),b=$e(r);return b>=y&&b<=d}const Ee={"date-range-picker":"_date-range-picker_z2x5f_1","date-range-picker-dropdown":"_date-range-picker-dropdown_z2x5f_7","date-range-picker-inputs":"_date-range-picker-inputs_z2x5f_14","date-range-picker-field":"_date-range-picker-field_z2x5f_22","date-range-picker-separator":"_date-range-picker-separator_z2x5f_33","visually-hidden":"_visually-hidden_z2x5f_39"},On="_weekday_1t9pj_96",h={"rte-datepicker-dropdown":"_rte-datepicker-dropdown_1t9pj_1","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1t9pj_20","nav-left":"_nav-left_1t9pj_34","nav-right":"_nav-right_1t9pj_35","month-label":"_month-label_1t9pj_46","rte-datepicker-dropdown-content":"_rte-datepicker-dropdown-content_1t9pj_77","today-button-wrapper":"_today-button-wrapper_1t9pj_83","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1t9pj_88",weekday:On,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1t9pj_108","rte-datepicker-day-grid__range-links":"_rte-datepicker-day-grid__range-links_1t9pj_115","rte-datepicker-day-grid__cells":"_rte-datepicker-day-grid__cells_1t9pj_115","day-cell-range-links":"_day-cell-range-links_1t9pj_131","rte-date-rangepicker-link":"_rte-date-rangepicker-link_1t9pj_141","day-cell":"_day-cell_1t9pj_131","day-cell__label":"_day-cell__label_1t9pj_264","day-cell__surface":"_day-cell__surface_1t9pj_268","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1t9pj_388","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1t9pj_402","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1t9pj_403","month-cell":"_month-cell_1t9pj_410","month-cell__label":"_month-cell__label_1t9pj_445","year-cell":"_year-cell_1t9pj_507","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1t9pj_594"},Ga=({isOpen:r,currentValue:p,hasAction:l,onValidate:o,onCancel:y,minDate:d,maxDate:b,disabledDates:M,onChange:C,selectionMode:V="start",setInitialValue:ue,hasTodayButton:ie,todayText:U})=>{const[u,K]=i.useState(s.DAY),X=i.useRef(null),[k,de]=i.useState(p),[E,z]=i.useState(null),[c,G]=i.useState(null),N=i.useMemo(()=>(c==null?void 0:c[0])||(k==null?void 0:k[0])||null,[c,k]),W=i.useMemo(()=>(c==null?void 0:c[1])||(k==null?void 0:k[1])||null,[c,k]);gn(X,r,u);const{viewDate:T,setViewDate:pe,getNextDateForDayNavigation:ge,getNextDateForCompactNavigation:H}=yn(N?N??new Date:new Date),[P,re]=i.useState(!1),[w,B]=i.useState(N?N??T:T),Ae=Ht({date:new Date,minDate:d,maxDate:b,disabledDates:M}),oe=i.useMemo(()=>({minDate:d,maxDate:b,disabledDates:M}),[d,b,M]),J=e=>{const t=ge(e);fe(t)},ye=(e,t)=>{const m=H(e,t);fe(m)},fe=e=>{const t=xn({anchorDay:null,viewDate:e,constraints:oe});t!==null&&B(t)},me=i.useMemo(()=>{const e=T??k??new Date,t=u;return u===s.DAY?fn(e):t===s.MONTH?vn(e):Dn(e)},[u,T,k]),v=i.useMemo(()=>Cn({viewDate:T,selectedDates:c??k,minDate:d,maxDate:b,disabledDates:M}),[c,k,T,d,b,M]),_=i.useMemo(()=>wn({viewDate:T,selectedDate:c?c[0]:k?k[0]:null,minDate:d,maxDate:b,disabledDates:M}),[c,k,T,d,b,M]),A=i.useMemo(()=>hn({viewDate:T,selectedDate:c?c[0]:k?k[0]:null,minDate:d,maxDate:b,disabledDates:M}),[c,k,T,d,b,M]),R=()=>{u===s.DAY?(K(s.MONTH),he()):u===s.MONTH?(K(s.YEAR),Fe()):(K(s.DAY),we())},Q=e=>{const t=kn({date:e,constraints:oe});t!==null&&(pe(t),re(!0),l?(V==="start"?G([t,null]):c?t<c[0]?G([t,null]):G([c[0],t]):k&&(t>=k[0]?G([k[0],t]):G([t,null])),B(t),C==null||C(t)):(V==="start"?(re(!0),G([t,null])):c&&t<c[0]?G([t,null]):(re(!1),G(null),de([c?c[0]:null,t]),o==null||o()),B(t),C==null||C(t)))},Me=e=>{z(e)},He=e=>{const t=new Date(T.getFullYear(),e,1);pe(t),B(t),K(s.DAY),we()},Pe=e=>{const t=new Date(e,T.getMonth(),1);pe(t),B(t),K(s.MONTH),he()},Qe=()=>{z(null)},bt=e=>{if(e.key==="Escape"){y==null||y();return}const t=u;t===s.DAY?kt(e):t===s.MONTH?et(e):Lt(e)},kt=e=>{if(!Le(e.target))return;if(e.stopPropagation(),[jt,Ct].includes(e.key)){e.preventDefault();const m=w,f=v.find(S=>Ue(S.date,m));f&&!f.isDisabled&&Q(m);return}[Ze,Ne,Oe,Xe].includes(e.key)&&(e.preventDefault(),O(e.key))},et=e=>{if(!ve(e.target))return;if(e.stopPropagation(),[jt,Ct].includes(e.key)){e.preventDefault();const m=w.getMonth(),f=_.find(S=>S.monthIndex===m);f&&!f.isDisabled&&He(m);return}[Ze,Ne,Oe,Xe].includes(e.key)&&(e.preventDefault(),xt(e.key))},Lt=e=>{if(!Se(e.target))return;if(e.stopPropagation(),[jt,Ct].includes(e.key)){e.preventDefault();const m=w.getFullYear(),f=A.find(S=>S.year===m);f&&!f.isDisabled&&Pe(m);return}[Ze,Ne,Oe,Xe].includes(e.key)&&(e.preventDefault(),tt(e.key))},Vt=()=>{Q(new Date),K(s.DAY),we({skipIfFocusLeftMenu:!0})},Le=e=>e instanceof HTMLElement?e.matches("button.day-cell")&&e.closest(".rte-datepicker-day-grid")!==null:!1,ve=e=>e instanceof HTMLElement?e.matches("button.month-cell")&&e.closest(".rte-datepicker-month-grid")!==null:!1,Se=e=>e instanceof HTMLElement?e.matches("button.year-cell")&&e.closest(".rte-datepicker-year-grid")!==null:!1,O=e=>{const t=v,m=Xt(t,w);if(m<0)return;const f=Mt(e,"day"),S=Math.abs(f)===7?7:1,le=f>0?1:-1;let L=m+f;for(;L>=0&&L<t.length&&t[L].isDisabled;)L+=le*S;if(L<0||L>=t.length){const j=$e(qt(w,f));if(Et(j))return;Ve(j),we();return}const F=t[L].date;B(F),z(F),we()},xt=e=>{const t=_,m=w.getMonth(),f=t.findIndex(Re=>Re.monthIndex===m);if(f<0)return;const S=Mt(e,"monthYear"),le=En(w,S);if(le.getFullYear()!==T.getFullYear()){Ve(le),he();return}const L=3,F=t.length;let j=it({currentIndex:f,key:e,columnCount:L,cellCount:F}),Z=0;for(;j!==null&&t[j].isDisabled&&Z<F;)j=it({currentIndex:j,key:e,columnCount:L,cellCount:F}),Z+=1;if(j===null||t[j].isDisabled)return;const Ie=t[j].monthIndex;B(new Date(T.getFullYear(),Ie,1)),he()},tt=e=>{const t=A,m=w.getFullYear(),f=t.findIndex(Ke=>Ke.year===m);if(f<0)return;const S=Mt(e,"monthYear"),le=m+S;if(!t.map(Ke=>Ke.year).includes(le)){Ve(new Date(le,0,1)),Fe();return}const F=3,j=t.length;let Z=it({currentIndex:f,key:e,columnCount:F,cellCount:j}),Ie=0;for(;Z!==null&&t[Z].isDisabled&&Ie<j;)Z=it({currentIndex:Z,key:e,columnCount:F,cellCount:j}),Ie+=1;if(Z===null||t[Z].isDisabled)return;const Re=t[Z].year;B(new Date(Re,0,1)),Fe()},Et=e=>Ht({date:e,...oe}),at=e=>!N||!W||P?!1:V==="end"&&E?E<N?e>=N&&e<=W:!1:e>=N&&e<=W,nt=e=>N?e.toDateString()===N.toDateString():!1,rt=e=>W?e.toDateString()===W.toDateString():!1,De=e=>{if(P){if(!c)return!1;const[t,m]=c;if(t&&!m&&E)return E===e&&e===t?!1:e>=t&&e<=E;if(m&&t){if(E&&V==="end"){if(E===e&&e===m)return!1;if(E>=t)return e>=t&&e<=E}return e>=t&&e<=m}return!1}return!!(V==="end"&&N&&E&&e>=N&&e<=E)},st=e=>{if(V==="start"){if(c&&c[1])return e.toDateString()===c[1].toDateString()}else if(E)return e.toDateString()===E.toDateString();return!1},Te=e=>{if(V==="start"){if(E)return e.toDateString()===E.toDateString()}else if(c&&c[0])return e.toDateString()===c[0].toDateString();return!1},we=({skipIfFocusLeftMenu:e=!1}={})=>{Ft(()=>{const t=X.current,m=document.activeElement;if(e&&m!==document.body&&!(t!=null&&t.contains(m)))return;const f=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');f==null||f.focus()})},he=()=>{Ft(()=>{const e=X.current,t=e==null?void 0:e.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},Fe=()=>{Ft(()=>{const e=X.current,t=e==null?void 0:e.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},At=()=>{re(!1),de([c?c[0]:null,c?c[1]:null]),o==null||o()},St=(e,t)=>Ue(e,t)?0:-1,Tt=e=>e===w.getMonth()?0:-1,_e=e=>e===w.getFullYear()?0:-1,Ve=e=>{const t=oe;let m=null;u===s.DAY?m=An({focusTargetDay:e,constraints:t}):u===s.MONTH?m=Sn({focusTargetMonthStart:e,constraints:t}):m=Tn({focusTargetYear:e.getFullYear(),constraints:t}),m!==null&&(pe(m.viewDate),B(m.menuInitialActiveDate))},je=()=>{y==null||y()};return i.useEffect(()=>{de(p)},[p]),i.useEffect(()=>{r&&((()=>{p!=null&&p[0]&&!(p!=null&&p[1])&&(re(!0),G([p[0],null]))})(),u===s.DAY?we():u===s.MONTH?he():Fe())},[r,p,ue,u]),i.useEffect(()=>{(()=>{if(u===s.DAY){const t=v;if(Xt(t,w)>=0)return;const f=t.find(S=>!S.isDisabled);f&&B(f.date)}else if(u===s.MONTH){const t=_,m=w.getMonth();if(t.some(S=>S.monthIndex===m&&!S.isDisabled&&T.getFullYear()===w.getFullYear()))return;const f=t.find(S=>!S.isDisabled);f&&B(new Date(T.getFullYear(),f.monthIndex,1))}else{const t=A,m=w.getFullYear();if(t.some(S=>S.year===m&&!S.isDisabled))return;const f=t.find(S=>!S.isDisabled);f&&B(new Date(f.year,0,1))}})()},[T,w,u,v,_,A]),a.jsxs("div",{ref:X,className:h["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:bt,children:[a.jsxs("div",{className:h["rte-datepicker-dropdown-content"],children:[a.jsxs("div",{className:h["rte-datepicker-dropdown-header"],children:[a.jsx("div",{className:h["nav-left"],children:u===s.DAY?a.jsxs(a.Fragment,{children:[a.jsx(ke,{name:"arrow-double-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente",tabIndex:te,"data-datepicker-tab":ee.navPrevYear,onClick:()=>J("prevYear")}),a.jsx(ke,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois précédent",tabIndex:te,"data-datepicker-tab":ee.navPrevMonth,onClick:()=>J("prevMonth")})]}):u===s.MONTH?a.jsx(ke,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente",tabIndex:te,"data-datepicker-tab":ee.navPrevCompact,onClick:()=>ye("previous","month")}):a.jsx(ke,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie précédente",tabIndex:te,"data-datepicker-tab":ee.navPrevCompact,onClick:()=>ye("previous","year")})}),u===s.YEAR?a.jsx("span",{className:Be(h["month-label"],"month-label-static"),children:me}):a.jsx("button",{className:h["month-label"],onClick:R,"aria-label":`Changer de vue, ${me} , appuyer pour voir les ${u===s.DAY?"mois":"années"}`,tabIndex:te,"data-datepicker-tab":ee.monthLabel,children:me}),a.jsx("div",{className:h["nav-right"],children:u===s.DAY?a.jsxs(a.Fragment,{children:[a.jsx(ke,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois suivant",tabIndex:te,"data-datepicker-tab":ee.navNextMonth,onClick:()=>J("nextMonth")}),a.jsx(ke,{name:"arrow-double-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante",tabIndex:te,"data-datepicker-tab":ee.navNextYear,onClick:()=>J("nextYear")})]}):u===s.MONTH?a.jsx(ke,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante",tabIndex:te,"data-datepicker-tab":ee.navNextCompact,onClick:()=>ye("next","month")}):a.jsx(ke,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie suivante",tabIndex:te,"data-datepicker-tab":ee.navNextCompact,onClick:()=>ye("next","year")})})]}),ie&&a.jsx("div",{className:h["today-button-wrapper"],children:a.jsx(Nt,{appearance:"brand",hierarchy:"transparent",label:U,size:"s",tabIndex:te,"data-datepicker-tab":ee.today,disabled:Ae,onClick:Vt})}),u===s.DAY?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:h["rte-datepicker-weekdays"],"aria-hidden":"true",children:bn().map((e,t)=>a.jsx("div",{className:h.weekday,children:e},t))}),a.jsx(Rt,{appearance:"brand"}),a.jsxs("div",{className:Be(h["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[a.jsx("div",{className:h["rte-datepicker-day-grid__range-links"],"aria-hidden":"true",children:v.map((e,t)=>a.jsxs("div",{className:h["day-cell-range-links"],"data-cell-type":e.cellType,"data-in-range":at(e.date)||void 0,"data-in-preview":De(e.date)||void 0,"data-first-in-preview":Te(e.date)||void 0,"data-last-in-preview":st(e.date)||void 0,"data-first-in-range":nt(e.date)||void 0,"data-last-in-range":rt(e.date)||void 0,"data-day-hovered":(E==null?void 0:E.toDateString())===e.date.toDateString()||void 0,children:[t%7===0&&a.jsx("div",{className:h["rte-date-rangepicker-link"],"data-position":"start-line"}),a.jsx("div",{className:h["rte-date-rangepicker-link"],"data-position":"start-cell"}),a.jsx("div",{className:h["rte-date-rangepicker-link"],"data-position":"end-cell"}),t%7===6&&a.jsx("div",{className:h["rte-date-rangepicker-link"],"data-position":"end-line"})]},e.date.toISOString()))}),a.jsx("div",{className:h["rte-datepicker-day-grid__cells"],children:v.map((e,t)=>a.jsxs("button",{type:"button",className:Be(h["day-cell"],"day-cell"),role:"gridcell",onMouseEnter:()=>Me(e.date),onMouseLeave:()=>Qe(),onClick:()=>Q(e.date),"aria-selected":e.cellType==="selected"||void 0,tabIndex:St(e.date,w),disabled:e.isDisabled,"data-cell-type":e.cellType,"data-datepicker-active":(w==null?void 0:w.toDateString())===e.date.toDateString()||void 0,"data-index":t,"data-in-range":at(e.date)||void 0,"data-in-preview":De(e.date)||void 0,"data-first-in-preview":Te(e.date)||void 0,"data-last-in-preview":st(e.date)||void 0,"data-first-in-range":nt(e.date)||void 0,"data-last-in-range":rt(e.date)||void 0,children:[a.jsx("span",{className:h["day-cell__surface"],"aria-hidden":"true"}),a.jsx("span",{className:h["day-cell__label"],children:e.label})]},e.date.toISOString()))})]})]}):u===s.MONTH?a.jsxs(a.Fragment,{children:[a.jsx(Rt,{appearance:"brand"}),a.jsx("p",{className:h["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),a.jsx("div",{className:Be(h["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:_.map(e=>a.jsx("button",{type:"button",className:Be(h["month-cell"],"month-cell"),role:"gridcell","aria-selected":e.isSelected,tabIndex:Tt(e.monthIndex),"data-cell-month-index":e.monthIndex,"data-active-date-month":T.getMonth(),"data-active-date-year":w.getFullYear(),"data-active-view-year":T.getFullYear(),"data-datepicker-active":e.monthIndex===w.getMonth()&&T.getFullYear()===w.getFullYear()?!0:void 0,"data-current":e.isCurrent,disabled:e.isDisabled,"data-selected":e.isSelected,onClick:()=>He(e.monthIndex),children:a.jsx("span",{className:h["month-cell__label"],children:e.label})},e.monthIndex))})]}):a.jsxs(a.Fragment,{children:[a.jsx(Rt,{appearance:"brand"}),a.jsx("p",{className:h["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),a.jsx("div",{className:Be(h["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:A.map(e=>a.jsx("button",{type:"button",className:Be(h["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(w==null?void 0:w.getFullYear())===e.year||null,"data-current":e.isCurrent,tabIndex:_e(e.year),"data-selected":e.isSelected,"aria-selected":e.isSelected,disabled:e.isDisabled,onClick:()=>Pe(e.year),children:e.label},e.year))})]})]}),l&&a.jsxs("div",{className:h["rte-datepicker-dropdown-actions"],children:[a.jsx(Nt,{label:"Annuler",size:"s",hierarchy:"transparent",tabIndex:te,"data-datepicker-tab":ee.cancel,onClick:je}),a.jsx(Nt,{label:"Confirmer",size:"s",hierarchy:"transparent",tabIndex:te,"data-datepicker-tab":ee.confirm,onClick:At})]})]})};Ga.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"[Date | null, Date | null] | null",elements:[{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},{name:"null"}]},description:""},hasAction:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},selectionMode:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},setInitialValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: [Date | null, Date | null]) => void",signature:{arguments:[{type:{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""}}};const Yn=/^\d*$/,qn=r=>r.dayDigits===""&&r.monthDigits===""&&r.yearDigits==="",Pt=({id:r,pickerInputRef:p,isFocused:l,onKeyDown:o,onMouseDown:y,onMouseUp:d,onFocus:b,onBlur:M,ariaLabelledBy:C,ariaDescribedBy:V,openButtonAriaLabel:ue,value:ie,onChange:U,activeSegment:u,moveToNextSegment:K,moveToPreviousSegment:X,onOpenPicker:k,disabled:de,dateState:E,internalValue:z,increaseActiveSegmentValue:c,decreaseActiveSegmentValue:G,resetActiveSegmentValue:N,updateDateSegment:W,displayValue:T,isError:pe,readonly:ge})=>{const H=i.useRef(null),P=i.useRef(U),re=i.useRef(ie??null),w=i.useMemo(()=>T,[T]),B=v=>{H.current=v},Ae=()=>H.current;i.useEffect(()=>{P.current=U},[U]);const oe=v=>{const _=v.key;if(o==null||o(v),[Oe,Xe,Ze,Ne,Fn,jn].includes(_)){v.preventDefault(),me(_);return}if(Yn.test(_))v.preventDefault(),J(_);else return},J=v=>{const _=u===s.DAY?"day":u===s.MONTH?"month":"year",A=E[`${_}Digits`];u===s.YEAR?ye(A,v):fe(A,v)},ye=(v,_)=>{const A=Array.from(v).findIndex(R=>R!=="0");if(A===0&&B(null),Ae()===s.YEAR){const R=v.slice(A)+_,Q=Bt[s.YEAR],Me=Ce(Math.min(Number(R),Q),s.YEAR);W(s.YEAR,Me)}else{B(s.YEAR);const R=Ce(Number(_),s.YEAR);W(s.YEAR,R)}},fe=(v,_)=>{if(Array.from(v).findIndex(R=>R!=="0")===0&&B(null),u===s.MONTH)if(Ae()===s.MONTH){const R=v+_,Q=Ce(Math.min(Number(R),Bt[s.MONTH]),s.MONTH);W(s.MONTH,Q),K()}else{B(s.MONTH);const R=Ce(Number(_),s.MONTH);W(s.MONTH,R)}else if(Ae()===s.DAY){const R=v+_,Q=Ce(Math.min(Number(R),Bt[s.DAY]),s.DAY);W(s.DAY,Q),K()}else{B(s.DAY);const R=Ce(Number(_),s.DAY);W(s.DAY,R)}},me=v=>{[Ze,Ne].includes(v)?(H.current=null,v===Ne?K():X()):[Oe,Xe].includes(v)?v===Oe?c(u):G(u):N(u)};return i.useEffect(()=>{var v,_;if(z===null&&!qn(E)){(v=P.current)==null||v.call(P,z);return}Rn(re.current,z)||(re.current=z,(_=P.current)==null||_.call(P,z))},[z,E]),a.jsx(Bn,{id:`${r}`,pickerInputRef:p,isFocused:l,onKeyDown:oe,onMouseDown:y,onMouseUp:d,onFocus:b,onBlur:M,value:w,icon:"calendar-month",onOpenPicker:k,fixedWidth:!1,onChange:()=>{},ariaLabelledBy:C,ariaDescribedBy:V,openButtonAriaLabel:ue,disabled:de,isError:pe,readOnly:ge})};Pt.__docgenInfo={description:"",methods:[],displayName:"DateRangeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newDate: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"newDate"}],return:{name:"void"}}},description:""},activeSegment:{required:!0,tsType:{name:"DateSegmentEnum"},description:""},moveToNextSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},moveToPreviousSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"Array",elements:[{name:"Date"}],raw:"Date[]"},description:""},dateState:{required:!0,tsType:{name:"DdMmYyyyDigitParts"},description:""},internalValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},increaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},decreaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},resetActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},updateDateSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum, value: string) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"},{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},isError:{required:!1,tsType:{name:"boolean"},description:""},readonly:{required:!1,tsType:{name:"boolean"},description:""}},composes:["Omit"]};const Ge="start",Ot="end",[We,Yt,ea]=ln,Je=({id:r,label:p,labelId:l,required:o=!1,showLabelRequirement:y=!1,value:d,defaultValue:b,onChange:M,hasAction:C=!1,onValidate:V,onCancel:ue,minDate:ie,maxDate:U,disabledDates:u,disabled:K=!1,assistiveTextLabel:X,errorMessage:k,assistiveAppearance:de="description",showAssistiveIcon:E=!1,assistiveTextLink:z,isError:c=!1,readonly:G=!1,width:N=Ka,hasTodayButton:W=!1,todayText:T="Aujourd'hui"})=>{const[pe,ge]=i.useState(!1),[H,P]=i.useState(!1),[re,w]=i.useState(!1),[B,Ae]=i.useState(void 0),oe=i.useRef(!1),J=i.useRef("start"),ye=i.useRef(null),fe=i.useRef(null),me=i.useRef(null),v=i.useRef(null),_=an(v.current),A=i.useRef(M),R=l??`${r}-label`,Q=`${r}-start-label`,Me=`${r}-end-label`,He=`${r}-assistive-text`,Pe=c&&k||X,Qe=Pe&&!H,bt=`${R} ${Q}`,kt=`${R} ${Me}`,et=Qe?He:void 0;i.useEffect(()=>{A.current=M},[M]);const Le=(n=>{if(!n)return null;const[x,I]=n;return[x?xe(x):null,I?xe(I):null]})(d!==void 0?d:b),[ve,Se]=i.useState(Le??[null,null]),O=i.useRef(Le??[null,null]),{dateState:xt,internalValue:tt,increaseActiveSegmentValue:Et,decreaseActiveSegmentValue:at,resetActiveSegmentValue:nt,updateDateSegment:rt,updateFullDate:De,displayValue:st,updateDisplayedDate:Te}=Jt(O.current[0]?xe(O.current[0]):null,{minDate:ie,maxDate:U,disabledDates:u}),{dateState:we,internalValue:he,increaseActiveSegmentValue:Fe,decreaseActiveSegmentValue:At,resetActiveSegmentValue:St,updateDateSegment:Tt,updateFullDate:_e,displayValue:Ve,updateDisplayedDate:je}=Jt(O.current[1]?xe(O.current[1]):null,{minDate:ie,maxDate:U,disabledDates:u}),[e,t]=i.useState("start"),[m,f]=i.useState(Le),{moveToNextSegment:S,moveToPreviousSegment:le,setActiveDateSegment:L,activeDateSegment:F}=_n(),j=n=>{J.current=n},Z=n=>{ye.current=n},Ie=()=>oe.current,Re=n=>{oe.current=n},Ke=()=>{j(Ge),ge(!0),!Ie()&&be(F)},$a=()=>{j(Ot),ge(!0),!Ie()&&be(F)},Kt=()=>{L(We),ge(!1),Re(!1),Z(null),C&&re&&Ut()},Ua=()=>{j(Ge),Re(!0),P(!1)},Za=()=>{j(Ot),Re(!0),P(!1)},zt=()=>{const n=J.current,x=fe.current,I=me.current,Y=1,se=Mn(),ze=n===Ge?(x==null?void 0:x.selectionStart)??0:(I==null?void 0:I.selectionStart)??0;ze<=se[We][Y]+1?be(We):ze<=se[Yt][Y]+1?be(Yt):be(ea),oe.current=!1},be=i.useCallback(n=>{F!==n&&L(n);const x=J.current,I=3,Y=n===We?0:n===Yt?2+I:0+2*(2+I),se=n===ea?Y+4:Y+2;In(()=>{var ze,Zt;x&&(x===Ge?(ze=fe.current)==null||ze.setSelectionRange(Y,se):(Zt=me.current)==null||Zt.setSelectionRange(Y,se))})},[F,L]),_t=i.useCallback(n=>{var I;C&&H&&w(!0);const x=O.current;ot(x,n)||(O.current=n,Se(n),je(n[1]),Te(n[0]),De(n[0]),_e(n[1]),(I=A.current)==null||I.call(A,n))},[je,Te,_e,De,C,H]),Xa=n=>{if(n)if(e==="start"){const x=[n,null];t("end"),_t(x)}else{const[x]=O.current;if(x&&n<x)_t([n,null]);else{const I=[x,n];_t(I),t("start"),C||(f(I),$t())}}},Ja=i.useCallback(n=>{var se;const x=n?xe(n):null,I=O.current,Y=[x,I[1]];ot(I,Y)||(O.current=Y,Se(Y),(se=A.current)==null||se.call(A,Y))},[]),Qa=i.useCallback(n=>{var se;const x=n?xe(n):null,I=O.current,Y=[I[0],x];ot(I,Y)||(O.current=Y,Se(Y),(se=A.current)==null||se.call(A,Y))},[]),Gt=()=>{be(F)},en=()=>{if(H&&re&&C){Wt();return}It()},Wt=()=>{Ut(),It()},tn=()=>{f(ve),De(ve[0]),_e(ve[1]),$t()},$t=()=>{V==null||V(),w(!1),It()},It=()=>{P(!1),ge(!1),L(We),t("start"),Z(null)},Ut=()=>{var x;const n=m??[null,null];O.current=n,Se(n),(x=A.current)==null||x.call(A,n),ue==null||ue(),w(!1),Te(n[0]),je(n[1]),De(n[0]),_e(n[1])};return i.useEffect(()=>{O.current=ve},[ve]),i.useEffect(()=>{const n=d?[d[0]?xe(d[0]):null,d[1]?xe(d[1]):null]:[null,null];ot(O.current,n)||(O.current=n,Se(n))},[d]),i.useEffect(()=>{be(F)},[F,be]),i.useEffect(()=>{H&&d&&d[0]&&!d[1]&&t("end")},[H,d,je,Te]),i.useEffect(()=>{const n=v.current;if(!n)return;const x=()=>{Ae(Math.round(n.getBoundingClientRect().width))};x();const I=new ResizeObserver(x);return I.observe(n),()=>{I.disconnect()}},[N]),a.jsxs("div",{className:Ee["date-range-picker"],style:{width:N,minWidth:za},children:[a.jsx(nn,{id:R,label:p,required:o,showLabelRequirement:y}),a.jsx("div",{className:Ee["date-range-picker-dropdown"],children:a.jsx(rn,{style:{width:B},isList:!1,isOpen:H,onClose:en,offset:8,overlayLevel:_,hasMaxWidth:!1,autofocus:!1,trigger:a.jsxs("div",{className:Ee["date-range-picker-inputs"],ref:v,role:"group","aria-labelledby":R,children:[a.jsx("span",{id:Q,className:Ee["visually-hidden"],children:"Date de début"}),a.jsx("div",{className:Ee["date-range-picker-field"],children:a.jsx(Pt,{id:`${r}-start-input`,pickerInputRef:fe,isFocused:pe,onKeyDown:Gt,onMouseDown:Ua,onMouseUp:zt,onFocus:Ke,onBlur:Kt,value:tt??null,moveToNextSegment:S,moveToPreviousSegment:le,onChange:Ja,activeSegment:F,onOpenPicker:()=>{P(!H),t("start"),J.current=Ge},minDate:ie,maxDate:U,disabledDates:u,disabled:K,dateState:xt,internalValue:tt,increaseActiveSegmentValue:Et,decreaseActiveSegmentValue:at,resetActiveSegmentValue:nt,updateDateSegment:rt,updateFullDate:De,displayValue:st,ariaLabelledBy:bt,ariaDescribedBy:et,openButtonAriaLabel:"Ouvrir le sélecteur de date de début",isError:c,readonly:G})}),a.jsx(sn,{className:Ee["date-range-picker-separator"],name:"arrow-double-right",size:20}),a.jsx("span",{id:Me,className:Ee["visually-hidden"],children:"Date de fin"}),a.jsx("div",{className:Ee["date-range-picker-field"],children:a.jsx(Pt,{id:`${r}-end-input`,pickerInputRef:me,isFocused:pe,onKeyDown:Gt,onMouseDown:Za,onMouseUp:zt,onFocus:$a,onBlur:Kt,value:he??null,moveToNextSegment:S,moveToPreviousSegment:le,onChange:Qa,activeSegment:F,onOpenPicker:()=>{P(!H),J.current=Ot,t("end")},minDate:ie,maxDate:U,disabledDates:u,disabled:K,dateState:we,internalValue:he,increaseActiveSegmentValue:Fe,decreaseActiveSegmentValue:At,resetActiveSegmentValue:St,updateDateSegment:Tt,updateFullDate:_e,displayValue:Ve,ariaLabelledBy:kt,ariaDescribedBy:et,openButtonAriaLabel:"Ouvrir le sélecteur de date de fin",isError:c,readonly:G})})]}),position:"bottom",children:a.jsx(Ga,{onValidate:tn,onCancel:Wt,minDate:ie,maxDate:U,disabledDates:u,isOpen:H,currentValue:ve,onChange:Xa,hasAction:C,selectionMode:e,setInitialValue:n=>f(n),hasTodayButton:W,todayText:T})})}),Qe&&a.jsx("div",{id:He,children:a.jsx(on,{label:Pe,appearance:c?"error":de,showIcon:E,href:z})})]})};Je.__docgenInfo={description:"",methods:[],displayName:"DateRangePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},hasAction:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},isError:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"490px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1}}};const{expect:g,userEvent:D,waitFor:ce,within:$}=__STORYBOOK_MODULE_TEST__,Zn={title:"Composants/DateRangePicker/DateRangePicker",component:Je,tags:["autodocs"],argTypes:{width:{control:"text"}}},ta=r=>r?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(r):"aucune",Hn=r=>r?`${r[0]?ta(r[0]):"Choisir une date début"} - ${r[1]?ta(r[1]):"Choisir une date fin"}`:"aucune",ne=(r,p)=>function(o){const[y,d]=i.useState(r),b=M=>{d(M)};return a.jsxs(a.Fragment,{children:[a.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée: ",Hn(y)]}),a.jsx(Je,{...o,...p,onChange:b,value:y})]})},ae=new Date,qe=[new Date(ae.getFullYear(),ae.getMonth(),ae.getDate()),new Date(ae.getFullYear(),ae.getMonth(),ae.getDate()+7)],Wa=r=>r.querySelectorAll("input"),q={args:{id:"date-range-picker",label:"Période",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasAction:!0,width:Ka,required:!1,showLabelRequirement:!1,todayText:"Aujourd'hui"},render:ne(qe)},lt={args:{...q.args,value:void 0},render:r=>{const{value:p,...l}=r;return a.jsx(Je,{...l,defaultValue:qe,onChange:()=>{}})}},ct={args:{...q.args,value:null},render:r=>{const[p,l]=i.useState(qe);return a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("button",{onClick:()=>l([new Date(2026,5,1),new Date(2026,5,10)]),children:"Set range"}),a.jsx("button",{onClick:()=>l(null),children:"Clear"})]}),a.jsx(Je,{...r,value:p,onChange:l})]})}},ut={args:{...q.args,width:za},render:ne(qe)},dt={args:{...q.args,disabled:!0},render:ne(qe)},pt={args:{...q.args,isError:!0,assistiveTextLabel:"Champ en erreur",assistiveAppearance:"error"},render:ne(qe),play:async({canvasElement:r})=>{const[p,l]=Wa(r);g(p).toHaveAttribute("aria-describedby","date-range-picker-assistive-text"),g(l).toHaveAttribute("aria-describedby","date-range-picker-assistive-text")}},mt={tags:["!autodocs"],args:{...q.args,value:null},render:ne([null,null]),play:async({canvasElement:r})=>{const[p,l]=Wa(r);g(p).toBeInTheDocument(),g(l).toBeInTheDocument(),await D.click(p);for(const o of"15062026")await D.keyboard(o);await D.click(l);for(const o of"22062026")await D.keyboard(o);g(Qt(p)).toBe("15/06/2026"),g(Qt(l)).toBe("22/06/2026")}},gt={tags:["!autodocs"],args:{...q.args,value:null,hasAction:!0},render:ne([null,null]),play:async({canvasElement:r})=>{const l=$(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await D.click(l[0]);const o=await Ye(),y=o.querySelector("[role='dialog']");g(y).toBeInTheDocument(),g($(o).queryByRole("button",{name:"Aujourd'hui"})).not.toBeInTheDocument();const d=o.querySelectorAll(".day-cell:not([disabled])");g(d.length).toBeGreaterThan(1),await D.click(d[0]),await D.click(d[1]),await D.click($(o).getByRole("button",{name:/confirmer/i})),await ce(()=>{g(y).not.toBeInTheDocument()})}},yt={tags:["!autodocs"],args:{...q.args,value:null,hasTodayButton:!0,todayText:"Date du jour"},render:ne([null,null]),play:async({canvasElement:r})=>{const p=$(r);await D.click(p.getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0]);const l=await Ye(),o=$(l),y=o.getByRole("button",{name:"Date du jour"});g(y).toBeEnabled(),await D.click(o.getByRole("button",{name:"Mois précédent"})),await D.click(o.getByRole("button",{name:/appuyer pour voir les mois/i})),await ce(()=>g(l.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await D.tab({shift:!0}),g(y).toHaveFocus(),await D.tab({shift:!0}),g(o.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await D.click(o.getByRole("button",{name:/appuyer pour voir les années/i})),await ce(()=>g(l.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await D.tab({shift:!0}),g(y).toHaveFocus(),await D.tab({shift:!0}),g(o.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await D.tab(),g(y).toHaveFocus();const d=()=>ce(()=>{const b=l.querySelector(".day-cell[data-datepicker-active='true']");g(b).toHaveFocus(),g(b).toHaveAttribute("aria-selected","true"),g(b).toHaveTextContent(String(new Date().getDate()))});await D.keyboard("{Enter}"),await d(),await D.tab({shift:!0}),g(y).toHaveFocus(),await D.keyboard(" "),await d(),await D.click(o.getByRole("button",{name:"Mois précédent"})),await D.click(y),await d()}},ft={tags:["!autodocs"],args:{...q.args,value:null,hasTodayButton:!0,disabledDates:[new Date]},render:ne([new Date(ae.getFullYear(),ae.getMonth(),ae.getDate()-1),new Date(ae.getFullYear(),ae.getMonth(),ae.getDate()-1)]),play:async({canvasElement:r})=>{const p=$(r);await D.click(p.getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0]);const l=await Ye();g($(l).getByRole("button",{name:"Aujourd'hui"})).toBeDisabled();const o=l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await ce(()=>g(o).toHaveFocus()),await D.tab({shift:!0}),g($(l).getByRole("button",{name:"Année suivante"})).toHaveFocus(),await D.tab(),g(o).toHaveFocus()}},vt={tags:["!autodocs"],args:{...q.args,value:null,minDate:new Date(2026,4,1),maxDate:new Date(2026,5,30),hasAction:!0},render:ne([new Date(2026,4,5),new Date(2026,4,12)]),play:async({canvasElement:r})=>{const l=$(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await D.click(l[0]);const o=await Ye(),y=o.querySelector("[role='dialog']");g(y).toBeInTheDocument(),await ce(()=>{const b=o.querySelector('.day-cell[data-datepicker-active="true"]');g(b).toBeInTheDocument(),g(b).toHaveFocus()});const d=o.querySelectorAll(".day-cell[disabled]");g(d.length).toBeGreaterThan(0)}},Dt={tags:["!autodocs"],args:{...q.args,value:null,disabledDates:[new Date(2026,4,12),new Date(2026,4,15),new Date(2026,4,20)],hasAction:!0},render:ne([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const l=$(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await D.click(l[0]);const o=await Ye(),y=o.querySelector("[role='dialog']");g(y).toBeInTheDocument();const d=o.querySelectorAll(".day-cell[disabled]");g(d.length).toBeGreaterThanOrEqual(3)}},wt={args:{...q.args,value:null,readonly:!0,hasAction:!0},render:ne([new Date(2026,4,10),new Date(2026,4,18)])},ht={tags:["skip-ci","!autodocs"],args:{...q.args,value:null,hasAction:!0},render:ne([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const o=$(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0];await D.click(o);const y=await Ye(),d=y.querySelector("[role='dialog']");g(d).toBeInTheDocument(),await D.tab(),await ce(()=>{g($(y).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await D.tab(),await ce(()=>{g($(y).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await D.tab(),await ce(()=>{g($(y).getByRole("button",{name:/année précédente/i})).toHaveFocus()}),await D.keyboard(cn),await ce(()=>{g(y).not.toBeInTheDocument(),g(o).toHaveFocus()})}};var aa,na,ra;q.parameters={...q.parameters,docs:{...(aa=q.parameters)==null?void 0:aa.docs,source:{originalSource:`{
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
    todayText: "Aujourd'hui"
  },
  render: buildRender(defaultRange)
}`,...(ra=(na=q.parameters)==null?void 0:na.docs)==null?void 0:ra.source}}};var sa,ia,oa;lt.parameters={...lt.parameters,docs:{...(sa=lt.parameters)==null?void 0:sa.docs,source:{originalSource:`{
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
}`,...(oa=(ia=lt.parameters)==null?void 0:ia.docs)==null?void 0:oa.source}}};var la,ca,ua;ct.parameters={...ct.parameters,docs:{...(la=ct.parameters)==null?void 0:la.docs,source:{originalSource:`{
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
}`,...(ua=(ca=ct.parameters)==null?void 0:ca.docs)==null?void 0:ua.source}}};var da,pa,ma;ut.parameters={...ut.parameters,docs:{...(da=ut.parameters)==null?void 0:da.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH
  },
  render: buildRender(defaultRange)
}`,...(ma=(pa=ut.parameters)==null?void 0:pa.docs)==null?void 0:ma.source}}};var ga,ya,fa;dt.parameters={...dt.parameters,docs:{...(ga=dt.parameters)==null?void 0:ga.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: buildRender(defaultRange)
}`,...(fa=(ya=dt.parameters)==null?void 0:ya.docs)==null?void 0:fa.source}}};var va,Da,wa;pt.parameters={...pt.parameters,docs:{...(va=pt.parameters)==null?void 0:va.docs,source:{originalSource:`{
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
}`,...(wa=(Da=pt.parameters)==null?void 0:Da.docs)==null?void 0:wa.source}}};var ha,ba,ka;mt.parameters={...mt.parameters,docs:{...(ha=mt.parameters)==null?void 0:ha.docs,source:{originalSource:`{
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
}`,...(ka=(ba=mt.parameters)==null?void 0:ba.docs)==null?void 0:ka.source}}};var xa,Ea,Aa;gt.parameters={...gt.parameters,docs:{...(xa=gt.parameters)==null?void 0:xa.docs,source:{originalSource:`{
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
    expect(within(dropdown).queryByRole("button", {
      name: "Aujourd'hui"
    })).not.toBeInTheDocument();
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
}`,...(Aa=(Ea=gt.parameters)==null?void 0:Ea.docs)==null?void 0:Aa.source}}};var Sa,Ta,_a;yt.parameters={...yt.parameters,docs:{...(Sa=yt.parameters)==null?void 0:Sa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasTodayButton: true,
    todayText: "Date du jour"
  },
  render: buildRender([null, null]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    })[0]);
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    const todayButton = menu.getByRole("button", {
      name: "Date du jour"
    });
    expect(todayButton).toBeEnabled();
    await userEvent.click(menu.getByRole("button", {
      name: "Mois précédent"
    }));
    await userEvent.click(menu.getByRole("button", {
      name: /appuyer pour voir les mois/i
    }));
    await waitFor(() => expect(dropdown.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expect(menu.getByRole("button", {
      name: "Année suivante"
    })).toHaveFocus();
    await userEvent.click(menu.getByRole("button", {
      name: /appuyer pour voir les années/i
    }));
    await waitFor(() => expect(dropdown.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expect(menu.getByRole("button", {
      name: "Décennie suivante"
    })).toHaveFocus();
    await userEvent.tab();
    expect(todayButton).toHaveFocus();
    const expectTodayCellFocused = () => waitFor(() => {
      const activeCell = dropdown.querySelector(".day-cell[data-datepicker-active='true']");
      expect(activeCell).toHaveFocus();
      expect(activeCell).toHaveAttribute("aria-selected", "true");
      expect(activeCell).toHaveTextContent(String(new Date().getDate()));
    });
    await userEvent.keyboard("{Enter}");
    await expectTodayCellFocused();
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.keyboard(" ");
    await expectTodayCellFocused();
    await userEvent.click(menu.getByRole("button", {
      name: "Mois précédent"
    }));
    await userEvent.click(todayButton);
    await expectTodayCellFocused();
  }
}`,...(_a=(Ta=yt.parameters)==null?void 0:Ta.docs)==null?void 0:_a.source}}};var Ia,Ra,Ba;ft.parameters={...ft.parameters,docs:{...(Ia=ft.parameters)==null?void 0:Ia.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasTodayButton: true,
    disabledDates: [new Date()]
  },
  render: buildRender([new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1), new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)]),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole("button", {
      name: /Ouvrir le sélecteur de date de début/i
    })[0]);
    const dropdown = await getDropdown();
    expect(within(dropdown).getByRole("button", {
      name: "Aujourd'hui"
    })).toBeDisabled();
    const activeCell = dropdown.querySelector<HTMLElement>(".day-cell[data-datepicker-active='true']:not([disabled])");
    await waitFor(() => expect(activeCell).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    expect(within(dropdown).getByRole("button", {
      name: "Année suivante"
    })).toHaveFocus();
    await userEvent.tab();
    expect(activeCell).toHaveFocus();
  }
}`,...(Ba=(Ra=ft.parameters)==null?void 0:Ra.docs)==null?void 0:Ba.source}}};var Ma,Fa,ja;vt.parameters={...vt.parameters,docs:{...(Ma=vt.parameters)==null?void 0:Ma.docs,source:{originalSource:`{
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
}`,...(ja=(Fa=vt.parameters)==null?void 0:Fa.docs)==null?void 0:ja.source}}};var Ca,Na,Oa;Dt.parameters={...Dt.parameters,docs:{...(Ca=Dt.parameters)==null?void 0:Ca.docs,source:{originalSource:`{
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
}`,...(Oa=(Na=Dt.parameters)==null?void 0:Na.docs)==null?void 0:Oa.source}}};var Ya,qa,Ha;wt.parameters={...wt.parameters,docs:{...(Ya=wt.parameters)==null?void 0:Ya.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)])
}`,...(Ha=(qa=wt.parameters)==null?void 0:qa.docs)==null?void 0:Ha.source}}};var Pa,La,Va;ht.parameters={...ht.parameters,docs:{...(Pa=ht.parameters)==null?void 0:Pa.docs,source:{originalSource:`{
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
}`,...(Va=(La=ht.parameters)==null?void 0:La.docs)==null?void 0:Va.source}}};const Xn=["Default","UncontrolledDefaultValue","ControlledPropUpdate","MinWidth","Disabled","Error","EmptyValue","WithAction","TodayButton","TodayButtonDisabled","WithMinMax","DisabledDates","Readonly","TabNavigation"];export{ct as ControlledPropUpdate,q as Default,dt as Disabled,Dt as DisabledDates,mt as EmptyValue,pt as Error,ut as MinWidth,wt as Readonly,ht as TabNavigation,yt as TodayButton,ft as TodayButtonDisabled,lt as UncontrolledDefaultValue,gt as WithAction,vt as WithMinMax,Xn as __namedExportsOrder,Zn as default};
