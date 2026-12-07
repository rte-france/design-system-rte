import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{b as Tt,c as re,d as fe,e as Qe,f as pt,g as yt}from"./keyboard-test.constants-CzExugF2.js";import{D as x,c as j,a as wa,d as gt,e as ha}from"./timepicker.constants-5FRc0ceV.js";import{u as Da,a as ba,g as fa,i as vt,r as Ba,b as xa,c as ka,d as Ta,e as Ea,f as Ra,h as Sa,j as Fa,k as Aa,l as wt,m as _a,n as Et,o as ht,p as Ia,t as Ca,q as Dt,s as Ha,v as Na,w as qa,x as Ma,y as qe,z as Ya,A as ja,B as Pa,C as Oa,D as La,E as Ka,F as Z,G as P,H as Me,I as Rt,J as oe,K as Ga}from"./DatePicker.stories.util-a7AigcTF.js";import{u as r,w as B,a as m,e}from"./index-4rjIhT2C.js";import{r as y}from"./index-G8LIXM5I.js";import{f as Wa}from"./testing.utils-DmLcTX3r.js";import{w as et}from"./animation-DwV-fHIC.js";import{E as bt,S as ft,b as we,c as he,a as De,A as be,B as $a,D as Va}from"./keyboard.constants-D1KJQ2-m.js";import{g as za}from"./id.utils-DsO5Uws7.js";import{u as Ua}from"./useGetOverlayLayerLevel-58-DKw2q.js";import{A as Xa}from"./AssistiveText-BxCbDzgx.js";import{D as Ja}from"./Dropdown-gl9ywLfs.js";import{L as Za}from"./Label-D0i8h8mW.js";import{a as Qa,B as en,c as tn,f as ae}from"./picker.utils-DjjJelvJ.js";import{c as an}from"./string.utils-B_KtMSwu.js";import{B as Bt}from"./Button-_rXpPC0C.js";import{D as xt}from"./Divider-BVZUrQ0d.js";import{I as J}from"./IconButton-DQz4OE3W.js";import{c as ne}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-SJxAb3-7.js";import"./Link-jXW408Ax.js";import"./link.constants-kcvANsJQ.js";import"./dom.constants-Bk0jVzGk.js";import"./keyboard.constants-DMoGODOQ.js";import"./useAnimatedMount-_zPBpYOt.js";import"./useScrollEvent-BvD0VCKE.js";import"./Overlay-CrHinNo6.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./RequiredIndicator-DnK9V5Hr.js";import"./common-button.constants-DjIinK9B.js";import"./Badge-BzTimTr_.js";import"./IconButton.module-CR53g8c2.js";const nn={"rte-date-picker":"_rte-date-picker_1e0u2_1"},on="_weekday_1uive_106",D={"visually-hidden":"_visually-hidden_1uive_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_1uive_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1uive_32","nav-left":"_nav-left_1uive_46","nav-right":"_nav-right_1uive_47","month-label":"_month-label_1uive_62","today-button-wrapper":"_today-button-wrapper_1uive_92","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1uive_97",weekday:on,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1uive_118","calendar-divider":"_calendar-divider_1uive_124","day-row":"_day-row_1uive_128","day-cell":"_day-cell_1uive_135","day-cell__label":"_day-cell__label_1uive_169","day-cell__surface":"_day-cell__surface_1uive_173","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1uive_288","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1uive_302","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1uive_303","compact-row":"_compact-row_1uive_310","month-cell":"_month-cell_1uive_316","month-cell__label":"_month-cell__label_1uive_351","year-cell":"_year-cell_1uive_413","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1uive_500"},va=({isOpen:d,currentValue:l,hasActions:n,updateFullDate:i,updateDisplayedDate:s,onValidate:b,onCancel:g,displayValue:R,minDate:A,maxDate:_,disabledDates:S,onChange:W,hasTodayButton:O,todayText:Be})=>{const[k,L]=y.useState(x.DAY),z=y.useRef(null),[xe,ke]=y.useState(null),[tt,Te]=y.useState(null);Da(z,d,k);const{viewDate:T,setViewDate:U,getNextDateForDayNavigation:at,getNextDateForCompactNavigation:nt}=ba(l),[q,ie]=y.useState(null),[v,I]=y.useState(l??T),[$]=y.useState(l),Ee=y.useMemo(()=>fa(),[]),Re=vt({date:new Date,minDate:A,maxDate:_,disabledDates:S}),M=y.useMemo(()=>({minDate:A,maxDate:_,disabledDates:S}),[A,_,S]),se=t=>{const a=at(t);Q(a)},le=(t,a)=>{const p=nt(t,a);Q(p)},Q=t=>{const a=Ca({anchorDay:tt,viewDate:t,constraints:M});a!==null&&(ie(a),I(a),s(a))},Se=y.useCallback(()=>{const t=Ba({textValue:R.split(" ").join(""),constraints:M,pendingDate:q,selectedDate:l});U(t.viewDate),Te(t.monthNavigationAnchorDay)},[R,q,l,M,U]),ce=y.useMemo(()=>{const t=T??l??new Date,a=k;return k===x.DAY?an(xa(t)):a===x.MONTH?ka(t):Ta(t)},[k,T,l]),ee=y.useMemo(()=>Ea({viewDate:T,selectedDate:q??l,minDate:A,maxDate:_,disabledDates:S}),[q,l,T,A,_,S]),N=y.useMemo(()=>Ra({viewDate:T,selectedDate:q??l,minDate:A,maxDate:_,disabledDates:S}),[q,l,T,A,_,S]),te=y.useMemo(()=>Sa({viewDate:T,selectedDate:q??l,minDate:A,maxDate:_,disabledDates:S}),[q,l,T,A,_,S]),K=()=>{k===x.DAY?(L(x.MONTH),pe()):k===x.MONTH?(L(x.YEAR),ve()):(L(x.DAY),X())},de=t=>{const a=Ia({date:t,constraints:M});if(a!==null)if(n)s(a),ie(a),U(a),I(a),Te(a.getDate());else{i(a),ke(a),W==null||W(a),b==null||b();return}},ue=t=>{const a=new Date(T.getFullYear(),t,1);U(a),I(a),L(x.DAY),X()},Fe=t=>{const a=new Date(t,T.getMonth(),1);U(a),I(a),L(x.MONTH),pe()},Ae=t=>{const a=q??l;return a!==null&&ht(t,a)},ot=()=>{const t=new Date;He(t)||(de(t),L(x.DAY),n&&X())},_e=t=>{if(t.key==="Escape"){g==null||g();return}const a=k;a===x.DAY?w(t):a===x.MONTH?V(t):ye(t)},w=t=>{if(!me(t.target))return;if(t.stopPropagation(),[bt,ft].includes(t.key)){t.preventDefault();const p=v,c=ee.find(u=>ht(u.date,p));c&&!c.isDisabled&&de(p);return}[we,he,De,be].includes(t.key)&&(t.preventDefault(),rt(t.key))},V=t=>{if(!Ie(t.target))return;if(t.stopPropagation(),[bt,ft].includes(t.key)){t.preventDefault();const p=v.getMonth(),c=N.find(u=>u.monthIndex===p);c&&!c.isDisabled&&ue(p);return}[we,he,De,be].includes(t.key)&&(t.preventDefault(),it(t.key))},ye=t=>{if(!Ce(t.target))return;if(t.stopPropagation(),[bt,ft].includes(t.key)){t.preventDefault();const p=v.getFullYear(),c=te.find(u=>u.year===p);c&&!c.isDisabled&&Fe(p);return}[we,he,De,be].includes(t.key)&&(t.preventDefault(),ge(t.key))},me=t=>t instanceof HTMLElement?t.matches("button.day-cell")&&t.closest(".rte-datepicker-day-grid")!==null:!1,Ie=t=>t instanceof HTMLElement?t.matches("button.month-cell")&&t.closest(".rte-datepicker-month-grid")!==null:!1,Ce=t=>t instanceof HTMLElement?t.matches("button.year-cell")&&t.closest(".rte-datepicker-year-grid")!==null:!1,rt=t=>{const a=ee,p=Et(a,v);if(p<0)return;const c=Dt(t,"day"),u=Math.abs(c)===7?7:1,h=c>0?1:-1;let f=p+c;for(;f>=0&&f<a.length&&a[f].isDisabled;)f+=h*u;if(f<0||f>=a.length){const C=Ha(Na(v,c));if(He(C))return;Y(C),X();return}const E=a[f].date;qa(E,T)?I(E):Y(E),X()},it=t=>{const a=N,p=v.getMonth(),c=a.findIndex(ut=>ut.monthIndex===p);if(c<0)return;const u=Dt(t,"monthYear"),h=Ma(v,u);if(h.getFullYear()!==T.getFullYear()){Y(h),pe();return}const f=3,E=a.length;let C=qe({currentIndex:c,key:t,columnCount:f,cellCount:E}),G=0;for(;C!==null&&a[C].isDisabled&&G<E;)C=qe({currentIndex:C,key:t,columnCount:f,cellCount:E}),G+=1;if(C===null||a[C].isDisabled)return;const Ne=a[C].monthIndex;I(new Date(T.getFullYear(),Ne,1)),pe()},ge=t=>{const a=te,p=v.getFullYear(),c=a.findIndex(mt=>mt.year===p);if(c<0)return;const u=Dt(t,"monthYear"),h=p+u;if(!a.map(mt=>mt.year).includes(h)){Y(new Date(h,0,1)),ve();return}const E=3,C=a.length;let G=qe({currentIndex:c,key:t,columnCount:E,cellCount:C}),Ne=0;for(;G!==null&&a[G].isDisabled&&Ne<C;)G=qe({currentIndex:G,key:t,columnCount:E,cellCount:C}),Ne+=1;if(G===null||a[G].isDisabled)return;const ut=a[G].year;I(new Date(ut,0,1)),ve()},He=t=>vt({date:t,...M}),X=()=>{et(()=>{const t=z.current,a=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},pe=()=>{et(()=>{const t=z.current,a=t==null?void 0:t.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},ve=()=>{et(()=>{const t=z.current,a=t==null?void 0:t.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},st=()=>{b==null||b();const t=q??l;ke(t),ie(null),i(t)},lt=(t,a)=>ht(t,a)?0:-1,ct=t=>t===v.getMonth()?0:-1,dt=t=>t===v.getFullYear()?0:-1,Y=t=>{const a=M;let p=null;k===x.DAY?p=Ya({focusTargetDay:t,constraints:a}):k===x.MONTH?p=ja({focusTargetMonthStart:t,constraints:a}):p=Pa({focusTargetYear:t.getFullYear(),constraints:a}),p!==null&&(U(p.viewDate),I(p.menuInitialActiveDate))};return y.useEffect(()=>{if(d)Se(),X();else{if(xe)return;if($===null)i(null);else if(!vt({date:$,...M}))s($);else{const t=Fa($,M);t&&i(t)}}},[d,Se,l,s,$,xe,A,_,S,i,M]),y.useEffect(()=>{(()=>{if(k===x.DAY){const a=ee;if(Et(a,v)>=0)return;const c=a.find(u=>!u.isDisabled);c&&I(c.date)}else if(k===x.MONTH){const a=N,p=v.getMonth();if(a.some(u=>u.monthIndex===p&&!u.isDisabled&&T.getFullYear()===v.getFullYear()))return;const c=a.find(u=>!u.isDisabled);c&&I(new Date(T.getFullYear(),c.monthIndex,1))}else{const a=te,p=v.getFullYear();if(a.some(u=>u.year===p&&!u.isDisabled))return;const c=a.find(u=>!u.isDisabled);c&&I(new Date(c.year,0,1))}})()},[T,v,k,ee,N,te]),o.jsx(o.Fragment,{children:o.jsxs("div",{ref:z,className:D["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:_e,children:[o.jsxs("div",{className:D["rte-datepicker-dropdown-header"],children:[o.jsx("div",{className:D["nav-left"],children:k===x.DAY?o.jsxs(o.Fragment,{children:[o.jsx(J,{name:"arrow-double-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":j.navPrevYear,onClick:()=>se("prevYear")}),o.jsx(J,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Mois précédent","data-datepicker-tab":j.navPrevMonth,onClick:()=>se("prevMonth")})]}):k===x.MONTH?o.jsx(J,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":j.navPrevCompact,onClick:()=>le("previous","month")}):o.jsx(J,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":j.navPrevCompact,onClick:()=>le("previous","year")})}),k===x.YEAR?o.jsx("span",{className:ne(D["month-label"],"month-label-static"),children:ce}):o.jsx("button",{className:D["month-label"],onClick:K,"aria-label":`${ce}, afficher les ${k===x.DAY?"mois":"années"}`,"data-datepicker-tab":j.monthLabel,children:ce}),o.jsx("span",{className:D["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:ce}),o.jsx("div",{className:D["nav-right"],children:k===x.DAY?o.jsxs(o.Fragment,{children:[o.jsx(J,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Mois suivant","data-datepicker-tab":j.navNextMonth,onClick:()=>se("nextMonth")}),o.jsx(J,{name:"arrow-double-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":j.navNextYear,onClick:()=>se("nextYear")})]}):k===x.MONTH?o.jsx(J,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":j.navNextCompact,onClick:()=>le("next","month")}):o.jsx(J,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":j.navNextCompact,onClick:()=>le("next","year")})})]}),O&&o.jsx("div",{className:D["today-button-wrapper"],children:o.jsx(Bt,{appearance:"brand",hierarchy:"transparent",onClick:ot,"data-datepicker-tab":j.today,disabled:Re,label:Be,size:"s"})}),k===x.DAY?o.jsxs("div",{className:ne(D["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[o.jsx("div",{className:D["rte-datepicker-weekdays"],role:"row",children:Aa().map((t,a)=>o.jsx("div",{className:D.weekday,role:"columnheader","aria-label":Ee[a],children:t},a))}),o.jsx("div",{className:D["calendar-divider"],"aria-hidden":"true",children:o.jsx(xt,{appearance:"brand"})}),wt(ee,7).map((t,a)=>o.jsx("div",{className:D["day-row"],role:"row","aria-label":`${a}`,children:t.map(p=>o.jsxs("button",{type:"button",className:ne(D["day-cell"],"day-cell"),role:"gridcell","aria-selected":Ae(p.date),onClick:()=>de(p.date),"aria-current":p.isCurrent?"date":void 0,tabIndex:lt(p.date,v),disabled:p.isDisabled,"data-cell-type":p.cellType,"data-datepicker-active":(v==null?void 0:v.toDateString())===p.date.toDateString()||void 0,children:[o.jsx("span",{className:D["day-cell__surface"],"aria-hidden":"true"}),o.jsx("span",{id:`day-label-${p.date.toISOString()}`,className:D["visually-hidden"],children:_a(p.date)}),o.jsx("span",{className:D["day-cell__label"],"aria-hidden":"true",children:p.label})]},p.date.toISOString()))},t[0].date.toISOString()+a))]}):k===x.MONTH?o.jsxs(o.Fragment,{children:[o.jsx(xt,{appearance:"brand"}),o.jsx("p",{className:D["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),o.jsx("div",{className:ne(D["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:wt(N,3).map(t=>o.jsx("div",{className:D["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ne(D["month-cell"],"month-cell"),role:"gridcell","aria-selected":a.isSelected,tabIndex:ct(a.monthIndex),"data-cell-month-index":a.monthIndex,"data-active-date-month":T.getMonth(),"data-active-date-year":v.getFullYear(),"data-active-view-year":T.getFullYear(),"data-datepicker-active":a.monthIndex===v.getMonth()&&T.getFullYear()===v.getFullYear()?!0:void 0,"data-current":a.isCurrent,disabled:a.isDisabled,"data-selected":a.isSelected,onClick:()=>ue(a.monthIndex),children:o.jsx("span",{className:D["month-cell__label"],children:a.label})},a.monthIndex))},t[0].monthIndex))})]}):o.jsxs(o.Fragment,{children:[o.jsx(xt,{appearance:"brand"}),o.jsx("p",{className:D["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),o.jsx("div",{className:ne(D["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:wt(te,3).map(t=>o.jsx("div",{className:D["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ne(D["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(v==null?void 0:v.getFullYear())===a.year||null,"data-current":a.isCurrent,tabIndex:dt(a.year),"data-selected":a.isSelected,"aria-selected":a.isSelected,disabled:a.isDisabled,onClick:()=>Fe(a.year),children:a.label},a.year))},t[0].year))})]}),n&&o.jsxs("div",{className:D["rte-datepicker-dropdown-actions"],children:[o.jsx(Bt,{label:"Annuler",size:"s",variant:"transparent",onClick:g,"data-datepicker-tab":j.cancel}),o.jsx(Bt,{label:"Confirmer",size:"s",variant:"transparent",onClick:st,"data-datepicker-tab":j.confirm})]})]})})};va.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""}}};const rn=/^\d*$/,sn=d=>d.dayDigits===""&&d.monthDigits===""&&d.yearDigits==="",[Ye,je,kt]=wa,H=y.forwardRef(({id:d,label:l,required:n=!1,showLabelRequirement:i=!1,disabled:s=!1,value:b,defaultValue:g,readonly:R=!1,onChange:A,hasActions:_=!0,onCancel:S,onValidate:W,minDate:O,maxDate:Be,disabledDates:k,isError:L,assistiveTextLabel:z,errorMessage:xe,assistiveAppearance:ke="description",showAssistiveIcon:tt=!1,assistiveTextLink:Te,width:T="248px",hasTodayButton:U=!1,todayText:at="Aujourd'hui"},nt)=>{var p;const[q,ie]=y.useState(!1),[v,I]=y.useState(!1),$=d??`datepicker-${za()}`,Ee=L&&xe||z,Re=Ee&&!v,M=`${$}-assistive-text`,se=b!==void 0,le=y.useRef(b??g??null),Q=se?b??null:le.current,{increaseActiveSegmentValue:Se,decreaseActiveSegmentValue:ce,resetActiveSegmentValue:ee,updateDateSegment:N,updateFullDate:te,internalValue:K,displayValue:de,dateState:ue,updateDisplayedDate:Fe}=Oa(Q,{minDate:O,maxDate:Be,disabledDates:k}),{moveToNextSegment:Ae,moveToPreviousSegment:ot,setActiveDateSegment:_e,activeDateSegment:w}=La(),V=y.useRef(A),ye=y.useRef(Q??null);y.useEffect(()=>{V.current=A},[A]),y.useEffect(()=>{ye.current=Q??null},[Q]),y.useEffect(()=>{var c,u;if(K===null&&!sn(ue)){(c=V.current)==null||c.call(V,K);return}Qa(ye.current,K)||(ye.current=K,(u=V.current)==null||u.call(V,K))},[K,ue]);const me=y.useRef(null),Ie=y.useRef(null),Ce=y.useRef(null),rt=Ua(me.current),it=()=>{He(),Y(w)},ge=(c=!1)=>{var u;ie(c),I(!1),c&&((u=Ce.current)==null||u.focus({preventScroll:!0}))},He=()=>{s||ie(!0)},X=()=>{s||I(!0)},pe=c=>{const u=c.key;if(c.stopPropagation(),Y(w),[De,be,we,he,$a,Va].includes(u))c.preventDefault(),ve(u);else if(rn.test(u))c.preventDefault(),st(u);else return},ve=c=>{c===he?Ae():c===we?ot():c===De?Se(w):c===be?ce(w):ee(w)},st=c=>{const h=ue[`${w===Ye?"day":w===je?"month":"year"}Digits`];w===kt&&h.length>=4?lt(h,c):ct(h,c)},lt=(c,u)=>{const h=Array.from(c).findIndex(f=>f!=="0");if(h===0){const f=ae(Number(u),w);N(w,f)}else{const f=c.slice(h)+u,E=ae(Math.min(Number(f),gt[w]),w);N(w,E)}},ct=(c,u)=>{if(c.length>=2)if(c[0]==="0"){const h=Number(c[1]+u),f=ae(Math.min(h,gt[w]),w);N(w,f),Ae()}else{const h=ae(Number(u),w);N(w,h)}else{const h=`${c}${u}`,f=ha[w];if(c.length===0&&Number(u)>f){const E=ae(Number(u),w);N(w,E)}else if(h.length===2){const E=ae(Math.min(Number(h),gt[w]),w);N(w,E)}else{const E=ae(Number(u),w);N(w,E)}}},dt=()=>{var f;v&&I(!1);const c=((f=me.current)==null?void 0:f.selectionStart)??0,u=tn(),h=1;c<=u[Ye][h]+1?Y(Ye):c<=u[je][h]+1?Y(je):Y(kt)},Y=y.useCallback(c=>{_e(c);const u=3,h=c===Ye?0:c===je?2+u:0+2*(2+u),f=c===kt?h+4:h+2;et(()=>{var E;(E=me.current)==null||E.setSelectionRange(h,f)})},[_e]),t=()=>{S==null||S(),ge(!0)},a=()=>{W==null||W(),ge(!0)};return y.useEffect(()=>{Y(w)},[w,Y]),o.jsxs("div",{className:nn["rte-date-picker"],style:{minWidth:"248px",width:T},ref:nt,children:[o.jsx(Za,{htmlFor:$,label:l,required:n,showLabelRequirement:i}),o.jsx(Ja,{style:{width:(p=Ie.current)==null?void 0:p.offsetWidth},isList:!1,isOpen:v,onClose:ge,offset:8,overlayLevel:rt,trigger:o.jsx(en,{id:$,ariaDescribedBy:Re?M:void 0,icon:"calendar-month",onFocus:it,isFocused:q,pickerInputRef:me,onOpenPicker:X,value:de,onKeyDown:pe,onMouseUp:dt,onChange:()=>{},fixedWidth:!1,pickerRef:Ie,openButtonRef:Ce,openButtonAriaLabel:Ka(K),isError:L,disabled:s,readOnly:R,required:n}),position:"bottom",children:o.jsx(va,{isOpen:v,currentValue:K,hasActions:_,onValidate:a,onCancel:t,updateDisplayedDate:Fe,updateFullDate:te,displayValue:de,minDate:O,maxDate:Be,disabledDates:k,hasTodayButton:U,todayText:at})}),Re&&o.jsx(Xa,{id:M,label:Ee,appearance:L?"error":ke,showIcon:tt,href:Te})]})});H.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1}},composes:["Omit"]};const Gn={title:"Composants/DatePicker/DatePicker",component:H,tags:["autodocs"]},F={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1},render:d=>{const[l,n]=y.useState(null),i=s=>{n(s)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{children:["Date sélectionnée:"," ",l?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(l):"aucune"]}),o.jsx(H,{...d,value:l,onChange:i})]})}},Pe={args:{...F.args,hasTodayButton:!0,todayText:"Date du jour"},render:F.render,play:async({canvasElement:d})=>{await r.click(B(d).getByRole("button",{name:Z}));const l=await P(),n=B(l),i=n.getByRole("button",{name:"Date du jour"});e(i).toBeEnabled(),await r.click(n.getByRole("button",{name:"Mois précédent"})),await r.click(n.getByRole("button",{name:/afficher les mois/i})),await m(()=>e(l.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(i).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.click(n.getByRole("button",{name:/afficher les années/i})),await m(()=>e(l.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await r.tab({shift:!0}),e(i).toHaveFocus(),await r.tab({shift:!0}),e(n.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await r.tab(),e(i).toHaveFocus();const s=()=>m(()=>e(n.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await r.keyboard("{Enter}"),await s(),await r.tab({shift:!0}),e(i).toHaveFocus(),await r.keyboard(" "),await s(),await r.click(i),await s(),await r.click(n.getByRole("button",{name:"Confirmer"})),await m(()=>e(oe(d.querySelector("input"))).toBe(Ga(new Date)))}},Oe={tags:["!autodocs"],args:{...F.args},render:()=>{const d=new Date,l=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1),n=new Date(d.getFullYear(),d.getMonth(),d.getDate()-1);return o.jsxs("div",{children:[o.jsx("section",{"data-case":"default",children:o.jsx(H,{id:"today-default",label:"Date"})}),o.jsx("section",{"data-case":"min",children:o.jsx(H,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:l,defaultValue:l})}),o.jsx("section",{"data-case":"max",children:o.jsx(H,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:n,defaultValue:n})}),o.jsx("section",{"data-case":"disabled",children:o.jsx(H,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[d],defaultValue:n})})]})},play:async({canvasElement:d})=>{for(const l of["default","min","max","disabled"]){const n=d.querySelector(`[data-case="${l}"]`);await r.click(B(n).getByRole("button",{name:Z}));const i=await P(),s=B(i),b=s.queryByRole("button",{name:"Aujourd'hui"});if(await m(()=>{e(i.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),l==="default")e(b).not.toBeInTheDocument();else{e(b).toBeDisabled();const g=i.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await m(()=>e(g).toHaveFocus()),await r.tab({shift:!0}),e(s.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.tab(),e(g).toHaveFocus()}await r.keyboard(fe),await m(()=>e(i).not.toBeInTheDocument())}}},Le={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...F.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:d})=>{await r.click(B(d).getByRole("button",{name:Z}));const l=await P(),n=B(l);Me(n.getByRole("grid",{name:"Calendrier"}),7);const i=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await m(()=>{Rt(n.getByRole("grid",{name:"Calendrier"}),i)});const s=n.getByRole("status");e(s).toHaveAttribute("aria-atomic","true"),e(s).toHaveAttribute("aria-live","polite"),e(s.childElementCount).toBe(0),e(s.closest("button")).toBeNull(),e(n.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(s).toHaveTextContent(/^Mars 2026$/);const b=n.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(B(b).getByText("15")).toBeInTheDocument(),e(B(b).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(n.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(B(n.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(B(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await m(()=>{for(const g of n.getAllByRole("gridcell")){const R=B(g).getByText(/^\d+$/);e(R).toBeVisible(),e(R).toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-label")}}),await m(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await r.keyboard(Tt),await m(()=>{e(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(s).toHaveTextContent("Avril 2026")}),e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await r.keyboard(re),await m(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(s).toHaveTextContent("Mars 2026")}),await r.click(n.getByRole("button",{name:"Mois suivant"})),await m(()=>e(s).toHaveTextContent(/^Avril 2026$/)),e(n.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await r.click(n.getByRole("button",{name:"Année suivante"})),await m(()=>e(s).toHaveTextContent("Avril 2027")),await r.click(n.getByRole("button",{name:"Année précédente"})),await m(()=>e(s).toHaveTextContent("Avril 2026")),await r.click(n.getByRole("button",{name:"Mois précédent"})),await m(()=>e(s).toHaveTextContent("Mars 2026")),await r.click(n.getByRole("button",{name:"Mars 2026, afficher les mois"})),await m(()=>e(s).toHaveTextContent(/^2026$/)),Me(n.getByRole("grid",{name:"Mois"}),3),await r.click(n.getByRole("button",{name:"Année suivante"})),await m(()=>e(s).toHaveTextContent(/^2027$/)),await r.click(n.getByRole("button",{name:"Année précédente"})),await m(()=>e(s).toHaveTextContent(/^2026$/)),n.getByRole("gridcell",{name:"mars"}).focus(),e(n.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const g of["février","janvier","décembre"])await r.keyboard(re),await m(()=>e(n.getByRole("gridcell",{name:g})).toHaveFocus());e(s).toHaveTextContent(/^2025$/),await r.click(n.getByRole("button",{name:"2025, afficher les années"})),await m(()=>e(s).toHaveTextContent("2020 – 2030")),Me(n.getByRole("grid",{name:"Années"}),3),await r.click(n.getByRole("button",{name:"Décennie suivante"})),await m(()=>e(s).toHaveTextContent("2030 – 2040")),await r.click(n.getByRole("button",{name:"Décennie précédente"})),await m(()=>e(s).toHaveTextContent("2020 – 2030")),n.getByRole("gridcell",{name:"2025"}).focus();for(let g=2024;g>=2019;g--)await r.keyboard(re),await m(()=>e(n.getByRole("gridcell",{name:String(g)})).toHaveFocus());e(s).toHaveTextContent("2010 – 2020"),e(l.querySelector('[aria-live="polite"]')).toBe(s),await r.click(n.getByRole("gridcell",{name:"2019"})),await r.click(n.getByRole("gridcell",{name:"mars"})),await m(()=>{const g=n.getByRole("grid",{name:"Calendrier"});Me(g,7),Rt(g,i)})}},Ke={args:{...F.args,disabled:!0}},Ge={args:{...F.args,isError:!0},play:async({canvasElement:d})=>{const l=B(d);e(l.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},We={args:{...F.args,value:void 0},render:d=>{const{value:l,...n}=d;return o.jsx(H,{...n,defaultValue:new Date(2026,5,15)})}},$e={tags:["!autodocs"],args:{...F.args,value:null},render:d=>{const[l,n]=y.useState(null),i=s=>{n(s)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",l?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(l):"aucune"]}),o.jsx(H,{...d,value:l,onChange:i})]})},play:async({canvasElement:d})=>{Wa(),await r.tab();for(const n of"15062023")await r.keyboard(n);const l=d.querySelector("input");e(oe(l)).toBe("15/06/2023"),await r.keyboard(Qe),e(oe(l)).toBe("15/06/2022"),await r.keyboard(pt),e(oe(l)).toBe("15/06/2023"),await r.keyboard(re),await r.keyboard(pt),e(oe(l)).toBe("15/07/2023"),await r.keyboard(re),await r.keyboard(pt),e(oe(l)).toBe("16/07/2023"),await r.keyboard(Tt),await r.keyboard(Qe),await r.keyboard(Qe),e(oe(l)).toBe("16/05/2023")}},Ve={args:{...F.args,value:null},render:d=>{const[l,n]=y.useState(new Date(2026,5,10));return o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx("button",{onClick:()=>n(new Date(2026,5,22)),children:"Set to 22/06/2026"}),o.jsx("button",{onClick:()=>n(null),children:"Clear"})]}),o.jsx(H,{...d,value:l,onChange:n})]})}},ze={tags:["skip-ci","!autodocs"],args:{...F.args,value:null,hasActions:!0},render:d=>{const[l,n]=y.useState(null),i=s=>{n(s)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",l?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(l):"aucune"]}),o.jsx(H,{...d,value:l,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:Z});await r.click(n);let i=await P(),s=i.querySelector("[role='dialog']");e(s).toBeInTheDocument();const b=i.querySelectorAll(".day-cell");e(b.length).toBeGreaterThan(0),await r.click(b[10]),await r.click(B(i).getByRole("button",{name:/confirmer/i})),await m(()=>{e(s).not.toBeInTheDocument()}),await r.click(n),i=await P(),s=i.querySelector("[role='dialog']"),e(s).toBeInTheDocument();const g=i.querySelector(".day-cell[data-datepicker-active='true']");e(g).toBeInTheDocument(),e(g).toHaveFocus(),await r.keyboard("{Escape}")}},Ue={tags:["!autodocs"],args:{...F.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:d})=>{await r.click(B(d).getByRole("button",{name:Z}));const l=await P(),n=B(l),i=n.getByRole("gridcell",{selected:!0}),s=n.getByRole("button",{name:/^année suivante$/i});e(n.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await m(()=>e(i).toHaveFocus()),await r.tab({shift:!0}),await m(()=>e(s).toHaveFocus()),await r.tab(),await m(()=>e(i).toHaveFocus())}},Xe={tags:["skip-ci","!autodocs"],args:{...F.args,value:null,hasActions:!0},render:d=>{const[l,n]=y.useState(null),i=s=>{n(s)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",l?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(l):"aucune"]}),o.jsx(H,{...d,value:l,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:Z});await r.click(n);let i=await P();await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const s=B(i);e(s.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const b=i.querySelector('[data-datepicker-tab="month-label"]');e(b).toBeTruthy(),await r.click(b),await m(()=>{e(i.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(i.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(s.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(s.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(s.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(s.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const g=i.querySelector('[data-datepicker-tab="month-label"]');e(g).toBeTruthy(),await r.click(g),await m(()=>{e(i.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(i.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(s.getByText("Sélectionner une année")).toBeInTheDocument(),e(s.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(i.querySelector(".month-label-static")).toBeInTheDocument(),e(i.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(i.querySelectorAll(".year-cell").length).toBe(11),await r.keyboard(fe),await m(()=>{e(i).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),i=await P(),await m(()=>{const O=i.querySelector('.day-cell[data-datepicker-active="true"]');e(O).toBeInTheDocument(),e(O).toHaveFocus()});const R=i.querySelector('.day-cell[data-datepicker-active="true"]');await r.tab();const A=B(i).getByRole("button",{name:/^annuler$/i});e(A).toHaveFocus(),await r.keyboard(Qe),e(A).toHaveFocus(),await r.tab({shift:!0}),e(R).toHaveFocus(),await r.keyboard(Tt),await m(()=>{const O=i.querySelector('.day-cell[data-datepicker-active="true"]');e(O).toBeInTheDocument(),e(O).toHaveFocus(),e(O).not.toBe(R)}),await r.keyboard(fe),await m(()=>{e(i).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),i=await P();const _=i.querySelector('[data-datepicker-tab="month-label"]');e(_).toBeTruthy(),await r.click(_),await m(()=>{e(i.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const S=i.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(S).toBeTruthy(),await m(()=>{e(S).toHaveFocus()}),await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab({shift:!0}),e(S).toHaveFocus();const W=B(i).getByRole("button",{name:/année suivante/i});await r.tab({shift:!0}),e(W).toHaveFocus(),await r.tab(),e(S).toHaveFocus()}},Je={tags:["!autodocs"],args:{...F.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:d=>{const[l,n]=y.useState(null),i=s=>{n(s)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",l?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(l):"aucune"]}),o.jsx(H,{...d,value:l,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:Z});n.focus(),await r.tab({shift:!0}),await r.tab({shift:!0});for(const R of"03012020")await r.keyboard(R);await r.click(n);let i=await P(),s=i.querySelector("[role='dialog']");e(s).toBeInTheDocument(),await m(()=>{const R=i.querySelector('.day-cell[data-datepicker-active="true"]');e(R).toBeInTheDocument(),e(R).toHaveFocus()});const b=i.querySelectorAll(".day-cell[disabled]");e(b.length).toBe(2),await r.keyboard(fe),await m(()=>{e(s).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.tab({shift:!0}),await r.tab({shift:!0}),await r.keyboard(yt),await r.keyboard(re),await r.keyboard(yt),await r.keyboard(re),await r.keyboard(yt);for(const R of"20082024")await r.keyboard(R);await r.click(n),i=await P(),s=i.querySelector("[role='dialog']"),e(s).toBeInTheDocument(),await m(()=>{const R=i.querySelector('.day-cell[data-datepicker-active="true"]');e(R).toBeInTheDocument(),e(R).toHaveFocus()});const g=i.querySelectorAll(".day-cell[disabled]");e(g.length).toBe(7),await r.keyboard(fe),await m(()=>{e(s).not.toBeInTheDocument(),e(n).toHaveFocus()})}},Ze={tags:["!autodocs"],args:{...F.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:d=>{const[l,n]=y.useState(null),i=s=>{n(s)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",l?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(l):"aucune"]}),o.jsx(H,{...d,value:l,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:Z});n.focus(),await r.tab({shift:!0}),await r.tab({shift:!0});for(const g of"14062023")await r.keyboard(g);await r.click(n);const i=await P(),s=i.querySelector("[role='dialog']");e(s).toBeInTheDocument(),await m(()=>{const g=i.querySelector('.day-cell[data-datepicker-active="true"]');e(g).toBeInTheDocument(),e(g).toHaveFocus()});const b=i.querySelectorAll(".day-cell[disabled]");e(b.length).toBe(2)}};var St,Ft,At;F.parameters={...F.parameters,docs:{...(St=F.parameters)==null?void 0:St.docs,source:{originalSource:`{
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
    hasTodayButton: false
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
}`,...(At=(Ft=F.parameters)==null?void 0:Ft.docs)==null?void 0:At.source}}};var _t,It,Ct;Pe.parameters={...Pe.parameters,docs:{...(_t=Pe.parameters)==null?void 0:_t.docs,source:{originalSource:`{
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
}`,...(Ct=(It=Pe.parameters)==null?void 0:It.docs)==null?void 0:Ct.source}}};var Ht,Nt,qt;Oe.parameters={...Oe.parameters,docs:{...(Ht=Oe.parameters)==null?void 0:Ht.docs,source:{originalSource:`{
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
}`,...(qt=(Nt=Oe.parameters)==null?void 0:Nt.docs)==null?void 0:qt.source}}};var Mt,Yt,jt;Le.parameters={...Le.parameters,docs:{...(Mt=Le.parameters)==null?void 0:Mt.docs,source:{originalSource:`{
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
}`,...(jt=(Yt=Le.parameters)==null?void 0:Yt.docs)==null?void 0:jt.source}}};var Pt,Ot,Lt;Ke.parameters={...Ke.parameters,docs:{...(Pt=Ke.parameters)==null?void 0:Pt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(Lt=(Ot=Ke.parameters)==null?void 0:Ot.docs)==null?void 0:Lt.source}}};var Kt,Gt,Wt;Ge.parameters={...Ge.parameters,docs:{...(Kt=Ge.parameters)==null?void 0:Kt.docs,source:{originalSource:`{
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
}`,...(Wt=(Gt=Ge.parameters)==null?void 0:Gt.docs)==null?void 0:Wt.source}}};var $t,Vt,zt;We.parameters={...We.parameters,docs:{...($t=We.parameters)==null?void 0:$t.docs,source:{originalSource:`{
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
}`,...(zt=(Vt=We.parameters)==null?void 0:Vt.docs)==null?void 0:zt.source}}};var Ut,Xt,Jt;$e.parameters={...$e.parameters,docs:{...(Ut=$e.parameters)==null?void 0:Ut.docs,source:{originalSource:`{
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
}`,...(Jt=(Xt=$e.parameters)==null?void 0:Xt.docs)==null?void 0:Jt.source}}};var Zt,Qt,ea;Ve.parameters={...Ve.parameters,docs:{...(Zt=Ve.parameters)==null?void 0:Zt.docs,source:{originalSource:`{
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
}`,...(ea=(Qt=Ve.parameters)==null?void 0:Qt.docs)==null?void 0:ea.source}}};var ta,aa,na;ze.parameters={...ze.parameters,docs:{...(ta=ze.parameters)==null?void 0:ta.docs,source:{originalSource:`{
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
}`,...(na=(aa=ze.parameters)==null?void 0:aa.docs)==null?void 0:na.source}}};var oa,ra,ia;Ue.parameters={...Ue.parameters,docs:{...(oa=Ue.parameters)==null?void 0:oa.docs,source:{originalSource:`{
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
}`,...(ia=(ra=Ue.parameters)==null?void 0:ra.docs)==null?void 0:ia.source}}};var sa,la,ca;Xe.parameters={...Xe.parameters,docs:{...(sa=Xe.parameters)==null?void 0:sa.docs,source:{originalSource:`{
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
}`,...(ca=(la=Xe.parameters)==null?void 0:la.docs)==null?void 0:ca.source}}};var da,ua,ma;Je.parameters={...Je.parameters,docs:{...(da=Je.parameters)==null?void 0:da.docs,source:{originalSource:`{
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
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    for (const digit of "03012020") {
      await userEvent.keyboard(digit);
    }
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
}`,...(ma=(ua=Je.parameters)==null?void 0:ua.docs)==null?void 0:ma.source}}};var pa,ya,ga;Ze.parameters={...Ze.parameters,docs:{...(pa=Ze.parameters)==null?void 0:pa.docs,source:{originalSource:`{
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
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    for (const digit of "14062023") {
      await userEvent.keyboard(digit);
    }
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
}`,...(ga=(ya=Ze.parameters)==null?void 0:ya.docs)==null?void 0:ga.source}}};const Wn=["Default","TodayButton","TodayButtonConstraints","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates"];export{Le as AccessibleDateAnnouncements,Ve as ControlledPropUpdate,F as Default,Ke as Disabled,Ze as DisabledDates,Ge as Error,Xe as TabNavigation,Ue as TabNavigationSkipsDisabled,Pe as TodayButton,Oe as TodayButtonConstraints,$e as TypingDate,We as UncontrolledDefaultValue,ze as WithAction,Je as WithMinMax,Wn as __namedExportsOrder,Gn as default};
