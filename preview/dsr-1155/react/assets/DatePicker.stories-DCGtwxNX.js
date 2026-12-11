import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{b as St,c as ge,d as Ce,e as rt,f as vt,g as wt}from"./keyboard-test.constants-CzExugF2.js";import{D as T,c as O,d as Ea,a as Aa,e as ht,f as Sa}from"./timepicker.constants-B3QLLQWV.js";import{u as Fa,a as Ca,g as _a,i as Dt,r as Ia,b as Ha,c as Na,d as qa,e as Ma,f as Ya,h as ja,j as Pa,k as Oa,l as bt,m as La,n as Ft,o as ft,p as Ka,t as Ga,q as Bt,s as Wa,v as Va,w as $a,x as za,y as Oe,z as Ua,A as Xa,B as Ja,C as Za,D as Qa,E as en,F as ie,G as L,H as Le,I as Ct,J as Q,K as tn}from"./DatePicker.stories.util-CNyjDaei.js";import{u as r,w as D,a as m,e}from"./index-4rjIhT2C.js";import{r as y}from"./index-G8LIXM5I.js";import{f as an}from"./testing.utils-DmLcTX3r.js";import{w as it}from"./animation-DwV-fHIC.js";import{E as xt,S as kt,b as Re,c as Ae,a as Se,A as Fe,B as nn,D as on}from"./keyboard.constants-D1KJQ2-m.js";import{g as rn}from"./id.utils-DsO5Uws7.js";import{u as sn}from"./useGetOverlayLayerLevel-58-DKw2q.js";import{L as ln,A as cn}from"./Label-CWL6sKnH.js";import{D as un}from"./Dropdown-44E1yjJL.js";import{a as dn,B as mn,c as pn,f as pe}from"./picker.utils-B7E0SI0T.js";import{c as yn}from"./string.utils-B_KtMSwu.js";import{B as Tt}from"./Button-_rXpPC0C.js";import{D as Et}from"./Divider-BVZUrQ0d.js";import{I as re}from"./IconButton-DQz4OE3W.js";import{c as ye}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-SJxAb3-7.js";import"./Link-jXW408Ax.js";import"./link.constants-kcvANsJQ.js";import"./RequiredIndicator-DnK9V5Hr.js";import"./dom.constants-Bk0jVzGk.js";import"./keyboard.constants-DMoGODOQ.js";import"./useAnimatedMount-_zPBpYOt.js";import"./useScrollEvent-BvD0VCKE.js";import"./Overlay-BaZMvbq0.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./common-button.constants-DjIinK9B.js";import"./Badge-BzTimTr_.js";import"./IconButton.module-CR53g8c2.js";const gn={"rte-date-picker":"_rte-date-picker_1e0u2_1"},vn="_weekday_1uive_106",B={"visually-hidden":"_visually-hidden_1uive_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_1uive_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1uive_32","nav-left":"_nav-left_1uive_46","nav-right":"_nav-right_1uive_47","month-label":"_month-label_1uive_62","today-button-wrapper":"_today-button-wrapper_1uive_92","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1uive_97",weekday:vn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1uive_118","calendar-divider":"_calendar-divider_1uive_124","day-row":"_day-row_1uive_128","day-cell":"_day-cell_1uive_135","day-cell__label":"_day-cell__label_1uive_169","day-cell__surface":"_day-cell__surface_1uive_173","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1uive_288","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1uive_302","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1uive_303","compact-row":"_compact-row_1uive_310","month-cell":"_month-cell_1uive_316","month-cell__label":"_month-cell__label_1uive_351","year-cell":"_year-cell_1uive_413","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1uive_500"},Ra=({isOpen:c,currentValue:s,hasActions:n,updateFullDate:l,updateDisplayedDate:i,onValidate:v,onCancel:g,displayValue:_,minDate:x,maxDate:H,disabledDates:S,onChange:z,hasTodayButton:K,todayText:_e})=>{const[E,V]=y.useState(T.DAY),ee=y.useRef(null),[Ie,He]=y.useState(null),[st,Ne]=y.useState(null);Fa(ee,c,E);const{viewDate:R,setViewDate:te,getNextDateForDayNavigation:lt,getNextDateForCompactNavigation:ct}=Ca(s),[Y,fe]=y.useState(null),[b,I]=y.useState(s??R),[G]=y.useState(s),ve=y.useMemo(()=>_a(),[]),Be=Dt({date:new Date,minDate:x,maxDate:H,disabledDates:S}),j=y.useMemo(()=>({minDate:x,maxDate:H,disabledDates:S}),[x,H,S]),se=t=>{const a=lt(t);qe(a)},le=(t,a)=>{const d=ct(t,a);qe(d)},qe=t=>{const a=Ga({anchorDay:st,viewDate:t,constraints:j});a!==null&&(fe(a),I(a),i(a))},we=y.useCallback(()=>{const t=Ia({textValue:_.split(" ").join(""),constraints:j,pendingDate:Y,selectedDate:s});te(t.viewDate),Ne(t.monthNavigationAnchorDay)},[_,Y,s,j,te]),U=y.useMemo(()=>{const t=R??s??new Date,a=E;return E===T.DAY?yn(Ha(t)):a===T.MONTH?Na(t):qa(t)},[E,R,s]),ce=y.useMemo(()=>Ma({viewDate:R,selectedDate:Y??s,minDate:x,maxDate:H,disabledDates:S}),[Y,s,R,x,H,S]),ue=y.useMemo(()=>Ya({viewDate:R,selectedDate:Y??s,minDate:x,maxDate:H,disabledDates:S}),[Y,s,R,x,H,S]),de=y.useMemo(()=>ja({viewDate:R,selectedDate:Y??s,minDate:x,maxDate:H,disabledDates:S}),[Y,s,R,x,H,S]),X=()=>{E===T.DAY?(V(T.MONTH),J()):E===T.MONTH?(V(T.YEAR),Te()):(V(T.DAY),oe())},ae=t=>{const a=Ka({date:t,constraints:j});if(a!==null)if(n)i(a),fe(a),te(a),I(a),Ne(a.getDate());else{l(a),He(a),z==null||z(a),v==null||v();return}},W=t=>{const a=new Date(R.getFullYear(),t,1);te(a),I(a),V(T.DAY),oe()},he=t=>{const a=new Date(t,R.getMonth(),1);te(a),I(a),V(T.MONTH),J()},me=t=>{const a=Y??s;return a!==null&&ft(t,a)},Me=()=>{const t=new Date;Pe(t)||(ae(t),V(T.DAY),n&&oe())},Ye=t=>{if(t.key==="Escape"){g==null||g();return}const a=E;a===T.DAY?ut(t):a===T.MONTH?xe(t):w(t)},ut=t=>{if(!N(t.target))return;if(t.stopPropagation(),[xt,kt].includes(t.key)){t.preventDefault();const d=b,h=ce.find(k=>ft(k.date,d));h&&!h.isDisabled&&ae(d);return}[Re,Ae,Se,Fe].includes(t.key)&&(t.preventDefault(),ke(t.key))},xe=t=>{if(!ne(t.target))return;if(t.stopPropagation(),[xt,kt].includes(t.key)){t.preventDefault();const d=b.getMonth(),h=ue.find(k=>k.monthIndex===d);h&&!h.isDisabled&&W(d);return}[Re,Ae,Se,Fe].includes(t.key)&&(t.preventDefault(),je(t.key))},w=t=>{if(!De(t.target))return;if(t.stopPropagation(),[xt,kt].includes(t.key)){t.preventDefault();const d=b.getFullYear(),h=de.find(k=>k.year===d);h&&!h.isDisabled&&he(d);return}[Re,Ae,Se,Fe].includes(t.key)&&(t.preventDefault(),dt(t.key))},N=t=>t instanceof HTMLElement?t.matches("button.day-cell")&&t.closest(".rte-datepicker-day-grid")!==null:!1,ne=t=>t instanceof HTMLElement?t.matches("button.month-cell")&&t.closest(".rte-datepicker-month-grid")!==null:!1,De=t=>t instanceof HTMLElement?t.matches("button.year-cell")&&t.closest(".rte-datepicker-year-grid")!==null:!1,ke=t=>{const a=ce,d=Ft(a,b);if(d<0)return;const h=Bt(t,"day"),k=Math.abs(h)===7?7:1,Z=h>0?1:-1;let q=d+h;for(;q>=0&&q<a.length&&a[q].isDisabled;)q+=Z*k;if(q<0||q>=a.length){const C=Wa(Va(b,h));if(Pe(C))return;be(C),oe();return}const P=a[q].date;$a(P,R)?I(P):be(P),oe()},je=t=>{const a=ue,d=b.getMonth(),h=a.findIndex(f=>f.monthIndex===d);if(h<0)return;const k=Bt(t,"monthYear"),Z=za(b,k);if(Z.getFullYear()!==R.getFullYear()){be(Z),J();return}const q=3,P=a.length;let C=Oe({currentIndex:h,key:t,columnCount:q,cellCount:P}),u=0;for(;C!==null&&a[C].isDisabled&&u<P;)C=Oe({currentIndex:C,key:t,columnCount:q,cellCount:P}),u+=1;if(C===null||a[C].isDisabled)return;const p=a[C].monthIndex;I(new Date(R.getFullYear(),p,1)),J()},dt=t=>{const a=de,d=b.getFullYear(),h=a.findIndex(F=>F.year===d);if(h<0)return;const k=Bt(t,"monthYear"),Z=d+k;if(!a.map(F=>F.year).includes(Z)){be(new Date(Z,0,1)),Te();return}const P=3,C=a.length;let u=Oe({currentIndex:h,key:t,columnCount:P,cellCount:C}),p=0;for(;u!==null&&a[u].isDisabled&&p<C;)u=Oe({currentIndex:u,key:t,columnCount:P,cellCount:C}),p+=1;if(u===null||a[u].isDisabled)return;const f=a[u].year;I(new Date(f,0,1)),Te()},Pe=t=>Dt({date:t,...j}),oe=()=>{it(()=>{const t=ee.current,a=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},J=()=>{it(()=>{const t=ee.current,a=t==null?void 0:t.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},Te=()=>{it(()=>{const t=ee.current,a=t==null?void 0:t.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},mt=()=>{v==null||v();const t=Y??s;He(t),fe(null),l(t)},pt=(t,a)=>ft(t,a)?0:-1,yt=t=>t===b.getMonth()?0:-1,gt=t=>t===b.getFullYear()?0:-1,be=t=>{const a=j;let d=null;E===T.DAY?d=Ua({focusTargetDay:t,constraints:a}):E===T.MONTH?d=Xa({focusTargetMonthStart:t,constraints:a}):d=Ja({focusTargetYear:t.getFullYear(),constraints:a}),d!==null&&(te(d.viewDate),I(d.menuInitialActiveDate))};return y.useEffect(()=>{if(c)we(),oe();else{if(Ie)return;if(G===null)l(null);else if(!Dt({date:G,...j}))i(G);else{const t=Pa(G,j);t&&l(t)}}},[c,we,s,i,G,Ie,x,H,S,l,j]),y.useEffect(()=>{(()=>{if(E===T.DAY){const a=ce;if(Ft(a,b)>=0)return;const h=a.find(k=>!k.isDisabled);h&&I(h.date)}else if(E===T.MONTH){const a=ue,d=b.getMonth();if(a.some(k=>k.monthIndex===d&&!k.isDisabled&&R.getFullYear()===b.getFullYear()))return;const h=a.find(k=>!k.isDisabled);h&&I(new Date(R.getFullYear(),h.monthIndex,1))}else{const a=de,d=b.getFullYear();if(a.some(k=>k.year===d&&!k.isDisabled))return;const h=a.find(k=>!k.isDisabled);h&&I(new Date(h.year,0,1))}})()},[R,b,E,ce,ue,de]),o.jsx(o.Fragment,{children:o.jsxs("div",{ref:ee,className:B["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:Ye,children:[o.jsxs("div",{className:B["rte-datepicker-dropdown-header"],children:[o.jsx("div",{className:B["nav-left"],children:E===T.DAY?o.jsxs(o.Fragment,{children:[o.jsx(re,{name:"arrow-double-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":O.navPrevYear,onClick:()=>se("prevYear")}),o.jsx(re,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Mois précédent","data-datepicker-tab":O.navPrevMonth,onClick:()=>se("prevMonth")})]}):E===T.MONTH?o.jsx(re,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":O.navPrevCompact,onClick:()=>le("previous","month")}):o.jsx(re,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":O.navPrevCompact,onClick:()=>le("previous","year")})}),E===T.YEAR?o.jsx("span",{className:ye(B["month-label"],"month-label-static"),children:U}):o.jsx("button",{className:B["month-label"],onClick:X,"aria-label":`${U}, afficher les ${E===T.DAY?"mois":"années"}`,"data-datepicker-tab":O.monthLabel,children:U}),o.jsx("span",{className:B["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:U}),o.jsx("div",{className:B["nav-right"],children:E===T.DAY?o.jsxs(o.Fragment,{children:[o.jsx(re,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Mois suivant","data-datepicker-tab":O.navNextMonth,onClick:()=>se("nextMonth")}),o.jsx(re,{name:"arrow-double-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":O.navNextYear,onClick:()=>se("nextYear")})]}):E===T.MONTH?o.jsx(re,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":O.navNextCompact,onClick:()=>le("next","month")}):o.jsx(re,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":O.navNextCompact,onClick:()=>le("next","year")})})]}),K&&o.jsx("div",{className:B["today-button-wrapper"],children:o.jsx(Tt,{appearance:"brand",hierarchy:"transparent",onClick:Me,"data-datepicker-tab":O.today,disabled:Be,label:_e,size:"s"})}),E===T.DAY?o.jsxs("div",{className:ye(B["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[o.jsx("div",{className:B["rte-datepicker-weekdays"],role:"row",children:Oa().map((t,a)=>o.jsx("div",{className:B.weekday,role:"columnheader","aria-label":ve[a],children:t},a))}),o.jsx("div",{className:B["calendar-divider"],"aria-hidden":"true",children:o.jsx(Et,{appearance:"brand"})}),bt(ce,7).map((t,a)=>o.jsx("div",{className:B["day-row"],role:"row","aria-label":`${a}`,children:t.map(d=>o.jsxs("button",{type:"button",className:ye(B["day-cell"],"day-cell"),role:"gridcell","aria-selected":me(d.date),onClick:()=>ae(d.date),"aria-current":d.isCurrent?"date":void 0,tabIndex:pt(d.date,b),disabled:d.isDisabled,"data-cell-type":d.cellType,"data-datepicker-active":(b==null?void 0:b.toDateString())===d.date.toDateString()||void 0,children:[o.jsx("span",{className:B["day-cell__surface"],"aria-hidden":"true"}),o.jsx("span",{id:`day-label-${d.date.toISOString()}`,className:B["visually-hidden"],children:La(d.date)}),o.jsx("span",{className:B["day-cell__label"],"aria-hidden":"true",children:d.label})]},d.date.toISOString()))},t[0].date.toISOString()+a))]}):E===T.MONTH?o.jsxs(o.Fragment,{children:[o.jsx(Et,{appearance:"brand"}),o.jsx("p",{className:B["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),o.jsx("div",{className:ye(B["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:bt(ue,3).map(t=>o.jsx("div",{className:B["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ye(B["month-cell"],"month-cell"),role:"gridcell","aria-selected":a.isSelected,tabIndex:yt(a.monthIndex),"data-cell-month-index":a.monthIndex,"data-active-date-month":R.getMonth(),"data-active-date-year":b.getFullYear(),"data-active-view-year":R.getFullYear(),"data-datepicker-active":a.monthIndex===b.getMonth()&&R.getFullYear()===b.getFullYear()?!0:void 0,"data-current":a.isCurrent,disabled:a.isDisabled,"data-selected":a.isSelected,onClick:()=>W(a.monthIndex),children:o.jsx("span",{className:B["month-cell__label"],children:a.label})},a.monthIndex))},t[0].monthIndex))})]}):o.jsxs(o.Fragment,{children:[o.jsx(Et,{appearance:"brand"}),o.jsx("p",{className:B["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),o.jsx("div",{className:ye(B["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:bt(de,3).map(t=>o.jsx("div",{className:B["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ye(B["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(b==null?void 0:b.getFullYear())===a.year||null,"data-current":a.isCurrent,tabIndex:gt(a.year),"data-selected":a.isSelected,"aria-selected":a.isSelected,disabled:a.isDisabled,onClick:()=>he(a.year),children:a.label},a.year))},t[0].year))})]}),n&&o.jsxs("div",{className:B["rte-datepicker-dropdown-actions"],children:[o.jsx(Tt,{label:"Annuler",size:"s",variant:"transparent",onClick:g,"data-datepicker-tab":O.cancel}),o.jsx(Tt,{label:"Confirmer",size:"s",variant:"transparent",onClick:mt,"data-datepicker-tab":O.confirm})]})]})})};Ra.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""}}};const wn=/^\d*$/,Rt=c=>c.dayDigits===""&&c.monthDigits===""&&c.yearDigits==="",[Ee,Ke,At]=Aa,M=y.forwardRef(({id:c,label:s,required:n=!1,showLabelRequirement:l=!1,disabled:i=!1,value:v,defaultValue:g,readonly:_=!1,onChange:x,hasActions:H=!0,onCancel:S,onValidate:z,minDate:K,maxDate:_e,disabledDates:E,isError:V,assistiveTextLabel:ee,errorMessage:Ie,assistiveAppearance:He="description",showAssistiveIcon:st=!1,assistiveTextLink:Ne,width:R="248px",hasTodayButton:te=!1,todayText:lt="Aujourd'hui",isCompact:ct=!1,placeholder:Y=Ea},fe)=>{var C;const[b,I]=y.useState(!1),[G,ve]=y.useState(!1),Be=c??`datepicker-${rn()}`,j=V&&Ie||ee,se=j&&!G,le=`${Be}-assistive-text`,qe=v!==void 0,we=y.useRef(v??g??null),U=qe?v??null:we.current,{increaseActiveSegmentValue:ce,decreaseActiveSegmentValue:ue,resetActiveSegmentValue:de,updateDateSegment:X,updateFullDate:ae,internalValue:W,displayValue:he,dateState:me,updateDisplayedDate:Me}=Za(i?null:U,{minDate:K,maxDate:_e,disabledDates:E}),{moveToNextSegment:Ye,moveToPreviousSegment:ut,setActiveDateSegment:xe,activeDateSegment:w}=Qa(),N=y.useRef(x),ne=y.useRef(U??null);y.useEffect(()=>{N.current=x},[x]),y.useEffect(()=>{i||(ne.current=U??null)},[U,i]),y.useEffect(()=>{var u,p,f;if(i){we.current=null,I(!1),ve(!1),ae(null),(ne.current!==null||!Rt(me))&&(ne.current=null,(u=N.current)==null||u.call(N,null));return}if(W===null&&!Rt(me)){(p=N.current)==null||p.call(N,W);return}dn(ne.current,W)||(ne.current=W,(f=N.current)==null||f.call(N,W))},[W,me,i,ae]);const De=y.useRef(null),ke=y.useRef(null),je=y.useRef(null),dt=sn(De.current),Pe=()=>{Te(),d(w)},oe=u=>{var p;u.relatedTarget&&((p=ke.current)!=null&&p.contains(u.relatedTarget))||G||I(!1)},J=(u=!1)=>{var p;I(u),ve(!1),u&&((p=je.current)==null||p.focus({preventScroll:!0}))},Te=()=>{i||I(!0)},mt=()=>{i||ve(!0)},pt=u=>{const p=u.key;if(u.stopPropagation(),d(w),[Se,Fe,Re,Ae,nn,on].includes(p))u.preventDefault(),yt(p);else if(wn.test(p))u.preventDefault(),gt(p);else return},yt=u=>{u===Ae?Ye():u===Re?ut():u===Se?ce(w):u===Fe?ue(w):de(w)},gt=u=>{const f=me[`${w===Ee?"day":w===Ke?"month":"year"}Digits`];w===At&&f.length>=4?be(f,u):t(f,u)},be=(u,p)=>{const f=Array.from(u).findIndex(F=>F!=="0");if(f===0){const F=pe(Number(p),w);X(w,F)}else{const F=u.slice(f)+p,$=pe(Math.min(Number(F),ht[w]),w);X(w,$)}},t=(u,p)=>{if(u.length>=2)if(u[0]==="0"){const f=Number(u[1]+p),F=pe(Math.min(f,ht[w]),w);X(w,F),Ye()}else{const f=pe(Number(p),w);X(w,f)}else{const f=`${u}${p}`,F=Sa[w];if(u.length===0&&Number(p)>F){const $=pe(Number(p),w);X(w,$)}else if(f.length===2){const $=pe(Math.min(Number(f),ht[w]),w);X(w,$)}else{const $=pe(Number(p),w);X(w,$)}}},a=()=>{var F;G&&ve(!1);const u=((F=De.current)==null?void 0:F.selectionStart)??0,p=pn(),f=1;u<=p[Ee][f]+1?d(Ee):u<=p[Ke][f]+1?d(Ke):d(At)},d=y.useCallback(u=>{xe(u);const p=3,f=u===Ee?0:u===Ke?2+p:0+2*(2+p),F=u===At?f+4:f+2;it(()=>{var $;($=De.current)==null||$.setSelectionRange(f,F)})},[xe]),h=()=>{S==null||S(),J(!0)},k=()=>{z==null||z(),J(!0)},Z=u=>{var p;u.stopPropagation(),we.current=null,ne.current=null,ae(null),Me(null),xe(Ee),(p=N.current)==null||p.call(N,null),J(!0)};y.useEffect(()=>{d(w)},[w,d]);const q=Rt(me)&&!/\d/.test(he),P=!!Y&&!i&&!_&&q;return o.jsxs("div",{className:gn["rte-date-picker"],style:{minWidth:"248px",width:R},ref:fe,children:[o.jsx(ln,{htmlFor:Be,label:s,required:n,showLabelRequirement:l}),o.jsx(un,{style:{width:(C=ke.current)==null?void 0:C.offsetWidth},isList:!1,isOpen:G&&!i,onClose:J,offset:8,overlayLevel:dt,trigger:o.jsx(mn,{id:Be,ariaDescribedBy:se?le:void 0,icon:"calendar-month",onFocus:Pe,onBlur:oe,isFocused:b,pickerInputRef:De,onOpenPicker:mt,value:q||i?"":he,placeholder:P?Y:void 0,onKeyDown:pt,onMouseUp:a,onChange:()=>{},fixedWidth:!1,pickerRef:ke,openButtonRef:je,openButtonAriaLabel:en(W),isError:V,disabled:i,readOnly:_,required:n,isCompact:ct,onClickReset:Z}),position:"bottom",children:!i&&o.jsx(Ra,{isOpen:G,currentValue:W,hasActions:H,onValidate:k,onCancel:h,updateDisplayedDate:Me,updateFullDate:ae,displayValue:he,minDate:K,maxDate:_e,disabledDates:E,hasTodayButton:te,todayText:lt})},i?"disabled":"enabled"),se&&o.jsx(cn,{id:le,label:j,appearance:V?"error":He,showIcon:st,href:Ne})]})});M.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1}},composes:["Omit"]};const Qn={title:"Composants/DatePicker/DatePicker",component:M,tags:["autodocs"]},A={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1,isCompact:!1,placeholder:void 0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(M,{...c,value:s,onChange:l})]})}},Ge={args:{...A.args,hasTodayButton:!0,todayText:"Date du jour"},render:A.render,play:async({canvasElement:c})=>{await r.click(D(c).getByRole("button",{name:ie}));const s=await L(),n=D(s),l=n.getByRole("button",{name:"Date du jour"});e(l).toBeEnabled(),await r.click(n.getByRole("button",{name:"Mois précédent"})),await r.click(n.getByRole("button",{name:/afficher les mois/i})),await m(()=>e(s.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.click(n.getByRole("button",{name:/afficher les années/i})),await m(()=>e(s.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await r.tab(),e(l).toHaveFocus();const i=()=>m(()=>e(n.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await r.keyboard("{Enter}"),await i(),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.keyboard(" "),await i(),await r.click(l),await i(),await r.click(n.getByRole("button",{name:"Confirmer"})),await m(()=>e(Q(c.querySelector("input"))).toBe(tn(new Date)))}},We={tags:["!autodocs"],args:{...A.args},render:()=>{const c=new Date,s=new Date(c.getFullYear(),c.getMonth(),c.getDate()+1),n=new Date(c.getFullYear(),c.getMonth(),c.getDate()-1);return o.jsxs("div",{children:[o.jsx("section",{"data-case":"default",children:o.jsx(M,{id:"today-default",label:"Date"})}),o.jsx("section",{"data-case":"min",children:o.jsx(M,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:s,defaultValue:s})}),o.jsx("section",{"data-case":"max",children:o.jsx(M,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:n,defaultValue:n})}),o.jsx("section",{"data-case":"disabled",children:o.jsx(M,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[c],defaultValue:n})})]})},play:async({canvasElement:c})=>{for(const s of["default","min","max","disabled"]){const n=c.querySelector(`[data-case="${s}"]`);await r.click(D(n).getByRole("button",{name:ie}));const l=await L(),i=D(l),v=i.queryByRole("button",{name:"Aujourd'hui"});if(await m(()=>{e(l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),s==="default")e(v).not.toBeInTheDocument();else{e(v).toBeDisabled();const g=l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await m(()=>e(g).toHaveFocus()),await r.tab({shift:!0}),e(i.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.tab(),e(g).toHaveFocus()}await r.keyboard(Ce),await m(()=>e(l).not.toBeInTheDocument())}}},Ve={args:{...A.args,isCompact:!0},play:async({canvasElement:c})=>{var n;const s=D(c).getByRole("textbox",{name:"Date"});e(s).toHaveAttribute("placeholder",Ea),e((n=s.parentElement)==null?void 0:n.getBoundingClientRect().height).toBe(24)}},$e={args:{...A.args,placeholder:"Choisir une date"},render:A.render,play:async({canvasElement:c})=>{const s=D(c),n=s.getByRole("textbox",{name:"Date"});await r.click(n),e(n).toHaveAttribute("placeholder","Choisir une date"),await r.keyboard("15"),e(n).not.toHaveAttribute("placeholder"),await r.click(s.getByRole("button",{name:"Réinitialiser la valeur"})),e(n).toHaveValue(""),e(n).toHaveAttribute("placeholder","Choisir une date")}},ze={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...A.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:c})=>{await r.click(D(c).getByRole("button",{name:ie}));const s=await L(),n=D(s);Le(n.getByRole("grid",{name:"Calendrier"}),7);const l=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await m(()=>{Ct(n.getByRole("grid",{name:"Calendrier"}),l)});const i=n.getByRole("status");e(i).toHaveAttribute("aria-atomic","true"),e(i).toHaveAttribute("aria-live","polite"),e(i.childElementCount).toBe(0),e(i.closest("button")).toBeNull(),e(n.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(i).toHaveTextContent(/^Mars 2026$/);const v=n.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(D(v).getByText("15")).toBeInTheDocument(),e(D(v).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(n.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(D(n.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(D(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await m(()=>{for(const g of n.getAllByRole("gridcell")){const _=D(g).getByText(/^\d+$/);e(_).toBeVisible(),e(_).toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-label")}}),await m(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await r.keyboard(St),await m(()=>{e(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(i).toHaveTextContent("Avril 2026")}),e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await r.keyboard(ge),await m(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(i).toHaveTextContent("Mars 2026")}),await r.click(n.getByRole("button",{name:"Mois suivant"})),await m(()=>e(i).toHaveTextContent(/^Avril 2026$/)),e(n.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await r.click(n.getByRole("button",{name:"Année suivante"})),await m(()=>e(i).toHaveTextContent("Avril 2027")),await r.click(n.getByRole("button",{name:"Année précédente"})),await m(()=>e(i).toHaveTextContent("Avril 2026")),await r.click(n.getByRole("button",{name:"Mois précédent"})),await m(()=>e(i).toHaveTextContent("Mars 2026")),await r.click(n.getByRole("button",{name:"Mars 2026, afficher les mois"})),await m(()=>e(i).toHaveTextContent(/^2026$/)),Le(n.getByRole("grid",{name:"Mois"}),3),await r.click(n.getByRole("button",{name:"Année suivante"})),await m(()=>e(i).toHaveTextContent(/^2027$/)),await r.click(n.getByRole("button",{name:"Année précédente"})),await m(()=>e(i).toHaveTextContent(/^2026$/)),n.getByRole("gridcell",{name:"mars"}).focus(),e(n.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const g of["février","janvier","décembre"])await r.keyboard(ge),await m(()=>e(n.getByRole("gridcell",{name:g})).toHaveFocus());e(i).toHaveTextContent(/^2025$/),await r.click(n.getByRole("button",{name:"2025, afficher les années"})),await m(()=>e(i).toHaveTextContent("2020 – 2030")),Le(n.getByRole("grid",{name:"Années"}),3),await r.click(n.getByRole("button",{name:"Décennie suivante"})),await m(()=>e(i).toHaveTextContent("2030 – 2040")),await r.click(n.getByRole("button",{name:"Décennie précédente"})),await m(()=>e(i).toHaveTextContent("2020 – 2030")),n.getByRole("gridcell",{name:"2025"}).focus();for(let g=2024;g>=2019;g--)await r.keyboard(ge),await m(()=>e(n.getByRole("gridcell",{name:String(g)})).toHaveFocus());e(i).toHaveTextContent("2010 – 2020"),e(s.querySelector('[aria-live="polite"]')).toBe(i),await r.click(n.getByRole("gridcell",{name:"2019"})),await r.click(n.getByRole("gridcell",{name:"mars"})),await m(()=>{const g=n.getByRole("grid",{name:"Calendrier"});Le(g,7),Ct(g,l)})}},Ue={args:{...A.args,disabled:!0}},Xe={args:{...A.args,isError:!0},play:async({canvasElement:c})=>{const s=D(c);e(s.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},Je={args:{...A.args,value:void 0},render:c=>{const{value:s,...n}=c;return o.jsx(M,{...n,defaultValue:new Date(2026,5,15)})}},Ze={tags:["!autodocs"],args:{...A.args,value:null},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(M,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{an(),await r.tab();for(const n of"15062023")await r.keyboard(n);const s=c.querySelector("input");e(Q(s)).toBe("15/06/2023"),await r.keyboard(rt),e(Q(s)).toBe("15/06/2022"),await r.keyboard(vt),e(Q(s)).toBe("15/06/2023"),await r.keyboard(ge),await r.keyboard(vt),e(Q(s)).toBe("15/07/2023"),await r.keyboard(ge),await r.keyboard(vt),e(Q(s)).toBe("16/07/2023"),await r.keyboard(St),await r.keyboard(rt),await r.keyboard(rt),e(Q(s)).toBe("16/05/2023")}},Qe={args:{...A.args,value:null},render:c=>{const[s,n]=y.useState(new Date(2026,5,10));return o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx("button",{onClick:()=>n(new Date(2026,5,22)),children:"Set to 22/06/2026"}),o.jsx("button",{onClick:()=>n(null),children:"Clear"})]}),o.jsx(M,{...c,value:s,onChange:n})]})}},et={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(M,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const n=D(c).getByRole("button",{name:ie});await r.click(n);let l=await L(),i=l.querySelector("[role='dialog']");e(i).toBeInTheDocument();const v=l.querySelectorAll(".day-cell");e(v.length).toBeGreaterThan(0),await r.click(v[10]),await r.click(D(l).getByRole("button",{name:/confirmer/i})),await m(()=>{e(i).not.toBeInTheDocument()}),await r.click(n),l=await L(),i=l.querySelector("[role='dialog']"),e(i).toBeInTheDocument();const g=l.querySelector(".day-cell[data-datepicker-active='true']");e(g).toBeInTheDocument(),e(g).toHaveFocus(),await r.keyboard("{Escape}")}},tt={tags:["!autodocs"],args:{...A.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:c})=>{await r.click(D(c).getByRole("button",{name:ie}));const s=await L(),n=D(s),l=n.getByRole("gridcell",{selected:!0}),i=n.getByRole("button",{name:/^année suivante$/i});e(n.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await m(()=>e(l).toHaveFocus()),await r.tab({shift:!0}),await m(()=>e(i).toHaveFocus()),await r.tab(),await m(()=>e(l).toHaveFocus())}},at={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(M,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const n=D(c).getByRole("button",{name:ie});await r.click(n);let l=await L();await r.tab(),await m(()=>{e(D(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab(),await m(()=>{e(D(l).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await r.tab(),await m(()=>{e(D(l).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const i=D(l);e(i.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const v=l.querySelector('[data-datepicker-tab="month-label"]');e(v).toBeTruthy(),await r.click(v),await m(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(i.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(i.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(i.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(i.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const g=l.querySelector('[data-datepicker-tab="month-label"]');e(g).toBeTruthy(),await r.click(g),await m(()=>{e(l.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(i.getByText("Sélectionner une année")).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(l.querySelector(".month-label-static")).toBeInTheDocument(),e(l.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(l.querySelectorAll(".year-cell").length).toBe(11),await r.keyboard(Ce),await m(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),l=await L(),await m(()=>{const K=l.querySelector('.day-cell[data-datepicker-active="true"]');e(K).toBeInTheDocument(),e(K).toHaveFocus()});const _=l.querySelector('.day-cell[data-datepicker-active="true"]');await r.tab();const x=D(l).getByRole("button",{name:/^annuler$/i});e(x).toHaveFocus(),await r.keyboard(rt),e(x).toHaveFocus(),await r.tab({shift:!0}),e(_).toHaveFocus(),await r.keyboard(St),await m(()=>{const K=l.querySelector('.day-cell[data-datepicker-active="true"]');e(K).toBeInTheDocument(),e(K).toHaveFocus(),e(K).not.toBe(_)}),await r.keyboard(Ce),await m(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),l=await L();const H=l.querySelector('[data-datepicker-tab="month-label"]');e(H).toBeTruthy(),await r.click(H),await m(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const S=l.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(S).toBeTruthy(),await m(()=>{e(S).toHaveFocus()}),await r.tab(),await m(()=>{e(D(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab({shift:!0}),e(S).toHaveFocus();const z=D(l).getByRole("button",{name:/année suivante/i});await r.tab({shift:!0}),e(z).toHaveFocus(),await r.tab(),e(S).toHaveFocus()}},nt={tags:["!autodocs"],args:{...A.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(M,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const s=D(c),n=s.getByRole("button",{name:ie});n.focus();const l=c.querySelector("input");await r.click(s.getByRole("textbox")),await r.keyboard("03012020"),await m(()=>e(Q(l)).toBe("03/01/2020")),await r.click(n);let i=await L(),v=i.querySelector("[role='dialog']");e(v).toBeInTheDocument(),await m(()=>{const x=i.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const g=i.querySelectorAll(".day-cell[disabled]");e(g.length).toBe(2),await r.keyboard(Ce),await m(()=>{e(v).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.tab({shift:!0}),await r.tab({shift:!0}),await r.keyboard(wt),await r.keyboard(ge),await r.keyboard(wt),await r.keyboard(ge),await r.keyboard(wt);for(const x of"20082024")await r.keyboard(x);await r.click(n),i=await L(),v=i.querySelector("[role='dialog']"),e(v).toBeInTheDocument(),await m(()=>{const x=i.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const _=i.querySelectorAll(".day-cell[disabled]");e(_.length).toBe(7),await r.keyboard(Ce),await m(()=>{e(v).not.toBeInTheDocument(),e(n).toHaveFocus()})}},ot={tags:["!autodocs"],args:{...A.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(M,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const s=D(c),n=s.getByRole("button",{name:ie});n.focus();const l=c.querySelector("input");await r.click(s.getByRole("textbox")),await r.keyboard("14062023"),await m(()=>e(Q(l)).toBe("14/06/2023")),await r.click(n);const i=await L(),v=i.querySelector("[role='dialog']");e(v).toBeInTheDocument(),await m(()=>{const _=i.querySelector('.day-cell[data-datepicker-active="true"]');e(_).toBeInTheDocument(),e(_).toHaveFocus()});const g=i.querySelectorAll(".day-cell[disabled]");e(g.length).toBe(2)}};var _t,It,Ht;A.parameters={...A.parameters,docs:{...(_t=A.parameters)==null?void 0:_t.docs,source:{originalSource:`{
  args: {
    id: "default-datepicker",
    label: "Date",
    value: null,
    assistiveAppearance: "description",
    assistiveTextLabel: "Assistive text",
    showAssistiveIcon: true,
    readonly: false,
    hasActions: true,
    required: false,
    showLabelRequirement: false,
    hasTodayButton: false,
    isCompact: false,
    placeholder: undefined
  },
  render: args => {
    const [date, setDate] = useState<Date | null>(null);
    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };
    return <>
        <p>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, {
          dateStyle: "long"
        }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>;
  }
}`,...(Ht=(It=A.parameters)==null?void 0:It.docs)==null?void 0:Ht.source}}};var Nt,qt,Mt;Ge.parameters={...Ge.parameters,docs:{...(Nt=Ge.parameters)==null?void 0:Nt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    hasTodayButton: true,
    todayText: "Date du jour"
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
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
      name: /afficher les mois/i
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
      name: /afficher les années/i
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
    const expectTodayFocused = () => waitFor(() => expect(menu.getByRole("gridcell", {
      current: "date",
      selected: true
    })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expectTodayFocused();
    await userEvent.tab({
      shift: true
    });
    expect(todayButton).toHaveFocus();
    await userEvent.keyboard(" ");
    await expectTodayFocused();
    await userEvent.click(todayButton);
    await expectTodayFocused();
    await userEvent.click(menu.getByRole("button", {
      name: "Confirmer"
    }));
    await waitFor(() => expect(normalizedDateInputValue(canvasElement.querySelector("input"))).toBe(formatDate(new Date())));
  }
}`,...(Mt=(qt=Ge.parameters)==null?void 0:qt.docs)==null?void 0:Mt.source}}};var Yt,jt,Pt;We.parameters={...We.parameters,docs:{...(Yt=We.parameters)==null?void 0:Yt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: () => {
    const today = new Date();
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    return <div>
        <section data-case="default">
          <DatePicker id="today-default" label="Date" />
        </section>
        <section data-case="min">
          <DatePicker id="today-min" label="Date" hasTodayButton minDate={tomorrow} defaultValue={tomorrow} />
        </section>
        <section data-case="max">
          <DatePicker id="today-max" label="Date" hasTodayButton maxDate={yesterday} defaultValue={yesterday} />
        </section>
        <section data-case="disabled">
          <DatePicker id="today-disabled" label="Date" hasTodayButton disabledDates={[today]} defaultValue={yesterday} />
        </section>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    for (const testCase of ["default", "min", "max", "disabled"]) {
      const host = canvasElement.querySelector<HTMLElement>(\`[data-case="\${testCase}"]\`)!;
      await userEvent.click(within(host).getByRole("button", {
        name: calendarTriggerAccessibleName
      }));
      const dropdown = await getDropdown();
      const menu = within(dropdown);
      const todayButton = menu.queryByRole("button", {
        name: "Aujourd'hui"
      });
      await waitFor(() => {
        expect(dropdown.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus();
      });
      if (testCase === "default") {
        expect(todayButton).not.toBeInTheDocument();
      } else {
        expect(todayButton).toBeDisabled();
        const activeCell = dropdown.querySelector<HTMLElement>(".day-cell[data-datepicker-active='true']:not([disabled])");
        await waitFor(() => expect(activeCell).toHaveFocus());
        await userEvent.tab({
          shift: true
        });
        expect(menu.getByRole("button", {
          name: "Année suivante"
        })).toHaveFocus();
        await userEvent.tab();
        expect(activeCell).toHaveFocus();
      }
      await userEvent.keyboard(TESTING_ESCAPE_KEY);
      await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    }
  }
}`,...(Pt=(jt=We.parameters)==null?void 0:jt.docs)==null?void 0:Pt.source}}};var Ot,Lt,Kt;Ve.parameters={...Ve.parameters,docs:{...(Ot=Ve.parameters)==null?void 0:Ot.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  },
  play: async ({
    canvasElement
  }) => {
    const field = within(canvasElement).getByRole("textbox", {
      name: "Date"
    });
    expect(field).toHaveAttribute("placeholder", DATEPICKER_DEFAULT_PLACEHOLDER);
    expect(field.parentElement?.getBoundingClientRect().height).toBe(24);
  }
}`,...(Kt=(Lt=Ve.parameters)==null?void 0:Lt.docs)==null?void 0:Kt.source}}};var Gt,Wt,Vt;$e.parameters={...$e.parameters,docs:{...(Gt=$e.parameters)==null?void 0:Gt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    placeholder: "Choisir une date"
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole("textbox", {
      name: "Date"
    });
    await userEvent.click(field);
    expect(field).toHaveAttribute("placeholder", "Choisir une date");
    await userEvent.keyboard("15");
    expect(field).not.toHaveAttribute("placeholder");
    await userEvent.click(canvas.getByRole("button", {
      name: "Réinitialiser la valeur"
    }));
    expect(field).toHaveValue("");
    expect(field).toHaveAttribute("placeholder", "Choisir une date");
  }
}`,...(Vt=(Wt=$e.parameters)==null?void 0:Wt.docs)==null?void 0:Vt.source}}};var $t,zt,Ut;ze.parameters={...ze.parameters,docs:{...($t=ze.parameters)==null?void 0:$t.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  parameters: {
    a11y: {
      test: "error",
      options: {
        runOnly: {
          type: "rule",
          values: ["aria-required-parent", "aria-required-children"]
        }
      }
    }
  },
  args: {
    ...Default.args,
    value: undefined,
    defaultValue: new Date(2026, 2, 31),
    disabledDates: [new Date(2026, 2, 16)]
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    expectCalendarGridStructure(menu.getByRole("grid", {
      name: "Calendrier"
    }), 7);
    const weekdayNames = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
    await waitFor(() => {
      expectCalendarWeekdayHeaders(menu.getByRole("grid", {
        name: "Calendrier"
      }), weekdayNames);
    });
    const period = menu.getByRole("status");
    expect(period).toHaveAttribute("aria-atomic", "true");
    expect(period).toHaveAttribute("aria-live", "polite");
    expect(period.childElementCount).toBe(0);
    expect(period.closest("button")).toBeNull();
    expect(menu.getByRole("button", {
      name: "Mars 2026, afficher les mois"
    }).closest("[aria-live]")).toBeNull();
    expect(period).toHaveTextContent(/^Mars 2026$/);
    const sundayCell = menu.getByRole("gridcell", {
      name: "dimanche 15 mars 2026"
    });
    expect(within(sundayCell).getByText("15")).toBeInTheDocument();
    expect(within(sundayCell).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden", "true");
    expect(menu.getByRole("gridcell", {
      name: "lundi 16 mars 2026"
    })).toBeDisabled();
    expect(within(menu.getByRole("gridcell", {
      name: "lundi 23 février 2026"
    })).getByText("23")).toBeInTheDocument();
    expect(within(menu.getByRole("gridcell", {
      name: "mercredi 1 avril 2026"
    })).getByText("1")).toBeInTheDocument();
    await waitFor(() => {
      for (const cell of menu.getAllByRole("gridcell")) {
        const dayNumber = within(cell).getByText(/^\\d+$/);
        expect(dayNumber).toBeVisible();
        expect(dayNumber).toHaveAttribute("aria-hidden", "true");
        expect(cell).not.toHaveAttribute("aria-hidden", "true");
        expect(cell).not.toHaveAttribute("aria-label");
      }
    });
    await waitFor(() => {
      expect(menu.getByRole("gridcell", {
        name: "mardi 31 mars 2026",
        selected: true
      })).toHaveFocus();
    });
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await waitFor(() => {
      expect(menu.getByRole("gridcell", {
        name: "mercredi 1 avril 2026"
      })).toHaveFocus();
      expect(period).toHaveTextContent("Avril 2026");
    });
    expect(menu.getByRole("gridcell", {
      name: "mardi 31 mars 2026",
      selected: true
    })).toBeInTheDocument();
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await waitFor(() => {
      expect(menu.getByRole("gridcell", {
        name: "mardi 31 mars 2026"
      })).toHaveFocus();
      expect(period).toHaveTextContent("Mars 2026");
    });
    await userEvent.click(menu.getByRole("button", {
      name: "Mois suivant"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^Avril 2026$/));
    expect(menu.getByRole("button", {
      name: "Avril 2026, afficher les mois"
    }).closest("[aria-live]")).toBeNull();
    await userEvent.click(menu.getByRole("button", {
      name: "Année suivante"
    }));
    await waitFor(() => expect(period).toHaveTextContent("Avril 2027"));
    await userEvent.click(menu.getByRole("button", {
      name: "Année précédente"
    }));
    await waitFor(() => expect(period).toHaveTextContent("Avril 2026"));
    await userEvent.click(menu.getByRole("button", {
      name: "Mois précédent"
    }));
    await waitFor(() => expect(period).toHaveTextContent("Mars 2026"));
    await userEvent.click(menu.getByRole("button", {
      name: "Mars 2026, afficher les mois"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^2026$/));
    expectCalendarGridStructure(menu.getByRole("grid", {
      name: "Mois"
    }), 3);
    await userEvent.click(menu.getByRole("button", {
      name: "Année suivante"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^2027$/));
    await userEvent.click(menu.getByRole("button", {
      name: "Année précédente"
    }));
    await waitFor(() => expect(period).toHaveTextContent(/^2026$/));
    menu.getByRole("gridcell", {
      name: "mars"
    }).focus();
    expect(menu.getByRole("gridcell", {
      name: "mars"
    })).toHaveFocus();
    for (const month of ["février", "janvier", "décembre"]) {
      await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
      await waitFor(() => expect(menu.getByRole("gridcell", {
        name: month
      })).toHaveFocus());
    }
    expect(period).toHaveTextContent(/^2025$/);
    await userEvent.click(menu.getByRole("button", {
      name: "2025, afficher les années"
    }));
    await waitFor(() => expect(period).toHaveTextContent("2020 – 2030"));
    expectCalendarGridStructure(menu.getByRole("grid", {
      name: "Années"
    }), 3);
    await userEvent.click(menu.getByRole("button", {
      name: "Décennie suivante"
    }));
    await waitFor(() => expect(period).toHaveTextContent("2030 – 2040"));
    await userEvent.click(menu.getByRole("button", {
      name: "Décennie précédente"
    }));
    await waitFor(() => expect(period).toHaveTextContent("2020 – 2030"));
    menu.getByRole("gridcell", {
      name: "2025"
    }).focus();
    for (let year = 2024; year >= 2019; year--) {
      await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
      await waitFor(() => expect(menu.getByRole("gridcell", {
        name: String(year)
      })).toHaveFocus());
    }
    expect(period).toHaveTextContent("2010 – 2020");
    expect(dropdown.querySelector('[aria-live="polite"]')).toBe(period);
    await userEvent.click(menu.getByRole("gridcell", {
      name: "2019"
    }));
    await userEvent.click(menu.getByRole("gridcell", {
      name: "mars"
    }));
    await waitFor(() => {
      const grid = menu.getByRole("grid", {
        name: "Calendrier"
      });
      expectCalendarGridStructure(grid, 7);
      expectCalendarWeekdayHeaders(grid, weekdayNames);
    });
  }
}`,...(Ut=(zt=ze.parameters)==null?void 0:zt.docs)==null?void 0:Ut.source}}};var Xt,Jt,Zt;Ue.parameters={...Ue.parameters,docs:{...(Xt=Ue.parameters)==null?void 0:Xt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(Zt=(Jt=Ue.parameters)==null?void 0:Jt.docs)==null?void 0:Zt.source}}};var Qt,ea,ta;Xe.parameters={...Xe.parameters,docs:{...(Qt=Xe.parameters)==null?void 0:Qt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("textbox")).toHaveAttribute("aria-describedby", "default-datepicker-assistive-text");
  }
}`,...(ta=(ea=Xe.parameters)==null?void 0:ea.docs)==null?void 0:ta.source}}};var aa,na,oa;Je.parameters={...Je.parameters,docs:{...(aa=Je.parameters)==null?void 0:aa.docs,source:{originalSource:`{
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
    return <DatePicker {...rest} defaultValue={new Date(2026, 5, 15)} />;
  }
}`,...(oa=(na=Je.parameters)==null?void 0:na.docs)==null?void 0:oa.source}}};var ra,ia,sa;Ze.parameters={...Ze.parameters,docs:{...(ra=Ze.parameters)==null?void 0:ra.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null
  },
  render: args => {
    const [date, setDate] = useState<Date | null>(null);
    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };
    return <>
        <p style={{
        fontFamily: "Arial, sans-serif"
      }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, {
          dateStyle: "long"
        }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    focusElementBeforeComponent();
    await userEvent.tab();
    for (const digit of "15062023") {
      await userEvent.keyboard(digit);
    }
    const input = canvasElement.querySelector("input");
    expect(normalizedDateInputValue(input)).toBe("15/06/2023");
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/06/2022");
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/06/2023");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("15/07/2023");
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(normalizedDateInputValue(input)).toBe("16/07/2023");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(normalizedDateInputValue(input)).toBe("16/05/2023");
  }
}`,...(sa=(ia=Ze.parameters)==null?void 0:ia.docs)==null?void 0:sa.source}}};var la,ca,ua;Qe.parameters={...Qe.parameters,docs:{...(la=Qe.parameters)==null?void 0:la.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: null
  },
  render: args => {
    const [date, setDate] = useState<Date | null>(new Date(2026, 5, 10));
    return <>
        <div style={{
        display: "flex",
        gap: 8
      }}>
          <button onClick={() => setDate(new Date(2026, 5, 22))}>Set to 22/06/2026</button>
          <button onClick={() => setDate(null)}>Clear</button>
        </div>
        <DatePicker {...args} value={date} onChange={setDate} />
      </>;
  }
}`,...(ua=(ca=Qe.parameters)==null?void 0:ca.docs)==null?void 0:ua.source}}};var da,ma,pa;et.parameters={...et.parameters,docs:{...(da=et.parameters)==null?void 0:da.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasActions: true
  },
  render: args => {
    const [date, setDate] = useState<Date | null>(null);
    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };
    return <>
        <p style={{
        fontFamily: "Arial, sans-serif"
      }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, {
          dateStyle: "long"
        }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    await userEvent.click(calendarButton);
    let dropdown = await getDropdown();
    let datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    const dayButtons = dropdown.querySelectorAll(".day-cell");
    expect(dayButtons.length).toBeGreaterThan(0);
    await userEvent.click(dayButtons[10] as HTMLElement);
    await userEvent.click(within(dropdown).getByRole("button", {
      name: /confirmer/i
    }));
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
    });
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    const activeDayButton = dropdown.querySelector(".day-cell[data-datepicker-active='true']");
    expect(activeDayButton).toBeInTheDocument();
    expect(activeDayButton).toHaveFocus();
    await userEvent.keyboard("{Escape}");
  }
}`,...(pa=(ma=et.parameters)==null?void 0:ma.docs)==null?void 0:pa.source}}};var ya,ga,va;tt.parameters={...tt.parameters,docs:{...(ya=tt.parameters)==null?void 0:ya.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: new Date(new Date().getFullYear() + 1, 5, 15),
    minDate: new Date(new Date().getFullYear() + 1, 0, 1),
    hasTodayButton: true
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const dropdown = await getDropdown();
    const menu = within(dropdown);
    const activeCell = menu.getByRole("gridcell", {
      selected: true
    });
    const nextYear = menu.getByRole("button", {
      name: /^année suivante$/i
    });
    expect(menu.getByRole("button", {
      name: "Aujourd'hui"
    })).toBeDisabled();
    await waitFor(() => expect(activeCell).toHaveFocus());
    await userEvent.tab({
      shift: true
    });
    await waitFor(() => expect(nextYear).toHaveFocus());
    await userEvent.tab();
    await waitFor(() => expect(activeCell).toHaveFocus());
  }
}`,...(va=(ga=tt.parameters)==null?void 0:ga.docs)==null?void 0:va.source}}};var wa,ha,Da;at.parameters={...at.parameters,docs:{...(wa=at.parameters)==null?void 0:wa.docs,source:{originalSource:`{
  tags: ["skip-ci", "!autodocs"],
  args: {
    ...Default.args,
    value: null,
    hasActions: true
  },
  render: args => {
    const [date, setDate] = useState<Date | null>(null);
    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };
    return <>
        <p style={{
        fontFamily: "Arial, sans-serif"
      }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, {
          dateStyle: "long"
        }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    await userEvent.click(calendarButton);
    let dropdown = await getDropdown();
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
    const menuDropdown = within(dropdown);
    expect(menuDropdown.getByRole("button", {
      name: /année précédente/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /mois précédent/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /mois suivant/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /année suivante/i
    })).toBeInTheDocument();
    const dayHeaderLabel = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(dayHeaderLabel).toBeTruthy();
    await userEvent.click(dayHeaderLabel!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });
    expect(dropdown.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument();
    expect(menuDropdown.queryAllByRole("button", {
      name: /année précédente/i
    })).toHaveLength(1);
    expect(menuDropdown.queryAllByRole("button", {
      name: /année suivante/i
    })).toHaveLength(1);
    expect(menuDropdown.queryByRole("button", {
      name: /mois précédent/i
    })).not.toBeInTheDocument();
    expect(menuDropdown.queryByRole("button", {
      name: /mois suivant/i
    })).not.toBeInTheDocument();
    const yearHeaderLabel = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(yearHeaderLabel).toBeTruthy();
    await userEvent.click(yearHeaderLabel!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument();
    });
    expect(dropdown.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument();
    expect(menuDropdown.getByText("Sélectionner une année")).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /décennie précédente/i
    })).toBeInTheDocument();
    expect(menuDropdown.getByRole("button", {
      name: /décennie suivante/i
    })).toBeInTheDocument();
    expect(dropdown.querySelector(".month-label-static")).toBeInTheDocument();
    expect(dropdown.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument();
    expect(dropdown.querySelectorAll(".year-cell").length).toBe(11);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const activeDayButton = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
    await userEvent.tab();
    const cancelButton = within(dropdown).getByRole("button", {
      name: /^annuler$/i
    });
    expect(cancelButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_DOWN_KEY);
    expect(cancelButton).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expect(activeDayButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await waitFor(() => {
      const nextActive = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(nextActive).toBeInTheDocument();
      expect(nextActive).toHaveFocus();
      expect(nextActive).not.toBe(activeDayButton);
    });
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(dropdown).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    const monthHeaderButton = dropdown.querySelector('[data-datepicker-tab="month-label"]') as HTMLButtonElement | null;
    expect(monthHeaderButton).toBeTruthy();
    await userEvent.click(monthHeaderButton!);
    await waitFor(() => {
      expect(dropdown.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument();
    });
    const activeMonthCell = dropdown.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])") as HTMLButtonElement | null;
    expect(activeMonthCell).toBeTruthy();
    await waitFor(() => {
      expect(activeMonthCell).toHaveFocus();
    });
    await userEvent.tab();
    await waitFor(() => {
      expect(within(dropdown).getByRole("button", {
        name: /^annuler$/i
      })).toHaveFocus();
    });
    await userEvent.tab({
      shift: true
    });
    expect(activeMonthCell).toHaveFocus();
    const nextYearNav = within(dropdown).getByRole("button", {
      name: /année suivante/i
    });
    await userEvent.tab({
      shift: true
    });
    expect(nextYearNav).toHaveFocus();
    await userEvent.tab();
    expect(activeMonthCell).toHaveFocus();
  }
}`,...(Da=(ha=at.parameters)==null?void 0:ha.docs)==null?void 0:Da.source}}};var ba,fa,Ba;nt.parameters={...nt.parameters,docs:{...(ba=nt.parameters)==null?void 0:ba.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    minDate: new Date(2020, 0, 1),
    maxDate: new Date(2024, 7, 25),
    hasActions: true
  },
  render: args => {
    const [date, setDate] = useState<Date | null>(null);
    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };
    return <>
        <p style={{
        fontFamily: "Arial, sans-serif"
      }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, {
          dateStyle: "long"
        }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    calendarButton.focus();
    const input = canvasElement.querySelector("input");
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.keyboard("03012020");
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe("03/01/2020"));
    await userEvent.click(calendarButton);
    let dropdown = await getDropdown();
    let datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBe(2);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    await userEvent.keyboard(TESTING_ARROW_LEFT_KEY);
    await userEvent.keyboard(TESTING_BACKSPACE_KEY);
    for (const digit of "20082024") {
      await userEvent.keyboard(digit);
    }
    await userEvent.click(calendarButton);
    dropdown = await getDropdown();
    datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCellsEnd = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCellsEnd.length).toBe(7);
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => {
      expect(datePickerDialog).not.toBeInTheDocument();
      expect(calendarButton).toHaveFocus();
    });
  }
}`,...(Ba=(fa=nt.parameters)==null?void 0:fa.docs)==null?void 0:Ba.source}}};var xa,ka,Ta;ot.parameters={...ot.parameters,docs:{...(xa=ot.parameters)==null?void 0:xa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: null,
    disabledDates: [new Date(2023, 5, 15), new Date(2023, 5, 20)],
    hasActions: true
  },
  render: args => {
    const [date, setDate] = useState<Date | null>(null);
    const onChange = (newDate: Date | null) => {
      setDate(newDate);
    };
    return <>
        <p style={{
        fontFamily: "Arial, sans-serif"
      }}>
          Date sélectionnée:{" "}
          {date ? new Intl.DateTimeFormat(navigator.language, {
          dateStyle: "long"
        }).format(date) : "aucune"}
        </p>
        <DatePicker {...args} value={date} onChange={onChange} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const calendarButton = canvas.getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    calendarButton.focus();
    const input = canvasElement.querySelector("input");
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.keyboard("14062023");
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe("14/06/2023"));
    await userEvent.click(calendarButton);
    const dropdown = await getDropdown();
    const datePickerDialog = dropdown.querySelector("[role='dialog']");
    expect(datePickerDialog).toBeInTheDocument();
    await waitFor(() => {
      const active = dropdown.querySelector('.day-cell[data-datepicker-active="true"]') as HTMLButtonElement | null;
      expect(active).toBeInTheDocument();
      expect(active).toHaveFocus();
    });
    const disabledDayCells = dropdown.querySelectorAll(".day-cell[disabled]");
    expect(disabledDayCells.length).toBe(2);
  }
}`,...(Ta=(ka=ot.parameters)==null?void 0:ka.docs)==null?void 0:Ta.source}}};const eo=["Default","TodayButton","TodayButtonConstraints","Compact","Placeholder","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates"];export{ze as AccessibleDateAnnouncements,Ve as Compact,Qe as ControlledPropUpdate,A as Default,Ue as Disabled,ot as DisabledDates,Xe as Error,$e as Placeholder,at as TabNavigation,tt as TabNavigationSkipsDisabled,Ge as TodayButton,We as TodayButtonConstraints,Ze as TypingDate,Je as UncontrolledDefaultValue,et as WithAction,nt as WithMinMax,eo as __namedExportsOrder,Qn as default};
