import{r as y,p as T,j as o,e as ie,q as L,c as ge,D as wt,t as Sa,L as Fa,f as _a,v as Ra,A as Ca,w as Ia,x as ht,y as Ha}from"./iframe-DXS3OVtr.js";import{a as Ft,b as we,d as Ce,e as it,f as Dt,g as bt}from"./keyboard-test.constants-Dt5VS2yg.js";import{u as Na,a as qa,g as Ma,i as ft,r as Ya,b as ja,c as Pa,d as Oa,e as La,f as Ka,h as Ga,j as Wa,k as Va,l as Bt,m as $a,n as _t,o as xt,p as za,t as Ua,q as kt,s as Xa,v as Ja,w as Za,x as Qa,y as Le,z as en,A as tn,B as an,C as nn,D as on,E as rn,F as se,G as K,H as Ke,I as Ct,J as Q,K as sn}from"./DatePicker.stories.util-BwKcTybI.js";import{f as ln}from"./testing.utils-DWJWtQDP.js";import{w as st}from"./animation-DwV-fHIC.js";import{E as Tt,S as Et,a as Ae,A as Se,c as Fe,d as _e,B as cn,D as un}from"./keyboard.constants-BbEVZD1I.js";import{g as dn}from"./id.utils-DsO5Uws7.js";import{a as mn,B as pn,c as yn,f as ve}from"./picker.utils-1Iizb1iM.js";import{c as gn}from"./string.utils-B_KtMSwu.js";import{B as Rt}from"./Button-D4s11D3S.js";import"./preload-helper-Dp1pzeXC.js";const vn={"rte-date-picker":"_rte-date-picker_1e0u2_1"},wn="_weekday_1uive_106",B={"visually-hidden":"_visually-hidden_1uive_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_1uive_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1uive_32","nav-left":"_nav-left_1uive_46","nav-right":"_nav-right_1uive_47","month-label":"_month-label_1uive_62","today-button-wrapper":"_today-button-wrapper_1uive_92","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1uive_97",weekday:wn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1uive_118","calendar-divider":"_calendar-divider_1uive_124","day-row":"_day-row_1uive_128","day-cell":"_day-cell_1uive_135","day-cell__label":"_day-cell__label_1uive_169","day-cell__surface":"_day-cell__surface_1uive_173","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1uive_288","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1uive_302","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1uive_303","compact-row":"_compact-row_1uive_310","month-cell":"_month-cell_1uive_316","month-cell__label":"_month-cell__label_1uive_351","year-cell":"_year-cell_1uive_413","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1uive_500"},Aa=({isOpen:c,currentValue:s,hasActions:n,updateFullDate:l,updateDisplayedDate:i,onValidate:w,onCancel:v,displayValue:F,minDate:x,maxDate:C,disabledDates:S,onChange:J,hasTodayButton:G,todayText:Ie})=>{const[E,$]=y.useState(T.DAY),ee=y.useRef(null),[He,Ne]=y.useState(null),[lt,qe]=y.useState(null);Na(ee,c,E);const{viewDate:R,setViewDate:te,getNextDateForDayNavigation:ct,getNextDateForCompactNavigation:ut}=qa(s),[q,Be]=y.useState(null),[b,M]=y.useState(s??R),[z]=y.useState(s),le=y.useMemo(()=>Ma(),[]),he=ft({date:new Date,minDate:x,maxDate:C,disabledDates:S}),Y=y.useMemo(()=>({minDate:x,maxDate:C,disabledDates:S}),[x,C,S]),ce=t=>{const a=ct(t);xe(a)},ue=(t,a)=>{const m=ut(t,a);xe(m)},xe=t=>{const a=Ua({anchorDay:lt,viewDate:t,constraints:Y});a!==null&&(Be(a),M(a),i(a))},Me=y.useCallback(()=>{const t=Ya({textValue:F.split(" ").join(""),constraints:Y,pendingDate:q,selectedDate:s});te(t.viewDate),qe(t.monthNavigationAnchorDay)},[F,q,s,Y,te]),ae=y.useMemo(()=>{const t=R??s??new Date,a=E;return E===T.DAY?gn(ja(t)):a===T.MONTH?Pa(t):Oa(t)},[E,R,s]),U=y.useMemo(()=>La({viewDate:R,selectedDate:q??s,minDate:x,maxDate:C,disabledDates:S}),[q,s,R,x,C,S]),de=y.useMemo(()=>Ka({viewDate:R,selectedDate:q??s,minDate:x,maxDate:C,disabledDates:S}),[q,s,R,x,C,S]),me=y.useMemo(()=>Ga({viewDate:R,selectedDate:q??s,minDate:x,maxDate:C,disabledDates:S}),[q,s,R,x,C,S]),dt=()=>{E===T.DAY?($(T.MONTH),be()):E===T.MONTH?($(T.YEAR),re()):($(T.DAY),oe())},W=t=>{const a=za({date:t,constraints:Y});if(a!==null)if(n)i(a),Be(a),te(a),M(a),qe(a.getDate());else{l(a),Ne(a),J==null||J(a),w==null||w();return}},pe=t=>{const a=new Date(R.getFullYear(),t,1);te(a),M(a),$(T.DAY),oe()},V=t=>{const a=new Date(t,R.getMonth(),1);te(a),M(a),$(T.MONTH),be()},ke=t=>{const a=q??s;return a!==null&&xt(t,a)},ye=()=>{const t=new Date;Oe(t)||(W(t),$(T.DAY),n&&oe())},Ye=t=>{if(t.key==="Escape"){v==null||v();return}const a=E;a===T.DAY?je(t):a===T.MONTH?mt(t):Te(t)},je=t=>{if(!h(t.target))return;if(t.stopPropagation(),[Tt,Et].includes(t.key)){t.preventDefault();const m=b,g=U.find(k=>xt(k.date,m));g&&!g.isDisabled&&W(m);return}[Ae,Se,Fe,_e].includes(t.key)&&(t.preventDefault(),De(t.key))},mt=t=>{if(!I(t.target))return;if(t.stopPropagation(),[Tt,Et].includes(t.key)){t.preventDefault();const m=b.getMonth(),g=de.find(k=>k.monthIndex===m);g&&!g.isDisabled&&pe(m);return}[Ae,Se,Fe,_e].includes(t.key)&&(t.preventDefault(),Ee(t.key))},Te=t=>{if(!ne(t.target))return;if(t.stopPropagation(),[Tt,Et].includes(t.key)){t.preventDefault();const m=b.getFullYear(),g=me.find(k=>k.year===m);g&&!g.isDisabled&&V(m);return}[Ae,Se,Fe,_e].includes(t.key)&&(t.preventDefault(),Pe(t.key))},h=t=>t instanceof HTMLElement?t.matches("button.day-cell")&&t.closest(".rte-datepicker-day-grid")!==null:!1,I=t=>t instanceof HTMLElement?t.matches("button.month-cell")&&t.closest(".rte-datepicker-month-grid")!==null:!1,ne=t=>t instanceof HTMLElement?t.matches("button.year-cell")&&t.closest(".rte-datepicker-year-grid")!==null:!1,De=t=>{const a=U,m=_t(a,b);if(m<0)return;const g=kt(t,"day"),k=Math.abs(g)===7?7:1,Z=g>0?1:-1;let j=m+g;for(;j>=0&&j<a.length&&a[j].isDisabled;)j+=Z*k;if(j<0||j>=a.length){const _=Xa(Ja(b,g));if(Oe(_))return;fe(_),oe();return}const P=a[j].date;Za(P,R)?M(P):fe(P),oe()},Ee=t=>{const a=de,m=b.getMonth(),g=a.findIndex(p=>p.monthIndex===m);if(g<0)return;const k=kt(t,"monthYear"),Z=Qa(b,k);if(Z.getFullYear()!==R.getFullYear()){fe(Z),be();return}const j=3,P=a.length;let _=Le({currentIndex:g,key:t,columnCount:j,cellCount:P}),O=0;for(;_!==null&&a[_].isDisabled&&O<P;)_=Le({currentIndex:_,key:t,columnCount:j,cellCount:P}),O+=1;if(_===null||a[_].isDisabled)return;const d=a[_].monthIndex;M(new Date(R.getFullYear(),d,1)),be()},Pe=t=>{const a=me,m=b.getFullYear(),g=a.findIndex(f=>f.year===m);if(g<0)return;const k=kt(t,"monthYear"),Z=m+k;if(!a.map(f=>f.year).includes(Z)){fe(new Date(Z,0,1)),re();return}const P=3,_=a.length;let O=Le({currentIndex:g,key:t,columnCount:P,cellCount:_}),d=0;for(;O!==null&&a[O].isDisabled&&d<_;)O=Le({currentIndex:O,key:t,columnCount:P,cellCount:_}),d+=1;if(O===null||a[O].isDisabled)return;const p=a[O].year;M(new Date(p,0,1)),re()},Oe=t=>ft({date:t,...Y}),oe=()=>{st(()=>{const t=ee.current,a=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},be=()=>{st(()=>{const t=ee.current,a=t==null?void 0:t.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},re=()=>{st(()=>{const t=ee.current,a=t==null?void 0:t.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},pt=()=>{w==null||w();const t=q??s;Ne(t),Be(null),l(t)},yt=(t,a)=>xt(t,a)?0:-1,gt=t=>t===b.getMonth()?0:-1,vt=t=>t===b.getFullYear()?0:-1,fe=t=>{const a=Y;let m=null;E===T.DAY?m=en({focusTargetDay:t,constraints:a}):E===T.MONTH?m=tn({focusTargetMonthStart:t,constraints:a}):m=an({focusTargetYear:t.getFullYear(),constraints:a}),m!==null&&(te(m.viewDate),M(m.menuInitialActiveDate))};return y.useEffect(()=>{if(c)Me(),oe();else{if(He)return;if(z===null)l(null);else if(!ft({date:z,...Y}))i(z);else{const t=Wa(z,Y);t&&l(t)}}},[c,Me,s,i,z,He,x,C,S,l,Y]),y.useEffect(()=>{(()=>{if(E===T.DAY){const a=U;if(_t(a,b)>=0)return;const g=a.find(k=>!k.isDisabled);g&&M(g.date)}else if(E===T.MONTH){const a=de,m=b.getMonth();if(a.some(k=>k.monthIndex===m&&!k.isDisabled&&R.getFullYear()===b.getFullYear()))return;const g=a.find(k=>!k.isDisabled);g&&M(new Date(R.getFullYear(),g.monthIndex,1))}else{const a=me,m=b.getFullYear();if(a.some(k=>k.year===m&&!k.isDisabled))return;const g=a.find(k=>!k.isDisabled);g&&M(new Date(g.year,0,1))}})()},[R,b,E,U,de,me]),o.jsx(o.Fragment,{children:o.jsxs("div",{ref:ee,className:B["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:Ye,children:[o.jsxs("div",{className:B["rte-datepicker-dropdown-header"],children:[o.jsx("div",{className:B["nav-left"],children:E===T.DAY?o.jsxs(o.Fragment,{children:[o.jsx(ie,{name:"arrow-double-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":L.navPrevYear,onClick:()=>ce("prevYear")}),o.jsx(ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois précédent","data-datepicker-tab":L.navPrevMonth,onClick:()=>ce("prevMonth")})]}):E===T.MONTH?o.jsx(ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":L.navPrevCompact,onClick:()=>ue("previous","month")}):o.jsx(ie,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":L.navPrevCompact,onClick:()=>ue("previous","year")})}),E===T.YEAR?o.jsx("span",{className:ge(B["month-label"],"month-label-static"),children:ae}):o.jsx("button",{className:B["month-label"],onClick:dt,"aria-label":`${ae}, afficher les ${E===T.DAY?"mois":"années"}`,"data-datepicker-tab":L.monthLabel,children:ae}),o.jsx("span",{className:B["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:ae}),o.jsx("div",{className:B["nav-right"],children:E===T.DAY?o.jsxs(o.Fragment,{children:[o.jsx(ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois suivant","data-datepicker-tab":L.navNextMonth,onClick:()=>ce("nextMonth")}),o.jsx(ie,{name:"arrow-double-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":L.navNextYear,onClick:()=>ce("nextYear")})]}):E===T.MONTH?o.jsx(ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":L.navNextCompact,onClick:()=>ue("next","month")}):o.jsx(ie,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":L.navNextCompact,onClick:()=>ue("next","year")})})]}),G&&o.jsx("div",{className:B["today-button-wrapper"],children:o.jsx(Rt,{appearance:"brand",hierarchy:"transparent",onClick:ye,"data-datepicker-tab":L.today,disabled:he,label:Ie,size:"s"})}),E===T.DAY?o.jsxs("div",{className:ge(B["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[o.jsx("div",{className:B["rte-datepicker-weekdays"],role:"row",children:Va().map((t,a)=>o.jsx("div",{className:B.weekday,role:"columnheader","aria-label":le[a],children:t},a))}),o.jsx("div",{className:B["calendar-divider"],"aria-hidden":"true",children:o.jsx(wt,{appearance:"brand"})}),Bt(U,7).map((t,a)=>o.jsx("div",{className:B["day-row"],role:"row","aria-label":`${a}`,children:t.map(m=>o.jsxs("button",{type:"button",className:ge(B["day-cell"],"day-cell"),role:"gridcell","aria-selected":ke(m.date),onClick:()=>W(m.date),"aria-current":m.isCurrent?"date":void 0,tabIndex:yt(m.date,b),disabled:m.isDisabled,"data-cell-type":m.cellType,"data-datepicker-active":(b==null?void 0:b.toDateString())===m.date.toDateString()||void 0,children:[o.jsx("span",{className:B["day-cell__surface"],"aria-hidden":"true"}),o.jsx("span",{id:`day-label-${m.date.toISOString()}`,className:B["visually-hidden"],children:$a(m.date)}),o.jsx("span",{className:B["day-cell__label"],"aria-hidden":"true",children:m.label})]},m.date.toISOString()))},t[0].date.toISOString()+a))]}):E===T.MONTH?o.jsxs(o.Fragment,{children:[o.jsx(wt,{appearance:"brand"}),o.jsx("p",{className:B["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),o.jsx("div",{className:ge(B["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:Bt(de,3).map(t=>o.jsx("div",{className:B["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ge(B["month-cell"],"month-cell"),role:"gridcell","aria-selected":a.isSelected,tabIndex:gt(a.monthIndex),"data-cell-month-index":a.monthIndex,"data-active-date-month":R.getMonth(),"data-active-date-year":b.getFullYear(),"data-active-view-year":R.getFullYear(),"data-datepicker-active":a.monthIndex===b.getMonth()&&R.getFullYear()===b.getFullYear()?!0:void 0,"data-current":a.isCurrent,disabled:a.isDisabled,"data-selected":a.isSelected,onClick:()=>pe(a.monthIndex),children:o.jsx("span",{className:B["month-cell__label"],children:a.label})},a.monthIndex))},t[0].monthIndex))})]}):o.jsxs(o.Fragment,{children:[o.jsx(wt,{appearance:"brand"}),o.jsx("p",{className:B["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),o.jsx("div",{className:ge(B["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:Bt(me,3).map(t=>o.jsx("div",{className:B["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ge(B["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(b==null?void 0:b.getFullYear())===a.year||null,"data-current":a.isCurrent,tabIndex:vt(a.year),"data-selected":a.isSelected,"aria-selected":a.isSelected,disabled:a.isDisabled,onClick:()=>V(a.year),children:a.label},a.year))},t[0].year))})]}),n&&o.jsxs("div",{className:B["rte-datepicker-dropdown-actions"],children:[o.jsx(Rt,{label:"Annuler",size:"s",hierarchy:"transparent",onClick:v,"data-datepicker-tab":L.cancel}),o.jsx(Rt,{label:"Confirmer",size:"s",hierarchy:"transparent",onClick:pt,"data-datepicker-tab":L.confirm})]})]})})};Aa.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""}}};const hn=/^\d*$/,At=c=>c.dayDigits===""&&c.monthDigits===""&&c.yearDigits==="",[Re,Ge,St]=Ia,N=y.forwardRef(({id:c,label:s,required:n=!1,showLabelRequirement:l=!1,disabled:i=!1,value:w,defaultValue:v,readonly:F=!1,onChange:x,hasActions:C=!0,onCancel:S,onValidate:J,minDate:G,maxDate:Ie,disabledDates:E,isError:$,assistiveTextLabel:ee,errorMessage:He,assistiveAppearance:Ne="description",showAssistiveIcon:lt=!1,assistiveTextLink:qe,width:R="248px",hasTodayButton:te=!1,todayText:ct="Aujourd'hui",isCompact:ut=!1,placeholder:q=Ra,showResetIcon:Be=!1},b)=>{var O;const[M,z]=y.useState(!1),[le,he]=y.useState(!1),Y=c??`datepicker-${dn()}`,ce=$&&He||ee,ue=ce&&!le,xe=`${Y}-assistive-text`,Me=w!==void 0,ae=y.useRef(w??v??null),U=Me?w??null:ae.current,{increaseActiveSegmentValue:de,decreaseActiveSegmentValue:me,resetActiveSegmentValue:dt,updateDateSegment:W,updateFullDate:pe,internalValue:V,displayValue:ke,dateState:ye,updateDisplayedDate:Ye}=nn(i?null:U,{minDate:G,maxDate:Ie,disabledDates:E}),{moveToNextSegment:je,moveToPreviousSegment:mt,setActiveDateSegment:Te,activeDateSegment:h}=on(),I=y.useRef(x),ne=y.useRef(U??null);y.useEffect(()=>{I.current=x},[x]),y.useEffect(()=>{i||(ne.current=U??null)},[U,i]),y.useEffect(()=>{var d,p,f;if(i){ae.current=null,z(!1),he(!1),pe(null),(ne.current!==null||!At(ye))&&(ne.current=null,(d=I.current)==null||d.call(I,null));return}if(V===null&&!At(ye)){(p=I.current)==null||p.call(I,V);return}mn(ne.current,V)||(ne.current=V,(f=I.current)==null||f.call(I,V))},[V,ye,i,pe]);const De=y.useRef(null),Ee=y.useRef(null),Pe=y.useRef(null),Oe=Sa(De.current),oe=()=>{pt(),g(h)},be=d=>{var p;d.relatedTarget&&((p=Ee.current)!=null&&p.contains(d.relatedTarget))||le||z(!1)},re=(d=!1)=>{var p;z(d),he(!1),d&&((p=Pe.current)==null||p.focus({preventScroll:!0}))},pt=()=>{i||z(!0)},yt=()=>{i||he(!0)},gt=d=>{const p=d.key;if(d.stopPropagation(),g(h),[Fe,_e,Ae,Se,cn,un].includes(p))d.preventDefault(),vt(p);else if(hn.test(p))d.preventDefault(),fe(p);else return},vt=d=>{d===Se?je():d===Ae?mt():d===Fe?de(h):d===_e?me(h):dt(h)},fe=d=>{const f=ye[`${h===Re?"day":h===Ge?"month":"year"}Digits`];h===St&&f.length>=4?t(f,d):a(f,d)},t=(d,p)=>{const f=Array.from(d).findIndex(H=>H!=="0");if(f===0){const H=ve(Number(p),h);W(h,H)}else{const H=d.slice(f)+p,X=ve(Math.min(Number(H),ht[h]),h);W(h,X)}},a=(d,p)=>{if(d.length>=2)if(d[0]==="0"){const f=Number(d[1]+p),H=ve(Math.min(f,ht[h]),h);W(h,H),je()}else{const f=ve(Number(p),h);W(h,f)}else{const f=`${d}${p}`,H=Ha[h];if(d.length===0&&Number(p)>H){const X=ve(Number(p),h);W(h,X)}else if(f.length===2){const X=ve(Math.min(Number(f),ht[h]),h);W(h,X)}else{const X=ve(Number(p),h);W(h,X)}}},m=()=>{var H;le&&he(!1);const d=((H=De.current)==null?void 0:H.selectionStart)??0,p=yn(),f=1;d<=p[Re][f]+1?g(Re):d<=p[Ge][f]+1?g(Ge):g(St)},g=y.useCallback(d=>{Te(d);const p=3,f=d===Re?0:d===Ge?2+p:0+2*(2+p),H=d===St?f+4:f+2;st(()=>{var X;(X=De.current)==null||X.setSelectionRange(f,H)})},[Te]),k=()=>{S==null||S(),re(!0)},Z=()=>{J==null||J(),re(!0)},j=d=>{var p;d.stopPropagation(),ae.current=null,ne.current=null,pe(null),Ye(null),Te(Re),(p=I.current)==null||p.call(I,null),re(!0)};y.useEffect(()=>{g(h)},[h,g]);const P=At(ye)&&!/\d/.test(ke),_=!!q&&!i&&!F&&P;return o.jsxs("div",{className:vn["rte-date-picker"],style:{minWidth:"248px",width:R},ref:b,children:[o.jsx(Fa,{htmlFor:Y,label:s,required:n,showLabelRequirement:l}),o.jsx(_a,{style:{width:(O=Ee.current)==null?void 0:O.offsetWidth},isList:!1,isOpen:le&&!i,onClose:re,offset:8,overlayLevel:Oe,trigger:o.jsx(pn,{id:Y,ariaDescribedBy:ue?xe:void 0,icon:"calendar-month",onFocus:oe,onBlur:be,isFocused:M,pickerInputRef:De,onOpenPicker:yt,value:P||i?"":ke,placeholder:_?q:void 0,onKeyDown:gt,onMouseUp:m,onChange:()=>{},fixedWidth:!1,pickerRef:Ee,openButtonRef:Pe,openButtonAriaLabel:rn(V),isError:$,disabled:i,readOnly:F,required:n,isCompact:ut,onClickReset:j,showResetIcon:Be}),position:"bottom",children:!i&&o.jsx(Aa,{isOpen:le,currentValue:V,hasActions:C,onValidate:Z,onCancel:k,updateDisplayedDate:Ye,updateFullDate:pe,displayValue:ke,minDate:G,maxDate:Ie,disabledDates:E,hasTodayButton:te,todayText:ct})},i?"disabled":"enabled"),ue&&o.jsx(Ca,{id:xe,label:ce,appearance:$?"error":Ne,showIcon:lt,href:qe})]})});N.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};const{userEvent:r,expect:e,within:D,waitFor:u}=__STORYBOOK_MODULE_TEST__,Fn={title:"Composants/DatePicker/DatePicker",component:N,tags:["autodocs"]},A={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1,isCompact:!1,placeholder:void 0,showResetIcon:!1},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(N,{...c,value:s,onChange:l})]})}},We={args:{...A.args,hasTodayButton:!0,todayText:"Date du jour"},render:A.render,play:async({canvasElement:c})=>{await r.click(D(c).getByRole("button",{name:se}));const s=await K(),n=D(s),l=n.getByRole("button",{name:"Date du jour"});e(l).toBeEnabled(),await r.click(n.getByRole("button",{name:"Mois précédent"})),await r.click(n.getByRole("button",{name:/afficher les mois/i})),await u(()=>e(s.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.click(n.getByRole("button",{name:/afficher les années/i})),await u(()=>e(s.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await r.tab(),e(l).toHaveFocus();const i=()=>u(()=>e(n.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await r.keyboard("{Enter}"),await i(),await r.tab({shift:!0}),e(l).toHaveFocus(),await r.keyboard(" "),await i(),await r.click(l),await i(),await r.click(n.getByRole("button",{name:"Confirmer"})),await u(()=>e(Q(c.querySelector("input"))).toBe(sn(new Date)))}},Ve={tags:["!autodocs"],args:{...A.args},render:()=>{const c=new Date,s=new Date(c.getFullYear(),c.getMonth(),c.getDate()+1),n=new Date(c.getFullYear(),c.getMonth(),c.getDate()-1);return o.jsxs("div",{children:[o.jsx("section",{"data-case":"default",children:o.jsx(N,{id:"today-default",label:"Date"})}),o.jsx("section",{"data-case":"min",children:o.jsx(N,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:s,defaultValue:s})}),o.jsx("section",{"data-case":"max",children:o.jsx(N,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:n,defaultValue:n})}),o.jsx("section",{"data-case":"disabled",children:o.jsx(N,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[c],defaultValue:n})})]})},play:async({canvasElement:c})=>{for(const s of["default","min","max","disabled"]){const n=c.querySelector(`[data-case="${s}"]`);await r.click(D(n).getByRole("button",{name:se}));const l=await K(),i=D(l),w=i.queryByRole("button",{name:"Aujourd'hui"});if(await u(()=>{e(l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),s==="default")e(w).not.toBeInTheDocument();else{e(w).toBeDisabled();const v=l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await u(()=>e(v).toHaveFocus()),await r.tab({shift:!0}),e(i.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.tab(),e(v).toHaveFocus()}await r.keyboard(Ce),await u(()=>e(l).not.toBeInTheDocument())}}},$e={args:{...A.args,isCompact:!0},play:async({canvasElement:c})=>{var n;const s=D(c).getByRole("textbox",{name:"Date"});e(s).toHaveAttribute("placeholder",Ra),e((n=s.parentElement)==null?void 0:n.getBoundingClientRect().height).toBe(24)}},ze={args:{...A.args,placeholder:"Choisir une date",showResetIcon:!0},render:A.render,play:async({canvasElement:c})=>{const s=D(c),n=s.getByRole("textbox",{name:"Date"});await r.click(n),e(n).toHaveAttribute("placeholder","Choisir une date"),await r.keyboard("15"),e(n).not.toHaveAttribute("placeholder"),await r.click(s.getByRole("button",{name:"Réinitialiser la valeur"})),e(n).toHaveValue(""),e(n).toHaveAttribute("placeholder","Choisir une date")}},Ue={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...A.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:c})=>{await r.click(D(c).getByRole("button",{name:se}));const s=await K(),n=D(s);Ke(n.getByRole("grid",{name:"Calendrier"}),7);const l=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await u(()=>{Ct(n.getByRole("grid",{name:"Calendrier"}),l)});const i=n.getByRole("status");e(i).toHaveAttribute("aria-atomic","true"),e(i).toHaveAttribute("aria-live","polite"),e(i.childElementCount).toBe(0),e(i.closest("button")).toBeNull(),e(n.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(i).toHaveTextContent(/^Mars 2026$/);const w=n.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(D(w).getByText("15")).toBeInTheDocument(),e(D(w).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(n.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(D(n.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(D(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await u(()=>{for(const v of n.getAllByRole("gridcell")){const F=D(v).getByText(/^\d+$/);e(F).toBeVisible(),e(F).toHaveAttribute("aria-hidden","true"),e(v).not.toHaveAttribute("aria-hidden","true"),e(v).not.toHaveAttribute("aria-label")}}),await u(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await r.keyboard(Ft),await u(()=>{e(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(i).toHaveTextContent("Avril 2026")}),e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await r.keyboard(we),await u(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(i).toHaveTextContent("Mars 2026")}),await r.click(n.getByRole("button",{name:"Mois suivant"})),await u(()=>e(i).toHaveTextContent(/^Avril 2026$/)),e(n.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await r.click(n.getByRole("button",{name:"Année suivante"})),await u(()=>e(i).toHaveTextContent("Avril 2027")),await r.click(n.getByRole("button",{name:"Année précédente"})),await u(()=>e(i).toHaveTextContent("Avril 2026")),await r.click(n.getByRole("button",{name:"Mois précédent"})),await u(()=>e(i).toHaveTextContent("Mars 2026")),await r.click(n.getByRole("button",{name:"Mars 2026, afficher les mois"})),await u(()=>e(i).toHaveTextContent(/^2026$/)),Ke(n.getByRole("grid",{name:"Mois"}),3),await r.click(n.getByRole("button",{name:"Année suivante"})),await u(()=>e(i).toHaveTextContent(/^2027$/)),await r.click(n.getByRole("button",{name:"Année précédente"})),await u(()=>e(i).toHaveTextContent(/^2026$/)),n.getByRole("gridcell",{name:"mars"}).focus(),e(n.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const v of["février","janvier","décembre"])await r.keyboard(we),await u(()=>e(n.getByRole("gridcell",{name:v})).toHaveFocus());e(i).toHaveTextContent(/^2025$/),await r.click(n.getByRole("button",{name:"2025, afficher les années"})),await u(()=>e(i).toHaveTextContent("2020 – 2030")),Ke(n.getByRole("grid",{name:"Années"}),3),await r.click(n.getByRole("button",{name:"Décennie suivante"})),await u(()=>e(i).toHaveTextContent("2030 – 2040")),await r.click(n.getByRole("button",{name:"Décennie précédente"})),await u(()=>e(i).toHaveTextContent("2020 – 2030")),n.getByRole("gridcell",{name:"2025"}).focus();for(let v=2024;v>=2019;v--)await r.keyboard(we),await u(()=>e(n.getByRole("gridcell",{name:String(v)})).toHaveFocus());e(i).toHaveTextContent("2010 – 2020"),e(s.querySelector('[aria-live="polite"]')).toBe(i),await r.click(n.getByRole("gridcell",{name:"2019"})),await r.click(n.getByRole("gridcell",{name:"mars"})),await u(()=>{const v=n.getByRole("grid",{name:"Calendrier"});Ke(v,7),Ct(v,l)})}},Xe={args:{...A.args,disabled:!0}},Je={args:{...A.args,isError:!0},play:async({canvasElement:c})=>{const s=D(c);e(s.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},Ze={args:{...A.args,value:void 0},render:c=>{const{value:s,...n}=c;return o.jsx(N,{...n,defaultValue:new Date(2026,5,15)})}},Qe={tags:["!autodocs"],args:{...A.args,value:null},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(N,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{ln(),await r.tab();for(const n of"15062023")await r.keyboard(n);const s=c.querySelector("input");e(Q(s)).toBe("15/06/2023"),await r.keyboard(it),e(Q(s)).toBe("15/06/2022"),await r.keyboard(Dt),e(Q(s)).toBe("15/06/2023"),await r.keyboard(we),await r.keyboard(Dt),e(Q(s)).toBe("15/07/2023"),await r.keyboard(we),await r.keyboard(Dt),e(Q(s)).toBe("16/07/2023"),await r.keyboard(Ft),await r.keyboard(it),await r.keyboard(it),e(Q(s)).toBe("16/05/2023")}},et={args:{...A.args,value:null},render:c=>{const[s,n]=y.useState(new Date(2026,5,10));return o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx("button",{onClick:()=>n(new Date(2026,5,22)),children:"Set to 22/06/2026"}),o.jsx("button",{onClick:()=>n(null),children:"Clear"})]}),o.jsx(N,{...c,value:s,onChange:n})]})}},tt={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(N,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const n=D(c).getByRole("button",{name:se});await r.click(n);let l=await K(),i=l.querySelector("[role='dialog']");e(i).toBeInTheDocument();const w=l.querySelectorAll(".day-cell");e(w.length).toBeGreaterThan(0),await r.click(w[10]),await r.click(D(l).getByRole("button",{name:/confirmer/i})),await u(()=>{e(i).not.toBeInTheDocument()}),await r.click(n),l=await K(),i=l.querySelector("[role='dialog']"),e(i).toBeInTheDocument();const v=l.querySelector(".day-cell[data-datepicker-active='true']");e(v).toBeInTheDocument(),e(v).toHaveFocus(),await r.keyboard("{Escape}")}},at={tags:["!autodocs"],args:{...A.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:c})=>{await r.click(D(c).getByRole("button",{name:se}));const s=await K(),n=D(s),l=n.getByRole("gridcell",{selected:!0}),i=n.getByRole("button",{name:/^année suivante$/i});e(n.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await u(()=>e(l).toHaveFocus()),await r.tab({shift:!0}),await u(()=>e(i).toHaveFocus()),await r.tab(),await u(()=>e(l).toHaveFocus())}},nt={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(N,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const n=D(c).getByRole("button",{name:se});await r.click(n);let l=await K();await r.tab(),await u(()=>{e(D(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab(),await u(()=>{e(D(l).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await r.tab(),await u(()=>{e(D(l).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const i=D(l);e(i.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const w=l.querySelector('[data-datepicker-tab="month-label"]');e(w).toBeTruthy(),await r.click(w),await u(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(i.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(i.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(i.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(i.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const v=l.querySelector('[data-datepicker-tab="month-label"]');e(v).toBeTruthy(),await r.click(v),await u(()=>{e(l.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(i.getByText("Sélectionner une année")).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(l.querySelector(".month-label-static")).toBeInTheDocument(),e(l.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(l.querySelectorAll(".year-cell").length).toBe(11),await r.keyboard(Ce),await u(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),l=await K(),await u(()=>{const G=l.querySelector('.day-cell[data-datepicker-active="true"]');e(G).toBeInTheDocument(),e(G).toHaveFocus()});const F=l.querySelector('.day-cell[data-datepicker-active="true"]');await r.tab();const x=D(l).getByRole("button",{name:/^annuler$/i});e(x).toHaveFocus(),await r.keyboard(it),e(x).toHaveFocus(),await r.tab({shift:!0}),e(F).toHaveFocus(),await r.keyboard(Ft),await u(()=>{const G=l.querySelector('.day-cell[data-datepicker-active="true"]');e(G).toBeInTheDocument(),e(G).toHaveFocus(),e(G).not.toBe(F)}),await r.keyboard(Ce),await u(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),l=await K();const C=l.querySelector('[data-datepicker-tab="month-label"]');e(C).toBeTruthy(),await r.click(C),await u(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const S=l.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(S).toBeTruthy(),await u(()=>{e(S).toHaveFocus()}),await r.tab(),await u(()=>{e(D(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab({shift:!0}),e(S).toHaveFocus();const J=D(l).getByRole("button",{name:/année suivante/i});await r.tab({shift:!0}),e(J).toHaveFocus(),await r.tab(),e(S).toHaveFocus()}},ot={tags:["!autodocs"],args:{...A.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(N,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const s=D(c),n=s.getByRole("button",{name:se});n.focus();const l=c.querySelector("input");await r.click(s.getByRole("textbox")),await r.keyboard("03012020"),await u(()=>e(Q(l)).toBe("03/01/2020")),await r.click(n);let i=await K(),w=i.querySelector("[role='dialog']");e(w).toBeInTheDocument(),await u(()=>{const x=i.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const v=i.querySelectorAll(".day-cell[disabled]");e(v.length).toBe(2),await r.keyboard(Ce),await u(()=>{e(w).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.tab({shift:!0}),await r.keyboard(bt),await r.keyboard(we),await r.keyboard(bt),await r.keyboard(we),await r.keyboard(bt);for(const x of"20082024")await r.keyboard(x);await r.click(n),i=await K(),w=i.querySelector("[role='dialog']"),e(w).toBeInTheDocument(),await u(()=>{const x=i.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const F=i.querySelectorAll(".day-cell[disabled]");e(F.length).toBe(7),await r.keyboard(Ce),await u(()=>{e(w).not.toBeInTheDocument(),e(n).toHaveFocus()})}},rt={tags:["!autodocs"],args:{...A.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:c=>{const[s,n]=y.useState(null),l=i=>{n(i)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(N,{...c,value:s,onChange:l})]})},play:async({canvasElement:c})=>{const s=D(c),n=s.getByRole("button",{name:se});n.focus();const l=c.querySelector("input");await r.click(s.getByRole("textbox")),await r.keyboard("14062023"),await u(()=>e(Q(l)).toBe("14/06/2023")),await r.click(n);const i=await K(),w=i.querySelector("[role='dialog']");e(w).toBeInTheDocument(),await u(()=>{const F=i.querySelector('.day-cell[data-datepicker-active="true"]');e(F).toBeInTheDocument(),e(F).toHaveFocus()});const v=i.querySelectorAll(".day-cell[disabled]");e(v.length).toBe(2)}};var It,Ht,Nt;A.parameters={...A.parameters,docs:{...(It=A.parameters)==null?void 0:It.docs,source:{originalSource:`{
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
    placeholder: undefined,
    showResetIcon: false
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
}`,...(Nt=(Ht=A.parameters)==null?void 0:Ht.docs)==null?void 0:Nt.source}}};var qt,Mt,Yt;We.parameters={...We.parameters,docs:{...(qt=We.parameters)==null?void 0:qt.docs,source:{originalSource:`{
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
}`,...(Yt=(Mt=We.parameters)==null?void 0:Mt.docs)==null?void 0:Yt.source}}};var jt,Pt,Ot;Ve.parameters={...Ve.parameters,docs:{...(jt=Ve.parameters)==null?void 0:jt.docs,source:{originalSource:`{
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
}`,...(Ot=(Pt=Ve.parameters)==null?void 0:Pt.docs)==null?void 0:Ot.source}}};var Lt,Kt,Gt;$e.parameters={...$e.parameters,docs:{...(Lt=$e.parameters)==null?void 0:Lt.docs,source:{originalSource:`{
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
}`,...(Gt=(Kt=$e.parameters)==null?void 0:Kt.docs)==null?void 0:Gt.source}}};var Wt,Vt,$t;ze.parameters={...ze.parameters,docs:{...(Wt=ze.parameters)==null?void 0:Wt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    placeholder: "Choisir une date",
    showResetIcon: true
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
}`,...($t=(Vt=ze.parameters)==null?void 0:Vt.docs)==null?void 0:$t.source}}};var zt,Ut,Xt;Ue.parameters={...Ue.parameters,docs:{...(zt=Ue.parameters)==null?void 0:zt.docs,source:{originalSource:`{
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
}`,...(Xt=(Ut=Ue.parameters)==null?void 0:Ut.docs)==null?void 0:Xt.source}}};var Jt,Zt,Qt;Xe.parameters={...Xe.parameters,docs:{...(Jt=Xe.parameters)==null?void 0:Jt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(Qt=(Zt=Xe.parameters)==null?void 0:Zt.docs)==null?void 0:Qt.source}}};var ea,ta,aa;Je.parameters={...Je.parameters,docs:{...(ea=Je.parameters)==null?void 0:ea.docs,source:{originalSource:`{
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
}`,...(aa=(ta=Je.parameters)==null?void 0:ta.docs)==null?void 0:aa.source}}};var na,oa,ra;Ze.parameters={...Ze.parameters,docs:{...(na=Ze.parameters)==null?void 0:na.docs,source:{originalSource:`{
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
}`,...(ra=(oa=Ze.parameters)==null?void 0:oa.docs)==null?void 0:ra.source}}};var ia,sa,la;Qe.parameters={...Qe.parameters,docs:{...(ia=Qe.parameters)==null?void 0:ia.docs,source:{originalSource:`{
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
}`,...(la=(sa=Qe.parameters)==null?void 0:sa.docs)==null?void 0:la.source}}};var ca,ua,da;et.parameters={...et.parameters,docs:{...(ca=et.parameters)==null?void 0:ca.docs,source:{originalSource:`{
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
}`,...(da=(ua=et.parameters)==null?void 0:ua.docs)==null?void 0:da.source}}};var ma,pa,ya;tt.parameters={...tt.parameters,docs:{...(ma=tt.parameters)==null?void 0:ma.docs,source:{originalSource:`{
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
}`,...(ya=(pa=tt.parameters)==null?void 0:pa.docs)==null?void 0:ya.source}}};var ga,va,wa;at.parameters={...at.parameters,docs:{...(ga=at.parameters)==null?void 0:ga.docs,source:{originalSource:`{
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
}`,...(wa=(va=at.parameters)==null?void 0:va.docs)==null?void 0:wa.source}}};var ha,Da,ba;nt.parameters={...nt.parameters,docs:{...(ha=nt.parameters)==null?void 0:ha.docs,source:{originalSource:`{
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
}`,...(ba=(Da=nt.parameters)==null?void 0:Da.docs)==null?void 0:ba.source}}};var fa,Ba,xa;ot.parameters={...ot.parameters,docs:{...(fa=ot.parameters)==null?void 0:fa.docs,source:{originalSource:`{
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
}`,...(xa=(Ba=ot.parameters)==null?void 0:Ba.docs)==null?void 0:xa.source}}};var ka,Ta,Ea;rt.parameters={...rt.parameters,docs:{...(ka=rt.parameters)==null?void 0:ka.docs,source:{originalSource:`{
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
}`,...(Ea=(Ta=rt.parameters)==null?void 0:Ta.docs)==null?void 0:Ea.source}}};const _n=["Default","TodayButton","TodayButtonConstraints","Compact","Placeholder","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates"];export{Ue as AccessibleDateAnnouncements,$e as Compact,et as ControlledPropUpdate,A as Default,Xe as Disabled,rt as DisabledDates,Je as Error,ze as Placeholder,nt as TabNavigation,at as TabNavigationSkipsDisabled,We as TodayButton,Ve as TodayButtonConstraints,Qe as TypingDate,Ze as UncontrolledDefaultValue,tt as WithAction,ot as WithMinMax,_n as __namedExportsOrder,Fn as default};
