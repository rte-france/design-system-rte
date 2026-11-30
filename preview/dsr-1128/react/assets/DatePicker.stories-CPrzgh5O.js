import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{b as kt,c as re,d as fe,e as Ze,f as pt,g as yt}from"./keyboard-test.constants-CzExugF2.js";import{D as x,c as j,a as va,d as gt,e as Da}from"./timepicker.constants-CxjiEh1r.js";import{u as ha,a as ba,g as fa,i as wt,r as Ba,b as xa,c as Ta,d as ka,e as Ea,f as Ra,h as Sa,j as Aa,k as Fa,l as vt,m as Ia,n as Et,o as Dt,p as _a,t as Ca,q as ht,s as Ha,v as Na,w as Ma,x as qa,y as Ne,z as Ya,A as ja,B as Pa,C as Oa,D as La,E as Ka,F as J,G as P,H as Me,I as Rt,J as oe,K as Ga}from"./DatePicker.stories.util-Buu4Vrq6.js";import{u as r,w as B,a as m,e}from"./index-4rjIhT2C.js";import{r as y}from"./index-G8LIXM5I.js";import{f as Wa}from"./testing.utils-DmLcTX3r.js";import{w as Qe}from"./animation-DwV-fHIC.js";import{E as bt,S as ft,b as ve,c as De,a as he,A as be,B as $a,D as Va}from"./keyboard.constants-D1KJQ2-m.js";import{g as za}from"./id.utils-DsO5Uws7.js";import{u as Ua}from"./useGetOverlayLayerLevel-58-DKw2q.js";import{L as Xa,A as Ja}from"./Label-_Lstalw-.js";import{D as Za}from"./Dropdown-Dj0-4aUy.js";import{a as Qa,B as en,c as tn,f as ae}from"./picker.utils-B6VZfSl9.js";import{c as an}from"./string.utils-B_KtMSwu.js";import{B as Bt}from"./Button-C0FxBjL6.js";import{D as xt}from"./Divider-BVZUrQ0d.js";import{I as X}from"./IconButton-B1jvMDIw.js";import{c as ne}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-DBkoQNiA.js";import"./Link-mw5rZREw.js";import"./link.constants-kcvANsJQ.js";import"./RequiredIndicator-Bmv51wvd.js";import"./dom.constants-Bk0jVzGk.js";import"./keyboard.constants-DMoGODOQ.js";import"./useAnimatedMount-_zPBpYOt.js";import"./useScrollEvent-BvD0VCKE.js";import"./Overlay-B0BqutDu.js";import"./index-DML4njjH.js";import"./index-BLHw34Di.js";import"./common-button.constants-DjIinK9B.js";import"./Badge-DUkuUEsZ.js";import"./IconButton.module-CR53g8c2.js";const nn={"rte-date-picker":"_rte-date-picker_1e0u2_1"},on="_weekday_gltnx_101",f={"visually-hidden":"_visually-hidden_gltnx_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_gltnx_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_gltnx_32","nav-left":"_nav-left_gltnx_46","nav-right":"_nav-right_gltnx_47","month-label":"_month-label_gltnx_62","rte-datepicker-weekdays":"_rte-datepicker-weekdays_gltnx_92",weekday:on,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_gltnx_113","calendar-divider":"_calendar-divider_gltnx_119","day-row":"_day-row_gltnx_123","day-cell":"_day-cell_gltnx_130","day-cell__label":"_day-cell__label_gltnx_164","day-cell__surface":"_day-cell__surface_gltnx_168","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_gltnx_283","rte-datepicker-month-grid":"_rte-datepicker-month-grid_gltnx_297","rte-datepicker-year-grid":"_rte-datepicker-year-grid_gltnx_298","compact-row":"_compact-row_gltnx_305","month-cell":"_month-cell_gltnx_311","month-cell__label":"_month-cell__label_gltnx_346","year-cell":"_year-cell_gltnx_408","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_gltnx_495"},wa=({isOpen:d,currentValue:s,hasActions:n,updateFullDate:i,updateDisplayedDate:l,onValidate:h,onCancel:g,displayValue:R,minDate:F,maxDate:I,disabledDates:S,onChange:W,hasTodayButton:O,todayText:Be})=>{const[T,L]=y.useState(x.DAY),z=y.useRef(null),[xe,Te]=y.useState(null),[et,ke]=y.useState(null);ha(z,d,T);const{viewDate:k,setViewDate:U,getNextDateForDayNavigation:tt,getNextDateForCompactNavigation:at}=ba(s),[M,ie]=y.useState(null),[w,_]=y.useState(s??k),[$]=y.useState(s),Ee=y.useMemo(()=>fa(),[]),Re=wt({date:new Date,minDate:F,maxDate:I,disabledDates:S}),q=y.useMemo(()=>({minDate:F,maxDate:I,disabledDates:S}),[F,I,S]),se=t=>{const a=tt(t);Z(a)},le=(t,a)=>{const p=at(t,a);Z(p)},Z=t=>{const a=Ca({anchorDay:et,viewDate:t,constraints:q});a!==null&&(ie(a),_(a),l(a))},Se=y.useCallback(()=>{const t=Ba({textValue:R.split(" ").join(""),constraints:q,pendingDate:M,selectedDate:s});U(t.viewDate),ke(t.monthNavigationAnchorDay)},[R,M,s,q,U]),ce=y.useMemo(()=>{const t=k??s??new Date,a=T;return T===x.DAY?an(xa(t)):a===x.MONTH?Ta(t):ka(t)},[T,k,s]),Q=y.useMemo(()=>Ea({viewDate:k,selectedDate:M??s,minDate:F,maxDate:I,disabledDates:S}),[M,s,k,F,I,S]),N=y.useMemo(()=>Ra({viewDate:k,selectedDate:M??s,minDate:F,maxDate:I,disabledDates:S}),[M,s,k,F,I,S]),ee=y.useMemo(()=>Sa({viewDate:k,selectedDate:M??s,minDate:F,maxDate:I,disabledDates:S}),[M,s,k,F,I,S]),K=()=>{T===x.DAY?(L(x.MONTH),pe()):T===x.MONTH?(L(x.YEAR),we()):(L(x.DAY),te())},de=t=>{const a=_a({date:t,constraints:q});if(a!==null)if(n)l(a),ie(a),U(a),_(a),ke(a.getDate());else{i(a),Te(a),W==null||W(a),h==null||h();return}},ue=t=>{const a=new Date(k.getFullYear(),t,1);U(a),_(a),L(x.DAY),te()},Ae=t=>{const a=new Date(t,k.getMonth(),1);U(a),_(a),L(x.MONTH),pe()},Fe=t=>{const a=M??s;return a!==null&&Dt(t,a)},nt=()=>{de(new Date),L(x.DAY)},Ie=t=>{if(t.key==="Escape"){g==null||g();return}const a=T;a===x.DAY?v(t):a===x.MONTH?V(t):ye(t)},v=t=>{if(!me(t.target))return;if(t.stopPropagation(),[bt,ft].includes(t.key)){t.preventDefault();const p=w,c=Q.find(u=>Dt(u.date,p));c&&!c.isDisabled&&de(p);return}[ve,De,he,be].includes(t.key)&&(t.preventDefault(),ot(t.key))},V=t=>{if(!_e(t.target))return;if(t.stopPropagation(),[bt,ft].includes(t.key)){t.preventDefault();const p=w.getMonth(),c=N.find(u=>u.monthIndex===p);c&&!c.isDisabled&&ue(p);return}[ve,De,he,be].includes(t.key)&&(t.preventDefault(),rt(t.key))},ye=t=>{if(!Ce(t.target))return;if(t.stopPropagation(),[bt,ft].includes(t.key)){t.preventDefault();const p=w.getFullYear(),c=ee.find(u=>u.year===p);c&&!c.isDisabled&&Ae(p);return}[ve,De,he,be].includes(t.key)&&(t.preventDefault(),ge(t.key))},me=t=>t instanceof HTMLElement?t.matches("button.day-cell")&&t.closest(".rte-datepicker-day-grid")!==null:!1,_e=t=>t instanceof HTMLElement?t.matches("button.month-cell")&&t.closest(".rte-datepicker-month-grid")!==null:!1,Ce=t=>t instanceof HTMLElement?t.matches("button.year-cell")&&t.closest(".rte-datepicker-year-grid")!==null:!1,ot=t=>{const a=Q,p=Et(a,w);if(p<0)return;const c=ht(t,"day"),u=Math.abs(c)===7?7:1,D=c>0?1:-1;let b=p+c;for(;b>=0&&b<a.length&&a[b].isDisabled;)b+=D*u;if(b<0||b>=a.length){const C=Ha(Na(w,c));if(it(C))return;Y(C),te();return}const E=a[b].date;Ma(E,k)?_(E):Y(E),te()},rt=t=>{const a=N,p=w.getMonth(),c=a.findIndex(ut=>ut.monthIndex===p);if(c<0)return;const u=ht(t,"monthYear"),D=qa(w,u);if(D.getFullYear()!==k.getFullYear()){Y(D),pe();return}const b=3,E=a.length;let C=Ne({currentIndex:c,key:t,columnCount:b,cellCount:E}),G=0;for(;C!==null&&a[C].isDisabled&&G<E;)C=Ne({currentIndex:C,key:t,columnCount:b,cellCount:E}),G+=1;if(C===null||a[C].isDisabled)return;const He=a[C].monthIndex;_(new Date(k.getFullYear(),He,1)),pe()},ge=t=>{const a=ee,p=w.getFullYear(),c=a.findIndex(mt=>mt.year===p);if(c<0)return;const u=ht(t,"monthYear"),D=p+u;if(!a.map(mt=>mt.year).includes(D)){Y(new Date(D,0,1)),we();return}const E=3,C=a.length;let G=Ne({currentIndex:c,key:t,columnCount:E,cellCount:C}),He=0;for(;G!==null&&a[G].isDisabled&&He<C;)G=Ne({currentIndex:G,key:t,columnCount:E,cellCount:C}),He+=1;if(G===null||a[G].isDisabled)return;const ut=a[G].year;_(new Date(ut,0,1)),we()},it=t=>wt({date:t,...q}),te=()=>{Qe(()=>{const t=z.current,a=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},pe=()=>{Qe(()=>{const t=z.current,a=t==null?void 0:t.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},we=()=>{Qe(()=>{const t=z.current,a=t==null?void 0:t.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');a==null||a.focus()})},st=()=>{h==null||h();const t=M??s;Te(t),ie(null),i(t)},lt=(t,a)=>Dt(t,a)?0:-1,ct=t=>t===w.getMonth()?0:-1,dt=t=>t===w.getFullYear()?0:-1,Y=t=>{const a=q;let p=null;T===x.DAY?p=Ya({focusTargetDay:t,constraints:a}):T===x.MONTH?p=ja({focusTargetMonthStart:t,constraints:a}):p=Pa({focusTargetYear:t.getFullYear(),constraints:a}),p!==null&&(U(p.viewDate),_(p.menuInitialActiveDate))};return y.useEffect(()=>{if(d)Se(),te();else{if(xe)return;if($===null)i(null);else if(!wt({date:$,...q}))l($);else{const t=Aa($,q);t&&i(t)}}},[d,Se,s,l,$,xe,F,I,S,i,q]),y.useEffect(()=>{(()=>{if(T===x.DAY){const a=Q;if(Et(a,w)>=0)return;const c=a.find(u=>!u.isDisabled);c&&_(c.date)}else if(T===x.MONTH){const a=N,p=w.getMonth();if(a.some(u=>u.monthIndex===p&&!u.isDisabled&&k.getFullYear()===w.getFullYear()))return;const c=a.find(u=>!u.isDisabled);c&&_(new Date(k.getFullYear(),c.monthIndex,1))}else{const a=ee,p=w.getFullYear();if(a.some(u=>u.year===p&&!u.isDisabled))return;const c=a.find(u=>!u.isDisabled);c&&_(new Date(c.year,0,1))}})()},[k,w,T,Q,N,ee]),o.jsx(o.Fragment,{children:o.jsxs("div",{ref:z,className:f["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:Ie,children:[o.jsxs("div",{className:f["rte-datepicker-dropdown-header"],children:[o.jsx("div",{className:f["nav-left"],children:T===x.DAY?o.jsxs(o.Fragment,{children:[o.jsx(X,{name:"arrow-double-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":j.navPrevYear,onClick:()=>se("prevYear")}),o.jsx(X,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Mois précédent","data-datepicker-tab":j.navPrevMonth,onClick:()=>se("prevMonth")})]}):T===x.MONTH?o.jsx(X,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Année précédente","data-datepicker-tab":j.navPrevCompact,onClick:()=>le("previous","month")}):o.jsx(X,{name:"arrow-chevron-left",variant:"neutral",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":j.navPrevCompact,onClick:()=>le("previous","year")})}),T===x.YEAR?o.jsx("span",{className:ne(f["month-label"],"month-label-static"),children:ce}):o.jsx("button",{className:f["month-label"],onClick:K,"aria-label":`${ce}, afficher les ${T===x.DAY?"mois":"années"}`,"data-datepicker-tab":j.monthLabel,children:ce}),o.jsx("span",{className:f["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:ce}),o.jsx("div",{className:f["nav-right"],children:T===x.DAY?o.jsxs(o.Fragment,{children:[o.jsx(X,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Mois suivant","data-datepicker-tab":j.navNextMonth,onClick:()=>se("nextMonth")}),o.jsx(X,{name:"arrow-double-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":j.navNextYear,onClick:()=>se("nextYear")})]}):T===x.MONTH?o.jsx(X,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Année suivante","data-datepicker-tab":j.navNextCompact,onClick:()=>le("next","month")}):o.jsx(X,{name:"arrow-chevron-right",variant:"neutral",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":j.navNextCompact,onClick:()=>le("next","year")})})]}),O&&o.jsx("div",{style:{margin:"auto"},children:o.jsx(Bt,{appearance:"brand",hierarchy:"transparent",onClick:nt,"data-datepicker-tab":j.today,disabled:Re,label:Be,size:"s"})}),T===x.DAY?o.jsxs("div",{className:ne(f["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[o.jsx("div",{className:f["rte-datepicker-weekdays"],role:"row",children:Fa().map((t,a)=>o.jsx("div",{className:f.weekday,role:"columnheader","aria-label":Ee[a],children:t},a))}),o.jsx("div",{className:f["calendar-divider"],"aria-hidden":"true",children:o.jsx(xt,{appearance:"brand"})}),vt(Q,7).map((t,a)=>o.jsx("div",{className:f["day-row"],role:"row","aria-label":`${a}`,children:t.map(p=>o.jsxs("button",{type:"button",className:ne(f["day-cell"],"day-cell"),role:"gridcell","aria-selected":Fe(p.date),onClick:()=>de(p.date),"aria-current":p.isCurrent?"date":void 0,tabIndex:lt(p.date,w),disabled:p.isDisabled,"data-cell-type":p.cellType,"data-datepicker-active":(w==null?void 0:w.toDateString())===p.date.toDateString()||void 0,children:[o.jsx("span",{className:f["day-cell__surface"],"aria-hidden":"true"}),o.jsx("span",{id:`day-label-${p.date.toISOString()}`,className:f["visually-hidden"],children:Ia(p.date)}),o.jsx("span",{className:f["day-cell__label"],"aria-hidden":"true",children:p.label})]},p.date.toISOString()))},t[0].date.toISOString()+a))]}):T===x.MONTH?o.jsxs(o.Fragment,{children:[o.jsx(xt,{appearance:"brand"}),o.jsx("p",{className:f["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),o.jsx("div",{className:ne(f["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:vt(N,3).map(t=>o.jsx("div",{className:f["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ne(f["month-cell"],"month-cell"),role:"gridcell","aria-selected":a.isSelected,tabIndex:ct(a.monthIndex),"data-cell-month-index":a.monthIndex,"data-active-date-month":k.getMonth(),"data-active-date-year":w.getFullYear(),"data-active-view-year":k.getFullYear(),"data-datepicker-active":a.monthIndex===w.getMonth()&&k.getFullYear()===w.getFullYear()?!0:void 0,"data-current":a.isCurrent,disabled:a.isDisabled,"data-selected":a.isSelected,onClick:()=>ue(a.monthIndex),children:o.jsx("span",{className:f["month-cell__label"],children:a.label})},a.monthIndex))},t[0].monthIndex))})]}):o.jsxs(o.Fragment,{children:[o.jsx(xt,{appearance:"brand"}),o.jsx("p",{className:f["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),o.jsx("div",{className:ne(f["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:vt(ee,3).map(t=>o.jsx("div",{className:f["compact-row"],role:"row",children:t.map(a=>o.jsx("button",{type:"button",className:ne(f["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(w==null?void 0:w.getFullYear())===a.year||null,"data-current":a.isCurrent,tabIndex:dt(a.year),"data-selected":a.isSelected,"aria-selected":a.isSelected,disabled:a.isDisabled,onClick:()=>Ae(a.year),children:a.label},a.year))},t[0].year))})]}),n&&o.jsxs("div",{className:f["rte-datepicker-dropdown-actions"],children:[o.jsx(Bt,{label:"Annuler",size:"s",variant:"transparent",onClick:g,"data-datepicker-tab":j.cancel}),o.jsx(Bt,{label:"Confirmer",size:"s",variant:"transparent",onClick:st,"data-datepicker-tab":j.confirm})]})]})})};wa.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""}}};const rn=/^\d*$/,sn=d=>d.dayDigits===""&&d.monthDigits===""&&d.yearDigits==="",[qe,Ye,Tt]=va,H=y.forwardRef(({id:d,label:s,required:n=!1,showLabelRequirement:i=!1,disabled:l=!1,value:h,defaultValue:g,readonly:R=!1,onChange:F,hasActions:I=!0,onCancel:S,onValidate:W,minDate:O,maxDate:Be,disabledDates:T,isError:L,assistiveTextLabel:z,errorMessage:xe,assistiveAppearance:Te="description",showAssistiveIcon:et=!1,assistiveTextLink:ke,width:k="248px",hasTodayButton:U=!1,todayText:tt="Aujourd'hui"},at)=>{var p;const[M,ie]=y.useState(!1),[w,_]=y.useState(!1),$=d??`datepicker-${za()}`,Ee=L&&xe||z,Re=Ee&&!w,q=`${$}-assistive-text`,se=h!==void 0,le=y.useRef(h??g??null),Z=se?h??null:le.current,{increaseActiveSegmentValue:Se,decreaseActiveSegmentValue:ce,resetActiveSegmentValue:Q,updateDateSegment:N,updateFullDate:ee,internalValue:K,displayValue:de,dateState:ue,updateDisplayedDate:Ae}=Oa(Z,{minDate:O,maxDate:Be,disabledDates:T}),{moveToNextSegment:Fe,moveToPreviousSegment:nt,setActiveDateSegment:Ie,activeDateSegment:v}=La(),V=y.useRef(F),ye=y.useRef(Z??null);y.useEffect(()=>{V.current=F},[F]),y.useEffect(()=>{ye.current=Z??null},[Z]),y.useEffect(()=>{var c,u;if(K===null&&!sn(ue)){(c=V.current)==null||c.call(V,K);return}Qa(ye.current,K)||(ye.current=K,(u=V.current)==null||u.call(V,K))},[K,ue]);const me=y.useRef(null),_e=y.useRef(null),Ce=y.useRef(null),ot=Ua(me.current),rt=()=>{it(),Y(v)},ge=(c=!1)=>{var u;ie(c),_(!1),c&&((u=Ce.current)==null||u.focus({preventScroll:!0}))},it=()=>{l||ie(!0)},te=()=>{l||_(!0)},pe=c=>{const u=c.key;if(c.stopPropagation(),Y(v),[he,be,ve,De,$a,Va].includes(u))c.preventDefault(),we(u);else if(rn.test(u))c.preventDefault(),st(u);else return},we=c=>{c===De?Fe():c===ve?nt():c===he?Se(v):c===be?ce(v):Q(v)},st=c=>{const D=ue[`${v===qe?"day":v===Ye?"month":"year"}Digits`];v===Tt&&D.length>=4?lt(D,c):ct(D,c)},lt=(c,u)=>{const D=Array.from(c).findIndex(b=>b!=="0");if(D===0){const b=ae(Number(u),v);N(v,b)}else{const b=c.slice(D)+u,E=ae(Math.min(Number(b),gt[v]),v);N(v,E)}},ct=(c,u)=>{if(c.length>=2)if(c[0]==="0"){const D=Number(c[1]+u),b=ae(Math.min(D,gt[v]),v);N(v,b),Fe()}else{const D=ae(Number(u),v);N(v,D)}else{const D=`${c}${u}`,b=Da[v];if(c.length===0&&Number(u)>b){const E=ae(Number(u),v);N(v,E)}else if(D.length===2){const E=ae(Math.min(Number(D),gt[v]),v);N(v,E)}else{const E=ae(Number(u),v);N(v,E)}}},dt=()=>{var b;w&&_(!1);const c=((b=me.current)==null?void 0:b.selectionStart)??0,u=tn(),D=1;c<=u[qe][D]+1?Y(qe):c<=u[Ye][D]+1?Y(Ye):Y(Tt)},Y=y.useCallback(c=>{Ie(c);const u=3,D=c===qe?0:c===Ye?2+u:0+2*(2+u),b=c===Tt?D+4:D+2;Qe(()=>{var E;(E=me.current)==null||E.setSelectionRange(D,b)})},[Ie]),t=()=>{S==null||S(),ge(!0)},a=()=>{W==null||W(),ge(!0)};return y.useEffect(()=>{Y(v)},[v,Y]),o.jsxs("div",{className:nn["rte-date-picker"],style:{minWidth:"248px",width:k},ref:at,children:[o.jsx(Xa,{htmlFor:$,label:s,required:n,showLabelRequirement:i}),o.jsx(Za,{style:{width:(p=_e.current)==null?void 0:p.offsetWidth},isList:!1,isOpen:w,onClose:ge,offset:8,overlayLevel:ot,trigger:o.jsx(en,{id:$,ariaDescribedBy:Re?q:void 0,icon:"calendar-month",onFocus:rt,isFocused:M,pickerInputRef:me,onOpenPicker:te,value:de,onKeyDown:pe,onMouseUp:dt,onChange:()=>{},fixedWidth:!1,pickerRef:_e,openButtonRef:Ce,openButtonAriaLabel:Ka(K),isError:L,disabled:l,readOnly:R,required:n}),position:"bottom",children:o.jsx(wa,{isOpen:w,currentValue:K,hasActions:I,onValidate:a,onCancel:t,updateDisplayedDate:Ae,updateFullDate:ee,displayValue:de,minDate:O,maxDate:Be,disabledDates:T,hasTodayButton:U,todayText:tt})}),Re&&o.jsx(Ja,{id:q,label:Ee,appearance:L?"error":Te,showIcon:et,href:ke})]})});H.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1}},composes:["Omit"]};const Kn={title:"Composants/DatePicker/DatePicker",component:H,tags:["autodocs"]},A={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!0},render:d=>{const[s,n]=y.useState(null),i=l=>{n(l)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(H,{...d,value:s,onChange:i})]})}},je={args:{...A.args,hasTodayButton:!0,todayText:"Date du jour"},render:A.render,play:async({canvasElement:d})=>{await r.click(B(d).getByRole("button",{name:J}));const s=await P(),n=B(s),i=n.getByRole("button",{name:"Date du jour"});e(i).toBeEnabled(),await r.click(n.getByRole("button",{name:"Mois précédent"})),await r.click(n.getByRole("button",{name:/afficher les mois/i})),await m(()=>e(n.getByRole("grid",{name:"Mois"})).toBeInTheDocument()),await m(()=>e(s.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),n.getByRole("button",{name:"Annuler"}).focus(),await r.tab(),e(n.getByRole("button",{name:"Confirmer"})).toHaveFocus(),await r.tab(),e(i).toHaveFocus(),await r.keyboard("{Enter}"),await m(()=>{e(n.getByRole("grid",{name:"Calendrier"})).toBeInTheDocument(),e(n.getByRole("gridcell",{current:"date",selected:!0})).toBeInTheDocument()}),await r.click(n.getByRole("button",{name:"Confirmer"})),await m(()=>e(oe(d.querySelector("input"))).toBe(Ga(new Date)))}},Pe={tags:["!autodocs"],args:{...A.args},render:()=>{const d=new Date,s=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1),n=new Date(d.getFullYear(),d.getMonth(),d.getDate()-1);return o.jsxs("div",{children:[o.jsx("section",{"data-case":"default",children:o.jsx(H,{id:"today-default",label:"Date"})}),o.jsx("section",{"data-case":"min",children:o.jsx(H,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:s,defaultValue:s})}),o.jsx("section",{"data-case":"max",children:o.jsx(H,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:n,defaultValue:n})}),o.jsx("section",{"data-case":"disabled",children:o.jsx(H,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[d],defaultValue:n})})]})},play:async({canvasElement:d})=>{for(const s of["default","min","max","disabled"]){const n=d.querySelector(`[data-case="${s}"]`);await r.click(B(n).getByRole("button",{name:J}));const i=await P(),l=B(i),h=l.queryByRole("button",{name:"Aujourd'hui"});if(await m(()=>{e(i.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),s==="default")e(h).not.toBeInTheDocument();else{e(h).toBeDisabled();const g=i.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await m(()=>e(g).toHaveFocus()),await r.tab({shift:!0}),e(l.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await r.tab(),e(g).toHaveFocus()}await r.keyboard(fe),await m(()=>e(i).not.toBeInTheDocument())}}},Oe={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...A.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:d})=>{await r.click(B(d).getByRole("button",{name:J}));const s=await P(),n=B(s);Me(n.getByRole("grid",{name:"Calendrier"}),7);const i=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await m(()=>{Rt(n.getByRole("grid",{name:"Calendrier"}),i)});const l=n.getByRole("status");e(l).toHaveAttribute("aria-atomic","true"),e(l).toHaveAttribute("aria-live","polite"),e(l.childElementCount).toBe(0),e(l.closest("button")).toBeNull(),e(n.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(l).toHaveTextContent(/^Mars 2026$/);const h=n.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(B(h).getByText("15")).toBeInTheDocument(),e(B(h).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(n.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(B(n.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(B(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await m(()=>{for(const g of n.getAllByRole("gridcell")){const R=B(g).getByText(/^\d+$/);e(R).toBeVisible(),e(R).toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-hidden","true"),e(g).not.toHaveAttribute("aria-label")}}),await m(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await r.keyboard(kt),await m(()=>{e(n.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(l).toHaveTextContent("Avril 2026")}),e(n.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await r.keyboard(re),await m(()=>{e(n.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(l).toHaveTextContent("Mars 2026")}),await r.click(n.getByRole("button",{name:"Mois suivant"})),await m(()=>e(l).toHaveTextContent(/^Avril 2026$/)),e(n.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await r.click(n.getByRole("button",{name:"Année suivante"})),await m(()=>e(l).toHaveTextContent("Avril 2027")),await r.click(n.getByRole("button",{name:"Année précédente"})),await m(()=>e(l).toHaveTextContent("Avril 2026")),await r.click(n.getByRole("button",{name:"Mois précédent"})),await m(()=>e(l).toHaveTextContent("Mars 2026")),await r.click(n.getByRole("button",{name:"Mars 2026, afficher les mois"})),await m(()=>e(l).toHaveTextContent(/^2026$/)),Me(n.getByRole("grid",{name:"Mois"}),3),await r.click(n.getByRole("button",{name:"Année suivante"})),await m(()=>e(l).toHaveTextContent(/^2027$/)),await r.click(n.getByRole("button",{name:"Année précédente"})),await m(()=>e(l).toHaveTextContent(/^2026$/)),n.getByRole("gridcell",{name:"mars"}).focus(),e(n.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const g of["février","janvier","décembre"])await r.keyboard(re),await m(()=>e(n.getByRole("gridcell",{name:g})).toHaveFocus());e(l).toHaveTextContent(/^2025$/),await r.click(n.getByRole("button",{name:"2025, afficher les années"})),await m(()=>e(l).toHaveTextContent("2020 – 2030")),Me(n.getByRole("grid",{name:"Années"}),3),await r.click(n.getByRole("button",{name:"Décennie suivante"})),await m(()=>e(l).toHaveTextContent("2030 – 2040")),await r.click(n.getByRole("button",{name:"Décennie précédente"})),await m(()=>e(l).toHaveTextContent("2020 – 2030")),n.getByRole("gridcell",{name:"2025"}).focus();for(let g=2024;g>=2019;g--)await r.keyboard(re),await m(()=>e(n.getByRole("gridcell",{name:String(g)})).toHaveFocus());e(l).toHaveTextContent("2010 – 2020"),e(s.querySelector('[aria-live="polite"]')).toBe(l),await r.click(n.getByRole("gridcell",{name:"2019"})),await r.click(n.getByRole("gridcell",{name:"mars"})),await m(()=>{const g=n.getByRole("grid",{name:"Calendrier"});Me(g,7),Rt(g,i)})}},Le={args:{...A.args,disabled:!0}},Ke={args:{...A.args,isError:!0},play:async({canvasElement:d})=>{const s=B(d);e(s.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},Ge={args:{...A.args,value:void 0},render:d=>{const{value:s,...n}=d;return o.jsx(H,{...n,defaultValue:new Date(2026,5,15)})}},We={tags:["!autodocs"],args:{...A.args,value:null},render:d=>{const[s,n]=y.useState(null),i=l=>{n(l)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(H,{...d,value:s,onChange:i})]})},play:async({canvasElement:d})=>{Wa(),await r.tab();for(const n of"15062023")await r.keyboard(n);const s=d.querySelector("input");e(oe(s)).toBe("15/06/2023"),await r.keyboard(Ze),e(oe(s)).toBe("15/06/2022"),await r.keyboard(pt),e(oe(s)).toBe("15/06/2023"),await r.keyboard(re),await r.keyboard(pt),e(oe(s)).toBe("15/07/2023"),await r.keyboard(re),await r.keyboard(pt),e(oe(s)).toBe("16/07/2023"),await r.keyboard(kt),await r.keyboard(Ze),await r.keyboard(Ze),e(oe(s)).toBe("16/05/2023")}},$e={args:{...A.args,value:null},render:d=>{const[s,n]=y.useState(new Date(2026,5,10));return o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx("button",{onClick:()=>n(new Date(2026,5,22)),children:"Set to 22/06/2026"}),o.jsx("button",{onClick:()=>n(null),children:"Clear"})]}),o.jsx(H,{...d,value:s,onChange:n})]})}},Ve={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:d=>{const[s,n]=y.useState(null),i=l=>{n(l)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(H,{...d,value:s,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:J});await r.click(n);let i=await P(),l=i.querySelector("[role='dialog']");e(l).toBeInTheDocument();const h=i.querySelectorAll(".day-cell");e(h.length).toBeGreaterThan(0),await r.click(h[10]),await r.click(B(i).getByRole("button",{name:/confirmer/i})),await m(()=>{e(l).not.toBeInTheDocument()}),await r.click(n),i=await P(),l=i.querySelector("[role='dialog']"),e(l).toBeInTheDocument();const g=i.querySelector(".day-cell[data-datepicker-active='true']");e(g).toBeInTheDocument(),e(g).toHaveFocus(),await r.keyboard("{Escape}")}},ze={tags:["!autodocs"],args:{...A.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:d})=>{await r.click(B(d).getByRole("button",{name:J}));const s=await P(),n=B(s),i=n.getByRole("gridcell",{selected:!0}),l=n.getByRole("button",{name:/^année suivante$/i});e(n.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await m(()=>e(i).toHaveFocus()),await r.tab({shift:!0}),await m(()=>e(l).toHaveFocus()),await r.tab(),await m(()=>e(i).toHaveFocus())}},Ue={tags:["skip-ci","!autodocs"],args:{...A.args,value:null,hasActions:!0},render:d=>{const[s,n]=y.useState(null),i=l=>{n(l)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(H,{...d,value:s,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:J});await r.click(n);let i=await P();await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const l=B(i);e(l.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(l.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(l.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(l.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const h=i.querySelector('[data-datepicker-tab="month-label"]');e(h).toBeTruthy(),await r.click(h),await m(()=>{e(i.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(i.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(l.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(l.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(l.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(l.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const g=i.querySelector('[data-datepicker-tab="month-label"]');e(g).toBeTruthy(),await r.click(g),await m(()=>{e(i.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(i.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(l.getByText("Sélectionner une année")).toBeInTheDocument(),e(l.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(l.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(i.querySelector(".month-label-static")).toBeInTheDocument(),e(i.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(i.querySelectorAll(".year-cell").length).toBe(11),await r.keyboard(fe),await m(()=>{e(i).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),i=await P(),await m(()=>{const O=i.querySelector('.day-cell[data-datepicker-active="true"]');e(O).toBeInTheDocument(),e(O).toHaveFocus()});const R=i.querySelector('.day-cell[data-datepicker-active="true"]');await r.tab();const F=B(i).getByRole("button",{name:/^annuler$/i});e(F).toHaveFocus(),await r.keyboard(Ze),e(F).toHaveFocus(),await r.tab({shift:!0}),e(R).toHaveFocus(),await r.keyboard(kt),await m(()=>{const O=i.querySelector('.day-cell[data-datepicker-active="true"]');e(O).toBeInTheDocument(),e(O).toHaveFocus(),e(O).not.toBe(R)}),await r.keyboard(fe),await m(()=>{e(i).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.click(n),i=await P();const I=i.querySelector('[data-datepicker-tab="month-label"]');e(I).toBeTruthy(),await r.click(I),await m(()=>{e(i.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const S=i.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(S).toBeTruthy(),await m(()=>{e(S).toHaveFocus()}),await r.tab(),await m(()=>{e(B(i).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await r.tab({shift:!0}),e(S).toHaveFocus();const W=B(i).getByRole("button",{name:/année suivante/i});await r.tab({shift:!0}),e(W).toHaveFocus(),await r.tab(),e(S).toHaveFocus()}},Xe={tags:["!autodocs"],args:{...A.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:d=>{const[s,n]=y.useState(null),i=l=>{n(l)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(H,{...d,value:s,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:J});n.focus(),await r.tab({shift:!0}),await r.tab({shift:!0});for(const R of"03012020")await r.keyboard(R);await r.click(n);let i=await P(),l=i.querySelector("[role='dialog']");e(l).toBeInTheDocument(),await m(()=>{const R=i.querySelector('.day-cell[data-datepicker-active="true"]');e(R).toBeInTheDocument(),e(R).toHaveFocus()});const h=i.querySelectorAll(".day-cell[disabled]");e(h.length).toBe(2),await r.keyboard(fe),await m(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()}),await r.tab({shift:!0}),await r.tab({shift:!0}),await r.keyboard(yt),await r.keyboard(re),await r.keyboard(yt),await r.keyboard(re),await r.keyboard(yt);for(const R of"20082024")await r.keyboard(R);await r.click(n),i=await P(),l=i.querySelector("[role='dialog']"),e(l).toBeInTheDocument(),await m(()=>{const R=i.querySelector('.day-cell[data-datepicker-active="true"]');e(R).toBeInTheDocument(),e(R).toHaveFocus()});const g=i.querySelectorAll(".day-cell[disabled]");e(g.length).toBe(7),await r.keyboard(fe),await m(()=>{e(l).not.toBeInTheDocument(),e(n).toHaveFocus()})}},Je={tags:["!autodocs"],args:{...A.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:d=>{const[s,n]=y.useState(null),i=l=>{n(l)};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",s?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(s):"aucune"]}),o.jsx(H,{...d,value:s,onChange:i})]})},play:async({canvasElement:d})=>{const n=B(d).getByRole("button",{name:J});n.focus(),await r.tab({shift:!0}),await r.tab({shift:!0});for(const g of"14062023")await r.keyboard(g);await r.click(n);const i=await P(),l=i.querySelector("[role='dialog']");e(l).toBeInTheDocument(),await m(()=>{const g=i.querySelector('.day-cell[data-datepicker-active="true"]');e(g).toBeInTheDocument(),e(g).toHaveFocus()});const h=i.querySelectorAll(".day-cell[disabled]");e(h.length).toBe(2)}};var St,At,Ft;A.parameters={...A.parameters,docs:{...(St=A.parameters)==null?void 0:St.docs,source:{originalSource:`{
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
    hasTodayButton: true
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
}`,...(Ft=(At=A.parameters)==null?void 0:At.docs)==null?void 0:Ft.source}}};var It,_t,Ct;je.parameters={...je.parameters,docs:{...(It=je.parameters)==null?void 0:It.docs,source:{originalSource:`{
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
    await waitFor(() => expect(menu.getByRole("grid", {
      name: "Mois"
    })).toBeInTheDocument());
    await waitFor(() => expect(dropdown.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus());
    menu.getByRole("button", {
      name: "Annuler"
    }).focus();
    await userEvent.tab();
    expect(menu.getByRole("button", {
      name: "Confirmer"
    })).toHaveFocus();
    await userEvent.tab();
    expect(todayButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => {
      expect(menu.getByRole("grid", {
        name: "Calendrier"
      })).toBeInTheDocument();
      expect(menu.getByRole("gridcell", {
        current: "date",
        selected: true
      })).toBeInTheDocument();
    });
    await userEvent.click(menu.getByRole("button", {
      name: "Confirmer"
    }));
    await waitFor(() => expect(normalizedDateInputValue(canvasElement.querySelector("input"))).toBe(formatDate(new Date())));
  }
}`,...(Ct=(_t=je.parameters)==null?void 0:_t.docs)==null?void 0:Ct.source}}};var Ht,Nt,Mt;Pe.parameters={...Pe.parameters,docs:{...(Ht=Pe.parameters)==null?void 0:Ht.docs,source:{originalSource:`{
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
}`,...(Mt=(Nt=Pe.parameters)==null?void 0:Nt.docs)==null?void 0:Mt.source}}};var qt,Yt,jt;Oe.parameters={...Oe.parameters,docs:{...(qt=Oe.parameters)==null?void 0:qt.docs,source:{originalSource:`{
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
}`,...(jt=(Yt=Oe.parameters)==null?void 0:Yt.docs)==null?void 0:jt.source}}};var Pt,Ot,Lt;Le.parameters={...Le.parameters,docs:{...(Pt=Le.parameters)==null?void 0:Pt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(Lt=(Ot=Le.parameters)==null?void 0:Ot.docs)==null?void 0:Lt.source}}};var Kt,Gt,Wt;Ke.parameters={...Ke.parameters,docs:{...(Kt=Ke.parameters)==null?void 0:Kt.docs,source:{originalSource:`{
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
}`,...(Wt=(Gt=Ke.parameters)==null?void 0:Gt.docs)==null?void 0:Wt.source}}};var $t,Vt,zt;Ge.parameters={...Ge.parameters,docs:{...($t=Ge.parameters)==null?void 0:$t.docs,source:{originalSource:`{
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
}`,...(zt=(Vt=Ge.parameters)==null?void 0:Vt.docs)==null?void 0:zt.source}}};var Ut,Xt,Jt;We.parameters={...We.parameters,docs:{...(Ut=We.parameters)==null?void 0:Ut.docs,source:{originalSource:`{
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
}`,...(Jt=(Xt=We.parameters)==null?void 0:Xt.docs)==null?void 0:Jt.source}}};var Zt,Qt,ea;$e.parameters={...$e.parameters,docs:{...(Zt=$e.parameters)==null?void 0:Zt.docs,source:{originalSource:`{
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
}`,...(ea=(Qt=$e.parameters)==null?void 0:Qt.docs)==null?void 0:ea.source}}};var ta,aa,na;Ve.parameters={...Ve.parameters,docs:{...(ta=Ve.parameters)==null?void 0:ta.docs,source:{originalSource:`{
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
}`,...(na=(aa=Ve.parameters)==null?void 0:aa.docs)==null?void 0:na.source}}};var oa,ra,ia;ze.parameters={...ze.parameters,docs:{...(oa=ze.parameters)==null?void 0:oa.docs,source:{originalSource:`{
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
}`,...(ia=(ra=ze.parameters)==null?void 0:ra.docs)==null?void 0:ia.source}}};var sa,la,ca;Ue.parameters={...Ue.parameters,docs:{...(sa=Ue.parameters)==null?void 0:sa.docs,source:{originalSource:`{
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
}`,...(ca=(la=Ue.parameters)==null?void 0:la.docs)==null?void 0:ca.source}}};var da,ua,ma;Xe.parameters={...Xe.parameters,docs:{...(da=Xe.parameters)==null?void 0:da.docs,source:{originalSource:`{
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
}`,...(ma=(ua=Xe.parameters)==null?void 0:ua.docs)==null?void 0:ma.source}}};var pa,ya,ga;Je.parameters={...Je.parameters,docs:{...(pa=Je.parameters)==null?void 0:pa.docs,source:{originalSource:`{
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
}`,...(ga=(ya=Je.parameters)==null?void 0:ya.docs)==null?void 0:ga.source}}};const Gn=["Default","TodayButton","TodayButtonConstraints","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates"];export{Oe as AccessibleDateAnnouncements,$e as ControlledPropUpdate,A as Default,Le as Disabled,Je as DisabledDates,Ke as Error,Ue as TabNavigation,ze as TabNavigationSkipsDisabled,je as TodayButton,Pe as TodayButtonConstraints,We as TypingDate,Ge as UncontrolledDefaultValue,Ve as WithAction,Xe as WithMinMax,Gn as __namedExportsOrder,Kn as default};
