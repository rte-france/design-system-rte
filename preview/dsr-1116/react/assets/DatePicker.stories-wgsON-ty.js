import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{b as At,c as pe,d as Se,e as ot,f as gt,g as vt}from"./keyboard-test.constants-CzExugF2.js";import{D as T,c as O,d as Ta,a as Ra,e as wt,f as Aa}from"./timepicker.constants-B3QLLQWV.js";import{u as Sa,a as Fa,g as Ca,i as ht,r as _a,b as Ia,c as Ha,d as Na,e as qa,f as Ma,h as Ya,j as ja,k as Pa,l as Dt,m as Oa,n as St,o as bt,p as La,t as Ka,q as ft,s as Ga,v as Wa,w as Va,x as $a,y as Pe,z as za,A as Ua,B as Xa,C as Ja,D as Za,E as Qa,F as oe,G as L,H as Oe,I as Ft,J as Z,K as en}from"./DatePicker.stories.util-CdAxr701.js";import{u as r,w as b,a as d,e}from"./index-4rjIhT2C.js";import{r as y}from"./index-G8LIXM5I.js";import{f as tn}from"./testing.utils-DmLcTX3r.js";import{w as rt}from"./animation-DwV-fHIC.js";import{E as Bt,S as xt,b as Te,c as Ee,a as Re,A as Ae,B as an,D as nn}from"./keyboard.constants-D1KJQ2-m.js";import{g as on}from"./id.utils-DsO5Uws7.js";import{u as rn}from"./useGetOverlayLayerLevel-58-DKw2q.js";import{A as sn}from"./AssistiveText-BxCbDzgx.js";import{D as ln}from"./Dropdown-44E1yjJL.js";import{L as cn}from"./Label-D0i8h8mW.js";import{a as un,B as dn,c as mn,f as de}from"./picker.utils-BnXvNDoL.js";import{c as pn}from"./string.utils-B_KtMSwu.js";import{B as kt}from"./Button-_rXpPC0C.js";import{D as Tt}from"./Divider-BVZUrQ0d.js";import{I as ne}from"./IconButton-DQz4OE3W.js";import{c as me}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-SJxAb3-7.js";import"./Link-jXW408Ax.js";import"./link.constants-kcvANsJQ.js";import"./dom.constants-Bk0jVzGk.js";import"./keyboard.constants-DMoGODOQ.js";import"./useAnimatedMount-_zPBpYOt.js";import"./useScrollEvent-BvD0VCKE.js";import"./Overlay-BaZMvbq0.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./RequiredIndicator-DnK9V5Hr.js";import"./common-button.constants-DjIinK9B.js";import"./Badge-BzTimTr_.js";import"./IconButton.module-CR53g8c2.js";const yn={"rte-date-picker":"_rte-date-picker_1e0u2_1"},gn="_weekday_1uive_106",B={"visually-hidden":"_visually-hidden_1uive_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_1uive_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1uive_32","nav-left":"_nav-left_1uive_46","nav-right":"_nav-right_1uive_47","month-label":"_month-label_1uive_62","today-button-wrapper":"_today-button-wrapper_1uive_92","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1uive_97",weekday:gn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1uive_118","calendar-divider":"_calendar-divider_1uive_124","day-row":"_day-row_1uive_128","day-cell":"_day-cell_1uive_135","day-cell__label":"_day-cell__label_1uive_169","day-cell__surface":"_day-cell__surface_1uive_173","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1uive_288","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1uive_302","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1uive_303","compact-row":"_compact-row_1uive_310","month-cell":"_month-cell_1uive_316","month-cell__label":"_month-cell__label_1uive_351","year-cell":"_year-cell_1uive_413","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1uive_500"},Ea=({isOpen:c,currentValue:s,hasActions:n,updateFullDate:l,updateDisplayedDate:i,onValidate:v,onCancel:g,displayValue:C,minDate:x,maxDate:_,disabledDates:S,onChange:U,hasTodayButton:K,todayText:Fe})=>{const[E,V]=y.useState(T.DAY),Q=y.useRef(null),[Ce,_e]=y.useState(null),[it,Ie]=y.useState(null);Sa(Q,c,E);const{viewDate:R,setViewDate:ee,getNextDateForDayNavigation:st,getNextDateForCompactNavigation:lt}=Fa(s),[M,be]=y.useState(null),[f,I]=y.useState(s??R),[$]=y.useState(s),ye=y.useMemo(()=>Ca(),[]),fe=ht({date:new Date,minDate:x,maxDate:_,disabledDates:S}),P=y.useMemo(()=>({minDate:x,maxDate:_,disabledDates:S}),[x,_,S]),re=t=>{const a=st(t);He(a)},ie=(t,a)=>{const m=lt(t,a);He(m)},He=t=>{const a=Ka({anchorDay:it,viewDate:t,constraints:P});a!==null&&(be(a),I(a),i(a))},ge=y.useCallback(()=>{const t=_a({textValue:C.split(" ").join(""),constraints:P,pendingDate:M,selectedDate:s});ee(t.viewDate),Ie(t.monthNavigationAnchorDay)},[C,M,s,P,ee]),X=y.useMemo(()=>{const t=R??s??new Date,a=E;return E===T.DAY?pn(Ia(t)):a===T.MONTH?Ha(t):Na(t)},[E,R,s]),se=y.useMemo(()=>qa({viewDate:R,selectedDate:M??s,minDate:x,maxDate:_,disabledDates:S}),[M,s,R,x,_,S]),le=y.useMemo(()=>Ma({viewDate:R,selectedDate:M??s,minDate:x,maxDate:_,disabledDates:S}),[M,s,R,x,_,S]),ce=y.useMemo(()=>Ya({viewDate:R,selectedDate:M??s,minDate:x,maxDate:_,disabledDates:S}),[M,s,R,x,_,S]),J=()=>{E===T.DAY?(V(T.MONTH),he()):E===T.MONTH?(V(T.YEAR),xe()):(V(T.DAY),W())},te=t=>{const a=La({date:t,constraints:P});if(a!==null)if(n)i(a),be(a),ee(a),I(a),Ie(a.getDate());else{l(a),_e(a),U==null||U(a),v==null||v();return}},G=t=>{const a=new Date(R.getFullYear(),t,1);ee(a),I(a),V(T.DAY),W()},ve=t=>{const a=new Date(t,R.getMonth(),1);ee(a),I(a),V(T.MONTH),he()},ue=t=>{const a=M??s;return a!==null&&bt(t,a)},Ne=()=>{const t=new Date;je(t)||(te(t),V(T.DAY),n&&W())},qe=t=>{if(t.key==="Escape"){g==null||g();return}const a=E;a===T.DAY?ct(t):a===T.MONTH?Be(t):w(t)},ct=t=>{if(!H(t.target))return;if(t.stopPropagation(),[Bt,xt].includes(t.key)){t.preventDefault();const m=f,h=se.find(k=>bt(k.date,m));h&&!h.isDisabled&&te(m);return}[Te,Ee,Re,Ae].includes(t.key)&&(t.preventDefault(),Me(t.key))},Be=t=>{if(!ae(t.target))return;if(t.stopPropagation(),[Bt,xt].includes(t.key)){t.preventDefault();const m=f.getMonth(),h=le.find(k=>k.monthIndex===m);h&&!h.isDisabled&&G(m);return}[Te,Ee,Re,Ae].includes(t.key)&&(t.preventDefault(),Ye(t.key))},w=t=>{if(!we(t.target))return;if(t.stopPropagation(),[Bt,xt].includes(t.key)){t.preventDefault();const m=f.getFullYear(),h=ce.find(k=>k.year===m);h&&!h.isDisabled&&ve(m);return}[Te,Ee,Re,Ae].includes(t.key)&&(t.preventDefault(),ut(t.key))},H=t=>t instanceof HTMLElement?t.matches("button.day-cell")&&t.closest(".rte-datepicker-day-grid")!==null:!1,ae=t=>t instanceof HTMLElement?t.matches("button.month-cell")&&t.closest(".rte-datepicker-month-grid")!==null:!1,we=t=>t instanceof HTMLElement?t.matches("button.year-cell")&&t.closest(".rte-datepicker-year-grid")!==null:!1,Me=t=>{const a=se,m=St(a,f);if(m<0)return;const h=ft(t,"day"),k=Math.abs(h)===7?7:1,z=h>0?1:-1;let Y=m+h;for(;Y>=0&&Y<a.length&&a[Y].isDisabled;)Y+=z*k;if(Y<0||Y>=a.length){const u=Ga(Wa(f,h));if(je(u))return;De(u),W();return}const j=a[Y].date;Va(j,R)?I(j):De(j),W()},Ye=t=>{const a=le,m=f.getMonth(),h=a.findIndex(F=>F.monthIndex===m);if(h<0)return;const k=ft(t,"monthYear"),z=$a(f,k);if(z.getFullYear()!==R.getFullYear()){De(z),he();return}const Y=3,j=a.length;let u=Pe({currentIndex:h,key:t,columnCount:Y,cellCount:j}),p=0;for(;u!==null&&a[u].isDisabled&&p<j;)u=Pe({currentIndex:u,key:t,columnCount:Y,cellCount:j}),p+=1;if(u===null||a[u].isDisabled)return;const D=a[u].monthIndex;I(new Date(R.getFullYear(),D,1)),he()},ut=t=>{const a=ce,m=f.getFullYear(),h=a.findIndex(N=>N.year===m);if(h<0)return;const k=ft(t,"monthYear"),z=m+k;if(!a.map(N=>N.year).includes(z)){De(new Date(z,0,1)),xe();return}const j=3,u=a.length;let p=Pe({currentIndex:h,key:t,columnCount:j,cellCount:u}),D=0;for(;p!==null&&a[p].isDisabled&&D<u;)p=Pe({currentIndex:p,key:t,columnCount:j,cellCount:u}),D+=1;if(p===null||a[p].isDisabled)return;const F=a[p].year;I(new Date(F,0,1)),xe()},je=t=>ht({date:t,...P}),W=()=>{rt(()=>{const t=Q.current,a=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},he=()=>{rt(()=>{const t=Q.current,a=t==null?void 0:t.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},xe=()=>{rt(()=>{const t=Q.current,a=t==null?void 0:t.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},dt=()=>{v==null||v();const t=M??s;_e(t),be(null),l(t)},mt=(t,a)=>bt(t,a)?0:-1,pt=t=>t===f.getMonth()?0:-1,yt=t=>t===f.getFullYear()?0:-1,De=t=>{const a=P;let m=null;E===T.DAY?m=za({focusTargetDay:t,constraints:a}):E===T.MONTH?m=Ua({focusTargetMonthStart:t,constraints:a}):m=Xa({focusTargetYear:t.getFullYear(),constraints:a}),m!==null&&(ee(m.viewDate),I(m.menuInitialActiveDate))};return y.useEffect(()=>{if(c)ge(),W();else{if(Ce)return;if($===null)l(null);else if(!ht({date:$,...P}))i($);else{const t=ja($,P);t&&l(t)}}},[c,ge,s,i,$,Ce,x,_,S,l,P]),y.useEffect(()=>{(()=>{if(E===T.DAY){const a=se;if(St(a,f)>=0)return;const h=a.find(k=>!k.isDisabled);h&&I(h.date)}else if(E===T.MONTH){const a=le,m=f.getMonth();if(a.some(k=>k.monthIndex===m&&!k.isDisabled&&R.getFullYear()===f.getFullYear()))return;const h=a.find(k=>!k.isDisabled);h&&I(new Date(R.getFullYear(),h.monthIndex,1))}else{const a=ce,m=f.getFullYear();if(a.some(k=>k.year===m&&!k.isDisabled))return;const h=a.find(k=>!k.isDisabled);h&&I(new Date(h.year,0,1))}})()},[R,f,E,se,le,ce]),o.jsx(o.Fragment,{children:o.jsxs("div",{ref:Q,className:B["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:qe,children:[o.jsxs("div",{className:B["rte-datepicker-dropdown-header"],children:[o.jsx("div",{className:B["nav-left"],children:E===T.DAY?o.jsxs(o.Fragment,{children:[o.jsx(ne,{name:"arrow-double-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":O.navPrevYear,onClick:()=>re("prevYear")}),o.jsx(ne,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Mois précédent","data-datepicker-tab":O.navPrevMonth,onClick:()=>re("prevMonth")})]}):E===T.MONTH?o.jsx(ne,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":O.navPrevCompact,onClick:()=>ie("previous","month")}):o.jsx(ne,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":O.navPrevCompact,onClick:()=>ie("previous","year")})}),E===T.YEAR?o.jsx("span",{className:me(B["month-label"],"month-label-static"),children:X}):o.jsx("button",{className:B["month-label"],onClick:J,"aria-label":`${X}, afficher les ${E===T.DAY?"mois":"années"}`,"data-datepicker-tab":O.monthLabel,children:X}),o.jsx("span",{className:B["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:X}),o.jsx("div",{className:B["nav-right"],children:E===T.DAY?o.jsxs(o.Fragment,{children:[o.jsx(ne,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Mois suivant","data-datepicker-tab":O.navNextMonth,onClick:()=>re("nextMonth")}),o.jsx(ne,{name:"arrow-double-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":O.navNextYear,onClick:()=>re("nextYear")})]}):E===T.MONTH?o.jsx(ne,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":O.navNextCompact,onClick:()=>ie("next","month")}):o.jsx(ne,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":O.navNextCompact,onClick:()=>ie("next","year")})})]}),K&&o.jsx("div",{className:B["today-button-wrapper"],children:o.jsx(kt,{appearance:"brand",hierarchy:"transparent",onClick:Ne,"data-datepicker-tab":O.today,disabled:fe,label:Fe,size:"s"})}),E===T.DAY?o.jsxs("div",{className:me(B["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[o.jsx("div",{className:B["rte-datepicker-weekdays"],role:"row",children:Pa().map((t,a)=>o.jsx("div",{className:B.weekday,role:"columnheader","aria-label":ye[a],children:t},a))}),o.jsx("div",{className:B["calendar-divider"],"aria-hidden":"true",children:o.jsx(Tt,{appearance:"brand"})}),Dt(se,7).map((t,a)=>o.jsx("div",{className:B["day-row"],role:"row","aria-label":`${a}`,children:t.map(m=>o.jsxs("button",{type:"button",className:me(B["day-cell"],"day-cell"),role:"gridcell","aria-selected":ue(m.date),onClick:()=>te(m.date),"aria-current":m.isCurrent?"date":void 0,tabIndex:mt(m.date,f),disabled:m.isDisabled,"data-cell-type":m.cellType,"data-datepicker-active":(f==null?void 0:f.toDateString())===m.date.toDateString()||void 0,children:[o.jsx("span",{className:B["day-cell__surface"],"aria-hidden":"true"}),o.jsx("span",{id:`day-label-${m.date.toISOString()}`,className:B["visually-hidden"],children:Oa(m.date)}),o.jsx("span",{className:B["day-cell__label"],"aria-hidden":"true",children:m.label})]},m.date.toISOString()))},t[0].date.toISOString()+a))]}):E===T.MONTH?o.jsxs(o.Fragment,{children:[o.jsx(Tt,{appearance:"brand"}),o.jsx("p",{className:B["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),o.jsx("div",{className:me(B["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:Dt(le,3).map(t=>o.jsx("div",{className:B["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:me(B["month-cell"],"month-cell"),role:"gridcell","aria-selected":a.isSelected,tabIndex:pt(a.monthIndex),"data-cell-month-index":a.monthIndex,"data-active-date-month":R.getMonth(),"data-active-date-year":f.getFullYear(),"data-active-view-year":R.getFullYear(),"data-datepicker-active":a.monthIndex===f.getMonth()&&R.getFullYear()===f.getFullYear()?!0:void 0,"data-current":a.isCurrent,disabled:a.isDisabled,"data-selected":a.isSelected,onClick:()=>G(a.monthIndex),children:o.jsx("span",{className:B["month-cell__label"],children:a.label})},a.monthIndex))},t[0].monthIndex))})]}):o.jsxs(o.Fragment,{children:[o.jsx(Tt,{appearance:"brand"}),o.jsx("p",{className:B["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),o.jsx("div",{className:me(B["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:Dt(ce,3).map(t=>o.jsx("div",{className:B["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:me(B["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(f==null?void 0:f.getFullYear())===a.year||null,"data-current":a.isCurrent,tabIndex:yt(a.year),"data-selected":a.isSelected,"aria-selected":a.isSelected,disabled:a.isDisabled,onClick:()=>ve(a.year),children:a.label},a.year))},t[0].year))})]}),n&&o.jsxs("div",{className:B["rte-datepicker-dropdown-actions"],children:[o.jsx(kt,{label:"Annuler",size:"s",variant:"transparent",onClick:g,"data-datepicker-tab":O.cancel}),o.jsx(kt,{label:"Confirmer",size:"s",variant:"transparent",onClick:dt,"data-datepicker-tab":O.confirm})]})]})})};Ea.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""}}};const vn=/^\d*$/,Et=c=>c.dayDigits===""&&c.monthDigits===""&&c.yearDigits==="",[ke,Le,Rt]=Ra,q=y.forwardRef(({id:c,label:s,required:n=!1,showLabelRequirement:l=!1,disabled:i=!1,value:v,defaultValue:g,readonly:C=!1,onChange:x,hasActions:_=!0,onCancel:S,onValidate:U,minDate:K,maxDate:Fe,disabledDates:E,isError:V,assistiveTextLabel:Q,errorMessage:Ce,assistiveAppearance:_e="description",showAssistiveIcon:it=!1,assistiveTextLink:Ie,width:R="248px",hasTodayButton:ee=!1,todayText:st="Aujourd'hui",isCompact:lt=!1,placeholder:M=Ta},be)=>{var j;const[f,I]=y.useState(!1),[$,ye]=y.useState(!1),fe=c??`datepicker-${on()}`,P=V&&Ce||Q,re=P&&!$,ie=`${fe}-assistive-text`,He=v!==void 0,ge=y.useRef(v??g??null),X=He?v??null:ge.current,{increaseActiveSegmentValue:se,decreaseActiveSegmentValue:le,resetActiveSegmentValue:ce,updateDateSegment:J,updateFullDate:te,internalValue:G,displayValue:ve,dateState:ue,updateDisplayedDate:Ne}=Ja(i?null:X,{minDate:K,maxDate:Fe,disabledDates:E}),{moveToNextSegment:qe,moveToPreviousSegment:ct,setActiveDateSegment:Be,activeDateSegment:w}=Za(),H=y.useRef(x),ae=y.useRef(X??null);y.useEffect(()=>{H.current=x},[x]),y.useEffect(()=>{i||(ae.current=X??null)},[X,i]),y.useEffect(()=>{var u,p,D;if(i){ge.current=null,I(!1),ye(!1),te(null),(ae.current!==null||!Et(ue))&&(ae.current=null,(u=H.current)==null||u.call(H,null));return}if(G===null&&!Et(ue)){(p=H.current)==null||p.call(H,G);return}un(ae.current,G)||(ae.current=G,(D=H.current)==null||D.call(H,G))},[G,ue,i,te]);const we=y.useRef(null),Me=y.useRef(null),Ye=y.useRef(null),ut=rn(we.current),je=()=>{he(),a(w)},W=(u=!1)=>{var p;I(u),ye(!1),u&&((p=Ye.current)==null||p.focus({preventScroll:!0}))},he=()=>{i||I(!0)},xe=()=>{i||ye(!0)},dt=u=>{const p=u.key;if(u.stopPropagation(),a(w),[Re,Ae,Te,Ee,an,nn].includes(p))u.preventDefault(),mt(p);else if(vn.test(p))u.preventDefault(),pt(p);else return},mt=u=>{u===Ee?qe():u===Te?ct():u===Re?se(w):u===Ae?le(w):ce(w)},pt=u=>{const D=ue[`${w===ke?"day":w===Le?"month":"year"}Digits`];w===Rt&&D.length>=4?yt(D,u):De(D,u)},yt=(u,p)=>{const D=Array.from(u).findIndex(F=>F!=="0");if(D===0){const F=de(Number(p),w);J(w,F)}else{const F=u.slice(D)+p,N=de(Math.min(Number(F),wt[w]),w);J(w,N)}},De=(u,p)=>{if(u.length>=2)if(u[0]==="0"){const D=Number(u[1]+p),F=de(Math.min(D,wt[w]),w);J(w,F),qe()}else{const D=de(Number(p),w);J(w,D)}else{const D=`${u}${p}`,F=Aa[w];if(u.length===0&&Number(p)>F){const N=de(Number(p),w);J(w,N)}else if(D.length===2){const N=de(Math.min(Number(D),wt[w]),w);J(w,N)}else{const N=de(Number(p),w);J(w,N)}}},t=()=>{var F;$&&ye(!1);const u=((F=we.current)==null?void 0:F.selectionStart)??0,p=mn(),D=1;u<=p[ke][D]+1?a(ke):u<=p[Le][D]+1?a(Le):a(Rt)},a=y.useCallback(u=>{Be(u);const p=3,D=u===ke?0:u===Le?2+p:0+2*(2+p),F=u===Rt?D+4:D+2;rt(()=>{var N;(N=we.current)==null||N.setSelectionRange(D,F)})},[Be]),m=()=>{S==null||S(),W(!0)},h=()=>{U==null||U(),W(!0)},k=u=>{var p;u.stopPropagation(),ge.current=null,ae.current=null,te(null),Ne(null),Be(ke),(p=H.current)==null||p.call(H,null),W(!0)};y.useEffect(()=>{a(w)},[w,a]);const z=Et(ue)&&!/\d/.test(ve),Y=!!M&&!i&&!C&&z;return o.jsxs("div",{className:yn["rte-date-picker"],style:{minWidth:"248px",width:R},ref:be,children:[o.jsx(cn,{htmlFor:fe,label:s,required:n,showLabelRequirement:l}),o.jsx(ln,{style:{width:(j=Me.current)==null?void 0:j.offsetWidth},isList:!1,isOpen:$&&!i,onClose:W,offset:8,overlayLevel:ut,trigger:o.jsx(dn,{id:fe,ariaDescribedBy:re?ie:void 0,icon:"calendar-month",onFocus:je,isFocused:f,pickerInputRef:we,onOpenPicker:xe,value:z||i?"":ve,placeholder:Y?M:void 0,onKeyDown:dt,onMouseUp:t,onChange:()=>{},fixedWidth:!1,pickerRef:Me,openButtonRef:Ye,openButtonAriaLabel:Qa(G),isError:V,disabled:i,readOnly:C,required:n,isCompact:lt,onClickReset:k}),position:"bottom",children:!i&&o.jsx(Ea,{isOpen:$,currentValue:G,hasActions:_,onValidate:h,onCancel:m,updateDisplayedDate:Ne,updateFullDate:te,displayValue:ve,minDate:K,maxDate:Fe,disabledDates:E,hasTodayButton:ee,todayText:st})},i?"disabled":"enabled"),re&&o.jsx(sn,{id:ie,label:P,appearance:V?"error":_e,showIcon:it,href:Ie})]})});q.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1}},composes:["Omit"]};const Qn={title:"Composants/DatePicker/DatePicker",component:q,tags:["autodocs"]},A={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1,isCompact:!1,placeholder:void 0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(q,{...c,value:s,onChange:l})]})}},Ke={args:{...A.args,hasTodayButton:!0,todayText:"Date du jour"},render:A.render,play:async({canvasElement:c})=>{await r.click(b(c).getByRole("button",{name:oe}));const s=await L(),n=b(s),l=n.getByRole("button",{name:"Date du jour"});e(l).toBeEnabled(),await r.click(n.getByRole("button",{name:"Mois précédent"})),await r.click(n.getByRole("button",{name:/afficher les mois/i})),await d(()=>e(s.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.click(n.getByRole("button",{name:/afficher les années/i})),await d(()=>e(s.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await r.tab(),e(l).toHaveFocus();const i=()=>d(()=>e(n.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await r.keyboard("{Enter}"),await i(),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.keyboard(" "),await i(),await r.click(l),await i(),await r.click(n.getByRole("button",{name:"Confirmer"})),await d(()=>e(Z(c.querySelector("input"))).toBe(en(new Date)))}},Ge={tags:["!autodocs"],args:{...A.args},render:()=>{const c=new Date,s=new Date(c.getFullYear(),c.getMonth(),c.getDate()+1),n=new Date(c.getFullYear(),c.getMonth(),c.getDate()-1);return o.jsxs("div",{children:[o.jsx("section",{"data-case":"default",children:o.jsx(q,{id:"today-default",label:"Date"})}),o.jsx("section",{"data-case":"min",children:o.jsx(q,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:s,defaultValue:s})}),o.jsx("section",{"data-case":"max",children:o.jsx(q,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:n,defaultValue:n})}),o.jsx("section",{"data-case":"disabled",children:o.jsx(q,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[c],defaultValue:n})})]})},play:async({canvasElement:c})=>{for(const s of["default","min","max","disabled"]){const n=c.querySelector(`[data-case="${s}"]`);await r.click(b(n).getByRole("button",{name:oe}));const l=await L(),i=b(l),v=i.queryByRole("button",{name:"Aujourd'hui"});if(await d(()=>{e(l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),s==="default")e(v).not.toBeInTheDocument();else{e(v).toBeDisabled();const g=l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await d(()=>e(g).toHaveFocus()),await r.tab({shift:!0}),e(i.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.tab(),e(g).toHaveFocus()}await r.keyboard(Se),await d(()=>e(l).not.toBeInTheDocument())}}},We={args:{...A.args,isCompact:!0},play:async({canvasElement:c})=>{var n;const s=b(c).getByRole("textbox",{name:"Date"});e(s).toHaveAttribute("placeholder",Ta),e((n=s.parentElement)==null?void 0:n.getBoundingClientRect().height).toBe(24)}},Ve={args:{...A.args,placeholder:"Choisir une date"},render:A.render,play:async({canvasElement:c})=>{const s=b(c),n=s.getByRole("textbox",{name:"Date"});await r.click(n),e(n).toHaveAttribute("placeholder","Choisir une date"),await r.keyboard("15"),e(n).not.toHaveAttribute("placeholder"),await r.click(s.getByRole("button",{name:"Réinitialiser la valeur"})),e(n).toHaveValue(""),e(n).toHaveAttribute("placeholder","Choisir une date")}},$e={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...A.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:c})=>{await r.click(b(c).getByRole("button",{name:oe}));const s=await L(),n=b(s);Oe(n.getByRole("grid",{name:"Calendrier"}),7);const l=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await d(()=>{Ft(n.getByRole("grid",{name:"Calendrier"}),l)});const i=n.getByRole("status");e(i).toHaveAttribute("aria-atomic","true"),e(i).toHaveAttribute("aria-live","polite"),e(i.childElementCount).toBe(0),e(i.closest("button")).toBeNull(),e(n.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(i).toHaveTextContent(/^Mars 2026$/);const v=n.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(b(v).getByText("15")).toBeInTheDocument(),e(b(v).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(n.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(b(n.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(b(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await d(()=>{for(const g of n.getAllByRole("gridcell")){const C=b(g).getByText(/^\d+$/);e(C).toBeVisible(),e(C).toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-label")}}),await d(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await r.keyboard(At),await d(()=>{e(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(i).toHaveTextContent("Avril 2026")}),e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await r.keyboard(pe),await d(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(i).toHaveTextContent("Mars 2026")}),await r.click(n.getByRole("button",{name:"Mois suivant"})),await d(()=>e(i).toHaveTextContent(/^Avril 2026$/)),e(n.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await r.click(n.getByRole("button",{name:"Année suivante"})),await d(()=>e(i).toHaveTextContent("Avril 2027")),await r.click(n.getByRole("button",{name:"Année précédente"})),await d(()=>e(i).toHaveTextContent("Avril 2026")),await r.click(n.getByRole("button",{name:"Mois précédent"})),await d(()=>e(i).toHaveTextContent("Mars 2026")),await r.click(n.getByRole("button",{name:"Mars 2026, afficher les mois"})),await d(()=>e(i).toHaveTextContent(/^2026$/)),Oe(n.getByRole("grid",{name:"Mois"}),3),await r.click(n.getByRole("button",{name:"Année suivante"})),await d(()=>e(i).toHaveTextContent(/^2027$/)),await r.click(n.getByRole("button",{name:"Année précédente"})),await d(()=>e(i).toHaveTextContent(/^2026$/)),n.getByRole("gridcell",{name:"mars"}).focus(),e(n.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const g of["février","janvier","décembre"])await r.keyboard(pe),await d(()=>e(n.getByRole("gridcell",{name:g})).toHaveFocus());e(i).toHaveTextContent(/^2025$/),await r.click(n.getByRole("button",{name:"2025, afficher les années"})),await d(()=>e(i).toHaveTextContent("2020 – 2030")),Oe(n.getByRole("grid",{name:"Années"}),3),await r.click(n.getByRole("button",{name:"Décennie suivante"})),await d(()=>e(i).toHaveTextContent("2030 – 2040")),await r.click(n.getByRole("button",{name:"Décennie précédente"})),await d(()=>e(i).toHaveTextContent("2020 – 2030")),n.getByRole("gridcell",{name:"2025"}).focus();for(let g=2024;g>=2019;g--)await r.keyboard(pe),await d(()=>e(n.getByRole("gridcell",{name:String(g)})).toHaveFocus());e(i).toHaveTextContent("2010 – 2020"),e(s.querySelector('[aria-live="polite"]')).toBe(i),await r.click(n.getByRole("gridcell",{name:"2019"})),await r.click(n.getByRole("gridcell",{name:"mars"})),await d(()=>{const g=n.getByRole("grid",{name:"Calendrier"});Oe(g,7),Ft(g,l)})}},ze={args:{...A.args,disabled:!0}},Ue={args:{...A.args,isError:!0},play:async({canvasElement:c})=>{const s=b(c);e(s.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},Xe={args:{...A.args,value:void 0},render:c=>{const{value:s,...n}=c;return o.jsx(q,{...n,defaultValue:new Date(2026,5,15)})}},Je={tags:["!autodocs"],args:{...A.args,value:null},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(q,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{tn(),await r.tab();for(const n of"15062023")await r.keyboard(n);const s=c.querySelector("input");e(Z(s)).toBe("15/06/2023"),await r.keyboard(ot),e(Z(s)).toBe("15/06/2022"),await r.keyboard(gt),e(Z(s)).toBe("15/06/2023"),await r.keyboard(pe),await r.keyboard(gt),e(Z(s)).toBe("15/07/2023"),await r.keyboard(pe),await r.keyboard(gt),e(Z(s)).toBe("16/07/2023"),await r.keyboard(At),await r.keyboard(ot),await r.keyboard(ot),e(Z(s)).toBe("16/05/2023")}},Ze={args:{...A.args,value:null},render:c=>{const[s,n]=y.useState(new Date(2026,5,10));return o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx("button",{onClick:()=>n(new Date(2026,5,22)),children:"Set to 22/06/2026"}),o.jsx("button",{onClick:()=>n(null),children:"Clear"})]}),o.jsx(q,{...c,value:s,onChange:n})]})}},Qe={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(q,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const n=b(c).getByRole("button",{name:oe});await r.click(n);let l=await L(),i=l.querySelector("[role='dialog']");e(i).toBeInTheDocument();const v=l.querySelectorAll(".day-cell");e(v.length).toBeGreaterThan(0),await r.click(v[10]),await r.click(b(l).getByRole("button",{name:/confirmer/i})),await d(()=>{e(i).not.toBeInTheDocument()}),await r.click(n),l=await L(),i=l.querySelector("[role='dialog']"),e(i).toBeInTheDocument();const g=l.querySelector(".day-cell[data-datepicker-active='true']");e(g).toBeInTheDocument(),e(g).toHaveFocus(),await r.keyboard("{Escape}")}},et={tags:["!autodocs"],args:{...A.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:c})=>{await r.click(b(c).getByRole("button",{name:oe}));const s=await L(),n=b(s),l=n.getByRole("gridcell",{selected:!0}),i=n.getByRole("button",{name:/^année suivante$/i});e(n.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await d(()=>e(l).toHaveFocus()),await r.tab({shift:!0}),await d(()=>e(i).toHaveFocus()),await r.tab(),await d(()=>e(l).toHaveFocus())}},tt={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(q,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const n=b(c).getByRole("button",{name:oe});await r.click(n);let l=await L();await r.tab(),await d(()=>{e(b(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab(),await d(()=>{e(b(l).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await r.tab(),await d(()=>{e(b(l).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const i=b(l);e(i.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const v=l.querySelector('[data-datepicker-tab="month-label"]');e(v).toBeTruthy(),await r.click(v),await d(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(i.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(i.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(i.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(i.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const g=l.querySelector('[data-datepicker-tab="month-label"]');e(g).toBeTruthy(),await r.click(g),await d(()=>{e(l.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(i.getByText("Sélectionner une année")).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(l.querySelector(".month-label-static")).toBeInTheDocument(),e(l.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(l.querySelectorAll(".year-cell").length).toBe(11),await r.keyboard(Se),await d(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),l=await L(),await d(()=>{const K=l.querySelector('.day-cell[data-datepicker-active="true"]');e(K).toBeInTheDocument(),e(K).toHaveFocus()});const C=l.querySelector('.day-cell[data-datepicker-active="true"]');await r.tab();const x=b(l).getByRole("button",{name:/^annuler$/i});e(x).toHaveFocus(),await r.keyboard(ot),e(x).toHaveFocus(),await r.tab({shift:!0}),e(C).toHaveFocus(),await r.keyboard(At),await d(()=>{const K=l.querySelector('.day-cell[data-datepicker-active="true"]');e(K).toBeInTheDocument(),e(K).toHaveFocus(),e(K).not.toBe(C)}),await r.keyboard(Se),await d(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),l=await L();const _=l.querySelector('[data-datepicker-tab="month-label"]');e(_).toBeTruthy(),await r.click(_),await d(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const S=l.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(S).toBeTruthy(),await d(()=>{e(S).toHaveFocus()}),await r.tab(),await d(()=>{e(b(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab({shift:!0}),e(S).toHaveFocus();const U=b(l).getByRole("button",{name:/année suivante/i});await r.tab({shift:!0}),e(U).toHaveFocus(),await r.tab(),e(S).toHaveFocus()}},at={tags:["!autodocs"],args:{...A.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(q,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const s=b(c),n=s.getByRole("button",{name:oe});n.focus();const l=c.querySelector("input");await r.click(s.getByRole("textbox")),await r.keyboard("03012020"),await d(()=>e(Z(l)).toBe("03/01/2020")),await r.click(n);let i=await L(),v=i.querySelector("[role='dialog']");e(v).toBeInTheDocument(),await d(()=>{const x=i.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const g=i.querySelectorAll(".day-cell[disabled]");e(g.length).toBe(2),await r.keyboard(Se),await d(()=>{e(v).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.tab({shift:!0}),await r.tab({shift:!0}),await r.keyboard(vt),await r.keyboard(pe),await r.keyboard(vt),await r.keyboard(pe),await r.keyboard(vt);for(const x of"20082024")await r.keyboard(x);await r.click(n),i=await L(),v=i.querySelector("[role='dialog']"),e(v).toBeInTheDocument(),await d(()=>{const x=i.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const C=i.querySelectorAll(".day-cell[disabled]");e(C.length).toBe(7),await r.keyboard(Se),await d(()=>{e(v).not.toBeInTheDocument(),e(n).toHaveFocus()})}},nt={tags:["!autodocs"],args:{...A.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(q,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const s=b(c),n=s.getByRole("button",{name:oe});n.focus();const l=c.querySelector("input");await r.click(s.getByRole("textbox")),await r.keyboard("14062023"),await d(()=>e(Z(l)).toBe("14/06/2023")),await r.click(n);const i=await L(),v=i.querySelector("[role='dialog']");e(v).toBeInTheDocument(),await d(()=>{const C=i.querySelector('.day-cell[data-datepicker-active="true"]');e(C).toBeInTheDocument(),e(C).toHaveFocus()});const g=i.querySelectorAll(".day-cell[disabled]");e(g.length).toBe(2)}};var Ct,_t,It;A.parameters={...A.parameters,docs:{...(Ct=A.parameters)==null?void 0:Ct.docs,source:{originalSource:`{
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
}`,...(It=(_t=A.parameters)==null?void 0:_t.docs)==null?void 0:It.source}}};var Ht,Nt,qt;Ke.parameters={...Ke.parameters,docs:{...(Ht=Ke.parameters)==null?void 0:Ht.docs,source:{originalSource:`{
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
}`,...(qt=(Nt=Ke.parameters)==null?void 0:Nt.docs)==null?void 0:qt.source}}};var Mt,Yt,jt;Ge.parameters={...Ge.parameters,docs:{...(Mt=Ge.parameters)==null?void 0:Mt.docs,source:{originalSource:`{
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
}`,...(jt=(Yt=Ge.parameters)==null?void 0:Yt.docs)==null?void 0:jt.source}}};var Pt,Ot,Lt;We.parameters={...We.parameters,docs:{...(Pt=We.parameters)==null?void 0:Pt.docs,source:{originalSource:`{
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
}`,...(Lt=(Ot=We.parameters)==null?void 0:Ot.docs)==null?void 0:Lt.source}}};var Kt,Gt,Wt;Ve.parameters={...Ve.parameters,docs:{...(Kt=Ve.parameters)==null?void 0:Kt.docs,source:{originalSource:`{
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
}`,...(Wt=(Gt=Ve.parameters)==null?void 0:Gt.docs)==null?void 0:Wt.source}}};var Vt,$t,zt;$e.parameters={...$e.parameters,docs:{...(Vt=$e.parameters)==null?void 0:Vt.docs,source:{originalSource:`{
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
}`,...(zt=($t=$e.parameters)==null?void 0:$t.docs)==null?void 0:zt.source}}};var Ut,Xt,Jt;ze.parameters={...ze.parameters,docs:{...(Ut=ze.parameters)==null?void 0:Ut.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(Jt=(Xt=ze.parameters)==null?void 0:Xt.docs)==null?void 0:Jt.source}}};var Zt,Qt,ea;Ue.parameters={...Ue.parameters,docs:{...(Zt=Ue.parameters)==null?void 0:Zt.docs,source:{originalSource:`{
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
}`,...(ea=(Qt=Ue.parameters)==null?void 0:Qt.docs)==null?void 0:ea.source}}};var ta,aa,na;Xe.parameters={...Xe.parameters,docs:{...(ta=Xe.parameters)==null?void 0:ta.docs,source:{originalSource:`{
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
}`,...(na=(aa=Xe.parameters)==null?void 0:aa.docs)==null?void 0:na.source}}};var oa,ra,ia;Je.parameters={...Je.parameters,docs:{...(oa=Je.parameters)==null?void 0:oa.docs,source:{originalSource:`{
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
}`,...(ia=(ra=Je.parameters)==null?void 0:ra.docs)==null?void 0:ia.source}}};var sa,la,ca;Ze.parameters={...Ze.parameters,docs:{...(sa=Ze.parameters)==null?void 0:sa.docs,source:{originalSource:`{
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
}`,...(ca=(la=Ze.parameters)==null?void 0:la.docs)==null?void 0:ca.source}}};var ua,da,ma;Qe.parameters={...Qe.parameters,docs:{...(ua=Qe.parameters)==null?void 0:ua.docs,source:{originalSource:`{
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
}`,...(ma=(da=Qe.parameters)==null?void 0:da.docs)==null?void 0:ma.source}}};var pa,ya,ga;et.parameters={...et.parameters,docs:{...(pa=et.parameters)==null?void 0:pa.docs,source:{originalSource:`{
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
}`,...(ga=(ya=et.parameters)==null?void 0:ya.docs)==null?void 0:ga.source}}};var va,wa,ha;tt.parameters={...tt.parameters,docs:{...(va=tt.parameters)==null?void 0:va.docs,source:{originalSource:`{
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
}`,...(ha=(wa=tt.parameters)==null?void 0:wa.docs)==null?void 0:ha.source}}};var Da,ba,fa;at.parameters={...at.parameters,docs:{...(Da=at.parameters)==null?void 0:Da.docs,source:{originalSource:`{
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
}`,...(fa=(ba=at.parameters)==null?void 0:ba.docs)==null?void 0:fa.source}}};var Ba,xa,ka;nt.parameters={...nt.parameters,docs:{...(Ba=nt.parameters)==null?void 0:Ba.docs,source:{originalSource:`{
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
}`,...(ka=(xa=nt.parameters)==null?void 0:xa.docs)==null?void 0:ka.source}}};const eo=["Default","TodayButton","TodayButtonConstraints","Compact","Placeholder","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates"];export{$e as AccessibleDateAnnouncements,We as Compact,Ze as ControlledPropUpdate,A as Default,ze as Disabled,nt as DisabledDates,Ue as Error,Ve as Placeholder,tt as TabNavigation,et as TabNavigationSkipsDisabled,Ke as TodayButton,Ge as TodayButtonConstraints,Je as TypingDate,Xe as UncontrolledDefaultValue,Qe as WithAction,at as WithMinMax,eo as __namedExportsOrder,Qn as default};
