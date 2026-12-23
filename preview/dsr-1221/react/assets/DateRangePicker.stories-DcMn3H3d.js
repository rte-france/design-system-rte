import{r as i,p as l,j as a,e as Ie,q as se,c as Ne,D as Nt,F as Ot,t as yn,L as vn,f as Dn,I as wn,A as hn,y as bn}from"./iframe-BOofSHis.js";import{d as xn}from"./keyboard-test.constants-Dt5VS2yg.js";import{S as kn,T as En,A as Kt,U as An,z as Ze,B as Tn,v as Qe,b as zt,u as In,a as Rn,c as Sn,d as Bn,e as _n,h as Mn,j as Cn,V as oe,m as Fn,q as sa,w as jn,x as Nn,y as Ht,C as On,D as lt,E as Hn,F as Yn,G as qn,H as oa,W as Re,I as Vn,X as ct,N as Ke,Q as Ve}from"./DatePicker.stories.util-wTPRN9nr.js";import{w as Ln}from"./animation-BebxwkA_.js";import{a as Pn,B as Kn,f as qe,c as zn}from"./picker.utils-BwCxksPx.js";import{w as Yt}from"./animation-DwV-fHIC.js";import{E as qt,S as Vt,a as Je,A as Le,c as Pe,d as et,B as Gn,D as Wn}from"./keyboard.constants-BbEVZD1I.js";import{B as Lt}from"./Button-CFxIxB8j.js";import"./preload-helper-Dp1pzeXC.js";const nn="490px",rn="320px";function $n(n){const{viewDate:u,selectedDates:s,minDate:o,maxDate:m,disabledDates:d}=n,E=kn(u),j=En(E),O=Kt(E,-j),L=An(u),ve=Ze(new Date);return Array.from({length:L}).map((ge,X)=>{const g=Kt(O,X),M=Tn(g,u),te=!!(s!=null&&s[0])&&Qe(g,s[0]),A=!!(s!=null&&s[1])&&Qe(g,s[1]),Z=te||A,T=Qe(g,ve),G=Un(g,s);let p="default";return M?Z?p="selected":T&&(p="today"):p="prev/next",{date:g,label:`${g.getDate()}`,cellType:p,isDisabled:zt({date:g,minDate:o,maxDate:m,disabledDates:d}),isInRange:G}})}function Un(n,u){if(u===null)return!1;const[s,o]=u;if(s===null||o===null)return!1;const m=Ze(s),d=Ze(o),E=Ze(n);return E>=m&&E<=d}const Se={"date-range-picker":"_date-range-picker_884f1_1","date-range-picker-dropdown":"_date-range-picker-dropdown_884f1_7","date-range-picker-inputs":"_date-range-picker-inputs_884f1_14","date-range-picker-field":"_date-range-picker-field_884f1_29","date-range-picker-separator":"_date-range-picker-separator_884f1_40","visually-hidden":"_visually-hidden_884f1_46"},Xn="_weekday_1t9pj_96",k={"rte-datepicker-dropdown":"_rte-datepicker-dropdown_1t9pj_1","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1t9pj_20","nav-left":"_nav-left_1t9pj_34","nav-right":"_nav-right_1t9pj_35","month-label":"_month-label_1t9pj_46","rte-datepicker-dropdown-content":"_rte-datepicker-dropdown-content_1t9pj_77","today-button-wrapper":"_today-button-wrapper_1t9pj_83","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1t9pj_88",weekday:Xn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1t9pj_108","rte-datepicker-day-grid__range-links":"_rte-datepicker-day-grid__range-links_1t9pj_115","rte-datepicker-day-grid__cells":"_rte-datepicker-day-grid__cells_1t9pj_115","day-cell-range-links":"_day-cell-range-links_1t9pj_131","rte-date-rangepicker-link":"_rte-date-rangepicker-link_1t9pj_141","day-cell":"_day-cell_1t9pj_131","day-cell__label":"_day-cell__label_1t9pj_264","day-cell__surface":"_day-cell__surface_1t9pj_268","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1t9pj_388","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1t9pj_402","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1t9pj_403","month-cell":"_month-cell_1t9pj_410","month-cell__label":"_month-cell__label_1t9pj_445","year-cell":"_year-cell_1t9pj_507","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1t9pj_594"},sn=({isOpen:n,currentValue:u,hasAction:s,onValidate:o,onCancel:m,minDate:d,maxDate:E,disabledDates:j,onChange:O,selectionMode:L="start",setInitialValue:ve,hasTodayButton:ge,todayText:X})=>{const[g,M]=i.useState(l.DAY),te=i.useRef(null),[A,Z]=i.useState(u),[T,G]=i.useState(null),[p,W]=i.useState(null),H=i.useMemo(()=>(p==null?void 0:p[0])||(A==null?void 0:A[0])||null,[p,A]),$=i.useMemo(()=>(p==null?void 0:p[1])||(A==null?void 0:A[1])||null,[p,A]);In(te,n,g);const{viewDate:I,setViewDate:De,getNextDateForDayNavigation:Be,getNextDateForCompactNavigation:_e}=Rn(H?H??new Date:new Date),[Me,Q]=i.useState(!1),[y,R]=i.useState(H?H??I:I),ae=zt({date:new Date,minDate:d,maxDate:E,disabledDates:j}),J=i.useMemo(()=>({minDate:d,maxDate:E,disabledDates:j}),[d,E,j]),we=e=>{const t=Be(e);ke(t)},he=(e,t)=>{const f=_e(e,t);ke(f)},ke=e=>{const t=Nn({anchorDay:null,viewDate:e,constraints:J});t!==null&&R(t)},P=i.useMemo(()=>{const e=I??A??new Date,t=g;return g===l.DAY?Sn(e):t===l.MONTH?Bn(e):_n(e)},[g,I,A]),ne=i.useMemo(()=>$n({viewDate:I,selectedDates:p??A,minDate:d,maxDate:E,disabledDates:j}),[p,A,I,d,E,j]),ce=i.useMemo(()=>Mn({viewDate:I,selectedDate:p?p[0]:A?A[0]:null,minDate:d,maxDate:E,disabledDates:j}),[p,A,I,d,E,j]),ue=i.useMemo(()=>Cn({viewDate:I,selectedDate:p?p[0]:A?A[0]:null,minDate:d,maxDate:E,disabledDates:j}),[p,A,I,d,E,j]),Ce=()=>{g===l.DAY?(M(l.MONTH),je()):g===l.MONTH?(M(l.YEAR),ye()):(M(l.DAY),K())},Fe=e=>{const t=jn({date:e,constraints:J});t!==null&&(De(t),Q(!0),s?(L==="start"?W([t,null]):p?t<p[0]?W([t,null]):W([p[0],t]):A&&(t>=A[0]?W([A[0],t]):W([t,null])),R(t),O==null||O(t)):(L==="start"?(Q(!0),W([t,null])):p&&t<p[0]?W([t,null]):(Q(!1),W(null),Z([p?p[0]:null,t]),o==null||o()),R(t),O==null||O(t)))},S=e=>{G(e)},h=e=>{const t=new Date(I.getFullYear(),e,1);De(t),R(t),M(l.DAY),K()},B=e=>{const t=new Date(e,I.getMonth(),1);De(t),R(t),M(l.MONTH),je()},de=()=>{G(null)},F=e=>{if(e.key==="Escape"){m==null||m();return}const t=g;t===l.DAY?fe(e):t===l.MONTH?He(e):It(e)},fe=e=>{if(!tt(e.target))return;if(e.stopPropagation(),[qt,Vt].includes(e.key)){e.preventDefault();const f=y,D=ne.find(b=>Qe(b.date,f));D&&!D.isDisabled&&Fe(f);return}[Je,Le,Pe,et].includes(e.key)&&(e.preventDefault(),Ge(e.key))},He=e=>{if(!$t(e.target))return;if(e.stopPropagation(),[qt,Vt].includes(e.key)){e.preventDefault();const f=y.getMonth(),D=ce.find(b=>b.monthIndex===f);D&&!D.isDisabled&&h(f);return}[Je,Le,Pe,et].includes(e.key)&&(e.preventDefault(),Ee(e.key))},It=e=>{if(!Ut(e.target))return;if(e.stopPropagation(),[qt,Vt].includes(e.key)){e.preventDefault();const f=y.getFullYear(),D=ue.find(b=>b.year===f);D&&!D.isDisabled&&B(f);return}[Je,Le,Pe,et].includes(e.key)&&(e.preventDefault(),be(e.key))},Rt=()=>{Fe(new Date),M(l.DAY),K({skipIfFocusLeftMenu:!0})},tt=e=>e instanceof HTMLElement?e.matches("button.day-cell")&&e.closest(".rte-datepicker-day-grid")!==null:!1,$t=e=>e instanceof HTMLElement?e.matches("button.month-cell")&&e.closest(".rte-datepicker-month-grid")!==null:!1,Ut=e=>e instanceof HTMLElement?e.matches("button.year-cell")&&e.closest(".rte-datepicker-year-grid")!==null:!1,Ge=e=>{const t=ne,f=sa(t,y);if(f<0)return;const D=Ht(e,"day"),b=Math.abs(D)===7?7:1,xe=D>0?1:-1;let V=f+D;for(;V>=0&&V<t.length&&t[V].isDisabled;)V+=xe*b;if(V<0||V>=t.length){const Y=Ze(Kt(y,D));if(C(Y))return;$e(Y),K();return}const re=t[V].date;R(re),G(re),K()},Ee=e=>{const t=ce,f=y.getMonth(),D=t.findIndex(Ae=>Ae.monthIndex===f);if(D<0)return;const b=Ht(e,"monthYear"),xe=On(y,b);if(xe.getFullYear()!==I.getFullYear()){$e(xe),je();return}const V=3,re=t.length;let Y=lt({currentIndex:D,key:e,columnCount:V,cellCount:re}),z=0;for(;Y!==null&&t[Y].isDisabled&&z<re;)Y=lt({currentIndex:Y,key:e,columnCount:V,cellCount:re}),z+=1;if(Y===null||t[Y].isDisabled)return;const U=t[Y].monthIndex;R(new Date(I.getFullYear(),U,1)),je()},be=e=>{const t=ue,f=y.getFullYear(),D=t.findIndex(Ye=>Ye.year===f);if(D<0)return;const b=Ht(e,"monthYear"),xe=f+b;if(!t.map(Ye=>Ye.year).includes(xe)){$e(new Date(xe,0,1)),ye();return}const re=3,Y=t.length;let z=lt({currentIndex:D,key:e,columnCount:re,cellCount:Y}),U=0;for(;z!==null&&t[z].isDisabled&&U<Y;)z=lt({currentIndex:z,key:e,columnCount:re,cellCount:Y}),U+=1;if(z===null||t[z].isDisabled)return;const Ae=t[z].year;R(new Date(Ae,0,1)),ye()},C=e=>zt({date:e,...J}),at=e=>!H||!$||Me?!1:L==="end"&&T?T<H?e>=H&&e<=$:!1:e>=H&&e<=$,We=e=>H?e.toDateString()===H.toDateString():!1,nt=e=>$?e.toDateString()===$.toDateString():!1,rt=e=>{if(Me){if(!p)return!1;const[t,f]=p;if(t&&!f&&T)return T===e&&e===t?!1:e>=t&&e<=T;if(f&&t){if(T&&L==="end"){if(T===e&&e===f)return!1;if(T>=t)return e>=t&&e<=T}return e>=t&&e<=f}return!1}return!!(L==="end"&&H&&T&&e>=H&&e<=T)},st=e=>{if(L==="start"){if(p&&p[1])return e.toDateString()===p[1].toDateString()}else if(T)return e.toDateString()===T.toDateString();return!1},ot=e=>{if(L==="start"){if(T)return e.toDateString()===T.toDateString()}else if(p&&p[0])return e.toDateString()===p[0].toDateString();return!1},K=({skipIfFocusLeftMenu:e=!1}={})=>{Yt(()=>{const t=te.current,f=document.activeElement;if(e&&f!==document.body&&!(t!=null&&t.contains(f)))return;const D=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');D==null||D.focus()})},je=()=>{Yt(()=>{const e=te.current,t=e==null?void 0:e.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},ye=()=>{Yt(()=>{const e=te.current,t=e==null?void 0:e.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');t==null||t.focus()})},St=()=>{Q(!1),Z([p?p[0]:null,p?p[1]:null]),o==null||o()},it=(e,t)=>Qe(e,t)?0:-1,Bt=e=>e===y.getMonth()?0:-1,_t=e=>e===y.getFullYear()?0:-1,$e=e=>{const t=J;let f=null;g===l.DAY?f=Hn({focusTargetDay:e,constraints:t}):g===l.MONTH?f=Yn({focusTargetMonthStart:e,constraints:t}):f=qn({focusTargetYear:e.getFullYear(),constraints:t}),f!==null&&(De(f.viewDate),R(f.menuInitialActiveDate))},Mt=()=>{m==null||m()};return i.useEffect(()=>{Z(u)},[u]),i.useEffect(()=>{n&&((()=>{u!=null&&u[0]&&!(u!=null&&u[1])&&(Q(!0),W([u[0],null]))})(),g===l.DAY?K():g===l.MONTH?je():ye())},[n,u,ve,g]),i.useEffect(()=>{(()=>{if(g===l.DAY){const t=ne;if(sa(t,y)>=0)return;const D=t.find(b=>!b.isDisabled);D&&R(D.date)}else if(g===l.MONTH){const t=ce,f=y.getMonth();if(t.some(b=>b.monthIndex===f&&!b.isDisabled&&I.getFullYear()===y.getFullYear()))return;const D=t.find(b=>!b.isDisabled);D&&R(new Date(I.getFullYear(),D.monthIndex,1))}else{const t=ue,f=y.getFullYear();if(t.some(b=>b.year===f&&!b.isDisabled))return;const D=t.find(b=>!b.isDisabled);D&&R(new Date(D.year,0,1))}})()},[I,y,g,ne,ce,ue]),a.jsxs("div",{ref:te,className:k["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:F,children:[a.jsxs("div",{className:k["rte-datepicker-dropdown-content"],children:[a.jsxs("div",{className:k["rte-datepicker-dropdown-header"],children:[a.jsx("div",{className:k["nav-left"],children:g===l.DAY?a.jsxs(a.Fragment,{children:[a.jsx(Ie,{name:"arrow-double-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente",tabIndex:oe,"data-datepicker-tab":se.navPrevYear,onClick:()=>we("prevYear")}),a.jsx(Ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois précédent",tabIndex:oe,"data-datepicker-tab":se.navPrevMonth,onClick:()=>we("prevMonth")})]}):g===l.MONTH?a.jsx(Ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente",tabIndex:oe,"data-datepicker-tab":se.navPrevCompact,onClick:()=>he("previous","month")}):a.jsx(Ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie précédente",tabIndex:oe,"data-datepicker-tab":se.navPrevCompact,onClick:()=>he("previous","year")})}),g===l.YEAR?a.jsx("span",{className:Ne(k["month-label"],"month-label-static"),children:P}):a.jsx("button",{className:k["month-label"],onClick:Ce,"aria-label":`Changer de vue, ${P} , appuyer pour voir les ${g===l.DAY?"mois":"années"}`,tabIndex:oe,"data-datepicker-tab":se.monthLabel,children:P}),a.jsx("div",{className:k["nav-right"],children:g===l.DAY?a.jsxs(a.Fragment,{children:[a.jsx(Ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois suivant",tabIndex:oe,"data-datepicker-tab":se.navNextMonth,onClick:()=>we("nextMonth")}),a.jsx(Ie,{name:"arrow-double-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante",tabIndex:oe,"data-datepicker-tab":se.navNextYear,onClick:()=>we("nextYear")})]}):g===l.MONTH?a.jsx(Ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante",tabIndex:oe,"data-datepicker-tab":se.navNextCompact,onClick:()=>he("next","month")}):a.jsx(Ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie suivante",tabIndex:oe,"data-datepicker-tab":se.navNextCompact,onClick:()=>he("next","year")})})]}),ge&&a.jsx("div",{className:k["today-button-wrapper"],children:a.jsx(Lt,{appearance:"brand",hierarchy:"transparent",label:X,size:"s",tabIndex:oe,"data-datepicker-tab":se.today,disabled:ae,onClick:Rt})}),g===l.DAY?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:k["rte-datepicker-weekdays"],"aria-hidden":"true",children:Fn().map((e,t)=>a.jsx("div",{className:k.weekday,children:e},t))}),a.jsx(Nt,{appearance:"brand"}),a.jsxs("div",{className:Ne(k["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[a.jsx("div",{className:k["rte-datepicker-day-grid__range-links"],"aria-hidden":"true",children:ne.map((e,t)=>a.jsxs("div",{className:k["day-cell-range-links"],"data-cell-type":e.cellType,"data-in-range":at(e.date)||void 0,"data-in-preview":rt(e.date)||void 0,"data-first-in-preview":ot(e.date)||void 0,"data-last-in-preview":st(e.date)||void 0,"data-first-in-range":We(e.date)||void 0,"data-last-in-range":nt(e.date)||void 0,"data-day-hovered":(T==null?void 0:T.toDateString())===e.date.toDateString()||void 0,children:[t%7===0&&a.jsx("div",{className:k["rte-date-rangepicker-link"],"data-position":"start-line"}),a.jsx("div",{className:k["rte-date-rangepicker-link"],"data-position":"start-cell"}),a.jsx("div",{className:k["rte-date-rangepicker-link"],"data-position":"end-cell"}),t%7===6&&a.jsx("div",{className:k["rte-date-rangepicker-link"],"data-position":"end-line"})]},e.date.toISOString()))}),a.jsx("div",{className:k["rte-datepicker-day-grid__cells"],children:ne.map((e,t)=>a.jsxs("button",{type:"button",className:Ne(k["day-cell"],"day-cell"),role:"gridcell",onMouseEnter:()=>S(e.date),onMouseLeave:()=>de(),onClick:()=>Fe(e.date),"aria-selected":e.cellType==="selected"||void 0,tabIndex:it(e.date,y),disabled:e.isDisabled,"data-cell-type":e.cellType,"data-datepicker-active":(y==null?void 0:y.toDateString())===e.date.toDateString()||void 0,"data-index":t,"data-in-range":at(e.date)||void 0,"data-in-preview":rt(e.date)||void 0,"data-first-in-preview":ot(e.date)||void 0,"data-last-in-preview":st(e.date)||void 0,"data-first-in-range":We(e.date)||void 0,"data-last-in-range":nt(e.date)||void 0,children:[a.jsx("span",{className:k["day-cell__surface"],"aria-hidden":"true"}),a.jsx("span",{className:k["day-cell__label"],children:e.label})]},e.date.toISOString()))})]})]}):g===l.MONTH?a.jsxs(a.Fragment,{children:[a.jsx(Nt,{appearance:"brand"}),a.jsx("p",{className:k["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),a.jsx("div",{className:Ne(k["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:ce.map(e=>a.jsx("button",{type:"button",className:Ne(k["month-cell"],"month-cell"),role:"gridcell","aria-selected":e.isSelected,tabIndex:Bt(e.monthIndex),"data-cell-month-index":e.monthIndex,"data-active-date-month":I.getMonth(),"data-active-date-year":y.getFullYear(),"data-active-view-year":I.getFullYear(),"data-datepicker-active":e.monthIndex===y.getMonth()&&I.getFullYear()===y.getFullYear()?!0:void 0,"data-current":e.isCurrent,disabled:e.isDisabled,"data-selected":e.isSelected,onClick:()=>h(e.monthIndex),children:a.jsx("span",{className:k["month-cell__label"],children:e.label})},e.monthIndex))})]}):a.jsxs(a.Fragment,{children:[a.jsx(Nt,{appearance:"brand"}),a.jsx("p",{className:k["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),a.jsx("div",{className:Ne(k["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:ue.map(e=>a.jsx("button",{type:"button",className:Ne(k["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(y==null?void 0:y.getFullYear())===e.year||null,"data-current":e.isCurrent,tabIndex:_t(e.year),"data-selected":e.isSelected,"aria-selected":e.isSelected,disabled:e.isDisabled,onClick:()=>B(e.year),children:e.label},e.year))})]})]}),s&&a.jsxs("div",{className:k["rte-datepicker-dropdown-actions"],children:[a.jsx(Lt,{label:"Annuler",size:"s",hierarchy:"transparent",tabIndex:oe,"data-datepicker-tab":se.cancel,onClick:Mt}),a.jsx(Lt,{label:"Confirmer",size:"s",hierarchy:"transparent",tabIndex:oe,"data-datepicker-tab":se.confirm,onClick:St})]})]})};sn.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"[Date | null, Date | null] | null",elements:[{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},{name:"null"}]},description:""},hasAction:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},selectionMode:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},setInitialValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: [Date | null, Date | null]) => void",signature:{arguments:[{type:{name:"tuple",raw:"[Date | null, Date | null]",elements:[{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""}}};const Zn=/^\d*$/,ia=n=>n.dayDigits===""&&n.monthDigits===""&&n.yearDigits==="",Gt=({id:n,pickerInputRef:u,isFocused:s,onKeyDown:o,onMouseDown:m,onMouseUp:d,onFocus:E,onBlur:j,ariaLabelledBy:O,ariaDescribedBy:L,openButtonAriaLabel:ve,value:ge,onChange:X,activeSegment:g,moveToNextSegment:M,moveToPreviousSegment:te,onOpenPicker:A,disabled:Z,dateState:T,internalValue:G,increaseActiveSegmentValue:p,decreaseActiveSegmentValue:W,resetActiveSegmentValue:H,updateDateSegment:$,displayValue:I,isError:De,readonly:Be,placeholder:_e,isCompact:Me,onClickReset:Q,showResetIcon:y})=>{const R=i.useRef(null),ae=i.useRef(X),J=i.useRef(ge??null),we=i.useMemo(()=>I,[I]),he=ia(T)&&!/\d/.test(we),ke=!!_e&&!Z&&!Be&&he,P=h=>{R.current=h},ne=()=>R.current;i.useEffect(()=>{ae.current=X},[X]);const ce=h=>{const B=h.key;if(o==null||o(h),[Pe,et,Je,Le,Gn,Wn].includes(B)){h.preventDefault(),S(B);return}if(Zn.test(B))h.preventDefault(),ue(B);else return},ue=h=>{const B=g===l.DAY?"day":g===l.MONTH?"month":"year",de=T[`${B}Digits`];g===l.YEAR?Ce(de,h):Fe(de,h)},Ce=(h,B)=>{const de=Array.from(h).findIndex(F=>F!=="0");if(de===0&&P(null),ne()===l.YEAR){const F=h.slice(de)+B,fe=Ot[l.YEAR],He=qe(Math.min(Number(F),fe),l.YEAR);$(l.YEAR,He)}else{P(l.YEAR);const F=qe(Number(B),l.YEAR);$(l.YEAR,F)}},Fe=(h,B)=>{if(Array.from(h).findIndex(F=>F!=="0")===0&&P(null),g===l.MONTH)if(ne()===l.MONTH){const F=h+B,fe=qe(Math.min(Number(F),Ot[l.MONTH]),l.MONTH);$(l.MONTH,fe),M()}else{P(l.MONTH);const F=qe(Number(B),l.MONTH);$(l.MONTH,F)}else if(ne()===l.DAY){const F=h+B,fe=qe(Math.min(Number(F),Ot[l.DAY]),l.DAY);$(l.DAY,fe),M()}else{P(l.DAY);const F=qe(Number(B),l.DAY);$(l.DAY,F)}},S=h=>{[Je,Le].includes(h)?(R.current=null,h===Le?M():te()):[Pe,et].includes(h)?h===Pe?p(g):W(g):H(g)};return i.useEffect(()=>{var h,B;if(!Z){if(G===null&&!ia(T)){(h=ae.current)==null||h.call(ae,G);return}Pn(J.current,G)||(J.current=G,(B=ae.current)==null||B.call(ae,G))}},[Z,G,T]),a.jsx(Kn,{id:`${n}`,pickerInputRef:u,isFocused:s,onKeyDown:ce,onMouseDown:m,onMouseUp:d,onFocus:E,onBlur:j,value:he||Z?"":we,icon:"calendar-month",onOpenPicker:A,fixedWidth:!1,onChange:()=>{},ariaLabelledBy:O,ariaDescribedBy:L,openButtonAriaLabel:ve,disabled:Z,isError:De,readOnly:Be,placeholder:ke?_e:void 0,isCompact:Me,onClickReset:Q,showResetIcon:y})};Gt.__docgenInfo={description:"",methods:[],displayName:"DateRangeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(newDate: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"newDate"}],return:{name:"void"}}},description:""},activeSegment:{required:!0,tsType:{name:"DateSegmentEnum"},description:""},moveToNextSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},moveToPreviousSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"Array",elements:[{name:"Date"}],raw:"Date[]"},description:""},dateState:{required:!0,tsType:{name:"DdMmYyyyDigitParts"},description:""},internalValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},placeholder:{required:!0,tsType:{name:"string"},description:""},increaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},decreaseActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},resetActiveSegmentValue:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"}],return:{name:"void"}}},description:""},updateDateSegment:{required:!0,tsType:{name:"signature",type:"function",raw:"(segment: DateSegmentEnum, value: string) => void",signature:{arguments:[{type:{name:"DateSegmentEnum"},name:"segment"},{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},isError:{required:!1,tsType:{name:"boolean"},description:""},readonly:{required:!1,tsType:{name:"boolean"},description:""}},composes:["Omit"]};const Oe="start",ut="end",[Xe,Pt,la]=bn,ze=({id:n,label:u,labelId:s,required:o=!1,showLabelRequirement:m=!1,value:d,defaultValue:E,onChange:j,hasAction:O=!1,onValidate:L,onCancel:ve,minDate:ge,maxDate:X,disabledDates:g,disabled:M=!1,assistiveTextLabel:te,errorMessage:A,assistiveAppearance:Z="description",showAssistiveIcon:T=!1,assistiveTextLink:G,isError:p=!1,readonly:W=!1,width:H=nn,hasTodayButton:$=!1,todayText:I="Aujourd'hui",isCompact:De=!1,placeholder:Be="jj / mm / aaaa",showResetIcon:_e=!1})=>{const[Me,Q]=i.useState(!1),[y,R]=i.useState(!1),[ae,J]=i.useState(!1),[we,he]=i.useState(void 0),ke=i.useRef(!1),P=i.useRef("start"),ne=i.useRef(null),ce=i.useRef(null),ue=i.useRef(null),Ce=i.useRef(null),Fe=yn(Ce.current),S=i.useRef(j),h=s??`${n}-label`,B=`${n}-start-label`,de=`${n}-end-label`,F=`${n}-assistive-text`,fe=p&&A||te,He=fe&&!y,It=`${h} ${B}`,Rt=`${h} ${de}`,tt=He?F:void 0;i.useEffect(()=>{S.current=j},[j]);const Ge=(r=>{if(!r)return null;const[x,w]=r;return[x?Re(x):null,w?Re(w):null]})(d!==void 0?d:E),[Ee,be]=i.useState(Ge??[null,null]),C=i.useRef(Ge??[null,null]),{dateState:at,internalValue:We,increaseActiveSegmentValue:nt,decreaseActiveSegmentValue:rt,resetActiveSegmentValue:st,updateDateSegment:ot,updateFullDate:K,displayValue:je,updateDisplayedDate:ye}=oa(C.current[0]?Re(C.current[0]):null,{minDate:ge,maxDate:X,disabledDates:g}),{dateState:St,internalValue:it,increaseActiveSegmentValue:Bt,decreaseActiveSegmentValue:_t,resetActiveSegmentValue:$e,updateDateSegment:Mt,updateFullDate:e,displayValue:t,updateDisplayedDate:f}=oa(C.current[1]?Re(C.current[1]):null,{minDate:ge,maxDate:X,disabledDates:g}),[D,b]=i.useState("start"),[xe,V]=i.useState(Ge),{moveToNextSegment:re,moveToPreviousSegment:Y,setActiveDateSegment:z,activeDateSegment:U}=Vn(),Ae=r=>{P.current=r},Ye=r=>{ne.current=r},Xt=()=>ke.current,Ct=r=>{ke.current=r},on=()=>{Ae(Oe),Q(!0),!Xt()&&Te(U)},ln=()=>{Ae(ut),Q(!0),!Xt()&&Te(U)},Zt=()=>{z(Xe),Q(!1),Ct(!1),Ye(null),O&&ae&&aa()},cn=()=>{Ae(Oe),Ct(!0),R(!1)},un=()=>{Ae(ut),Ct(!0),R(!1)},Qt=()=>{const r=P.current,x=ce.current,w=ue.current,_=1,pe=zn(),Ue=r===Oe?(x==null?void 0:x.selectionStart)??0:(w==null?void 0:w.selectionStart)??0;Ue<=pe[Xe][_]+1?Te(Xe):Ue<=pe[Pt][_]+1?Te(Pt):Te(la),ke.current=!1},Te=i.useCallback(r=>{U!==r&&z(r);const x=P.current,w=3,_=r===Xe?0:r===Pt?2+w:0+2*(2+w),pe=r===la?_+4:_+2;Ln(()=>{var Ue,ra;x&&(x===Oe?(Ue=ce.current)==null||Ue.setSelectionRange(_,pe):(ra=ue.current)==null||ra.setSelectionRange(_,pe))})},[U,z]),Ft=i.useCallback(r=>{var w;O&&y&&J(!0);const x=C.current;ct(x,r)||(C.current=r,be(r),f(r[1]),ye(r[0]),K(r[0]),e(r[1]),(w=S.current)==null||w.call(S,r))},[f,ye,e,K,O,y]),dn=r=>{if(r)if(D==="start"){const x=[r,null];b("end"),Ft(x)}else{const[x]=C.current;if(x&&r<x)Ft([r,null]);else{const w=[x,r];Ft(w),b("start"),O||(V(w),ta())}}},pn=i.useCallback(r=>{var pe;const x=r?Re(r):null,w=C.current,_=[x,w[1]];ct(w,_)||(C.current=_,be(_),(pe=S.current)==null||pe.call(S,_))},[]),mn=i.useCallback(r=>{var pe;const x=r?Re(r):null,w=C.current,_=[w[0],x];ct(w,_)||(C.current=_,be(_),(pe=S.current)==null||pe.call(S,_))},[]),Jt=()=>{Te(U)},gn=()=>{if(y&&ae&&O){ea();return}jt()},ea=()=>{aa(),jt()},fn=()=>{V(Ee),K(Ee[0]),e(Ee[1]),ta()},ta=()=>{L==null||L(),J(!1),jt()},jt=()=>{R(!1),Q(!1),z(Xe),b("start"),Ye(null)},aa=()=>{var x;const r=xe??[null,null];C.current=r,be(r),(x=S.current)==null||x.call(S,r),ve==null||ve(),J(!1),ye(r[0]),f(r[1]),K(r[0]),e(r[1])},na=r=>{var _;const[x]=C.current,w=r===Oe?[null,null]:[x,null];C.current=w,be(w),(_=S.current)==null||_.call(S,w),J(!1),b(r),ye(w[0]),f(w[1]),K(w[0]),e(w[1])};return i.useEffect(()=>{C.current=Ee},[Ee]),i.useEffect(()=>{var w;if(!M)return;const r=C.current.some(_=>_!==null),x=[null,null];C.current=x,be(x),V(null),J(!1),R(!1),Q(!1),b("start"),K(null),e(null),r&&((w=S.current)==null||w.call(S,null))},[M,K,e]),i.useEffect(()=>{if(M||d===void 0)return;const r=d?[d[0]?Re(d[0]):null,d[1]?Re(d[1]):null]:[null,null];ct(C.current,r)||(C.current=r,be(r))},[M,d]),i.useEffect(()=>{Te(U)},[U,Te]),i.useEffect(()=>{y&&d&&d[0]&&!d[1]&&b("end")},[y,d,f,ye]),i.useEffect(()=>{const r=Ce.current;if(!r)return;const x=()=>{he(Math.round(r.getBoundingClientRect().width))};x();const w=new ResizeObserver(x);return w.observe(r),()=>{w.disconnect()}},[H]),a.jsxs("div",{className:Se["date-range-picker"],style:{width:H,minWidth:rn},children:[a.jsx(vn,{id:h,label:u,required:o,showLabelRequirement:m}),a.jsx("div",{className:Se["date-range-picker-dropdown"],children:a.jsx(Dn,{style:{width:we},isList:!1,isOpen:y,onClose:gn,offset:8,overlayLevel:Fe,hasMaxWidth:!1,autofocus:!1,trigger:a.jsxs("div",{className:Se["date-range-picker-inputs"],ref:Ce,role:"group","aria-labelledby":h,"data-is-disabled":M||void 0,onMouseDownCapture:M?r=>r.preventDefault():void 0,children:[a.jsx("span",{id:B,className:Se["visually-hidden"],children:"Date de début"}),a.jsx("div",{className:Se["date-range-picker-field"],children:a.jsx(Gt,{id:`${n}-start-input`,pickerInputRef:ce,isFocused:Me,onKeyDown:Jt,onMouseDown:cn,onMouseUp:Qt,onFocus:on,onBlur:Zt,value:We??null,moveToNextSegment:re,moveToPreviousSegment:Y,onChange:pn,activeSegment:U,onOpenPicker:()=>{R(!y),b("start"),P.current=Oe},minDate:ge,maxDate:X,disabledDates:g,disabled:M,dateState:at,internalValue:We,increaseActiveSegmentValue:nt,decreaseActiveSegmentValue:rt,resetActiveSegmentValue:st,updateDateSegment:ot,updateFullDate:K,displayValue:je,ariaLabelledBy:It,ariaDescribedBy:tt,openButtonAriaLabel:"Ouvrir le sélecteur de date de début",isError:p,readonly:W,placeholder:Be,isCompact:De,onClickReset:()=>na(Oe),showResetIcon:_e})}),a.jsx(wn,{className:Se["date-range-picker-separator"],name:"arrow-double-right",size:20}),a.jsx("span",{id:de,className:Se["visually-hidden"],children:"Date de fin"}),a.jsx("div",{className:Se["date-range-picker-field"],children:a.jsx(Gt,{id:`${n}-end-input`,pickerInputRef:ue,isFocused:Me,onKeyDown:Jt,onMouseDown:un,onMouseUp:Qt,onFocus:ln,onBlur:Zt,value:it??null,moveToNextSegment:re,moveToPreviousSegment:Y,onChange:mn,activeSegment:U,onOpenPicker:()=>{R(!y),P.current=ut,b("end")},minDate:ge,maxDate:X,disabledDates:g,disabled:M,dateState:St,internalValue:it,increaseActiveSegmentValue:Bt,decreaseActiveSegmentValue:_t,resetActiveSegmentValue:$e,updateDateSegment:Mt,updateFullDate:e,displayValue:t,ariaLabelledBy:Rt,ariaDescribedBy:tt,openButtonAriaLabel:"Ouvrir le sélecteur de date de fin",isError:p,readonly:W,placeholder:Be,isCompact:De,onClickReset:()=>na(ut),showResetIcon:_e})})]}),position:"bottom",children:a.jsx(sn,{onValidate:fn,onCancel:ea,minDate:ge,maxDate:X,disabledDates:g,isOpen:y,currentValue:Ee,onChange:dn,hasAction:O,selectionMode:D,setInitialValue:r=>V(r),hasTodayButton:$,todayText:I})})}),He&&a.jsx("div",{id:F,children:a.jsx(hn,{label:fe,appearance:p?"error":Z,showIcon:T,href:G})})]})};ze.__docgenInfo={description:"",methods:[],displayName:"DateRangePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},hasAction:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},isError:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"490px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1}}};const{expect:c,userEvent:v,waitFor:le,within:q}=__STORYBOOK_MODULE_TEST__,lr={title:"Composants/DateRangePicker/DateRangePicker",component:ze,tags:["autodocs"],argTypes:{width:{control:"text"}}},Wt=n=>n?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(n):"aucune",Qn=n=>n?`${n[0]?Wt(n[0]):"Choisir une date début"} - ${n[1]?Wt(n[1]):"Choisir une date fin"}`:"aucune",ee=(n,u)=>function(o){const[m,d]=i.useState(n),E=j=>{d(j)};return a.jsxs(a.Fragment,{children:[a.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée: ",Qn(m)]}),a.jsx(ze,{...o,...u,onChange:E,value:m})]})},ie=new Date,me=[new Date(ie.getFullYear(),ie.getMonth(),ie.getDate()),new Date(ie.getFullYear(),ie.getMonth(),ie.getDate()+7)],Tt=n=>n.querySelectorAll("input"),N={args:{id:"date-range-picker",label:"Période",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasAction:!0,width:nn,required:!1,showLabelRequirement:!1,todayText:"Aujourd'hui",isCompact:!1,placeholder:"Choisir une date",showResetIcon:!1},render:ee(me)},dt={args:{...N.args,value:void 0},render:n=>{const{value:u,...s}=n;return a.jsx(ze,{...s,defaultValue:me,onChange:()=>{}})}},pt={args:{...N.args,value:null},render:n=>{const[u,s]=i.useState(me);return a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("button",{onClick:()=>s([new Date(2026,5,1),new Date(2026,5,10)]),children:"Set range"}),a.jsx("button",{onClick:()=>s(null),children:"Clear"})]}),a.jsx(ze,{...n,value:u,onChange:s})]})}},mt={args:{...N.args,showResetIcon:!0},render:ee(me),play:async({canvasElement:n})=>{const u=q(n),[s,o]=Tt(n),m=()=>u.getAllByRole("button",{name:"Réinitialiser la valeur"}),d=Ve(s);await v.click(m()[1]),await le(()=>c(Ve(o)).toBe("")),c(Ve(s)).toBe(d),c(u.getByText(`Date sélectionnée: ${Wt((me==null?void 0:me[0])??null)} - Choisir une date fin`)).toBeVisible(),c(m()).toHaveLength(1),await v.click(m()[0]),await le(()=>c(Ve(s)).toBe("")),c(u.getByText("Date sélectionnée: Choisir une date début - Choisir une date fin")).toBeVisible(),c(u.queryByRole("button",{name:"Réinitialiser la valeur"})).not.toBeInTheDocument()}},gt={args:{...N.args,width:rn},render:ee(me)},ft={args:{...N.args,disabled:!0},render:ee(me),play:async({canvasElement:n})=>{await c(q(n).getByText("Date sélectionnée: aucune")).toBeInTheDocument()}},yt={args:N.args,tags:["!autodocs"],render:function(u){const[s,o]=i.useState(!1),[m,d]=i.useState(me);return a.jsxs(a.Fragment,{children:[a.jsx("button",{onClick:()=>o(!s),children:"Basculer la désactivation"}),a.jsx(ze,{...u,disabled:s,value:m,onChange:d})]})},play:async({canvasElement:n})=>{const s=q(n).getByRole("button",{name:"Basculer la désactivation"}),o=Tt(n);await c(o[0]).not.toHaveValue(""),await v.click(s),await c(o[0]).toBeDisabled(),await v.click(s);for(const m of o)await c(m).toBeEnabled(),await c(m).toHaveValue("")}},vt={args:{...N.args,isError:!0,assistiveTextLabel:"Champ en erreur",assistiveAppearance:"error"},render:ee(me),play:async({canvasElement:n})=>{const[u,s]=Tt(n);c(u).toHaveAttribute("aria-describedby","date-range-picker-assistive-text"),c(s).toHaveAttribute("aria-describedby","date-range-picker-assistive-text")}},Dt={tags:["!autodocs"],args:{...N.args,value:null},render:ee([null,null]),play:async({canvasElement:n})=>{const[u,s]=Tt(n);await c(u).toHaveAttribute("placeholder","Choisir une date"),await c(s).toHaveAttribute("placeholder","Choisir une date"),c(u).toBeInTheDocument(),c(s).toBeInTheDocument(),await v.click(u);for(const o of"15062026")await v.keyboard(o);await v.click(s);for(const o of"22062026")await v.keyboard(o);c(Ve(u)).toBe("15/06/2026"),c(Ve(s)).toBe("22/06/2026")}},wt={tags:["!autodocs"],args:{...N.args,value:null,hasAction:!0},render:ee([null,null]),play:async({canvasElement:n})=>{const s=q(n).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await v.click(s[0]);const o=await Ke(),m=o.querySelector("[role='dialog']");c(m).toBeInTheDocument(),c(q(o).queryByRole("button",{name:"Aujourd'hui"})).not.toBeInTheDocument();const d=o.querySelectorAll(".day-cell:not([disabled])");c(d.length).toBeGreaterThan(1),await v.click(d[0]),await v.click(d[1]),await v.click(q(o).getByRole("button",{name:/confirmer/i})),await le(()=>{c(m).not.toBeInTheDocument()})}},ht={tags:["!autodocs"],args:{...N.args,value:null,hasTodayButton:!0,todayText:"Date du jour"},render:ee([null,null]),play:async({canvasElement:n})=>{const u=q(n);await v.click(u.getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0]);const s=await Ke(),o=q(s),m=o.getByRole("button",{name:"Date du jour"});c(m).toBeEnabled(),await v.click(o.getByRole("button",{name:"Mois précédent"})),await v.click(o.getByRole("button",{name:/appuyer pour voir les mois/i})),await le(()=>c(s.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await v.tab({shift:!0}),c(m).toHaveFocus(),await v.tab({shift:!0}),c(o.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await v.click(o.getByRole("button",{name:/appuyer pour voir les années/i})),await le(()=>c(s.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await v.tab({shift:!0}),c(m).toHaveFocus(),await v.tab({shift:!0}),c(o.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await v.tab(),c(m).toHaveFocus();const d=()=>le(()=>{const E=s.querySelector(".day-cell[data-datepicker-active='true']");c(E).toHaveFocus(),c(E).toHaveAttribute("aria-selected","true"),c(E).toHaveTextContent(String(new Date().getDate()))});await v.keyboard("{Enter}"),await d(),await v.tab({shift:!0}),c(m).toHaveFocus(),await v.keyboard(" "),await d(),await v.click(o.getByRole("button",{name:"Mois précédent"})),await v.click(m),await d()}},bt={tags:["!autodocs"],args:{...N.args,value:null,hasTodayButton:!0,disabledDates:[new Date]},render:ee([new Date(ie.getFullYear(),ie.getMonth(),ie.getDate()-1),new Date(ie.getFullYear(),ie.getMonth(),ie.getDate()-1)]),play:async({canvasElement:n})=>{const u=q(n);await v.click(u.getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0]);const s=await Ke();c(q(s).getByRole("button",{name:"Aujourd'hui"})).toBeDisabled();const o=s.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await le(()=>c(o).toHaveFocus()),await v.tab({shift:!0}),c(q(s).getByRole("button",{name:"Année suivante"})).toHaveFocus(),await v.tab(),c(o).toHaveFocus()}},xt={tags:["!autodocs"],args:{...N.args,value:null,minDate:new Date(2026,4,1),maxDate:new Date(2026,5,30),hasAction:!0},render:ee([new Date(2026,4,5),new Date(2026,4,12)]),play:async({canvasElement:n})=>{const s=q(n).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await v.click(s[0]);const o=await Ke(),m=o.querySelector("[role='dialog']");c(m).toBeInTheDocument(),await le(()=>{const E=o.querySelector('.day-cell[data-datepicker-active="true"]');c(E).toBeInTheDocument(),c(E).toHaveFocus()});const d=o.querySelectorAll(".day-cell[disabled]");c(d.length).toBeGreaterThan(0)}},kt={tags:["!autodocs"],args:{...N.args,value:null,disabledDates:[new Date(2026,4,12),new Date(2026,4,15),new Date(2026,4,20)],hasAction:!0},render:ee([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:n})=>{const s=q(n).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i});await v.click(s[0]);const o=await Ke(),m=o.querySelector("[role='dialog']");c(m).toBeInTheDocument();const d=o.querySelectorAll(".day-cell[disabled]");c(d.length).toBeGreaterThanOrEqual(3)}},Et={args:{...N.args,value:null,readonly:!0,hasAction:!0},render:ee([new Date(2026,4,10),new Date(2026,4,18)])},At={tags:["skip-ci","!autodocs"],args:{...N.args,value:null,hasAction:!0},render:ee([new Date(2026,4,10),new Date(2026,4,18)]),play:async({canvasElement:n})=>{const o=q(n).getAllByRole("button",{name:/Ouvrir le sélecteur de date de début/i})[0];await v.click(o);const m=await Ke(),d=m.querySelector("[role='dialog']");c(d).toBeInTheDocument(),await v.tab(),await le(()=>{c(q(m).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await v.tab(),await le(()=>{c(q(m).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await v.tab(),await le(()=>{c(q(m).getByRole("button",{name:/année précédente/i})).toHaveFocus()}),await v.keyboard(xn),await le(()=>{c(m).not.toBeInTheDocument(),c(o).toHaveFocus()})}};var ca,ua,da;N.parameters={...N.parameters,docs:{...(ca=N.parameters)==null?void 0:ca.docs,source:{originalSource:`{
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
    todayText: "Aujourd'hui",
    isCompact: false,
    placeholder: "Choisir une date",
    showResetIcon: false
  },
  render: buildRender(defaultRange)
}`,...(da=(ua=N.parameters)==null?void 0:ua.docs)==null?void 0:da.source}}};var pa,ma,ga;dt.parameters={...dt.parameters,docs:{...(pa=dt.parameters)==null?void 0:pa.docs,source:{originalSource:`{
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
}`,...(ga=(ma=dt.parameters)==null?void 0:ma.docs)==null?void 0:ga.source}}};var fa,ya,va;pt.parameters={...pt.parameters,docs:{...(fa=pt.parameters)==null?void 0:fa.docs,source:{originalSource:`{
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
}`,...(va=(ya=pt.parameters)==null?void 0:ya.docs)==null?void 0:va.source}}};var Da,wa,ha;mt.parameters={...mt.parameters,docs:{...(Da=mt.parameters)==null?void 0:Da.docs,source:{originalSource:`{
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
}`,...(ha=(wa=mt.parameters)==null?void 0:wa.docs)==null?void 0:ha.source}}};var ba,xa,ka;gt.parameters={...gt.parameters,docs:{...(ba=gt.parameters)==null?void 0:ba.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: DATERANGEPICKER_MIN_WIDTH
  },
  render: buildRender(defaultRange)
}`,...(ka=(xa=gt.parameters)==null?void 0:xa.docs)==null?void 0:ka.source}}};var Ea,Aa,Ta;ft.parameters={...ft.parameters,docs:{...(Ea=ft.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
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
}`,...(Ta=(Aa=ft.parameters)==null?void 0:Aa.docs)==null?void 0:Ta.source}}};var Ia,Ra,Sa;yt.parameters={...yt.parameters,docs:{...(Ia=yt.parameters)==null?void 0:Ia.docs,source:{originalSource:`{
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
}`,...(Sa=(Ra=yt.parameters)==null?void 0:Ra.docs)==null?void 0:Sa.source}}};var Ba,_a,Ma;vt.parameters={...vt.parameters,docs:{...(Ba=vt.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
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
}`,...(Ma=(_a=vt.parameters)==null?void 0:_a.docs)==null?void 0:Ma.source}}};var Ca,Fa,ja;Dt.parameters={...Dt.parameters,docs:{...(Ca=Dt.parameters)==null?void 0:Ca.docs,source:{originalSource:`{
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
}`,...(ja=(Fa=Dt.parameters)==null?void 0:Fa.docs)==null?void 0:ja.source}}};var Na,Oa,Ha;wt.parameters={...wt.parameters,docs:{...(Na=wt.parameters)==null?void 0:Na.docs,source:{originalSource:`{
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
}`,...(Ha=(Oa=wt.parameters)==null?void 0:Oa.docs)==null?void 0:Ha.source}}};var Ya,qa,Va;ht.parameters={...ht.parameters,docs:{...(Ya=ht.parameters)==null?void 0:Ya.docs,source:{originalSource:`{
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
}`,...(Va=(qa=ht.parameters)==null?void 0:qa.docs)==null?void 0:Va.source}}};var La,Pa,Ka;bt.parameters={...bt.parameters,docs:{...(La=bt.parameters)==null?void 0:La.docs,source:{originalSource:`{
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
}`,...(Ka=(Pa=bt.parameters)==null?void 0:Pa.docs)==null?void 0:Ka.source}}};var za,Ga,Wa;xt.parameters={...xt.parameters,docs:{...(za=xt.parameters)==null?void 0:za.docs,source:{originalSource:`{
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
}`,...(Wa=(Ga=xt.parameters)==null?void 0:Ga.docs)==null?void 0:Wa.source}}};var $a,Ua,Xa;kt.parameters={...kt.parameters,docs:{...($a=kt.parameters)==null?void 0:$a.docs,source:{originalSource:`{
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
}`,...(Xa=(Ua=kt.parameters)==null?void 0:Ua.docs)==null?void 0:Xa.source}}};var Za,Qa,Ja;Et.parameters={...Et.parameters,docs:{...(Za=Et.parameters)==null?void 0:Za.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null,
    readonly: true,
    hasAction: true
  },
  render: buildRender([new Date(2026, 4, 10), new Date(2026, 4, 18)])
}`,...(Ja=(Qa=Et.parameters)==null?void 0:Qa.docs)==null?void 0:Ja.source}}};var en,tn,an;At.parameters={...At.parameters,docs:{...(en=At.parameters)==null?void 0:en.docs,source:{originalSource:`{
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
}`,...(an=(tn=At.parameters)==null?void 0:tn.docs)==null?void 0:an.source}}};const cr=["Default","UncontrolledDefaultValue","ControlledPropUpdate","ResetDates","MinWidth","Disabled","ClearsRangeOnDisable","Error","EmptyValue","WithAction","TodayButton","TodayButtonDisabled","WithMinMax","DisabledDates","Readonly","TabNavigation"];export{yt as ClearsRangeOnDisable,pt as ControlledPropUpdate,N as Default,ft as Disabled,kt as DisabledDates,Dt as EmptyValue,vt as Error,gt as MinWidth,Et as Readonly,mt as ResetDates,At as TabNavigation,ht as TodayButton,bt as TodayButtonDisabled,dt as UncontrolledDefaultValue,wt as WithAction,xt as WithMinMax,cr as __namedExportsOrder,lr as default};
