import{r as s,p as i,j as a,e as Ie,q as ne,c as Ne,D as Bt,x as Mt,t as sn,L as ln,f as on,I as cn,A as un,w as dn}from"./iframe-Cxc_Grp1.js";import{d as pn}from"./keyboard-test.constants-Dt5VS2yg.js";import{L as mn,M as gn,v as jt,N as fn,s as Xe,w as Dn,o as Je,i as Ga,u as yn,a as vn,b as hn,c as wn,d as bn,f as xn,h as kn,O as re,k as In,n as Qt,p as En,t as Sn,q as Ct,x as An,y as lt,z as Rn,A as _n,B as Tn,C as ea,P as Ee,D as Bn,Q as ot,G as kt,J as He}from"./DatePicker.stories.util-BWev6jNa.js";import{w as Mn}from"./animation-BebxwkA_.js";import{a as Cn,B as Nn,f as je,c as On}from"./picker.utils-CnK7Mphx.js";import{w as Nt}from"./animation-DwV-fHIC.js";import{E as Ot,S as Yt,a as Qe,A as Ve,c as Pe,d as et,B as Yn,D as Fn}from"./keyboard.constants-BbEVZD1I.js";import{B as ta}from"./Button-B6buMHOT.js";import"./preload-helper-Dp1pzeXC.js";const $a="490px",Wa="320px";function jn(r){const{viewDate:o,selectedDates:l,minDate:c,maxDate:m,disabledDates:u}=r,_=mn(o),q=gn(_),H=jt(_,-q),L=fn(o),me=Xe(new Date);return Array.from({length:L}).map((v,V)=>{const k=jt(H,V),f=Dn(k,o),oe=!!(l!=null&&l[0])&&Je(k,l[0]),S=!!(l!=null&&l[1])&&Je(k,l[1]),Z=oe||S,d=Je(k,me),N=qn(k,l);let A="default";return f?Z?A="selected":d&&(A="today"):A="prev/next",{date:k,label:`${k.getDate()}`,cellType:A,isDisabled:Ga({date:k,minDate:c,maxDate:m,disabledDates:u}),isInRange:N}})}function qn(r,o){if(o===null)return!1;const[l,c]=o;if(l===null||c===null)return!1;const m=Xe(l),u=Xe(c),_=Xe(r);return _>=m&&_<=u}const Se={"date-range-picker":"_date-range-picker_884f1_1","date-range-picker-dropdown":"_date-range-picker-dropdown_884f1_7","date-range-picker-inputs":"_date-range-picker-inputs_884f1_14","date-range-picker-field":"_date-range-picker-field_884f1_29","date-range-picker-separator":"_date-range-picker-separator_884f1_40","visually-hidden":"_visually-hidden_884f1_46"},Hn="_weekday_1fia2_85",I={"rte-datepicker-dropdown":"_rte-datepicker-dropdown_1fia2_1","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1fia2_20","nav-left":"_nav-left_1fia2_34","nav-right":"_nav-right_1fia2_35","month-label":"_month-label_1fia2_46","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1fia2_77",weekday:Hn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1fia2_97","rte-datepicker-day-grid__range-links":"_rte-datepicker-day-grid__range-links_1fia2_104","rte-datepicker-day-grid__cells":"_rte-datepicker-day-grid__cells_1fia2_104","day-cell-range-links":"_day-cell-range-links_1fia2_120","rte-date-rangepicker-link":"_rte-date-rangepicker-link_1fia2_130","day-cell":"_day-cell_1fia2_120","day-cell__label":"_day-cell__label_1fia2_253","day-cell__surface":"_day-cell__surface_1fia2_257","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1fia2_377","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1fia2_391","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1fia2_392","month-cell":"_month-cell_1fia2_399","month-cell__label":"_month-cell__label_1fia2_434","year-cell":"_year-cell_1fia2_496","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1fia2_583"},Ua=({isOpen:r,currentValue:o,hasAction:l,onValidate:c,onCancel:m,minDate:u,maxDate:_,disabledDates:q,onChange:H,selectionMode:L="start",setInitialValue:me})=>{const[v,V]=s.useState(i.DAY),k=s.useRef(null),[f,oe]=s.useState(o),[S,Z]=s.useState(null),[d,N]=s.useState(null),A=s.useMemo(()=>(d==null?void 0:d[0])||(f==null?void 0:f[0])||null,[d,f]),ce=s.useMemo(()=>(d==null?void 0:d[1])||(f==null?void 0:f[1])||null,[d,f]);yn(k,r,v);const{viewDate:E,setViewDate:G,getNextDateForDayNavigation:Re,getNextDateForCompactNavigation:Ye}=vn(A?A??new Date:new Date),[he,$]=s.useState(!1),[g,C]=s.useState(A?A??E:E),ge=s.useMemo(()=>({minDate:u,maxDate:_,disabledDates:q}),[u,_,q]),W=e=>{const t=Re(e);_e(t)},U=(e,t)=>{const p=Ye(e,t);_e(p)},_e=e=>{const t=Sn({anchorDay:null,viewDate:e,constraints:ge});t!==null&&C(t)},ue=s.useMemo(()=>{const e=E??f??new Date,t=v;return v===i.DAY?hn(e):t===i.MONTH?wn(e):bn(e)},[v,E,f]),K=s.useMemo(()=>jn({viewDate:E,selectedDates:d??f,minDate:u,maxDate:_,disabledDates:q}),[d,f,E,u,_,q]),fe=s.useMemo(()=>xn({viewDate:E,selectedDate:d?d[0]:f?f[0]:null,minDate:u,maxDate:_,disabledDates:q}),[d,f,E,u,_,q]),z=s.useMemo(()=>kn({viewDate:E,selectedDate:d?d[0]:f?f[0]:null,minDate:u,maxDate:_,disabledDates:q}),[d,f,E,u,_,q]),De=()=>{v===i.DAY?(V(i.MONTH),Be()):v===i.MONTH?(V(i.YEAR),X()):(V(i.DAY),Te())},we=e=>{const t=En({date:e,constraints:ge});t!==null&&(G(t),$(!0),l?(L==="start"?N([t,null]):d?t<d[0]?N([t,null]):N([d[0],t]):f&&(t>=f[0]?N([f[0],t]):N([t,null])),C(t),H==null||H(t)):(L==="start"?($(!0),N([t,null])):d&&t<d[0]?N([t,null]):($(!1),N(null),oe([d?d[0]:null,t]),c==null||c()),C(t),H==null||H(t)))},Ke=e=>{Z(e)},R=e=>{const t=new Date(E.getFullYear(),e,1);G(t),C(t),V(i.DAY),Te()},ye=e=>{const t=new Date(e,E.getMonth(),1);G(t),C(t),V(i.MONTH),Be()},Fe=()=>{Z(null)},b=e=>{if(e.key==="Escape"){m==null||m();return}const t=v;t===i.DAY?T(e):t===i.MONTH?ee(e):O(e)},T=e=>{if(!ve(e.target))return;if(e.stopPropagation(),[Ot,Yt].includes(e.key)){e.preventDefault();const p=g,w=K.find(x=>Je(x.date,p));w&&!w.isDisabled&&we(p);return}[Qe,Ve,Pe,et].includes(e.key)&&(e.preventDefault(),Vt(e.key))},ee=e=>{if(!ze(e.target))return;if(e.stopPropagation(),[Ot,Yt].includes(e.key)){e.preventDefault();const p=g.getMonth(),w=fe.find(x=>x.monthIndex===p);w&&!w.isDisabled&&R(p);return}[Qe,Ve,Pe,et].includes(e.key)&&(e.preventDefault(),Pt(e.key))},O=e=>{if(!tt(e.target))return;if(e.stopPropagation(),[Ot,Yt].includes(e.key)){e.preventDefault();const p=g.getFullYear(),w=z.find(x=>x.year===p);w&&!w.isDisabled&&ye(p);return}[Qe,Ve,Pe,et].includes(e.key)&&(e.preventDefault(),Ge(e.key))},ve=e=>e instanceof HTMLElement?e.matches("button.day-cell")&&e.closest(".rte-datepicker-day-grid")!==null:!1,ze=e=>e instanceof HTMLElement?e.matches("button.month-cell")&&e.closest(".rte-datepicker-month-grid")!==null:!1,tt=e=>e instanceof HTMLElement?e.matches("button.year-cell")&&e.closest(".rte-datepicker-year-grid")!==null:!1,Vt=e=>{const t=K,p=Qt(t,g);if(p<0)return;const w=Ct(e,"day"),x=Math.abs(w)===7?7:1,pe=w>0?1:-1;let Y=p+w;for(;Y>=0&&Y<t.length&&t[Y].isDisabled;)Y+=pe*x;if(Y<0||Y>=t.length){const F=Xe(jt(g,w));if(be(F))return;We(F),Te();return}const te=t[Y].date;C(te),Z(te),Te()},Pt=e=>{const t=fe,p=g.getMonth(),w=t.findIndex(xe=>xe.monthIndex===p);if(w<0)return;const x=Ct(e,"monthYear"),pe=An(g,x);if(pe.getFullYear()!==E.getFullYear()){We(pe),Be();return}const Y=3,te=t.length;let F=lt({currentIndex:w,key:e,columnCount:Y,cellCount:te}),J=0;for(;F!==null&&t[F].isDisabled&&J<te;)F=lt({currentIndex:F,key:e,columnCount:Y,cellCount:te}),J+=1;if(F===null||t[F].isDisabled)return;const Ce=t[F].monthIndex;C(new Date(E.getFullYear(),Ce,1)),Be()},Ge=e=>{const t=z,p=g.getFullYear(),w=t.findIndex(Q=>Q.year===p);if(w<0)return;const x=Ct(e,"monthYear"),pe=p+x;if(!t.map(Q=>Q.year).includes(pe)){We(new Date(pe,0,1)),X();return}const te=3,F=t.length;let J=lt({currentIndex:w,key:e,columnCount:te,cellCount:F}),Ce=0;for(;J!==null&&t[J].isDisabled&&Ce<F;)J=lt({currentIndex:J,key:e,columnCount:te,cellCount:F}),Ce+=1;if(J===null||t[J].isDisabled)return;const xe=t[J].year;C(new Date(xe,0,1)),X()},be=e=>Ga({date:e,...ge}),de=e=>!A||!ce||he?!1:L==="end"&&S?S<A?e>=A&&e<=ce:!1:e>=A&&e<=ce,B=e=>A?e.toDateString()===A.toDateString():!1,at=e=>ce?e.toDateString()===ce.toDateString():!1,$e=e=>{if(he){if(!d)return!1;const[t,p]=d;if(t&&!p&&S)return S===e&&e===t?!1:e>=t&&e<=S;if(p&&t){if(S&&L==="end"){if(S===e&&e===p)return!1;if(S>=t)return e>=t&&e<=S}return e>=t&&e<=p}return!1}return!!(L==="end"&&A&&S&&e>=A&&e<=S)},nt=e=>{if(L==="start"){if(d&&d[1])return e.toDateString()===d[1].toDateString()}else if(S)return e.toDateString()===S.toDateString();return!1},rt=e=>{if(L==="start"){if(S)return e.toDateString()===S.toDateString()}else if(d&&d[0])return e.toDateString()===d[0].toDateString();return!1},Te=()=>{Nt(()=>{const e=k.current,t=e==null?void 0:e.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},Be=()=>{Nt(()=>{const e=k.current,t=e==null?void 0:e.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},X=()=>{Nt(()=>{const e=k.current,t=e==null?void 0:e.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},Et=()=>{$(!1),oe([d?d[0]:null,d?d[1]:null]),c==null||c()},Me=(e,t)=>Je(e,t)?0:-1,St=e=>e===g.getMonth()?0:-1,st=e=>e===g.getFullYear()?0:-1,We=e=>{const t=ge;let p=null;v===i.DAY?p=Rn({focusTargetDay:e,constraints:t}):v===i.MONTH?p=_n({focusTargetMonthStart:e,constraints:t}):p=Tn({focusTargetYear:e.getFullYear(),constraints:t}),p!==null&&(G(p.viewDate),C(p.menuInitialActiveDate))},At=()=>{m==null||m()};return s.useEffect(()=>{oe(o)},[o]),s.useEffect(()=>{r&&((()=>{o!=null&&o[0]&&!(o!=null&&o[1])&&($(!0),N([o[0],null]))})(),v===i.DAY?Te():v===i.MONTH?Be():X())},[r,o,me,v]),s.useEffect(()=>{(()=>{if(v===i.DAY){const t=K;if(Qt(t,g)>=0)return;const w=t.find(x=>!x.isDisabled);w&&C(w.date)}else if(v===i.MONTH){const t=fe,p=g.getMonth();if(t.some(x=>x.monthIndex===p&&!x.isDisabled&&E.getFullYear()===g.getFullYear()))return;const w=t.find(x=>!x.isDisabled);w&&C(new Date(E.getFullYear(),w.monthIndex,1))}else{const t=z,p=g.getFullYear();if(t.some(x=>x.year===p&&!x.isDisabled))return;const w=t.find(x=>!x.isDisabled);w&&C(new Date(w.year,0,1))}})()},[E,g,v,K,fe,z]),a.jsxs("div",{ref:k,className:I["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:b,children:[a.jsxs("div",{className:I["rte-datepicker-dropdown-header"],children:[a.jsx("div",{className:I["nav-left"],children:v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx(Ie,{name:"arrow-double-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente",tabIndex:re,"data-datepicker-tab":ne.navPrevYear,onClick:()=>W("prevYear")}),a.jsx(Ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois précédent",tabIndex:re,"data-datepicker-tab":ne.navPrevMonth,onClick:()=>W("prevMonth")})]}):v===i.MONTH?a.jsx(Ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente",tabIndex:re,"data-datepicker-tab":ne.navPrevCompact,onClick:()=>U("previous","month")}):a.jsx(Ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie précédente",tabIndex:re,"data-datepicker-tab":ne.navPrevCompact,onClick:()=>U("previous","year")})}),v===i.YEAR?a.jsx("span",{className:Ne(I["month-label"],"month-label-static"),children:ue}):a.jsx("button",{className:I["month-label"],onClick:De,"aria-label":`Changer de vue, ${ue} , appuyer pour voir les ${v===i.DAY?"mois":"années"}`,tabIndex:re,"data-datepicker-tab":ne.monthLabel,children:ue}),a.jsx("div",{className:I["nav-right"],children:v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx(Ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois suivant",tabIndex:re,"data-datepicker-tab":ne.navNextMonth,onClick:()=>W("nextMonth")}),a.jsx(Ie,{name:"arrow-double-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante",tabIndex:re,"data-datepicker-tab":ne.navNextYear,onClick:()=>W("nextYear")})]}):v===i.MONTH?a.jsx(Ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante",tabIndex:re,"data-datepicker-tab":ne.navNextCompact,onClick:()=>U("next","month")}):a.jsx(Ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie suivante",tabIndex:re,"data-datepicker-tab":ne.navNextCompact,onClick:()=>U("next","year")})})]}),v===i.DAY?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:I["rte-datepicker-weekdays"],"aria-hidden":"true",children:In().map((e,t)=>a.jsx("div",{className:I.weekday,children:e},t))}),a.jsx(Bt,{appearance:"brand"}),a.jsxs("div",{className:Ne(I["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[a.jsx("div",{className:I["rte-datepicker-day-grid__range-links"],"aria-hidden":"true",children:K.map((e,t)=>a.jsxs("div",{className:I["day-cell-range-links"],"data-cell-type":e.cellType,"data-in-range":de(e.date)||void 0,"data-in-preview":$e(e.date)||void 0,"data-first-in-preview":rt(e.date)||void 0,"data-last-in-preview":nt(e.date)||void 0,"data-first-in-range":B(e.date)||void 0,"data-last-in-range":at(e.date)||void 0,"data-day-hovered":(S==null?void 0:S.toDateString())===e.date.toDateString()||void 0,children:[t%7===0&&a.jsx("div",{className:I["rte-date-rangepicker-link"],"data-position":"start-line"}),a.jsx("div",{className:I["rte-date-rangepicker-link"],"data-position":"start-cell"}),a.jsx("div",{className:I["rte-date-rangepicker-link"],"data-position":"end-cell"}),t%7===6&&a.jsx("div",{className:I["rte-date-rangepicker-link"],"data-position":"end-line"})]},e.date.toISOString()))}),a.jsx("div",{className:I["rte-datepicker-day-grid__cells"],children:K.map((e,t)=>a.jsxs("button",{type:"button",className:Ne(I["day-cell"],"day-cell"),role:"gridcell",onMouseEnter:()=>Ke(e.date),onMouseLeave:()=>Fe(),onClick:()=>we(e.date),"aria-selected":e.cellType==="selected"||void 0,tabIndex:Me(e.date,g),disabled:e.isDisabled,"data-cell-type":e.cellType,"data-datepicker-active":(g==null?void 0:g.toDateString())===e.date.toDateString()||void 0,"data-index":t,"data-in-range":de(e.date)||void 0,"data-in-preview":$e(e.date)||void 0,"data-first-in-preview":rt(e.date)||void 0,"data-last-in-preview":nt(e.date)||void 0,"data-first-in-range":B(e.date)||void 0,"data-last-in-range":at(e.date)||void 0,children:[a.jsx("span",{className:I["day-cell__surface"],"aria-hidden":"true"}),a.jsx("span",{className:I["day-cell__label"],children:e.label})]},e.date.toISOString()))})]})]}):v===i.MONTH?a.jsxs(a.Fragment,{children:[a.jsx(Bt,{appearance:"brand"}),a.jsx("p",{className:I["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),a.jsx("div",{className:Ne(I["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:fe.map(e=>a.jsx("button",{type:"button",className:Ne(I["month-cell"],"month-cell"),role:"gridcell","aria-selected":e.isSelected,tabIndex:St(e.monthIndex),"data-cell-month-index":e.monthIndex,"data-active-date-month":E.getMonth(),"data-active-date-year":g.getFullYear(),"data-active-view-year":E.getFullYear(),"data-datepicker-active":e.monthIndex===g.getMonth()&&E.getFullYear()===g.getFullYear()?!0:void 0,"data-current":e.isCurrent,disabled:e.isDisabled,"data-selected":e.isSelected,onClick:()=>R(e.monthIndex),children:a.jsx("span",{className:I["month-cell__label"],children:e.label})},e.monthIndex))})]}):a.jsxs(a.Fragment,{children:[a.jsx(Bt,{appearance:"brand"}),a.jsx("p",{className:I["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),a.jsx("div",{className:Ne(I["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:z.map(e=>a.jsx("button",{type:"button",className:Ne(I["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(g==null?void 0:g.getFullYear())===e.year||null,"data-current":e.isCurrent,tabIndex:st(e.year),"data-selected":e.isSelected,"aria-selected":e.isSelected,disabled:e.isDisabled,onClick:()=>ye(e.year),children:e.label},e.year))})]}),l&&a.jsxs("div",{className:I["rte-datepicker-dropdown-actions"],children:[a.jsx(ta,{label:"Annuler",size:"s",hierarchy:"transparent",tabIndex:re,"data-datepicker-tab":ne.cancel,onClick:At}),a.jsx(ta,{label:"Confirmer",size:"s",hierarchy:"transparent",tabIndex:re,"data-datepicker-tab":ne.confirm,onClick:Et})]})]})};Ua.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"[Date | null, Date | null] | null",elements:[{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},{name:"null"}]},description:""},hasAction:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},selectionMode:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},setInitialValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: [Date | null, Date | null]) => void",signature:{arguments:[{type:{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},name:"date"}],return:{name:"void"}}},description:""}}};const Vn=/^\d*$/,aa=r=>r.dayDigits===""&&r.monthDigits===""&&r.yearDigits==="",qt=({id:r,pickerInputRef:o,isFocused:l,onKeyDown:c,onMouseDown:m,onMouseUp:u,onFocus:_,onBlur:q,ariaLabelledBy:H,ariaDescribedBy:L,openButtonAriaLabel:me,value:v,onChange:V,activeSegment:k,moveToNextSegment:f,moveToPreviousSegment:oe,onOpenPicker:S,disabled:Z,dateState:d,internalValue:N,increaseActiveSegmentValue:A,decreaseActiveSegmentValue:ce,resetActiveSegmentValue:E,updateDateSegment:G,displayValue:Re,isError:Ye,readonly:he,placeholder:$,isCompact:g,onClickReset:C,showResetIcon:ge})=>{const W=s.useRef(null),U=s.useRef(V),_e=s.useRef(v??null),ue=s.useMemo(()=>Re,[Re]),K=aa(d)&&!/\d/.test(ue),fe=!!$&&!Z&&!he&&K,z=b=>{W.current=b},De=()=>W.current;s.useEffect(()=>{U.current=V},[V]);const we=b=>{const T=b.key;if(c==null||c(b),[Pe,et,Qe,Ve,Yn,Fn].includes(T)){b.preventDefault(),Fe(T);return}if(Vn.test(T))b.preventDefault(),Ke(T);else return},Ke=b=>{const T=k===i.DAY?"day":k===i.MONTH?"month":"year",ee=d[`${T}Digits`];k===i.YEAR?R(ee,b):ye(ee,b)},R=(b,T)=>{const ee=Array.from(b).findIndex(O=>O!=="0");if(ee===0&&z(null),De()===i.YEAR){const O=b.slice(ee)+T,ve=Mt[i.YEAR],ze=je(Math.min(Number(O),ve),i.YEAR);G(i.YEAR,ze)}else{z(i.YEAR);const O=je(Number(T),i.YEAR);G(i.YEAR,O)}},ye=(b,T)=>{if(Array.from(b).findIndex(O=>O!=="0")===0&&z(null),k===i.MONTH)if(De()===i.MONTH){const O=b+T,ve=je(Math.min(Number(O),Mt[i.MONTH]),i.MONTH);G(i.MONTH,ve),f()}else{z(i.MONTH);const O=je(Number(T),i.MONTH);G(i.MONTH,O)}else if(De()===i.DAY){const O=b+T,ve=je(Math.min(Number(O),Mt[i.DAY]),i.DAY);G(i.DAY,ve),f()}else{z(i.DAY);const O=je(Number(T),i.DAY);G(i.DAY,O)}},Fe=b=>{[Qe,Ve].includes(b)?(W.current=null,b===Ve?f():oe()):[Pe,et].includes(b)?b===Pe?A(k):ce(k):E(k)};return s.useEffect(()=>{var b,T;if(!Z){if(N===null&&!aa(d)){(b=U.current)==null||b.call(U,N);return}Cn(_e.current,N)||(_e.current=N,(T=U.current)==null||T.call(U,N))}},[Z,N,d]),a.jsx(Nn,{id:`${r}`,pickerInputRef:o,isFocused:l,onKeyDown:we,onMouseDown:m,onMouseUp:u,onFocus:_,onBlur:q,value:K||Z?"":ue,icon:"calendar-month",onOpenPicker:S,fixedWidth:!1,onChange:()=>{},ariaLabelledBy:H,ariaDescribedBy:L,openButtonAriaLabel:me,disabled:Z,isError:Ye,readOnly:he,placeholder:fe?$:void 0,isCompact:g,onClickReset:C,showResetIcon:ge})};qt.__docgenInfo={description:"",methods:[],displayName:"DateRangeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newDate: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"newDate"}],return:{name:"void"}}},description:""},activeSegment:{required:!0,tsType:{name:"DateSegmentEnum"},description:""},moveToNextSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},moveToPreviousSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"Array",elements:[{name:"Date"}],raw:"Date[]"},description:""},dateState:{required:!0,tsType:{name:"DdMmYyyyDigitParts"},description:""},internalValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},placeholder:{required:!0,tsType:{name:"string"},description:""},increaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},decreaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},resetActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},updateDateSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum, value: string) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"},{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},isError:{required:!1,tsType:{name:"boolean"},description:""},readonly:{required:!1,tsType:{name:"boolean"},description:""}},composes:["Omit"]};const Oe="start",ct="end",[Ze,Ft,na]=dn,Le=({id:r,label:o,labelId:l,required:c=!1,showLabelRequirement:m=!1,value:u,defaultValue:_,onChange:q,hasAction:H=!1,onValidate:L,onCancel:me,minDate:v,maxDate:V,disabledDates:k,disabled:f=!1,assistiveTextLabel:oe,errorMessage:S,assistiveAppearance:Z="description",showAssistiveIcon:d=!1,assistiveTextLink:N,isError:A=!1,readonly:ce=!1,width:E=$a,isCompact:G=!1,placeholder:Re="jj / mm / aaaa",showResetIcon:Ye=!1})=>{const[he,$]=s.useState(!1),[g,C]=s.useState(!1),[ge,W]=s.useState(!1),[U,_e]=s.useState(void 0),ue=s.useRef(!1),K=s.useRef("start"),fe=s.useRef(null),z=s.useRef(null),De=s.useRef(null),we=s.useRef(null),Ke=sn(we.current),R=s.useRef(q),ye=l??`${r}-label`,Fe=`${r}-start-label`,b=`${r}-end-label`,T=`${r}-assistive-text`,ee=A&&S||oe,O=ee&&!g,ve=`${ye} ${Fe}`,ze=`${ye} ${b}`,tt=O?T:void 0;s.useEffect(()=>{R.current=q},[q]);const Ge=(n=>{if(!n)return null;const[h,D]=n;return[h?Ee(h):null,D?Ee(D):null]})(u!==void 0?u:_),[be,de]=s.useState(Ge??[null,null]),B=s.useRef(Ge??[null,null]),{dateState:at,internalValue:$e,increaseActiveSegmentValue:nt,decreaseActiveSegmentValue:rt,resetActiveSegmentValue:Te,updateDateSegment:Be,updateFullDate:X,displayValue:Et,updateDisplayedDate:Me}=ea(B.current[0]?Ee(B.current[0]):null,{minDate:v,maxDate:V,disabledDates:k}),{dateState:St,internalValue:st,increaseActiveSegmentValue:We,decreaseActiveSegmentValue:At,resetActiveSegmentValue:e,updateDateSegment:t,updateFullDate:p,displayValue:w,updateDisplayedDate:x}=ea(B.current[1]?Ee(B.current[1]):null,{minDate:v,maxDate:V,disabledDates:k}),[pe,Y]=s.useState("start"),[te,F]=s.useState(Ge),{moveToNextSegment:J,moveToPreviousSegment:Ce,setActiveDateSegment:xe,activeDateSegment:Q}=Bn(),it=n=>{K.current=n},Lt=n=>{fe.current=n},Kt=()=>ue.current,Rt=n=>{ue.current=n},Za=()=>{it(Oe),$(!0),!Kt()&&ke(Q)},Xa=()=>{it(ct),$(!0),!Kt()&&ke(Q)},zt=()=>{xe(Ze),$(!1),Rt(!1),Lt(null),H&&ge&&Zt()},Ja=()=>{it(Oe),Rt(!0),C(!1)},Qa=()=>{it(ct),Rt(!0),C(!1)},Gt=()=>{const n=K.current,h=z.current,D=De.current,M=1,ae=On(),Ue=n===Oe?(h==null?void 0:h.selectionStart)??0:(D==null?void 0:D.selectionStart)??0;Ue<=ae[Ze][M]+1?ke(Ze):Ue<=ae[Ft][M]+1?ke(Ft):ke(na),ue.current=!1},ke=s.useCallback(n=>{Q!==n&&xe(n);const h=K.current,D=3,M=n===Ze?0:n===Ft?2+D:0+2*(2+D),ae=n===na?M+4:M+2;Mn(()=>{var Ue,Jt;h&&(h===Oe?(Ue=z.current)==null||Ue.setSelectionRange(M,ae):(Jt=De.current)==null||Jt.setSelectionRange(M,ae))})},[Q,xe]),_t=s.useCallback(n=>{var D;H&&g&&W(!0);const h=B.current;ot(h,n)||(B.current=n,de(n),x(n[1]),Me(n[0]),X(n[0]),p(n[1]),(D=R.current)==null||D.call(R,n))},[x,Me,p,X,H,g]),en=n=>{if(n)if(pe==="start"){const h=[n,null];Y("end"),_t(h)}else{const[h]=B.current;if(h&&n<h)_t([n,null]);else{const D=[h,n];_t(D),Y("start"),H||(F(D),Ut())}}},tn=s.useCallback(n=>{var ae;const h=n?Ee(n):null,D=B.current,M=[h,D[1]];ot(D,M)||(B.current=M,de(M),(ae=R.current)==null||ae.call(R,M))},[]),an=s.useCallback(n=>{var ae;const h=n?Ee(n):null,D=B.current,M=[D[0],h];ot(D,M)||(B.current=M,de(M),(ae=R.current)==null||ae.call(R,M))},[]),$t=()=>{ke(Q)},nn=()=>{if(g&&ge&&H){Wt();return}Tt()},Wt=()=>{Zt(),Tt()},rn=()=>{F(be),X(be[0]),p(be[1]),Ut()},Ut=()=>{L==null||L(),W(!1),Tt()},Tt=()=>{C(!1),$(!1),xe(Ze),Y("start"),Lt(null)},Zt=()=>{var h;const n=te??[null,null];B.current=n,de(n),(h=R.current)==null||h.call(R,n),me==null||me(),W(!1),Me(n[0]),x(n[1]),X(n[0]),p(n[1])},Xt=n=>{var M;const[h]=B.current,D=n===Oe?[null,null]:[h,null];B.current=D,de(D),(M=R.current)==null||M.call(R,D),W(!1),Y(n),Me(D[0]),x(D[1]),X(D[0]),p(D[1])};return s.useEffect(()=>{B.current=be},[be]),s.useEffect(()=>{var D;if(!f)return;const n=B.current.some(M=>M!==null),h=[null,null];B.current=h,de(h),F(null),W(!1),C(!1),$(!1),Y("start"),X(null),p(null),n&&((D=R.current)==null||D.call(R,null))},[f,X,p]),s.useEffect(()=>{if(f||u===void 0)return;const n=u?[u[0]?Ee(u[0]):null,u[1]?Ee(u[1]):null]:[null,null];ot(B.current,n)||(B.current=n,de(n))},[f,u]),s.useEffect(()=>{ke(Q)},[Q,ke]),s.useEffect(()=>{g&&u&&u[0]&&!u[1]&&Y("end")},[g,u,x,Me]),s.useEffect(()=>{const n=we.current;if(!n)return;const h=()=>{_e(Math.round(n.getBoundingClientRect().width))};h();const D=new ResizeObserver(h);return D.observe(n),()=>{D.disconnect()}},[E]),a.jsxs("div",{className:Se["date-range-picker"],style:{width:E,minWidth:Wa},children:[a.jsx(ln,{id:ye,label:o,required:c,showLabelRequirement:m}),a.jsx("div",{className:Se["date-range-picker-dropdown"],children:a.jsx(on,{style:{width:U},isList:!1,isOpen:g,onClose:nn,offset:8,overlayLevel:Ke,hasMaxWidth:!1,autofocus:!1,trigger:a.jsxs("div",{className:Se["date-range-picker-inputs"],ref:we,role:"group","aria-labelledby":ye,"data-is-disabled":f||void 0,onMouseDownCapture:f?n=>n.preventDefault():void 0,children:[a.jsx("span",{id:Fe,className:Se["visually-hidden"],children:"Date de début"}),a.jsx("div",{className:Se["date-range-picker-field"],children:a.jsx(qt,{id:`${r}-start-input`,pickerInputRef:z,isFocused:he,onKeyDown:$t,onMouseDown:Ja,onMouseUp:Gt,onFocus:Za,onBlur:zt,value:$e??null,moveToNextSegment:J,moveToPreviousSegment:Ce,onChange:tn,activeSegment:Q,onOpenPicker:()=>{C(!g),Y("start"),K.current=Oe},minDate:v,maxDate:V,disabledDates:k,disabled:f,dateState:at,internalValue:$e,increaseActiveSegmentValue:nt,decreaseActiveSegmentValue:rt,resetActiveSegmentValue:Te,updateDateSegment:Be,updateFullDate:X,displayValue:Et,ariaLabelledBy:ve,ariaDescribedBy:tt,openButtonAriaLabel:"Ouvrir le sélecteur de date de début",isError:A,readonly:ce,placeholder:Re,isCompact:G,onClickReset:()=>Xt(Oe),showResetIcon:Ye})}),a.jsx(cn,{className:Se["date-range-picker-separator"],name:"arrow-double-right",size:20}),a.jsx("span",{id:b,className:Se["visually-hidden"],children:"Date de fin"}),a.jsx("div",{className:Se["date-range-picker-field"],children:a.jsx(qt,{id:`${r}-end-input`,pickerInputRef:De,isFocused:he,onKeyDown:$t,onMouseDown:Qa,onMouseUp:Gt,onFocus:Xa,onBlur:zt,value:st??null,moveToNextSegment:J,moveToPreviousSegment:Ce,onChange:an,activeSegment:Q,onOpenPicker:()=>{C(!g),K.current=ct,Y("end")},minDate:v,maxDate:V,disabledDates:k,disabled:f,dateState:St,internalValue:st,increaseActiveSegmentValue:We,decreaseActiveSegmentValue:At,resetActiveSegmentValue:e,updateDateSegment:t,updateFullDate:p,displayValue:w,ariaLabelledBy:ze,ariaDescribedBy:tt,openButtonAriaLabel:"Ouvrir le sélecteur de date de fin",isError:A,readonly:ce,placeholder:Re,isCompact:G,onClickReset:()=>Xt(ct),showResetIcon:Ye})})]}),position:"bottom",children:a.jsx(Ua,{onValidate:rn,onCancel:Wt,minDate:v,maxDate:V,disabledDates:k,isOpen:g,currentValue:be,onChange:en,hasAction:H,selectionMode:pe,setInitialValue:n=>F(n)})})}),O&&a.jsx("div",{id:T,children:a.jsx(un,{label:ee,appearance:A?"error":Z,showIcon:d,href:N})})]})};Le.__docgenInfo={description:"",methods:[],displayName:"DateRangePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},hasAction:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},isError:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"490px"',computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1}}};const{expect:y,userEvent:j,waitFor:Ae,within:se}=__STORYBOOK_MODULE_TEST__,Jn={title:"Composants/DateRangePicker/DateRangePicker",component:Le,tags:["autodocs"],argTypes:{width:{control:"text"}}},Ht=r=>r?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(r):"aucune",Pn=r=>r?`${r[0]?Ht(r[0]):"Choisir une date début"} - ${r[1]?Ht(r[1]):"Choisir une date fin"}`:"aucune",le=(r,o)=>function(c){const[m,u]=s.useState(r),_=q=>{u(q)};return a.jsxs(a.Fragment,{children:[a.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée: ",Pn(m)]}),a.jsx(Le,{...c,...o,onChange:_,value:m})]})},qe=new Date,ie=[new Date(qe.getFullYear(),qe.getMonth(),qe.getDate()),new Date(qe.getFullYear(),qe.getMonth(),qe.getDate()+7)],It=r=>r.querySelectorAll("input"),P={args:{id:"date-range-picker",label:"Période",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasAction:!0,width:$a,required:!1,showLabelRequirement:!1,isCompact:!1,placeholder:"Choisir une date",showResetIcon:!1},render:le(ie)},ut={args:{...P.args,value:void 0},render:r=>{const{value:o,...l}=r;return a.jsx(Le,{...l,defaultValue:ie,onChange:()=>{}})}},dt={args:{...P.args,value:null},render:r=>{const[o,l]=s.useState(ie);return a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("button",{onClick:()=>l([new Date(2026,5,1),new Date(2026,5,10)]),children:"Set range"}),a.jsx("button",{onClick:()=>l(null),children:"Clear"})]}),a.jsx(Le,{...r,value:o,onChange:l})]})}},pt={args:{...P.args,showResetIcon:!0},render:le(ie),play:async({canvasElement:r})=>{const o=se(r),[l,c]=It(r),m=()=>o.getAllByRole("button",{name:"Réinitialiser la valeur"}),u=He(l);await j.click(m()[1]),await Ae(()=>y(He(c)).toBe("")),y(He(l)).toBe(u),y(o.getByText(`Date sélectionnée: ${Ht((ie==null?void 0:ie[0])??null)} - Choisir une date fin`)).toBeVisible(),y(m()).toHaveLength(1),await j.click(m()[0]),await Ae(()=>y(He(l)).toBe("")),y(o.getByText("Date sélectionnée: Choisir une date début - Choisir une date fin")).toBeVisible(),y(o.queryByRole("button",{name:"Réinitialiser la valeur"})).not.toBeInTheDocument()}},mt={args:{...P.args,width:Wa},render:le(ie)},gt={args:{...P.args,disabled:!0},render:le(ie),play:async({canvasElement:r})=>{await y(se(r).getByText("Date sélectionnée: aucune")).toBeInTheDocument()}},ft={args:P.args,tags:["!autodocs"],render:function(o){const[l,c]=s.useState(!1),[m,u]=s.useState(ie);return a.jsxs(a.Fragment,{children:[a.jsx("button",{onClick:()=>c(!l),children:"Basculer la désactivation"}),a.jsx(Le,{...o,disabled:l,value:m,onChange:u})]})},play:async({canvasElement:r})=>{const l=se(r).getByRole("button",{name:"Basculer la désactivation"}),c=It(r);await y(c[0]).not.toHaveValue(""),await j.click(l),await y(c[0]).toBeDisabled(),await j.click(l);for(const m of c)await y(m).toBeEnabled(),await y(m).toHaveValue("")}},Dt={args:{...P.args,isError:!0,assistiveTextLabel:"Champ en erreur",assistiveAppearance:"error"},render:le(ie),play:async({canvasElement:r})=>{const[o,l]=It(r);y(o).toHaveAttribute("aria-describedby","date-range-picker-assistive-text"),y(l).toHaveAttribute("aria-describedby","date-range-picker-assistive-text")}},yt={tags:["!autodocs"],args:{...P.args,value:null},render:le([null,null]),play:async({canvasElement:r})=>{const[o,l]=It(r);await y(o).toHaveAttribute("placeholder","Choisir une date"),await y(l).toHaveAttribute("placeholder","Choisir une date"),y(o).toBeInTheDocument(),y(l).toBeInTheDocument(),await j.click(o);for(const c of"15062026")await j.keyboard(c);await j.click(l);for(const c of"22062026")await j.keyboard(c);y(He(o)).toBe("15/06/2026"),y(He(l)).toBe("22/06/2026")}},vt={tags:["!autodocs"],args:{...P.args,value:null,hasAction:!0},render:le([null,null]),play:async({canvasElement:r})=>{const l=se(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await j.click(l[0]);const c=await kt(),m=c.querySelector("[role='dialog']");y(m).toBeInTheDocument();const u=c.querySelectorAll(".day-cell:not([disabled])");y(u.length).toBeGreaterThan(1),await j.click(u[0]),await j.click(u[1]),await j.click(se(c).getByRole("button",{name:/confirmer/i})),await Ae(()=>{y(m).not.toBeInTheDocument()})}},ht={tags:["!autodocs"],args:{...P.args,value:null,minDate:new Date(2026,4,1),maxDate:new Date(2026,5,30),hasAction:!0},render:le([new Date(2026,4,5),new Date(2026,4,12)]),play:async({canvasElement:r})=>{const l=se(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await j.click(l[0]);const c=await kt(),m=c.querySelector("[role='dialog']");y(m).toBeInTheDocument(),await Ae(()=>{const _=c.querySelector('.day-cell[data-datepicker-active="true"]');y(_).toBeInTheDocument(),y(_).toHaveFocus()});const u=c.querySelectorAll(".day-cell[disabled]");y(u.length).toBeGreaterThan(0)}},wt={tags:["!autodocs"],args:{...P.args,value:null,disabledDates:[new Date(2026,4,12),new Date(2026,4,15),new Date(2026,4,20)],hasAction:!0},render:le([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const l=se(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await j.click(l[0]);const c=await kt(),m=c.querySelector("[role='dialog']");y(m).toBeInTheDocument();const u=c.querySelectorAll(".day-cell[disabled]");y(u.length).toBeGreaterThanOrEqual(3)}},bt={args:{...P.args,value:null,readonly:!0,hasAction:!0},render:le([new Date(2026,4,10),new Date(2026,4,18)])},xt={tags:["skip-ci","!autodocs"],args:{...P.args,value:null,hasAction:!0},render:le([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:r})=>{const c=se(r).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0];await j.click(c);const m=await kt(),u=m.querySelector("[role='dialog']");y(u).toBeInTheDocument(),await j.tab(),await Ae(()=>{y(se(m).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await j.tab(),await Ae(()=>{y(se(m).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await j.tab(),await Ae(()=>{y(se(m).getByRole("button",{name:/année précédente/i})).toHaveFocus()}),await j.keyboard(pn),await Ae(()=>{y(m).not.toBeInTheDocument(),y(c).toHaveFocus()})}};var ra,sa,ia;P.parameters={...P.parameters,docs:{...(ra=P.parameters)==null?void 0:ra.docs,source:{originalSource:`{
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
}`,...(ia=(sa=P.parameters)==null?void 0:sa.docs)==null?void 0:ia.source}}};var la,oa,ca;ut.parameters={...ut.parameters,docs:{...(la=ut.parameters)==null?void 0:la.docs,source:{originalSource:`{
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
}`,...(ca=(oa=ut.parameters)==null?void 0:oa.docs)==null?void 0:ca.source}}};var ua,da,pa;dt.parameters={...dt.parameters,docs:{...(ua=dt.parameters)==null?void 0:ua.docs,source:{originalSource:`{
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
}`,...(pa=(da=dt.parameters)==null?void 0:da.docs)==null?void 0:pa.source}}};var ma,ga,fa;pt.parameters={...pt.parameters,docs:{...(ma=pt.parameters)==null?void 0:ma.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showResetIcon: true
  },
  render: buildRender(defaultRange),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [startInput, endInput] = getRangeInputs(canvasElement);
    const getResetButtons = () => canvas.getAllByRole("button", {
      name: "Réinitialiser la valeur"
    });
    const startValue = normalizedDateInputValue(startInput as HTMLInputElement);
    await userEvent.click(getResetButtons()[1]);
    await waitFor(() => expect(normalizedDateInputValue(endInput as HTMLInputElement)).toBe(""));
    expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe(startValue);
    expect(canvas.getByText(\`Date sélectionnée: \${formatDate(defaultRange?.[0] ?? null)} - Choisir une date fin\`)).toBeVisible();
    expect(getResetButtons()).toHaveLength(1);
    await userEvent.click(getResetButtons()[0]);
    await waitFor(() => expect(normalizedDateInputValue(startInput as HTMLInputElement)).toBe(""));
    expect(canvas.getByText("Date sélectionnée: Choisir une date début - Choisir une date fin")).toBeVisible();
    expect(canvas.queryByRole("button", {
      name: "Réinitialiser la valeur"
    })).not.toBeInTheDocument();
  }
}`,...(fa=(ga=pt.parameters)==null?void 0:ga.docs)==null?void 0:fa.source}}};var Da,ya,va;mt.parameters={...mt.parameters,docs:{...(Da=mt.parameters)==null?void 0:Da.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH
  },
  render: buildRender(defaultRange)
}`,...(va=(ya=mt.parameters)==null?void 0:ya.docs)==null?void 0:va.source}}};var ha,wa,ba;gt.parameters={...gt.parameters,docs:{...(ha=gt.parameters)==null?void 0:ha.docs,source:{originalSource:`{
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
}`,...(ba=(wa=gt.parameters)==null?void 0:wa.docs)==null?void 0:ba.source}}};var xa,ka,Ia;ft.parameters={...ft.parameters,docs:{...(xa=ft.parameters)==null?void 0:xa.docs,source:{originalSource:`{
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
}`,...(Ia=(ka=ft.parameters)==null?void 0:ka.docs)==null?void 0:Ia.source}}};var Ea,Sa,Aa;Dt.parameters={...Dt.parameters,docs:{...(Ea=Dt.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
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
}`,...(Aa=(Sa=Dt.parameters)==null?void 0:Sa.docs)==null?void 0:Aa.source}}};var Ra,_a,Ta;yt.parameters={...yt.parameters,docs:{...(Ra=yt.parameters)==null?void 0:Ra.docs,source:{originalSource:`{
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
}`,...(Ta=(_a=yt.parameters)==null?void 0:_a.docs)==null?void 0:Ta.source}}};var Ba,Ma,Ca;vt.parameters={...vt.parameters,docs:{...(Ba=vt.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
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
}`,...(Ca=(Ma=vt.parameters)==null?void 0:Ma.docs)==null?void 0:Ca.source}}};var Na,Oa,Ya;ht.parameters={...ht.parameters,docs:{...(Na=ht.parameters)==null?void 0:Na.docs,source:{originalSource:`{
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
}`,...(Ya=(Oa=ht.parameters)==null?void 0:Oa.docs)==null?void 0:Ya.source}}};var Fa,ja,qa;wt.parameters={...wt.parameters,docs:{...(Fa=wt.parameters)==null?void 0:Fa.docs,source:{originalSource:`{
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
}`,...(qa=(ja=wt.parameters)==null?void 0:ja.docs)==null?void 0:qa.source}}};var Ha,Va,Pa;bt.parameters={...bt.parameters,docs:{...(Ha=bt.parameters)==null?void 0:Ha.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)])
}`,...(Pa=(Va=bt.parameters)==null?void 0:Va.docs)==null?void 0:Pa.source}}};var La,Ka,za;xt.parameters={...xt.parameters,docs:{...(La=xt.parameters)==null?void 0:La.docs,source:{originalSource:`{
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
}`,...(za=(Ka=xt.parameters)==null?void 0:Ka.docs)==null?void 0:za.source}}};const Qn=["Default","UncontrolledDefaultValue","ControlledPropUpdate","ResetDates","MinWidth","Disabled","ClearsRangeOnDisable","Error","EmptyValue","WithAction","WithMinMax","DisabledDates","Readonly","TabNavigation"];export{ft as ClearsRangeOnDisable,dt as ControlledPropUpdate,P as Default,gt as Disabled,wt as DisabledDates,yt as EmptyValue,Dt as Error,mt as MinWidth,bt as Readonly,pt as ResetDates,xt as TabNavigation,ut as UncontrolledDefaultValue,vt as WithAction,ht as WithMinMax,Qn as __namedExportsOrder,Jn as default};
