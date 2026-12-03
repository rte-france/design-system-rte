import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{d as $a}from"./keyboard-test.constants-CzExugF2.js";import{D as r,c as Q,d as Et,a as Ua}from"./timepicker.constants-CmUlWevo.js";import{w as ue,u as V,e as T,a as Oe}from"./index-4rjIhT2C.js";import{r as s}from"./index-G8LIXM5I.js";import{K as Za,L as Xa,v as Ft,M as Ja,s as We,w as Qa,o as $e,i as jt,u as en,a as tn,b as an,c as nn,d as rn,f as sn,h as on,N as ee,k as ln,n as Ut,p as dn,t as cn,q as Tt,x as un,y as st,z as pn,A as mn,B as gn,C as Zt,O as he,D as fn,P as it,G as vt,J as Xt}from"./DatePicker.stories.util-flXXby2n.js";import{w as Dn}from"./animation-BebxwkA_.js";import{u as yn}from"./useGetOverlayLayerLevel-58-DKw2q.js";import{L as vn,A as hn}from"./Label-CWL6sKnH.js";import{D as wn}from"./Dropdown-CWa71YuF.js";import{I as bn}from"./Icon-SJxAb3-7.js";import{a as xn,B as kn,f as Be,c as An}from"./picker.utils-pbqhpMwy.js";import{w as Rt}from"./animation-DwV-fHIC.js";import{E as Mt,S as Nt,b as Ue,c as Ye,a as Fe,A as Ze,B as Sn,D as In}from"./keyboard.constants-D1KJQ2-m.js";import{B as Bt}from"./Button-DoX0iOFZ.js";import{D as Ct}from"./Divider-BVZUrQ0d.js";import{I as we}from"./IconButton-DQz4OE3W.js";import{c as Te}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Link-jXW408Ax.js";import"./link.constants-kcvANsJQ.js";import"./RequiredIndicator-DnK9V5Hr.js";import"./dom.constants-Bk0jVzGk.js";import"./keyboard.constants-DMoGODOQ.js";import"./useAnimatedMount-_zPBpYOt.js";import"./useScrollEvent-BvD0VCKE.js";import"./Overlay-BdczTFV_.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./common-button.constants-DjIinK9B.js";import"./Badge-BzTimTr_.js";import"./IconButton.module-CR53g8c2.js";const Ya="490px",Fa="320px";function _n(i){const{viewDate:p,selectedDates:c,minDate:u,maxDate:y,disabledDates:d}=i,I=Za(p),M=Xa(I),C=Ft(I,-M),L=Ja(p),oe=We(new Date);return Array.from({length:L}).map((ne,$)=>{const l=Ft(C,$),H=Qa(l,p),Z=!!(c!=null&&c[0])&&$e(l,c[0]),v=!!(c!=null&&c[1])&&$e(l,c[1]),le=Z||v,b=$e(l,oe),z=En(l,c);let o="default";return H?le?o="selected":b&&(o="today"):o="prev/next",{date:l,label:`${l.getDate()}`,cellType:o,isDisabled:jt({date:l,minDate:u,maxDate:y,disabledDates:d}),isInRange:z}})}function En(i,p){if(p===null)return!1;const[c,u]=p;if(c===null||u===null)return!1;const y=We(c),d=We(u),I=We(i);return I>=y&&I<=d}const be={"date-range-picker":"_date-range-picker_z2x5f_1","date-range-picker-dropdown":"_date-range-picker-dropdown_z2x5f_7","date-range-picker-inputs":"_date-range-picker-inputs_z2x5f_14","date-range-picker-field":"_date-range-picker-field_z2x5f_22","date-range-picker-separator":"_date-range-picker-separator_z2x5f_33","visually-hidden":"_visually-hidden_z2x5f_39"},Tn="_weekday_1fia2_85",w={"rte-datepicker-dropdown":"_rte-datepicker-dropdown_1fia2_1","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1fia2_20","nav-left":"_nav-left_1fia2_34","nav-right":"_nav-right_1fia2_35","month-label":"_month-label_1fia2_46","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1fia2_77",weekday:Tn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1fia2_97","rte-datepicker-day-grid__range-links":"_rte-datepicker-day-grid__range-links_1fia2_104","rte-datepicker-day-grid__cells":"_rte-datepicker-day-grid__cells_1fia2_104","day-cell-range-links":"_day-cell-range-links_1fia2_120","rte-date-rangepicker-link":"_rte-date-rangepicker-link_1fia2_130","day-cell":"_day-cell_1fia2_120","day-cell__label":"_day-cell__label_1fia2_253","day-cell__surface":"_day-cell__surface_1fia2_257","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1fia2_377","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1fia2_391","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1fia2_392","month-cell":"_month-cell_1fia2_399","month-cell__label":"_month-cell__label_1fia2_434","year-cell":"_year-cell_1fia2_496","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1fia2_583"},ja=({isOpen:i,currentValue:p,hasAction:c,onValidate:u,onCancel:y,minDate:d,maxDate:I,disabledDates:M,onChange:C,selectionMode:L="start",setInitialValue:oe,hasTodayButton:ne,todayText:$})=>{const[l,H]=s.useState(r.DAY),Z=s.useRef(null),[v,le]=s.useState(p),[b,z]=s.useState(null),[o,G]=s.useState(null),O=s.useMemo(()=>(o==null?void 0:o[0])||(v==null?void 0:v[0])||null,[o,v]),W=s.useMemo(()=>(o==null?void 0:o[1])||(v==null?void 0:v[1])||null,[o,v]);en(Z,i,l);const{viewDate:A,setViewDate:de,getNextDateForDayNavigation:pe,getNextDateForCompactNavigation:j}=tn(O?O??new Date:new Date),[q,te]=s.useState(!1),[D,R]=s.useState(O?O??A:A),xe=jt({date:new Date,minDate:d,maxDate:I,disabledDates:M}),re=s.useMemo(()=>({minDate:d,maxDate:I,disabledDates:M}),[d,I,M]),X=e=>{const t=pe(e);ge(t)},me=(e,t)=>{const m=j(e,t);ge(m)},ge=e=>{const t=cn({anchorDay:null,viewDate:e,constraints:re});t!==null&&R(t)},ce=s.useMemo(()=>{const e=A??v??new Date,t=l;return l===r.DAY?an(e):t===r.MONTH?nn(e):rn(e)},[l,A,v]),g=s.useMemo(()=>_n({viewDate:A,selectedDates:o??v,minDate:d,maxDate:I,disabledDates:M}),[o,v,A,d,I,M]),S=s.useMemo(()=>sn({viewDate:A,selectedDate:o?o[0]:v?v[0]:null,minDate:d,maxDate:I,disabledDates:M}),[o,v,A,d,I,M]),x=s.useMemo(()=>on({viewDate:A,selectedDate:o?o[0]:v?v[0]:null,minDate:d,maxDate:I,disabledDates:M}),[o,v,A,d,I,M]),E=()=>{l===r.DAY?(H(r.MONTH),ye()):l===r.MONTH?(H(r.YEAR),Me()):(H(r.DAY),Se())},J=e=>{const t=dn({date:e,constraints:re});t!==null&&(de(t),te(!0),c?(L==="start"?G([t,null]):o?t<o[0]?G([t,null]):G([o[0],t]):v&&(t>=v[0]?G([v[0],t]):G([t,null])),R(t),C==null||C(t)):(L==="start"?(te(!0),G([t,null])):o&&t<o[0]?G([t,null]):(te(!1),G(null),le([o?o[0]:null,t]),u==null||u()),R(t),C==null||C(t)))},Re=e=>{z(e)},qe=e=>{const t=new Date(A.getFullYear(),e,1);de(t),R(t),H(r.DAY),Se()},Pe=e=>{const t=new Date(e,A.getMonth(),1);de(t),R(t),H(r.MONTH),ye()},Je=()=>{z(null)},ht=e=>{if(e.key==="Escape"){y==null||y();return}const t=l;t===r.DAY?wt(e):t===r.MONTH?Qe(e):Pt(e)},wt=e=>{if(!Le(e.target))return;if(e.stopPropagation(),[Mt,Nt].includes(e.key)){e.preventDefault();const m=D,f=g.find(k=>$e(k.date,m));f&&!f.isDisabled&&J(m);return}[Ue,Ye,Fe,Ze].includes(e.key)&&(e.preventDefault(),Y(e.key))},Qe=e=>{if(!fe(e.target))return;if(e.stopPropagation(),[Mt,Nt].includes(e.key)){e.preventDefault();const m=D.getMonth(),f=S.find(k=>k.monthIndex===m);f&&!f.isDisabled&&qe(m);return}[Ue,Ye,Fe,Ze].includes(e.key)&&(e.preventDefault(),bt(e.key))},Pt=e=>{if(!ke(e.target))return;if(e.stopPropagation(),[Mt,Nt].includes(e.key)){e.preventDefault();const m=D.getFullYear(),f=x.find(k=>k.year===m);f&&!f.isDisabled&&Pe(m);return}[Ue,Ye,Fe,Ze].includes(e.key)&&(e.preventDefault(),et(e.key))},Lt=()=>{J(new Date),H(r.DAY)},Le=e=>e instanceof HTMLElement?e.matches("button.day-cell")&&e.closest(".rte-datepicker-day-grid")!==null:!1,fe=e=>e instanceof HTMLElement?e.matches("button.month-cell")&&e.closest(".rte-datepicker-month-grid")!==null:!1,ke=e=>e instanceof HTMLElement?e.matches("button.year-cell")&&e.closest(".rte-datepicker-year-grid")!==null:!1,Y=e=>{const t=g,m=Ut(t,D);if(m<0)return;const f=Tt(e,"day"),k=Math.abs(f)===7?7:1,se=f>0?1:-1;let P=m+f;for(;P>=0&&P<t.length&&t[P].isDisabled;)P+=se*k;if(P<0||P>=t.length){const B=We(Ft(D,f));if(xt(B))return;He(B),Se();return}const N=t[P].date;R(N),z(N),Se()},bt=e=>{const t=S,m=D.getMonth(),f=t.findIndex(Ee=>Ee.monthIndex===m);if(f<0)return;const k=Tt(e,"monthYear"),se=un(D,k);if(se.getFullYear()!==A.getFullYear()){He(se),ye();return}const P=3,N=t.length;let B=st({currentIndex:f,key:e,columnCount:P,cellCount:N}),U=0;for(;B!==null&&t[B].isDisabled&&U<N;)B=st({currentIndex:B,key:e,columnCount:P,cellCount:N}),U+=1;if(B===null||t[B].isDisabled)return;const _e=t[B].monthIndex;R(new Date(A.getFullYear(),_e,1)),ye()},et=e=>{const t=x,m=D.getFullYear(),f=t.findIndex(Ve=>Ve.year===m);if(f<0)return;const k=Tt(e,"monthYear"),se=m+k;if(!t.map(Ve=>Ve.year).includes(se)){He(new Date(se,0,1)),Me();return}const N=3,B=t.length;let U=st({currentIndex:f,key:e,columnCount:N,cellCount:B}),_e=0;for(;U!==null&&t[U].isDisabled&&_e<B;)U=st({currentIndex:U,key:e,columnCount:N,cellCount:B}),_e+=1;if(U===null||t[U].isDisabled)return;const Ee=t[U].year;R(new Date(Ee,0,1)),Me()},xt=e=>jt({date:e,...re}),tt=e=>!O||!W||q?!1:L==="end"&&b?b<O?e>=O&&e<=W:!1:e>=O&&e<=W,at=e=>O?e.toDateString()===O.toDateString():!1,nt=e=>W?e.toDateString()===W.toDateString():!1,De=e=>{if(q){if(!o)return!1;const[t,m]=o;if(t&&!m&&b)return b===e&&e===t?!1:e>=t&&e<=b;if(m&&t){if(b&&L==="end"){if(b===e&&e===m)return!1;if(b>=t)return e>=t&&e<=b}return e>=t&&e<=m}return!1}return!!(L==="end"&&O&&b&&e>=O&&e<=b)},rt=e=>{if(L==="start"){if(o&&o[1])return e.toDateString()===o[1].toDateString()}else if(b)return e.toDateString()===b.toDateString();return!1},Ae=e=>{if(L==="start"){if(b)return e.toDateString()===b.toDateString()}else if(o&&o[0])return e.toDateString()===o[0].toDateString();return!1},Se=()=>{Rt(()=>{const e=Z.current,t=e==null?void 0:e.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},ye=()=>{Rt(()=>{const e=Z.current,t=e==null?void 0:e.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},Me=()=>{Rt(()=>{const e=Z.current,t=e==null?void 0:e.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},kt=()=>{te(!1),le([o?o[0]:null,o?o[1]:null]),u==null||u()},At=(e,t)=>$e(e,t)?0:-1,St=e=>e===D.getMonth()?0:-1,Ie=e=>e===D.getFullYear()?0:-1,He=e=>{const t=re;let m=null;l===r.DAY?m=pn({focusTargetDay:e,constraints:t}):l===r.MONTH?m=mn({focusTargetMonthStart:e,constraints:t}):m=gn({focusTargetYear:e.getFullYear(),constraints:t}),m!==null&&(de(m.viewDate),R(m.menuInitialActiveDate))},Ne=()=>{y==null||y()};return s.useEffect(()=>{le(p)},[p]),s.useEffect(()=>{i&&((()=>{p!=null&&p[0]&&!(p!=null&&p[1])&&(te(!0),G([p[0],null]))})(),l===r.DAY?Se():l===r.MONTH?ye():Me())},[i,p,oe,l]),s.useEffect(()=>{(()=>{if(l===r.DAY){const t=g;if(Ut(t,D)>=0)return;const f=t.find(k=>!k.isDisabled);f&&R(f.date)}else if(l===r.MONTH){const t=S,m=D.getMonth();if(t.some(k=>k.monthIndex===m&&!k.isDisabled&&A.getFullYear()===D.getFullYear()))return;const f=t.find(k=>!k.isDisabled);f&&R(new Date(A.getFullYear(),f.monthIndex,1))}else{const t=x,m=D.getFullYear();if(t.some(k=>k.year===m&&!k.isDisabled))return;const f=t.find(k=>!k.isDisabled);f&&R(new Date(f.year,0,1))}})()},[A,D,l,g,S,x]),a.jsxs("div",{ref:Z,className:w["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:ht,children:[a.jsxs("div",{className:w["rte-datepicker-dropdown-header"],children:[a.jsx("div",{className:w["nav-left"],children:l===r.DAY?a.jsxs(a.Fragment,{children:[a.jsx(we,{name:"arrow-double-left",variant:"neutral",size:"s","aria-label":"Année précédente",tabIndex:ee,"data-datepicker-tab":Q.navPrevYear,onClick:()=>X("prevYear")}),a.jsx(we,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Mois précédent",tabIndex:ee,"data-datepicker-tab":Q.navPrevMonth,onClick:()=>X("prevMonth")})]}):l===r.MONTH?a.jsx(we,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Année précédente",tabIndex:ee,"data-datepicker-tab":Q.navPrevCompact,onClick:()=>me("previous","month")}):a.jsx(we,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Décennie précédente",tabIndex:ee,"data-datepicker-tab":Q.navPrevCompact,onClick:()=>me("previous","year")})}),l===r.YEAR?a.jsx("span",{className:Te(w["month-label"],"month-label-static"),children:ce}):a.jsx("button",{className:w["month-label"],onClick:E,"aria-label":`Changer de vue, ${ce} , appuyer pour voir les ${l===r.DAY?"mois":"années"}`,tabIndex:ee,"data-datepicker-tab":Q.monthLabel,children:ce}),a.jsx("div",{className:w["nav-right"],children:l===r.DAY?a.jsxs(a.Fragment,{children:[a.jsx(we,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Mois suivant",tabIndex:ee,"data-datepicker-tab":Q.navNextMonth,onClick:()=>X("nextMonth")}),a.jsx(we,{name:"arrow-double-right",variant:"neutral",size:"s","aria-label":"Année suivante",tabIndex:ee,"data-datepicker-tab":Q.navNextYear,onClick:()=>X("nextYear")})]}):l===r.MONTH?a.jsx(we,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Année suivante",tabIndex:ee,"data-datepicker-tab":Q.navNextCompact,onClick:()=>me("next","month")}):a.jsx(we,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Décennie suivante",tabIndex:ee,"data-datepicker-tab":Q.navNextCompact,onClick:()=>me("next","year")})})]}),ne&&a.jsx("div",{style:{margin:"auto"},children:a.jsx(Bt,{appearance:"brand",hierarchy:"transparent",label:$,size:"s",tabIndex:ee,"data-datepicker-tab":Q.today,disabled:xe,onClick:Lt})}),l===r.DAY?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:w["rte-datepicker-weekdays"],"aria-hidden":"true",children:ln().map((e,t)=>a.jsx("div",{className:w.weekday,children:e},t))}),a.jsx(Ct,{appearance:"brand"}),a.jsxs("div",{className:Te(w["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[a.jsx("div",{className:w["rte-datepicker-day-grid__range-links"],"aria-hidden":"true",children:g.map((e,t)=>a.jsxs("div",{className:w["day-cell-range-links"],"data-cell-type":e.cellType,"data-in-range":tt(e.date)||void 0,"data-in-preview":De(e.date)||void 0,"data-first-in-preview":Ae(e.date)||void 0,"data-last-in-preview":rt(e.date)||void 0,"data-first-in-range":at(e.date)||void 0,"data-last-in-range":nt(e.date)||void 0,"data-day-hovered":(b==null?void 0:b.toDateString())===e.date.toDateString()||void 0,children:[t%7===0&&a.jsx("div",{className:w["rte-date-rangepicker-link"],"data-position":"start-line"}),a.jsx("div",{className:w["rte-date-rangepicker-link"],"data-position":"start-cell"}),a.jsx("div",{className:w["rte-date-rangepicker-link"],"data-position":"end-cell"}),t%7===6&&a.jsx("div",{className:w["rte-date-rangepicker-link"],"data-position":"end-line"})]},e.date.toISOString()))}),a.jsx("div",{className:w["rte-datepicker-day-grid__cells"],children:g.map((e,t)=>a.jsxs("button",{type:"button",className:Te(w["day-cell"],"day-cell"),role:"gridcell",onMouseEnter:()=>Re(e.date),onMouseLeave:()=>Je(),onClick:()=>J(e.date),"aria-selected":e.cellType==="selected"||void 0,tabIndex:At(e.date,D),disabled:e.isDisabled,"data-cell-type":e.cellType,"data-datepicker-active":(D==null?void 0:D.toDateString())===e.date.toDateString()||void 0,"data-index":t,"data-in-range":tt(e.date)||void 0,"data-in-preview":De(e.date)||void 0,"data-first-in-preview":Ae(e.date)||void 0,"data-last-in-preview":rt(e.date)||void 0,"data-first-in-range":at(e.date)||void 0,"data-last-in-range":nt(e.date)||void 0,children:[a.jsx("span",{className:w["day-cell__surface"],"aria-hidden":"true"}),a.jsx("span",{className:w["day-cell__label"],children:e.label})]},e.date.toISOString()))})]})]}):l===r.MONTH?a.jsxs(a.Fragment,{children:[a.jsx(Ct,{appearance:"brand"}),a.jsx("p",{className:w["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),a.jsx("div",{className:Te(w["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:S.map(e=>a.jsx("button",{type:"button",className:Te(w["month-cell"],"month-cell"),role:"gridcell","aria-selected":e.isSelected,tabIndex:St(e.monthIndex),"data-cell-month-index":e.monthIndex,"data-active-date-month":A.getMonth(),"data-active-date-year":D.getFullYear(),"data-active-view-year":A.getFullYear(),"data-datepicker-active":e.monthIndex===D.getMonth()&&A.getFullYear()===D.getFullYear()?!0:void 0,"data-current":e.isCurrent,disabled:e.isDisabled,"data-selected":e.isSelected,onClick:()=>qe(e.monthIndex),children:a.jsx("span",{className:w["month-cell__label"],children:e.label})},e.monthIndex))})]}):a.jsxs(a.Fragment,{children:[a.jsx(Ct,{appearance:"brand"}),a.jsx("p",{className:w["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),a.jsx("div",{className:Te(w["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:x.map(e=>a.jsx("button",{type:"button",className:Te(w["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(D==null?void 0:D.getFullYear())===e.year||null,"data-current":e.isCurrent,tabIndex:Ie(e.year),"data-selected":e.isSelected,"aria-selected":e.isSelected,disabled:e.isDisabled,onClick:()=>Pe(e.year),children:e.label},e.year))})]}),c&&a.jsxs("div",{className:w["rte-datepicker-dropdown-actions"],children:[a.jsx(Bt,{label:"Annuler",size:"s",variant:"transparent",tabIndex:ee,"data-datepicker-tab":Q.cancel,onClick:Ne}),a.jsx(Bt,{label:"Confirmer",size:"s",variant:"transparent",tabIndex:ee,"data-datepicker-tab":Q.confirm,onClick:kt})]})]})};ja.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"[Date | null, Date | null] | null",elements:[{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},{name:"null"}]},description:""},hasAction:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},selectionMode:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},setInitialValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: [Date | null, Date | null]) => void",signature:{arguments:[{type:{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""}}};const Rn=/^\d*$/,Mn=i=>i.dayDigits===""&&i.monthDigits===""&&i.yearDigits==="",qt=({id:i,pickerInputRef:p,isFocused:c,onKeyDown:u,onMouseDown:y,onMouseUp:d,onFocus:I,onBlur:M,ariaLabelledBy:C,ariaDescribedBy:L,openButtonAriaLabel:oe,value:ne,onChange:$,activeSegment:l,moveToNextSegment:H,moveToPreviousSegment:Z,onOpenPicker:v,disabled:le,dateState:b,internalValue:z,increaseActiveSegmentValue:o,decreaseActiveSegmentValue:G,resetActiveSegmentValue:O,updateDateSegment:W,displayValue:A,isError:de,readonly:pe})=>{const j=s.useRef(null),q=s.useRef($),te=s.useRef(ne??null),D=s.useMemo(()=>A,[A]),R=g=>{j.current=g},xe=()=>j.current;s.useEffect(()=>{q.current=$},[$]);const re=g=>{const S=g.key;if(u==null||u(g),[Fe,Ze,Ue,Ye,Sn,In].includes(S)){g.preventDefault(),ce(S);return}if(Rn.test(S))g.preventDefault(),X(S);else return},X=g=>{const S=l===r.DAY?"day":l===r.MONTH?"month":"year",x=b[`${S}Digits`];l===r.YEAR?me(x,g):ge(x,g)},me=(g,S)=>{const x=Array.from(g).findIndex(E=>E!=="0");if(x===0&&R(null),xe()===r.YEAR){const E=g.slice(x)+S,J=Et[r.YEAR],Re=Be(Math.min(Number(E),J),r.YEAR);W(r.YEAR,Re)}else{R(r.YEAR);const E=Be(Number(S),r.YEAR);W(r.YEAR,E)}},ge=(g,S)=>{if(Array.from(g).findIndex(E=>E!=="0")===0&&R(null),l===r.MONTH)if(xe()===r.MONTH){const E=g+S,J=Be(Math.min(Number(E),Et[r.MONTH]),r.MONTH);W(r.MONTH,J),H()}else{R(r.MONTH);const E=Be(Number(S),r.MONTH);W(r.MONTH,E)}else if(xe()===r.DAY){const E=g+S,J=Be(Math.min(Number(E),Et[r.DAY]),r.DAY);W(r.DAY,J),H()}else{R(r.DAY);const E=Be(Number(S),r.DAY);W(r.DAY,E)}},ce=g=>{[Ue,Ye].includes(g)?(j.current=null,g===Ye?H():Z()):[Fe,Ze].includes(g)?g===Fe?o(l):G(l):O(l)};return s.useEffect(()=>{var g,S;if(z===null&&!Mn(b)){(g=q.current)==null||g.call(q,z);return}xn(te.current,z)||(te.current=z,(S=q.current)==null||S.call(q,z))},[z,b]),a.jsx(kn,{id:`${i}`,pickerInputRef:p,isFocused:c,onKeyDown:re,onMouseDown:y,onMouseUp:d,onFocus:I,onBlur:M,value:D,icon:"calendar-month",onOpenPicker:v,fixedWidth:!1,onChange:()=>{},ariaLabelledBy:C,ariaDescribedBy:L,openButtonAriaLabel:oe,disabled:le,isError:de,readOnly:pe})};qt.__docgenInfo={description:"",methods:[],displayName:"DateRangeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newDate: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"newDate"}],return:{name:"void"}}},description:""},activeSegment:{required:!0,tsType:{name:"DateSegmentEnum"},description:""},moveToNextSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},moveToPreviousSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"Array",elements:[{name:"Date"}],raw:"Date[]"},description:""},dateState:{required:!0,tsType:{name:"DdMmYyyyDigitParts"},description:""},internalValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},increaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},decreaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},resetActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},updateDateSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum, value: string) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"},{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},isError:{required:!1,tsType:{name:"boolean"},description:""},readonly:{required:!1,tsType:{name:"boolean"},description:""}},composes:["Omit"]};const ze="start",Ot="end",[Ge,Yt,Jt]=Ua,Xe=({id:i,label:p,labelId:c,required:u=!1,showLabelRequirement:y=!1,value:d,defaultValue:I,onChange:M,hasAction:C=!1,onValidate:L,onCancel:oe,minDate:ne,maxDate:$,disabledDates:l,disabled:H=!1,assistiveTextLabel:Z,errorMessage:v,assistiveAppearance:le="description",showAssistiveIcon:b=!1,assistiveTextLink:z,isError:o=!1,readonly:G=!1,width:O=Ya,hasTodayButton:W=!1,todayText:A="Aujourd'hui"})=>{const[de,pe]=s.useState(!1),[j,q]=s.useState(!1),[te,D]=s.useState(!1),[R,xe]=s.useState(void 0),re=s.useRef(!1),X=s.useRef("start"),me=s.useRef(null),ge=s.useRef(null),ce=s.useRef(null),g=s.useRef(null),S=yn(g.current),x=s.useRef(M),E=c??`${i}-label`,J=`${i}-start-label`,Re=`${i}-end-label`,qe=`${i}-assistive-text`,Pe=o&&v||Z,Je=Pe&&!j,ht=`${E} ${J}`,wt=`${E} ${Re}`,Qe=Je?qe:void 0;s.useEffect(()=>{x.current=M},[M]);const Le=(n=>{if(!n)return null;const[h,_]=n;return[h?he(h):null,_?he(_):null]})(d!==void 0?d:I),[fe,ke]=s.useState(Le??[null,null]),Y=s.useRef(Le??[null,null]),{dateState:bt,internalValue:et,increaseActiveSegmentValue:xt,decreaseActiveSegmentValue:tt,resetActiveSegmentValue:at,updateDateSegment:nt,updateFullDate:De,displayValue:rt,updateDisplayedDate:Ae}=Zt(Y.current[0]?he(Y.current[0]):null,{minDate:ne,maxDate:$,disabledDates:l}),{dateState:Se,internalValue:ye,increaseActiveSegmentValue:Me,decreaseActiveSegmentValue:kt,resetActiveSegmentValue:At,updateDateSegment:St,updateFullDate:Ie,displayValue:He,updateDisplayedDate:Ne}=Zt(Y.current[1]?he(Y.current[1]):null,{minDate:ne,maxDate:$,disabledDates:l}),[e,t]=s.useState("start"),[m,f]=s.useState(Le),{moveToNextSegment:k,moveToPreviousSegment:se,setActiveDateSegment:P,activeDateSegment:N}=fn(),B=n=>{X.current=n},U=n=>{me.current=n},_e=()=>re.current,Ee=n=>{re.current=n},Ve=()=>{B(ze),pe(!0),!_e()&&ve(N)},Pa=()=>{B(Ot),pe(!0),!_e()&&ve(N)},Ht=()=>{P(Ge),pe(!1),Ee(!1),U(null),C&&te&&Wt()},La=()=>{B(ze),Ee(!0),q(!1)},Ha=()=>{B(Ot),Ee(!0),q(!1)},Vt=()=>{const n=X.current,h=ge.current,_=ce.current,F=1,ae=An(),Ke=n===ze?(h==null?void 0:h.selectionStart)??0:(_==null?void 0:_.selectionStart)??0;Ke<=ae[Ge][F]+1?ve(Ge):Ke<=ae[Yt][F]+1?ve(Yt):ve(Jt),re.current=!1},ve=s.useCallback(n=>{N!==n&&P(n);const h=X.current,_=3,F=n===Ge?0:n===Yt?2+_:0+2*(2+_),ae=n===Jt?F+4:F+2;Dn(()=>{var Ke,$t;h&&(h===ze?(Ke=ge.current)==null||Ke.setSelectionRange(F,ae):($t=ce.current)==null||$t.setSelectionRange(F,ae))})},[N,P]),It=s.useCallback(n=>{var _;C&&j&&D(!0);const h=Y.current;it(h,n)||(Y.current=n,ke(n),Ne(n[1]),Ae(n[0]),De(n[0]),Ie(n[1]),(_=x.current)==null||_.call(x,n))},[Ne,Ae,Ie,De,C,j]),Va=n=>{if(n)if(e==="start"){const h=[n,null];t("end"),It(h)}else{const[h]=Y.current;if(h&&n<h)It([n,null]);else{const _=[h,n];It(_),t("start"),C||(f(_),Gt())}}},Ka=s.useCallback(n=>{var ae;const h=n?he(n):null,_=Y.current,F=[h,_[1]];it(_,F)||(Y.current=F,ke(F),(ae=x.current)==null||ae.call(x,F))},[]),za=s.useCallback(n=>{var ae;const h=n?he(n):null,_=Y.current,F=[_[0],h];it(_,F)||(Y.current=F,ke(F),(ae=x.current)==null||ae.call(x,F))},[]),Kt=()=>{ve(N)},Ga=()=>{if(j&&te&&C){zt();return}_t()},zt=()=>{Wt(),_t()},Wa=()=>{f(fe),De(fe[0]),Ie(fe[1]),Gt()},Gt=()=>{L==null||L(),D(!1),_t()},_t=()=>{q(!1),pe(!1),P(Ge),t("start"),U(null)},Wt=()=>{var h;const n=m??[null,null];Y.current=n,ke(n),(h=x.current)==null||h.call(x,n),oe==null||oe(),D(!1),Ae(n[0]),Ne(n[1]),De(n[0]),Ie(n[1])};return s.useEffect(()=>{Y.current=fe},[fe]),s.useEffect(()=>{const n=d?[d[0]?he(d[0]):null,d[1]?he(d[1]):null]:[null,null];it(Y.current,n)||(Y.current=n,ke(n))},[d]),s.useEffect(()=>{ve(N)},[N,ve]),s.useEffect(()=>{j&&d&&d[0]&&!d[1]&&t("end")},[j,d,Ne,Ae]),s.useEffect(()=>{const n=g.current;if(!n)return;const h=()=>{xe(Math.round(n.getBoundingClientRect().width))};h();const _=new ResizeObserver(h);return _.observe(n),()=>{_.disconnect()}},[O]),a.jsxs("div",{className:be["date-range-picker"],style:{width:O,minWidth:Fa},children:[a.jsx(vn,{id:E,label:p,required:u,showLabelRequirement:y}),a.jsx("div",{className:be["date-range-picker-dropdown"],children:a.jsx(wn,{style:{width:R},isList:!1,isOpen:j,onClose:Ga,offset:8,overlayLevel:S,hasMaxWidth:!1,autofocus:!1,trigger:a.jsxs("div",{className:be["date-range-picker-inputs"],ref:g,role:"group","aria-labelledby":E,children:[a.jsx("span",{id:J,className:be["visually-hidden"],children:"Date de début"}),a.jsx("div",{className:be["date-range-picker-field"],children:a.jsx(qt,{id:`${i}-start-input`,pickerInputRef:ge,isFocused:de,onKeyDown:Kt,onMouseDown:La,onMouseUp:Vt,onFocus:Ve,onBlur:Ht,value:et??null,moveToNextSegment:k,moveToPreviousSegment:se,onChange:Ka,activeSegment:N,onOpenPicker:()=>{q(!j),t("start"),X.current=ze},minDate:ne,maxDate:$,disabledDates:l,disabled:H,dateState:bt,internalValue:et,increaseActiveSegmentValue:xt,decreaseActiveSegmentValue:tt,resetActiveSegmentValue:at,updateDateSegment:nt,updateFullDate:De,displayValue:rt,ariaLabelledBy:ht,ariaDescribedBy:Qe,openButtonAriaLabel:"Ouvrir le sélecteur de date de début",isError:o,readonly:G})}),a.jsx(bn,{className:be["date-range-picker-separator"],name:"arrow-double-right",size:20}),a.jsx("span",{id:Re,className:be["visually-hidden"],children:"Date de fin"}),a.jsx("div",{className:be["date-range-picker-field"],children:a.jsx(qt,{id:`${i}-end-input`,pickerInputRef:ce,isFocused:de,onKeyDown:Kt,onMouseDown:Ha,onMouseUp:Vt,onFocus:Pa,onBlur:Ht,value:ye??null,moveToNextSegment:k,moveToPreviousSegment:se,onChange:za,activeSegment:N,onOpenPicker:()=>{q(!j),X.current=Ot,t("end")},minDate:ne,maxDate:$,disabledDates:l,disabled:H,dateState:Se,internalValue:ye,increaseActiveSegmentValue:Me,decreaseActiveSegmentValue:kt,resetActiveSegmentValue:At,updateDateSegment:St,updateFullDate:Ie,displayValue:He,ariaLabelledBy:wt,ariaDescribedBy:Qe,openButtonAriaLabel:"Ouvrir le sélecteur de date de fin",isError:o,readonly:G})})]}),position:"bottom",children:a.jsx(ja,{onValidate:Wa,onCancel:zt,minDate:ne,maxDate:$,disabledDates:l,isOpen:j,currentValue:fe,onChange:Va,hasAction:C,selectionMode:e,setInitialValue:n=>f(n),hasTodayButton:W,todayText:A})})}),Je&&a.jsx("div",{id:qe,children:a.jsx(hn,{label:Pe,appearance:o?"error":le,showIcon:b,href:z})})]})};Xe.__docgenInfo={description:"",methods:[],displayName:"DateRangePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},hasAction:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},isError:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"490px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1}}};const pr={title:"Composants/DateRangePicker/DateRangePicker",component:Xe,tags:["autodocs"],argTypes:{width:{control:"text"}}},Qt=i=>i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune",Nn=i=>i?`${i[0]?Qt(i[0]):"Choisir une date début"} - ${i[1]?Qt(i[1]):"Choisir une date fin"}`:"aucune",ie=(i,p)=>function(u){const[y,d]=s.useState(i),I=M=>{d(M)};return a.jsxs(a.Fragment,{children:[a.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée: ",Nn(y)]}),a.jsx(Xe,{...u,...p,onChange:I,value:y})]})},Ce=new Date,je=[new Date(Ce.getFullYear(),Ce.getMonth(),Ce.getDate()),new Date(Ce.getFullYear(),Ce.getMonth(),Ce.getDate()+7)],qa=i=>i.querySelectorAll("input"),K={args:{id:"date-range-picker",label:"Période",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasAction:!0,width:Ya,required:!1,showLabelRequirement:!1,todayText:"Aujourd'hui"},render:ie(je)},ot={args:{...K.args,value:void 0},render:i=>{const{value:p,...c}=i;return a.jsx(Xe,{...c,defaultValue:je,onChange:()=>{}})}},lt={args:{...K.args,value:null},render:i=>{const[p,c]=s.useState(je);return a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("button",{onClick:()=>c([new Date(2026,5,1),new Date(2026,5,10)]),children:"Set range"}),a.jsx("button",{onClick:()=>c(null),children:"Clear"})]}),a.jsx(Xe,{...i,value:p,onChange:c})]})}},dt={args:{...K.args,width:Fa},render:ie(je)},ct={args:{...K.args,disabled:!0},render:ie(je)},ut={args:{...K.args,isError:!0,assistiveTextLabel:"Champ en erreur",assistiveAppearance:"error"},render:ie(je),play:async({canvasElement:i})=>{const[p,c]=qa(i);T(p).toHaveAttribute("aria-describedby","date-range-picker-assistive-text"),T(c).toHaveAttribute("aria-describedby","date-range-picker-assistive-text")}},pt={tags:["!autodocs"],args:{...K.args,value:null},render:ie([null,null]),play:async({canvasElement:i})=>{const[p,c]=qa(i);T(p).toBeInTheDocument(),T(c).toBeInTheDocument(),await V.click(p);for(const u of"15062026")await V.keyboard(u);await V.click(c);for(const u of"22062026")await V.keyboard(u);T(Xt(p)).toBe("15/06/2026"),T(Xt(c)).toBe("22/06/2026")}},mt={tags:["!autodocs"],args:{...K.args,value:null,hasAction:!0},render:ie([null,null]),play:async({canvasElement:i})=>{const c=ue(i).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await V.click(c[0]);const u=await vt(),y=u.querySelector("[role='dialog']");T(y).toBeInTheDocument(),T(ue(u).queryByRole("button",{name:"Aujourd'hui"})).not.toBeInTheDocument();const d=u.querySelectorAll(".day-cell:not([disabled])");T(d.length).toBeGreaterThan(1),await V.click(d[0]),await V.click(d[1]),await V.click(ue(u).getByRole("button",{name:/confirmer/i})),await Oe(()=>{T(y).not.toBeInTheDocument()})}},gt={tags:["!autodocs"],args:{...K.args,value:null,minDate:new Date(2026,4,1),maxDate:new Date(2026,5,30),hasAction:!0},render:ie([new Date(2026,4,5),new Date(2026,4,12)]),play:async({canvasElement:i})=>{const c=ue(i).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await V.click(c[0]);const u=await vt(),y=u.querySelector("[role='dialog']");T(y).toBeInTheDocument(),await Oe(()=>{const I=u.querySelector('.day-cell[data-datepicker-active="true"]');T(I).toBeInTheDocument(),T(I).toHaveFocus()});const d=u.querySelectorAll(".day-cell[disabled]");T(d.length).toBeGreaterThan(0)}},ft={tags:["!autodocs"],args:{...K.args,value:null,disabledDates:[new Date(2026,4,12),new Date(2026,4,15),new Date(2026,4,20)],hasAction:!0},render:ie([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:i})=>{const c=ue(i).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await V.click(c[0]);const u=await vt(),y=u.querySelector("[role='dialog']");T(y).toBeInTheDocument();const d=u.querySelectorAll(".day-cell[disabled]");T(d.length).toBeGreaterThanOrEqual(3)}},Dt={args:{...K.args,value:null,readonly:!0,hasAction:!0},render:ie([new Date(2026,4,10),new Date(2026,4,18)])},yt={tags:["skip-ci","!autodocs"],args:{...K.args,value:null,hasAction:!0},render:ie([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:i})=>{const u=ue(i).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0];await V.click(u);const y=await vt(),d=y.querySelector("[role='dialog']");T(d).toBeInTheDocument(),await V.tab(),await Oe(()=>{T(ue(y).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await V.tab(),await Oe(()=>{T(ue(y).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await V.tab(),await Oe(()=>{T(ue(y).getByRole("button",{name:/année précédente/i})).toHaveFocus()}),await V.keyboard($a),await Oe(()=>{T(y).not.toBeInTheDocument(),T(u).toHaveFocus()})}};var ea,ta,aa;K.parameters={...K.parameters,docs:{...(ea=K.parameters)==null?void 0:ea.docs,source:{originalSource:`{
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
}`,...(aa=(ta=K.parameters)==null?void 0:ta.docs)==null?void 0:aa.source}}};var na,ra,sa;ot.parameters={...ot.parameters,docs:{...(na=ot.parameters)==null?void 0:na.docs,source:{originalSource:`{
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
}`,...(sa=(ra=ot.parameters)==null?void 0:ra.docs)==null?void 0:sa.source}}};var ia,oa,la;lt.parameters={...lt.parameters,docs:{...(ia=lt.parameters)==null?void 0:ia.docs,source:{originalSource:`{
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
}`,...(la=(oa=lt.parameters)==null?void 0:oa.docs)==null?void 0:la.source}}};var da,ca,ua;dt.parameters={...dt.parameters,docs:{...(da=dt.parameters)==null?void 0:da.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH
  },
  render: buildRender(defaultRange)
}`,...(ua=(ca=dt.parameters)==null?void 0:ca.docs)==null?void 0:ua.source}}};var pa,ma,ga;ct.parameters={...ct.parameters,docs:{...(pa=ct.parameters)==null?void 0:pa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: buildRender(defaultRange)
}`,...(ga=(ma=ct.parameters)==null?void 0:ma.docs)==null?void 0:ga.source}}};var fa,Da,ya;ut.parameters={...ut.parameters,docs:{...(fa=ut.parameters)==null?void 0:fa.docs,source:{originalSource:`{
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
}`,...(ya=(Da=ut.parameters)==null?void 0:Da.docs)==null?void 0:ya.source}}};var va,ha,wa;pt.parameters={...pt.parameters,docs:{...(va=pt.parameters)==null?void 0:va.docs,source:{originalSource:`{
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
}`,...(wa=(ha=pt.parameters)==null?void 0:ha.docs)==null?void 0:wa.source}}};var ba,xa,ka;mt.parameters={...mt.parameters,docs:{...(ba=mt.parameters)==null?void 0:ba.docs,source:{originalSource:`{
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
}`,...(ka=(xa=mt.parameters)==null?void 0:xa.docs)==null?void 0:ka.source}}};var Aa,Sa,Ia;gt.parameters={...gt.parameters,docs:{...(Aa=gt.parameters)==null?void 0:Aa.docs,source:{originalSource:`{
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
}`,...(Ia=(Sa=gt.parameters)==null?void 0:Sa.docs)==null?void 0:Ia.source}}};var _a,Ea,Ta;ft.parameters={...ft.parameters,docs:{...(_a=ft.parameters)==null?void 0:_a.docs,source:{originalSource:`{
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
}`,...(Ta=(Ea=ft.parameters)==null?void 0:Ea.docs)==null?void 0:Ta.source}}};var Ra,Ma,Na;Dt.parameters={...Dt.parameters,docs:{...(Ra=Dt.parameters)==null?void 0:Ra.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)])
}`,...(Na=(Ma=Dt.parameters)==null?void 0:Ma.docs)==null?void 0:Na.source}}};var Ba,Ca,Oa;yt.parameters={...yt.parameters,docs:{...(Ba=yt.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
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
}`,...(Oa=(Ca=yt.parameters)==null?void 0:Ca.docs)==null?void 0:Oa.source}}};const mr=["Default","UncontrolledDefaultValue","ControlledPropUpdate","MinWidth","Disabled","Error","EmptyValue","WithAction","WithMinMax","DisabledDates","Readonly","TabNavigation"];export{lt as ControlledPropUpdate,K as Default,ct as Disabled,ft as DisabledDates,pt as EmptyValue,ut as Error,dt as MinWidth,Dt as Readonly,yt as TabNavigation,ot as UncontrolledDefaultValue,mt as WithAction,gt as WithMinMax,mr as __namedExportsOrder,pr as default};
