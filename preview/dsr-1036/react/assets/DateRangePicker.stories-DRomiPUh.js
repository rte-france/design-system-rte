import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{d as Qa}from"./keyboard-test.constants-CzExugF2.js";import{D as i,c as ne,d as It,a as en}from"./timepicker.constants-CynrC_9x.js";import{w as de,e as A,u as P,a as Oe}from"./index-4rjIhT2C.js";import{r as s}from"./index-G8LIXM5I.js";import{K as tn,L as an,v as Ot,M as nn,s as ze,w as rn,o as We,i as Pa,u as sn,a as ln,b as on,c as cn,d as dn,f as un,h as pn,N as re,k as mn,n as Ut,p as gn,t as fn,q as _t,x as Dn,y as rt,z as vn,A as yn,B as hn,C as Zt,O as we,D as wn,P as st,G as yt,J as Xt}from"./DatePicker.stories.util-3cL_1YjD.js";import{w as bn}from"./animation-BebxwkA_.js";import{u as kn}from"./useGetOverlayLayerLevel-58-DKw2q.js";import{L as xn,A as Sn}from"./Label-_Lstalw-.js";import{D as An}from"./Dropdown-C-WY_1Zk.js";import{I as En}from"./Icon-DBkoQNiA.js";import{a as In,B as _n,f as Ne,c as Tn}from"./picker.utils-BWjlr7Zc.js";import{w as Tt}from"./animation-DwV-fHIC.js";import{E as Rt,S as Mt,b as $e,c as Ye,a as je,A as Ue,B as Rn,D as Mn}from"./keyboard.constants-D1KJQ2-m.js";import{B as Jt}from"./Button-DsgDr11R.js";import{D as Bt}from"./Divider-BVZUrQ0d.js";import{I as be}from"./IconButton-B1jvMDIw.js";import{c as _e}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Link-mw5rZREw.js";import"./link.constants-kcvANsJQ.js";import"./RequiredIndicator-Bmv51wvd.js";import"./dom.constants-Bk0jVzGk.js";import"./keyboard.constants-DMoGODOQ.js";import"./useAnimatedMount-_zPBpYOt.js";import"./useScrollEvent-BvD0VCKE.js";import"./Overlay-BbrPNczc.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./common-button.constants-DjIinK9B.js";import"./Badge-DUkuUEsZ.js";import"./IconButton.module-CR53g8c2.js";const Ha="490px",Va="320px";function Bn(r){const{viewDate:p,selectedDates:l,minDate:o,maxDate:D,disabledDates:u}=r,T=tn(p),j=an(T),F=Ot(T,-j),V=nn(p),pe=ze(new Date);return Array.from({length:V}).map((v,q)=>{const w=Ot(F,q),f=rn(w,p),se=!!(l!=null&&l[0])&&We(w,l[0]),I=!!(l!=null&&l[1])&&We(w,l[1]),J=se||I,c=We(w,pe),M=Nn(w,l);let _="default";return f?J?_="selected":c&&(_="today"):_="prev/next",{date:w,label:`${w.getDate()}`,cellType:_,isDisabled:Pa({date:w,minDate:o,maxDate:D,disabledDates:u}),isInRange:M}})}function Nn(r,p){if(p===null)return!1;const[l,o]=p;if(l===null||o===null)return!1;const D=ze(l),u=ze(o),T=ze(r);return T>=D&&T<=u}const ke={"date-range-picker":"_date-range-picker_884f1_1","date-range-picker-dropdown":"_date-range-picker-dropdown_884f1_7","date-range-picker-inputs":"_date-range-picker-inputs_884f1_14","date-range-picker-field":"_date-range-picker-field_884f1_29","date-range-picker-separator":"_date-range-picker-separator_884f1_40","visually-hidden":"_visually-hidden_884f1_46"},Cn="_weekday_1fia2_85",S={"rte-datepicker-dropdown":"_rte-datepicker-dropdown_1fia2_1","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1fia2_20","nav-left":"_nav-left_1fia2_34","nav-right":"_nav-right_1fia2_35","month-label":"_month-label_1fia2_46","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1fia2_77",weekday:Cn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1fia2_97","rte-datepicker-day-grid__range-links":"_rte-datepicker-day-grid__range-links_1fia2_104","rte-datepicker-day-grid__cells":"_rte-datepicker-day-grid__cells_1fia2_104","day-cell-range-links":"_day-cell-range-links_1fia2_120","rte-date-rangepicker-link":"_rte-date-rangepicker-link_1fia2_130","day-cell":"_day-cell_1fia2_120","day-cell__label":"_day-cell__label_1fia2_253","day-cell__surface":"_day-cell__surface_1fia2_257","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1fia2_377","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1fia2_391","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1fia2_392","month-cell":"_month-cell_1fia2_399","month-cell__label":"_month-cell__label_1fia2_434","year-cell":"_year-cell_1fia2_496","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1fia2_583"},La=({isOpen:r,currentValue:p,hasAction:l,onValidate:o,onCancel:D,minDate:u,maxDate:T,disabledDates:j,onChange:F,selectionMode:V="start",setInitialValue:pe})=>{const[v,q]=s.useState(i.DAY),w=s.useRef(null),[f,se]=s.useState(p),[I,J]=s.useState(null),[c,M]=s.useState(null),_=s.useMemo(()=>(c==null?void 0:c[0])||(f==null?void 0:f[0])||null,[c,f]),ie=s.useMemo(()=>(c==null?void 0:c[1])||(f==null?void 0:f[1])||null,[c,f]);sn(w,r,v);const{viewDate:E,setViewDate:K,getNextDateForDayNavigation:Re,getNextDateForCompactNavigation:qe}=ln(_?_??new Date:new Date),[xe,W]=s.useState(!1),[m,R]=s.useState(_?_??E:E),L=s.useMemo(()=>({minDate:u,maxDate:T,disabledDates:j}),[u,T,j]),Z=e=>{const t=Re(e);le(t)},fe=(e,t)=>{const d=qe(e,t);le(d)},le=e=>{const t=fn({anchorDay:null,viewDate:e,constraints:L});t!==null&&R(t)},Q=s.useMemo(()=>{const e=E??f??new Date,t=v;return v===i.DAY?on(e):t===i.MONTH?cn(e):dn(e)},[v,E,f]),G=s.useMemo(()=>Bn({viewDate:E,selectedDates:c??f,minDate:u,maxDate:T,disabledDates:j}),[c,f,E,u,T,j]),me=s.useMemo(()=>un({viewDate:E,selectedDate:c?c[0]:f?f[0]:null,minDate:u,maxDate:T,disabledDates:j}),[c,f,E,u,T,j]),ee=s.useMemo(()=>pn({viewDate:E,selectedDate:c?c[0]:f?f[0]:null,minDate:u,maxDate:T,disabledDates:j}),[c,f,E,u,T,j]),Se=()=>{v===i.DAY?(q(i.MONTH),Ee()):v===i.MONTH?(q(i.YEAR),X()):(q(i.DAY),Ae())},De=e=>{const t=gn({date:e,constraints:L});t!==null&&(K(t),W(!0),l?(V==="start"?M([t,null]):c?t<c[0]?M([t,null]):M([c[0],t]):f&&(t>=f[0]?M([f[0],t]):M([t,null])),R(t),F==null||F(t)):(V==="start"?(W(!0),M([t,null])):c&&t<c[0]?M([t,null]):(W(!1),M(null),se([c?c[0]:null,t]),o==null||o()),R(t),F==null||F(t)))},b=e=>{J(e)},g=e=>{const t=new Date(E.getFullYear(),e,1);K(t),R(t),q(i.DAY),Ae()},z=e=>{const t=new Date(e,E.getMonth(),1);K(t),R(t),q(i.MONTH),Ee()},B=()=>{J(null)},oe=e=>{if(e.key==="Escape"){D==null||D();return}const t=v;t===i.DAY?Me(e):t===i.MONTH?Ze(e):Xe(e)},Me=e=>{if(!ht(e.target))return;if(e.stopPropagation(),[Rt,Mt].includes(e.key)){e.preventDefault();const d=m,y=G.find(k=>We(k.date,d));y&&!y.isDisabled&&De(d);return}[$e,Ye,je,Ue].includes(e.key)&&(e.preventDefault(),Ft(e.key))},Ze=e=>{if(!wt(e.target))return;if(e.stopPropagation(),[Rt,Mt].includes(e.key)){e.preventDefault();const d=m.getMonth(),y=me.find(k=>k.monthIndex===d);y&&!y.isDisabled&&g(d);return}[$e,Ye,je,Ue].includes(e.key)&&(e.preventDefault(),qt(e.key))},Xe=e=>{if(!Je(e.target))return;if(e.stopPropagation(),[Rt,Mt].includes(e.key)){e.preventDefault();const d=m.getFullYear(),y=ee.find(k=>k.year===d);y&&!y.isDisabled&&z(d);return}[$e,Ye,je,Ue].includes(e.key)&&(e.preventDefault(),Pe(e.key))},ht=e=>e instanceof HTMLElement?e.matches("button.day-cell")&&e.closest(".rte-datepicker-day-grid")!==null:!1,wt=e=>e instanceof HTMLElement?e.matches("button.month-cell")&&e.closest(".rte-datepicker-month-grid")!==null:!1,Je=e=>e instanceof HTMLElement?e.matches("button.year-cell")&&e.closest(".rte-datepicker-year-grid")!==null:!1,Ft=e=>{const t=G,d=Ut(t,m);if(d<0)return;const y=_t(e,"day"),k=Math.abs(y)===7?7:1,ce=y>0?1:-1;let C=d+y;for(;C>=0&&C<t.length&&t[C].isDisabled;)C+=ce*k;if(C<0||C>=t.length){const O=ze(Ot(m,y));if(ve(O))return;Ve(O),Ae();return}const te=t[C].date;R(te),J(te),Ae()},qt=e=>{const t=me,d=m.getMonth(),y=t.findIndex(ye=>ye.monthIndex===d);if(y<0)return;const k=_t(e,"monthYear"),ce=Dn(m,k);if(ce.getFullYear()!==E.getFullYear()){Ve(ce),Ee();return}const C=3,te=t.length;let O=rt({currentIndex:y,key:e,columnCount:C,cellCount:te}),$=0;for(;O!==null&&t[O].isDisabled&&$<te;)O=rt({currentIndex:O,key:e,columnCount:C,cellCount:te}),$+=1;if(O===null||t[O].isDisabled)return;const Ie=t[O].monthIndex;R(new Date(E.getFullYear(),Ie,1)),Ee()},Pe=e=>{const t=ee,d=m.getFullYear(),y=t.findIndex(U=>U.year===d);if(y<0)return;const k=_t(e,"monthYear"),ce=d+k;if(!t.map(U=>U.year).includes(ce)){Ve(new Date(ce,0,1)),X();return}const te=3,O=t.length;let $=rt({currentIndex:y,key:e,columnCount:te,cellCount:O}),Ie=0;for(;$!==null&&t[$].isDisabled&&Ie<O;)$=rt({currentIndex:$,key:e,columnCount:te,cellCount:O}),Ie+=1;if($===null||t[$].isDisabled)return;const ye=t[$].year;R(new Date(ye,0,1)),X()},ve=e=>Pa({date:e,...L}),ge=e=>!_||!ie||xe?!1:V==="end"&&I?I<_?e>=_&&e<=ie:!1:e>=_&&e<=ie,N=e=>_?e.toDateString()===_.toDateString():!1,Qe=e=>ie?e.toDateString()===ie.toDateString():!1,He=e=>{if(xe){if(!c)return!1;const[t,d]=c;if(t&&!d&&I)return I===e&&e===t?!1:e>=t&&e<=I;if(d&&t){if(I&&V==="end"){if(I===e&&e===d)return!1;if(I>=t)return e>=t&&e<=I}return e>=t&&e<=d}return!1}return!!(V==="end"&&_&&I&&e>=_&&e<=I)},et=e=>{if(V==="start"){if(c&&c[1])return e.toDateString()===c[1].toDateString()}else if(I)return e.toDateString()===I.toDateString();return!1},tt=e=>{if(V==="start"){if(I)return e.toDateString()===I.toDateString()}else if(c&&c[0])return e.toDateString()===c[0].toDateString();return!1},Ae=()=>{Tt(()=>{const e=w.current,t=e==null?void 0:e.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},Ee=()=>{Tt(()=>{const e=w.current,t=e==null?void 0:e.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},X=()=>{Tt(()=>{const e=w.current,t=e==null?void 0:e.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},bt=()=>{W(!1),se([c?c[0]:null,c?c[1]:null]),o==null||o()},Be=(e,t)=>We(e,t)?0:-1,kt=e=>e===m.getMonth()?0:-1,at=e=>e===m.getFullYear()?0:-1,Ve=e=>{const t=L;let d=null;v===i.DAY?d=vn({focusTargetDay:e,constraints:t}):v===i.MONTH?d=yn({focusTargetMonthStart:e,constraints:t}):d=hn({focusTargetYear:e.getFullYear(),constraints:t}),d!==null&&(K(d.viewDate),R(d.menuInitialActiveDate))},xt=()=>{D==null||D()};return s.useEffect(()=>{se(p)},[p]),s.useEffect(()=>{r&&((()=>{p!=null&&p[0]&&!(p!=null&&p[1])&&(W(!0),M([p[0],null]))})(),v===i.DAY?Ae():v===i.MONTH?Ee():X())},[r,p,pe,v]),s.useEffect(()=>{(()=>{if(v===i.DAY){const t=G;if(Ut(t,m)>=0)return;const y=t.find(k=>!k.isDisabled);y&&R(y.date)}else if(v===i.MONTH){const t=me,d=m.getMonth();if(t.some(k=>k.monthIndex===d&&!k.isDisabled&&E.getFullYear()===m.getFullYear()))return;const y=t.find(k=>!k.isDisabled);y&&R(new Date(E.getFullYear(),y.monthIndex,1))}else{const t=ee,d=m.getFullYear();if(t.some(k=>k.year===d&&!k.isDisabled))return;const y=t.find(k=>!k.isDisabled);y&&R(new Date(y.year,0,1))}})()},[E,m,v,G,me,ee]),a.jsxs("div",{ref:w,className:S["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:oe,children:[a.jsxs("div",{className:S["rte-datepicker-dropdown-header"],children:[a.jsx("div",{className:S["nav-left"],children:v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx(be,{name:"arrow-double-left",variant:"neutral",size:"s","aria-label":"Année précédente",tabIndex:re,"data-datepicker-tab":ne.navPrevYear,onClick:()=>Z("prevYear")}),a.jsx(be,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Mois précédent",tabIndex:re,"data-datepicker-tab":ne.navPrevMonth,onClick:()=>Z("prevMonth")})]}):v===i.MONTH?a.jsx(be,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Année précédente",tabIndex:re,"data-datepicker-tab":ne.navPrevCompact,onClick:()=>fe("previous","month")}):a.jsx(be,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Décennie précédente",tabIndex:re,"data-datepicker-tab":ne.navPrevCompact,onClick:()=>fe("previous","year")})}),v===i.YEAR?a.jsx("span",{className:_e(S["month-label"],"month-label-static"),children:Q}):a.jsx("button",{className:S["month-label"],onClick:Se,"aria-label":`Changer de vue, ${Q} , appuyer pour voir les ${v===i.DAY?"mois":"années"}`,tabIndex:re,"data-datepicker-tab":ne.monthLabel,children:Q}),a.jsx("div",{className:S["nav-right"],children:v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx(be,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Mois suivant",tabIndex:re,"data-datepicker-tab":ne.navNextMonth,onClick:()=>Z("nextMonth")}),a.jsx(be,{name:"arrow-double-right",variant:"neutral",size:"s","aria-label":"Année suivante",tabIndex:re,"data-datepicker-tab":ne.navNextYear,onClick:()=>Z("nextYear")})]}):v===i.MONTH?a.jsx(be,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Année suivante",tabIndex:re,"data-datepicker-tab":ne.navNextCompact,onClick:()=>fe("next","month")}):a.jsx(be,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Décennie suivante",tabIndex:re,"data-datepicker-tab":ne.navNextCompact,onClick:()=>fe("next","year")})})]}),v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:S["rte-datepicker-weekdays"],"aria-hidden":"true",children:mn().map((e,t)=>a.jsx("div",{className:S.weekday,children:e},t))}),a.jsx(Bt,{appearance:"brand"}),a.jsxs("div",{className:_e(S["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[a.jsx("div",{className:S["rte-datepicker-day-grid__range-links"],"aria-hidden":"true",children:G.map((e,t)=>a.jsxs("div",{className:S["day-cell-range-links"],"data-cell-type":e.cellType,"data-in-range":ge(e.date)||void 0,"data-in-preview":He(e.date)||void 0,"data-first-in-preview":tt(e.date)||void 0,"data-last-in-preview":et(e.date)||void 0,"data-first-in-range":N(e.date)||void 0,"data-last-in-range":Qe(e.date)||void 0,"data-day-hovered":(I==null?void 0:I.toDateString())===e.date.toDateString()||void 0,children:[t%7===0&&a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"start-line"}),a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"start-cell"}),a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"end-cell"}),t%7===6&&a.jsx("div",{className:S["rte-date-rangepicker-link"],"data-position":"end-line"})]},e.date.toISOString()))}),a.jsx("div",{className:S["rte-datepicker-day-grid__cells"],children:G.map((e,t)=>a.jsxs("button",{type:"button",className:_e(S["day-cell"],"day-cell"),role:"gridcell",onMouseEnter:()=>b(e.date),onMouseLeave:()=>B(),onClick:()=>De(e.date),"aria-selected":e.cellType==="selected"||void 0,tabIndex:Be(e.date,m),disabled:e.isDisabled,"data-cell-type":e.cellType,"data-datepicker-active":(m==null?void 0:m.toDateString())===e.date.toDateString()||void 0,"data-index":t,"data-in-range":ge(e.date)||void 0,"data-in-preview":He(e.date)||void 0,"data-first-in-preview":tt(e.date)||void 0,"data-last-in-preview":et(e.date)||void 0,"data-first-in-range":N(e.date)||void 0,"data-last-in-range":Qe(e.date)||void 0,children:[a.jsx("span",{className:S["day-cell__surface"],"aria-hidden":"true"}),a.jsx("span",{className:S["day-cell__label"],children:e.label})]},e.date.toISOString()))})]})]}):v===i.MONTH?a.jsxs(a.Fragment,{children:[a.jsx(Bt,{appearance:"brand"}),a.jsx("p",{className:S["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),a.jsx("div",{className:_e(S["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:me.map(e=>a.jsx("button",{type:"button",className:_e(S["month-cell"],"month-cell"),role:"gridcell","aria-selected":e.isSelected,tabIndex:kt(e.monthIndex),"data-cell-month-index":e.monthIndex,"data-active-date-month":E.getMonth(),"data-active-date-year":m.getFullYear(),"data-active-view-year":E.getFullYear(),"data-datepicker-active":e.monthIndex===m.getMonth()&&E.getFullYear()===m.getFullYear()?!0:void 0,"data-current":e.isCurrent,disabled:e.isDisabled,"data-selected":e.isSelected,onClick:()=>g(e.monthIndex),children:a.jsx("span",{className:S["month-cell__label"],children:e.label})},e.monthIndex))})]}):a.jsxs(a.Fragment,{children:[a.jsx(Bt,{appearance:"brand"}),a.jsx("p",{className:S["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),a.jsx("div",{className:_e(S["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:ee.map(e=>a.jsx("button",{type:"button",className:_e(S["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(m==null?void 0:m.getFullYear())===e.year||null,"data-current":e.isCurrent,tabIndex:at(e.year),"data-selected":e.isSelected,"aria-selected":e.isSelected,disabled:e.isDisabled,onClick:()=>z(e.year),children:e.label},e.year))})]}),l&&a.jsxs("div",{className:S["rte-datepicker-dropdown-actions"],children:[a.jsx(Jt,{label:"Annuler",size:"s",variant:"transparent",tabIndex:re,"data-datepicker-tab":ne.cancel,onClick:xt}),a.jsx(Jt,{label:"Confirmer",size:"s",variant:"transparent",tabIndex:re,"data-datepicker-tab":ne.confirm,onClick:bt})]})]})};La.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"[Date | null, Date | null] | null",elements:[{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},{name:"null"}]},description:""},hasAction:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},selectionMode:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},setInitialValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: [Date | null, Date | null]) => void",signature:{arguments:[{type:{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},name:"date"}],return:{name:"void"}}},description:""}}};const On=/^\d*$/,Yn=r=>r.dayDigits===""&&r.monthDigits===""&&r.yearDigits==="",Yt=({id:r,pickerInputRef:p,isFocused:l,onKeyDown:o,onMouseDown:D,onMouseUp:u,onFocus:T,onBlur:j,ariaLabelledBy:F,ariaDescribedBy:V,openButtonAriaLabel:pe,value:v,onChange:q,activeSegment:w,moveToNextSegment:f,moveToPreviousSegment:se,onOpenPicker:I,disabled:J,dateState:c,internalValue:M,increaseActiveSegmentValue:_,decreaseActiveSegmentValue:ie,resetActiveSegmentValue:E,updateDateSegment:K,displayValue:Re,isError:qe,readonly:xe,placeholder:W,isCompact:m})=>{const R=s.useRef(null),L=s.useRef(q),Z=s.useRef(v??null),fe=s.useMemo(()=>Re,[Re]),le=b=>{R.current=b},Q=()=>R.current;s.useEffect(()=>{L.current=q},[q]);const G=b=>{const g=b.key;if(o==null||o(b),[je,Ue,$e,Ye,Rn,Mn].includes(g)){b.preventDefault(),De(g);return}if(On.test(g))b.preventDefault(),me(g);else return},me=b=>{const g=w===i.DAY?"day":w===i.MONTH?"month":"year",z=c[`${g}Digits`];w===i.YEAR?ee(z,b):Se(z,b)},ee=(b,g)=>{const z=Array.from(b).findIndex(B=>B!=="0");if(z===0&&le(null),Q()===i.YEAR){const B=b.slice(z)+g,oe=It[i.YEAR],Me=Ne(Math.min(Number(B),oe),i.YEAR);K(i.YEAR,Me)}else{le(i.YEAR);const B=Ne(Number(g),i.YEAR);K(i.YEAR,B)}},Se=(b,g)=>{if(Array.from(b).findIndex(B=>B!=="0")===0&&le(null),w===i.MONTH)if(Q()===i.MONTH){const B=b+g,oe=Ne(Math.min(Number(B),It[i.MONTH]),i.MONTH);K(i.MONTH,oe),f()}else{le(i.MONTH);const B=Ne(Number(g),i.MONTH);K(i.MONTH,B)}else if(Q()===i.DAY){const B=b+g,oe=Ne(Math.min(Number(B),It[i.DAY]),i.DAY);K(i.DAY,oe),f()}else{le(i.DAY);const B=Ne(Number(g),i.DAY);K(i.DAY,B)}},De=b=>{[$e,Ye].includes(b)?(R.current=null,b===Ye?f():se()):[je,Ue].includes(b)?b===je?_(w):ie(w):E(w)};return s.useEffect(()=>{var b,g;if(!J){if(M===null&&!Yn(c)){(b=L.current)==null||b.call(L,M);return}In(Z.current,M)||(Z.current=M,(g=L.current)==null||g.call(L,M))}},[J,M,c]),a.jsx(_n,{id:`${r}`,pickerInputRef:p,isFocused:l,onKeyDown:G,onMouseDown:D,onMouseUp:u,onFocus:T,onBlur:j,value:fe,icon:"calendar-month",onOpenPicker:I,fixedWidth:!1,onChange:()=>{},ariaLabelledBy:F,ariaDescribedBy:V,openButtonAriaLabel:pe,disabled:J,isError:qe,readOnly:xe,placeholder:W,isCompact:m})};Yt.__docgenInfo={description:"",methods:[],displayName:"DateRangeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newDate: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"newDate"}],return:{name:"void"}}},description:""},activeSegment:{required:!0,tsType:{name:"DateSegmentEnum"},description:""},moveToNextSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},moveToPreviousSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"Array",elements:[{name:"Date"}],raw:"Date[]"},description:""},dateState:{required:!0,tsType:{name:"DdMmYyyyDigitParts"},description:""},internalValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},placeholder:{required:!0,tsType:{name:"string"},description:""},increaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},decreaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},resetActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},updateDateSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum, value: string) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"},{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},isError:{required:!1,tsType:{name:"boolean"},description:""},readonly:{required:!1,tsType:{name:"boolean"},description:""},isCompact:{required:!1,tsType:{name:"boolean"},description:""}},composes:["Omit"]};const Ke="start",Nt="end",[Ge,Ct,Qt]=en,Fe=({id:r,label:p,labelId:l,required:o=!1,showLabelRequirement:D=!1,value:u,defaultValue:T,onChange:j,hasAction:F=!1,onValidate:V,onCancel:pe,minDate:v,maxDate:q,disabledDates:w,disabled:f=!1,assistiveTextLabel:se,errorMessage:I,assistiveAppearance:J="description",showAssistiveIcon:c=!1,assistiveTextLink:M,isError:_=!1,readonly:ie=!1,width:E=Ha,isCompact:K=!1,startPlaceholder:Re="jj / mm / aaaa",endPlaceholder:qe="jj / mm / aaaa"})=>{const[xe,W]=s.useState(!1),[m,R]=s.useState(!1),[L,Z]=s.useState(!1),[fe,le]=s.useState(void 0),Q=s.useRef(!1),G=s.useRef("start"),me=s.useRef(null),ee=s.useRef(null),Se=s.useRef(null),De=s.useRef(null),b=kn(De.current),g=s.useRef(j),z=l??`${r}-label`,B=`${r}-start-label`,oe=`${r}-end-label`,Me=`${r}-assistive-text`,Ze=_&&I||se,Xe=Ze&&!m,ht=`${z} ${B}`,wt=`${z} ${oe}`,Je=Xe?Me:void 0;s.useEffect(()=>{g.current=j},[j]);const Pe=(n=>{if(!n)return null;const[h,x]=n;return[h?we(h):null,x?we(x):null]})(u!==void 0?u:T),[ve,ge]=s.useState(Pe??[null,null]),N=s.useRef(Pe??[null,null]),{dateState:Qe,internalValue:He,increaseActiveSegmentValue:et,decreaseActiveSegmentValue:tt,resetActiveSegmentValue:Ae,updateDateSegment:Ee,updateFullDate:X,displayValue:bt,updateDisplayedDate:Be}=Zt(N.current[0]?we(N.current[0]):null,{minDate:v,maxDate:q,disabledDates:w}),{dateState:kt,internalValue:at,increaseActiveSegmentValue:Ve,decreaseActiveSegmentValue:xt,resetActiveSegmentValue:e,updateDateSegment:t,updateFullDate:d,displayValue:y,updateDisplayedDate:k}=Zt(N.current[1]?we(N.current[1]):null,{minDate:v,maxDate:q,disabledDates:w}),[ce,C]=s.useState("start"),[te,O]=s.useState(Pe),{moveToNextSegment:$,moveToPreviousSegment:Ie,setActiveDateSegment:ye,activeDateSegment:U}=wn(),nt=n=>{G.current=n},Pt=n=>{me.current=n},Ht=()=>Q.current,St=n=>{Q.current=n},Ka=()=>{nt(Ke),W(!0),!Ht()&&he(U)},Ga=()=>{nt(Nt),W(!0),!Ht()&&he(U)},Vt=()=>{ye(Ge),W(!1),St(!1),Pt(null),F&&L&&Wt()},za=()=>{nt(Ke),St(!0),R(!1)},Wa=()=>{nt(Nt),St(!0),R(!1)},Lt=()=>{const n=G.current,h=ee.current,x=Se.current,Y=1,ae=Tn(),Le=n===Ke?(h==null?void 0:h.selectionStart)??0:(x==null?void 0:x.selectionStart)??0;Le<=ae[Ge][Y]+1?he(Ge):Le<=ae[Ct][Y]+1?he(Ct):he(Qt),Q.current=!1},he=s.useCallback(n=>{U!==n&&ye(n);const h=G.current,x=3,Y=n===Ge?0:n===Ct?2+x:0+2*(2+x),ae=n===Qt?Y+4:Y+2;bn(()=>{var Le,$t;h&&(h===Ke?(Le=ee.current)==null||Le.setSelectionRange(Y,ae):($t=Se.current)==null||$t.setSelectionRange(Y,ae))})},[U,ye]),At=s.useCallback(n=>{var x;F&&m&&Z(!0);const h=N.current;st(h,n)||(N.current=n,ge(n),k(n[1]),Be(n[0]),X(n[0]),d(n[1]),(x=g.current)==null||x.call(g,n))},[k,Be,d,X,F,m]),$a=n=>{if(n)if(ce==="start"){const h=[n,null];C("end"),At(h)}else{const[h]=N.current;if(h&&n<h)At([n,null]);else{const x=[h,n];At(x),C("start"),F||(O(x),zt())}}},Ua=s.useCallback(n=>{var ae;const h=n?we(n):null,x=N.current,Y=[h,x[1]];st(x,Y)||(N.current=Y,ge(Y),(ae=g.current)==null||ae.call(g,Y))},[]),Za=s.useCallback(n=>{var ae;const h=n?we(n):null,x=N.current,Y=[x[0],h];st(x,Y)||(N.current=Y,ge(Y),(ae=g.current)==null||ae.call(g,Y))},[]),Kt=()=>{he(U)},Xa=()=>{if(m&&L&&F){Gt();return}Et()},Gt=()=>{Wt(),Et()},Ja=()=>{O(ve),X(ve[0]),d(ve[1]),zt()},zt=()=>{V==null||V(),Z(!1),Et()},Et=()=>{R(!1),W(!1),ye(Ge),C("start"),Pt(null)},Wt=()=>{var h;const n=te??[null,null];N.current=n,ge(n),(h=g.current)==null||h.call(g,n),pe==null||pe(),Z(!1),Be(n[0]),k(n[1]),X(n[0]),d(n[1])};return s.useEffect(()=>{N.current=ve},[ve]),s.useEffect(()=>{var x;if(!f)return;const n=N.current.some(Y=>Y!==null),h=[null,null];N.current=h,ge(h),O(null),Z(!1),R(!1),W(!1),C("start"),X(null),d(null),n&&((x=g.current)==null||x.call(g,null))},[f,X,d]),s.useEffect(()=>{if(f||u===void 0)return;const n=u?[u[0]?we(u[0]):null,u[1]?we(u[1]):null]:[null,null];st(N.current,n)||(N.current=n,ge(n))},[f,u]),s.useEffect(()=>{he(U)},[U,he]),s.useEffect(()=>{m&&u&&u[0]&&!u[1]&&C("end")},[m,u,k,Be]),s.useEffect(()=>{const n=De.current;if(!n)return;const h=()=>{le(Math.round(n.getBoundingClientRect().width))};h();const x=new ResizeObserver(h);return x.observe(n),()=>{x.disconnect()}},[E]),a.jsxs("div",{className:ke["date-range-picker"],style:{width:E,minWidth:Va},children:[a.jsx(xn,{id:z,label:p,required:o,showLabelRequirement:D}),a.jsx("div",{className:ke["date-range-picker-dropdown"],children:a.jsx(An,{style:{width:fe},isList:!1,isOpen:m,onClose:Xa,offset:8,overlayLevel:b,hasMaxWidth:!1,autofocus:!1,trigger:a.jsxs("div",{className:ke["date-range-picker-inputs"],ref:De,role:"group","aria-labelledby":z,"data-is-disabled":f||void 0,onMouseDownCapture:f?n=>n.preventDefault():void 0,children:[a.jsx("span",{id:B,className:ke["visually-hidden"],children:"Date de début"}),a.jsx("div",{className:ke["date-range-picker-field"],children:a.jsx(Yt,{id:`${r}-start-input`,pickerInputRef:ee,isFocused:xe,onKeyDown:Kt,onMouseDown:za,onMouseUp:Lt,onFocus:Ka,onBlur:Vt,value:He??null,moveToNextSegment:$,moveToPreviousSegment:Ie,onChange:Ua,activeSegment:U,onOpenPicker:()=>{R(!m),C("start"),G.current=Ke},minDate:v,maxDate:q,disabledDates:w,disabled:f,dateState:Qe,internalValue:He,increaseActiveSegmentValue:et,decreaseActiveSegmentValue:tt,resetActiveSegmentValue:Ae,updateDateSegment:Ee,updateFullDate:X,displayValue:bt,ariaLabelledBy:ht,ariaDescribedBy:Je,openButtonAriaLabel:"Ouvrir le sélecteur de date de début",isError:_,readonly:ie,placeholder:Re,isCompact:K})}),a.jsx(En,{className:ke["date-range-picker-separator"],name:"arrow-double-right",size:20}),a.jsx("span",{id:oe,className:ke["visually-hidden"],children:"Date de fin"}),a.jsx("div",{className:ke["date-range-picker-field"],children:a.jsx(Yt,{id:`${r}-end-input`,pickerInputRef:Se,isFocused:xe,onKeyDown:Kt,onMouseDown:Wa,onMouseUp:Lt,onFocus:Ga,onBlur:Vt,value:at??null,moveToNextSegment:$,moveToPreviousSegment:Ie,onChange:Za,activeSegment:U,onOpenPicker:()=>{R(!m),G.current=Nt,C("end")},minDate:v,maxDate:q,disabledDates:w,disabled:f,dateState:kt,internalValue:at,increaseActiveSegmentValue:Ve,decreaseActiveSegmentValue:xt,resetActiveSegmentValue:e,updateDateSegment:t,updateFullDate:d,displayValue:y,ariaLabelledBy:wt,ariaDescribedBy:Je,openButtonAriaLabel:"Ouvrir le sélecteur de date de fin",isError:_,readonly:ie,placeholder:qe,isCompact:K})})]}),position:"bottom",children:a.jsx(La,{onValidate:Ja,onCancel:Gt,minDate:v,maxDate:q,disabledDates:w,isOpen:m,currentValue:ve,onChange:$a,hasAction:F,selectionMode:ce,setInitialValue:n=>O(n)})})}),Xe&&a.jsx("div",{id:Me,children:a.jsx(Sn,{label:Ze,appearance:_?"error":J,showIcon:c,href:M})})]})};Fe.__docgenInfo={description:"",methods:[],displayName:"DateRangePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},hasAction:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},isError:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"490px"',computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},startPlaceholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1},endPlaceholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1}}};const vr={title:"Composants/DateRangePicker/DateRangePicker",component:Fe,tags:["autodocs"],argTypes:{width:{control:"text"}}},ea=r=>r?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(r):"aucune",jn=r=>r?`${r[0]?ea(r[0]):"Choisir une date début"} - ${r[1]?ea(r[1]):"Choisir une date fin"}`:"aucune",ue=(r,p)=>function(o){const[D,u]=s.useState(r),T=j=>{u(j)};return a.jsxs(a.Fragment,{children:[a.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée: ",jn(D)]}),a.jsx(Fe,{...o,...p,onChange:T,value:D})]})},Ce=new Date,Te=[new Date(Ce.getFullYear(),Ce.getMonth(),Ce.getDate()),new Date(Ce.getFullYear(),Ce.getMonth(),Ce.getDate()+7)],jt=r=>r.querySelectorAll("input"),H={args:{id:"date-range-picker",label:"Période",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasAction:!0,width:Ha,required:!1,showLabelRequirement:!1,isCompact:!1,startPlaceholder:"Date de début",endPlaceholder:"Date de fin"},render:ue(Te)},it={args:{...H.args,value:void 0},render:r=>{const{value:p,...l}=r;return a.jsx(Fe,{...l,defaultValue:Te,onChange:()=>{}})}},lt={args:{...H.args,value:null},render:r=>{const[p,l]=s.useState(Te);return a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("button",{onClick:()=>l([new Date(2026,5,1),new Date(2026,5,10)]),children:"Set range"}),a.jsx("button",{onClick:()=>l(null),children:"Clear"})]}),a.jsx(Fe,{...r,value:p,onChange:l})]})}},ot={args:{...H.args,width:Va},render:ue(Te)},ct={args:{...H.args,disabled:!0},render:ue(Te),play:async({canvasElement:r})=>{await A(de(r).getByText("Date sélectionnée: aucune")).toBeInTheDocument()}},dt={args:H.args,tags:["!autodocs"],render:function(p){const[l,o]=s.useState(!1),[D,u]=s.useState(Te);return a.jsxs(a.Fragment,{children:[a.jsx("button",{onClick:()=>o(!l),children:"Basculer la désactivation"}),a.jsx(Fe,{...p,disabled:l,value:D,onChange:u})]})},play:async({canvasElement:r})=>{const l=de(r).getByRole("button",{name:"Basculer la désactivation"}),o=jt(r);await A(o[0]).not.toHaveValue(""),await P.click(l),await A(o[0]).toBeDisabled(),await P.click(l);for(const D of o)await A(D).toBeEnabled(),await A(D).toHaveValue("")}},ut={args:{...H.args,isError:!0,assistiveTextLabel:"Champ en erreur",assistiveAppearance:"error"},render:ue(Te),play:async({canvasElement:r})=>{const[p,l]=jt(r);A(p).toHaveAttribute("aria-describedby","date-range-picker-assistive-text"),A(l).toHaveAttribute("aria-describedby","date-range-picker-assistive-text")}},pt={tags:["!autodocs"],args:{...H.args,value:null},render:ue([null,null]),play:async({canvasElement:r})=>{const[p,l]=jt(r);A(p).toBeInTheDocument(),A(l).toBeInTheDocument(),await P.click(p);for(const o of"15062026")await P.keyboard(o);await P.click(l);for(const o of"22062026")await P.keyboard(o);A(Xt(p)).toBe("15/06/2026"),A(Xt(l)).toBe("22/06/2026")}},mt={tags:["!autodocs"],args:{...H.args,value:null,hasAction:!0},render:ue([null,null]),play:async({canvasElement:r})=>{const l=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await P.click(l[0]);const o=await yt(),D=o.querySelector("[role='dialog']");A(D).toBeInTheDocument();const u=o.querySelectorAll(".day-cell:not([disabled])");A(u.length).toBeGreaterThan(1),await P.click(u[0]),await P.click(u[1]),await P.click(de(o).getByRole("button",{name:/confirmer/i})),await Oe(()=>{A(D).not.toBeInTheDocument()})}},gt={tags:["!autodocs"],args:{...H.args,value:null,minDate:new Date(2026,4,1),maxDate:new Date(2026,5,30),hasAction:!0},render:ue([new Date(2026,4,5),new Date(2026,4,12)]),play:async({canvasElement:r})=>{const l=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await P.click(l[0]);const o=await yt(),D=o.querySelector("[role='dialog']");A(D).toBeInTheDocument(),await Oe(()=>{const T=o.querySelector('.day-cell[data-datepicker-active="true"]');A(T).toBeInTheDocument(),A(T).toHaveFocus()});const u=o.querySelectorAll(".day-cell[disabled]");A(u.length).toBeGreaterThan(0)}},ft={tags:["!autodocs"],args:{...H.args,value:null,disabledDates:[new Date(2026,4,12),new Date(2026,4,15),new Date(2026,4,20)],hasAction:!0},render:ue([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const l=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await P.click(l[0]);const o=await yt(),D=o.querySelector("[role='dialog']");A(D).toBeInTheDocument();const u=o.querySelectorAll(".day-cell[disabled]");A(u.length).toBeGreaterThanOrEqual(3)}},Dt={args:{...H.args,value:null,readonly:!0,hasAction:!0},render:ue([new Date(2026,4,10),new Date(2026,4,18)])},vt={tags:["skip-ci","!autodocs"],args:{...H.args,value:null,hasAction:!0},render:ue([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const o=de(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0];await P.click(o);const D=await yt(),u=D.querySelector("[role='dialog']");A(u).toBeInTheDocument(),await P.tab(),await Oe(()=>{A(de(D).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await P.tab(),await Oe(()=>{A(de(D).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await P.tab(),await Oe(()=>{A(de(D).getByRole("button",{name:/année précédente/i})).toHaveFocus()}),await P.keyboard(Qa),await Oe(()=>{A(D).not.toBeInTheDocument(),A(o).toHaveFocus()})}};var ta,aa,na;H.parameters={...H.parameters,docs:{...(ta=H.parameters)==null?void 0:ta.docs,source:{originalSource:`{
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
    startPlaceholder: "Date de début",
    endPlaceholder: "Date de fin"
  },
  render: buildRender(defaultRange)
}`,...(na=(aa=H.parameters)==null?void 0:aa.docs)==null?void 0:na.source}}};var ra,sa,ia;it.parameters={...it.parameters,docs:{...(ra=it.parameters)==null?void 0:ra.docs,source:{originalSource:`{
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
}`,...(ia=(sa=it.parameters)==null?void 0:sa.docs)==null?void 0:ia.source}}};var la,oa,ca;lt.parameters={...lt.parameters,docs:{...(la=lt.parameters)==null?void 0:la.docs,source:{originalSource:`{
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
}`,...(ca=(oa=lt.parameters)==null?void 0:oa.docs)==null?void 0:ca.source}}};var da,ua,pa;ot.parameters={...ot.parameters,docs:{...(da=ot.parameters)==null?void 0:da.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH
  },
  render: buildRender(defaultRange)
}`,...(pa=(ua=ot.parameters)==null?void 0:ua.docs)==null?void 0:pa.source}}};var ma,ga,fa;ct.parameters={...ct.parameters,docs:{...(ma=ct.parameters)==null?void 0:ma.docs,source:{originalSource:`{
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
}`,...(fa=(ga=ct.parameters)==null?void 0:ga.docs)==null?void 0:fa.source}}};var Da,va,ya;dt.parameters={...dt.parameters,docs:{...(Da=dt.parameters)==null?void 0:Da.docs,source:{originalSource:`{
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
}`,...(ya=(va=dt.parameters)==null?void 0:va.docs)==null?void 0:ya.source}}};var ha,wa,ba;ut.parameters={...ut.parameters,docs:{...(ha=ut.parameters)==null?void 0:ha.docs,source:{originalSource:`{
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
}`,...(ba=(wa=ut.parameters)==null?void 0:wa.docs)==null?void 0:ba.source}}};var ka,xa,Sa;pt.parameters={...pt.parameters,docs:{...(ka=pt.parameters)==null?void 0:ka.docs,source:{originalSource:`{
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
}`,...(Sa=(xa=pt.parameters)==null?void 0:xa.docs)==null?void 0:Sa.source}}};var Aa,Ea,Ia;mt.parameters={...mt.parameters,docs:{...(Aa=mt.parameters)==null?void 0:Aa.docs,source:{originalSource:`{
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
}`,...(Ia=(Ea=mt.parameters)==null?void 0:Ea.docs)==null?void 0:Ia.source}}};var _a,Ta,Ra;gt.parameters={...gt.parameters,docs:{...(_a=gt.parameters)==null?void 0:_a.docs,source:{originalSource:`{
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
}`,...(Ra=(Ta=gt.parameters)==null?void 0:Ta.docs)==null?void 0:Ra.source}}};var Ma,Ba,Na;ft.parameters={...ft.parameters,docs:{...(Ma=ft.parameters)==null?void 0:Ma.docs,source:{originalSource:`{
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
}`,...(Na=(Ba=ft.parameters)==null?void 0:Ba.docs)==null?void 0:Na.source}}};var Ca,Oa,Ya;Dt.parameters={...Dt.parameters,docs:{...(Ca=Dt.parameters)==null?void 0:Ca.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)])
}`,...(Ya=(Oa=Dt.parameters)==null?void 0:Oa.docs)==null?void 0:Ya.source}}};var ja,Fa,qa;vt.parameters={...vt.parameters,docs:{...(ja=vt.parameters)==null?void 0:ja.docs,source:{originalSource:`{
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
}`,...(qa=(Fa=vt.parameters)==null?void 0:Fa.docs)==null?void 0:qa.source}}};const yr=["Default","UncontrolledDefaultValue","ControlledPropUpdate","MinWidth","Disabled","ClearsRangeOnDisable","Error","EmptyValue","WithAction","WithMinMax","DisabledDates","Readonly","TabNavigation"];export{dt as ClearsRangeOnDisable,lt as ControlledPropUpdate,H as Default,ct as Disabled,ft as DisabledDates,pt as EmptyValue,ut as Error,ot as MinWidth,Dt as Readonly,vt as TabNavigation,it as UncontrolledDefaultValue,mt as WithAction,gt as WithMinMax,yr as __namedExportsOrder,vr as default};
