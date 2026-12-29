import{r as p,p as T,j as r,e as re,q as V,c as ye,D as Tt,t as $a,L as za,f as Ua,v as Ga,A as Xa,w as Ja,x as kt,y as Za}from"./iframe-DyJFz-GI.js";import{a as Mt,b as we,d as Ye,e as yt,f as Et,g as Rt}from"./keyboard-test.constants-Dt5VS2yg.js";import{u as Qa,a as en,g as tn,i as At,r as an,b as nn,c as on,d as rn,e as sn,f as ln,h as cn,j as un,k as dn,l as St,m as mn,n as Yt,o as Ct,p as pn,t as yn,q as Ft,s as gn,v as wn,w as vn,x as hn,y as ze,z as Dn,A as bn,B as fn,C as Bn,D as xn,E as Tn,F as W,G as I,H as Ue,I as jt,J as Q,K as Va}from"./DatePicker.stories.util-CyhA4Xpu.js";import{f as kn}from"./testing.utils-DWJWtQDP.js";import{w as gt}from"./animation-DwV-fHIC.js";import{E as _t,S as It,a as He,A as Ne,c as qe,d as Me,B as En,D as Rn}from"./keyboard.constants-BbEVZD1I.js";import{g as An}from"./id.utils-DsO5Uws7.js";import{a as Sn,B as Cn,c as Fn,f as ge}from"./picker.utils-D4-Tl_bH.js";import{c as _n}from"./string.utils-B_KtMSwu.js";import{B as Ht}from"./Button-C7oZ4U1Z.js";import"./preload-helper-Dp1pzeXC.js";const In={"rte-date-picker":"_rte-date-picker_1e0u2_1"},Hn="_weekday_1npcw_106",f={"visually-hidden":"_visually-hidden_1npcw_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_1npcw_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1npcw_32","nav-left":"_nav-left_1npcw_46","nav-right":"_nav-right_1npcw_47","month-label":"_month-label_1npcw_62","today-button-wrapper":"_today-button-wrapper_1npcw_92","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1npcw_97",weekday:Hn,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1npcw_118","calendar-divider":"_calendar-divider_1npcw_124","day-row":"_day-row_1npcw_128","day-cell":"_day-cell_1npcw_135","day-cell__label":"_day-cell__label_1npcw_169","day-cell__surface":"_day-cell__surface_1npcw_173","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1npcw_288","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1npcw_302","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1npcw_303","compact-row":"_compact-row_1npcw_310","month-cell":"_month-cell_1npcw_316","month-cell__label":"_month-cell__label_1npcw_351","year-cell":"_year-cell_1npcw_413","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1npcw_500"},Wa=({isOpen:c,currentValue:i,hasActions:a,cancelText:l,confirmText:s,updateFullDate:w,updateDisplayedDate:v,onValidate:S,onCancel:C,displayValue:ie,minDate:F,maxDate:H,disabledDates:A,onChange:se,hasTodayButton:je,todayText:Pe})=>{const[k,$]=p.useState(T.DAY),te=p.useRef(null),[Oe,Le]=p.useState(null),[wt,Ke]=p.useState(null);Qa(te,c,k);const{viewDate:R,setViewDate:ae,getNextDateForDayNavigation:vt,getNextDateForCompactNavigation:ht}=en(i),[j,Ee]=p.useState(null),[b,P]=p.useState(i??R),[z]=p.useState(i),le=p.useMemo(()=>tn(),[]),ve=At({date:new Date,minDate:F,maxDate:H,disabledDates:A}),O=p.useMemo(()=>({minDate:F,maxDate:H,disabledDates:A}),[F,H,A]),ce=t=>{const n=vt(t);Re(n)},ue=(t,n)=>{const d=ht(t,n);Re(d)},Re=t=>{const n=yn({anchorDay:wt,viewDate:t,constraints:O});n!==null&&(Ee(n),P(n),v(n))},Ge=p.useCallback(()=>{const t=an({textValue:ie.split(" ").join(""),constraints:O,pendingDate:j,selectedDate:i});ae(t.viewDate),Ke(t.monthNavigationAnchorDay)},[ie,j,i,O,ae]),ne=p.useMemo(()=>{const t=R??i??new Date,n=k;return k===T.DAY?_n(nn(t)):n===T.MONTH?on(t):rn(t)},[k,R,i]),U=p.useMemo(()=>sn({viewDate:R,selectedDate:j??i,minDate:F,maxDate:H,disabledDates:A}),[j,i,R,F,H,A]),de=p.useMemo(()=>ln({viewDate:R,selectedDate:j??i,minDate:F,maxDate:H,disabledDates:A}),[j,i,R,F,H,A]),me=p.useMemo(()=>cn({viewDate:R,selectedDate:j??i,minDate:F,maxDate:H,disabledDates:A}),[j,i,R,F,H,A]),Dt=()=>{k===T.DAY?($(T.MONTH),fe()):k===T.MONTH?($(T.YEAR),Fe()):($(T.DAY),ee())},Ae=t=>{const n=pn({date:t,constraints:O});if(n!==null)if(a)v(n),Ee(n),ae(n),P(n),Ke(n.getDate());else{w(n),Le(n),se==null||se(n),S==null||S();return}},Ve=t=>{const n=new Date(R.getFullYear(),t,1);ae(n),P(n),$(T.DAY),ee()},X=t=>{const n=new Date(t,R.getMonth(),1);ae(n),P(n),$(T.MONTH),fe()},he=t=>{const n=j??i;return n!==null&&Ct(t,n)},J=()=>{const t=new Date;be(t)||(Ae(t),$(T.DAY),a&&ee())},Se=t=>{if(t.key==="Escape"){C==null||C();return}const n=k;n===T.DAY?pe(t):n===T.MONTH?We(t):$e(t)},pe=t=>{if(!bt(t.target))return;if(t.stopPropagation(),[_t,It].includes(t.key)){t.preventDefault();const d=b,D=U.find(x=>Ct(x.date,d));D&&!D.isDisabled&&Ae(d);return}[He,Ne,qe,Me].includes(t.key)&&(t.preventDefault(),N(t.key))},We=t=>{if(!Ce(t.target))return;if(t.stopPropagation(),[_t,It].includes(t.key)){t.preventDefault();const d=b.getMonth(),D=de.find(x=>x.monthIndex===d);D&&!D.isDisabled&&Ve(d);return}[He,Ne,qe,Me].includes(t.key)&&(t.preventDefault(),oe(t.key))},$e=t=>{if(!h(t.target))return;if(t.stopPropagation(),[_t,It].includes(t.key)){t.preventDefault();const d=b.getFullYear(),D=me.find(x=>x.year===d);D&&!D.isDisabled&&X(d);return}[He,Ne,qe,Me].includes(t.key)&&(t.preventDefault(),De(t.key))},bt=t=>t instanceof HTMLElement?t.matches("button.day-cell")&&t.closest(".rte-datepicker-day-grid")!==null:!1,Ce=t=>t instanceof HTMLElement?t.matches("button.month-cell")&&t.closest(".rte-datepicker-month-grid")!==null:!1,h=t=>t instanceof HTMLElement?t.matches("button.year-cell")&&t.closest(".rte-datepicker-year-grid")!==null:!1,N=t=>{const n=U,d=Yt(n,b);if(d<0)return;const D=Ft(t,"day"),x=Math.abs(D)===7?7:1,q=D>0?1:-1;let L=d+D;for(;L>=0&&L<n.length&&n[L].isDisabled;)L+=q*x;if(L<0||L>=n.length){const _=gn(wn(b,D));if(be(_))return;xe(_),ee();return}const G=n[L].date;vn(G,R)?P(G):xe(G),ee()},oe=t=>{const n=de,d=b.getMonth(),D=n.findIndex(ke=>ke.monthIndex===d);if(D<0)return;const x=Ft(t,"monthYear"),q=hn(b,x);if(q.getFullYear()!==R.getFullYear()){xe(q),fe();return}const L=3,G=n.length;let _=ze({currentIndex:D,key:t,columnCount:L,cellCount:G}),K=0;for(;_!==null&&n[_].isDisabled&&K<G;)_=ze({currentIndex:_,key:t,columnCount:L,cellCount:G}),K+=1;if(_===null||n[_].isDisabled)return;const Te=n[_].monthIndex;P(new Date(R.getFullYear(),Te,1)),fe()},De=t=>{const n=me,d=b.getFullYear(),D=n.findIndex(m=>m.year===d);if(D<0)return;const x=Ft(t,"monthYear"),q=d+x;if(!n.map(m=>m.year).includes(q)){xe(new Date(q,0,1)),Fe();return}const G=3,_=n.length;let K=ze({currentIndex:D,key:t,columnCount:G,cellCount:_}),Te=0;for(;K!==null&&n[K].isDisabled&&Te<_;)K=ze({currentIndex:K,key:t,columnCount:G,cellCount:_}),Te+=1;if(K===null||n[K].isDisabled)return;const ke=n[K].year;P(new Date(ke,0,1)),Fe()},be=t=>At({date:t,...O}),ee=()=>{gt(()=>{const t=te.current,n=t==null?void 0:t.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');n==null||n.focus()})},fe=()=>{gt(()=>{const t=te.current,n=t==null?void 0:t.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');n==null||n.focus()})},Fe=()=>{gt(()=>{const t=te.current,n=t==null?void 0:t.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');n==null||n.focus()})},ft=()=>{S==null||S();const t=j??i;Le(t),Ee(null),w(t)},Be=(t,n)=>Ct(t,n)?0:-1,Bt=t=>t===b.getMonth()?0:-1,xt=t=>t===b.getFullYear()?0:-1,xe=t=>{const n=O;let d=null;k===T.DAY?d=Dn({focusTargetDay:t,constraints:n}):k===T.MONTH?d=bn({focusTargetMonthStart:t,constraints:n}):d=fn({focusTargetYear:t.getFullYear(),constraints:n}),d!==null&&(ae(d.viewDate),P(d.menuInitialActiveDate))};return p.useEffect(()=>{if(c)Ge(),ee();else{if(Oe)return;if(z===null)w(null);else if(!At({date:z,...O}))v(z);else{const t=un(z,O);t&&w(t)}}},[c,Ge,i,v,z,Oe,F,H,A,w,O]),p.useEffect(()=>{(()=>{if(k===T.DAY){const n=U;if(Yt(n,b)>=0)return;const D=n.find(x=>!x.isDisabled);D&&P(D.date)}else if(k===T.MONTH){const n=de,d=b.getMonth();if(n.some(x=>x.monthIndex===d&&!x.isDisabled&&R.getFullYear()===b.getFullYear()))return;const D=n.find(x=>!x.isDisabled);D&&P(new Date(R.getFullYear(),D.monthIndex,1))}else{const n=me,d=b.getFullYear();if(n.some(x=>x.year===d&&!x.isDisabled))return;const D=n.find(x=>!x.isDisabled);D&&P(new Date(D.year,0,1))}})()},[R,b,k,U,de,me]),r.jsx(r.Fragment,{children:r.jsxs("div",{ref:te,className:f["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":"Choisir une date",onKeyDown:Se,children:[r.jsxs("div",{className:f["rte-datepicker-dropdown-header"],children:[r.jsx("div",{className:f["nav-left"],children:k===T.DAY?r.jsxs(r.Fragment,{children:[r.jsx(re,{name:"arrow-double-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":V.navPrevYear,onClick:()=>ce("prevYear")}),r.jsx(re,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois précédent","data-datepicker-tab":V.navPrevMonth,onClick:()=>ce("prevMonth")})]}):k===T.MONTH?r.jsx(re,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":V.navPrevCompact,onClick:()=>ue("previous","month")}):r.jsx(re,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":V.navPrevCompact,onClick:()=>ue("previous","year")})}),k===T.YEAR?r.jsx("span",{className:ye(f["month-label"],"month-label-static"),children:ne}):r.jsx("button",{className:f["month-label"],onClick:Dt,"aria-label":`${ne}, afficher les ${k===T.DAY?"mois":"années"}`,"data-datepicker-tab":V.monthLabel,children:ne}),r.jsx("span",{className:f["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:ne}),r.jsx("div",{className:f["nav-right"],children:k===T.DAY?r.jsxs(r.Fragment,{children:[r.jsx(re,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois suivant","data-datepicker-tab":V.navNextMonth,onClick:()=>ce("nextMonth")}),r.jsx(re,{name:"arrow-double-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":V.navNextYear,onClick:()=>ce("nextYear")})]}):k===T.MONTH?r.jsx(re,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":V.navNextCompact,onClick:()=>ue("next","month")}):r.jsx(re,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":V.navNextCompact,onClick:()=>ue("next","year")})})]}),je&&r.jsx("div",{className:f["today-button-wrapper"],children:r.jsx(Ht,{appearance:"brand",hierarchy:"transparent",onClick:J,"data-datepicker-tab":V.today,disabled:ve,label:Pe,size:"s"})}),k===T.DAY?r.jsxs("div",{className:ye(f["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[r.jsx("div",{className:f["rte-datepicker-weekdays"],role:"row",children:dn().map((t,n)=>r.jsx("div",{className:f.weekday,role:"columnheader","aria-label":le[n],children:t},n))}),r.jsx("div",{className:f["calendar-divider"],"aria-hidden":"true",children:r.jsx(Tt,{appearance:"brand"})}),St(U,7).map((t,n)=>r.jsx("div",{className:f["day-row"],role:"row","aria-label":`${n}`,children:t.map(d=>r.jsxs("button",{type:"button",className:ye(f["day-cell"],"day-cell"),role:"gridcell","aria-selected":he(d.date),onClick:()=>Ae(d.date),"aria-current":d.isCurrent?"date":void 0,tabIndex:Be(d.date,b),disabled:d.isDisabled,"data-cell-type":d.cellType,"data-datepicker-active":(b==null?void 0:b.toDateString())===d.date.toDateString()||void 0,children:[r.jsx("span",{className:f["day-cell__surface"],"aria-hidden":"true"}),r.jsx("span",{id:`day-label-${d.date.toISOString()}`,className:f["visually-hidden"],children:mn(d.date)}),r.jsx("span",{className:f["day-cell__label"],"aria-hidden":"true",children:d.label})]},d.date.toISOString()))},t[0].date.toISOString()+n))]}):k===T.MONTH?r.jsxs(r.Fragment,{children:[r.jsx(Tt,{appearance:"brand"}),r.jsx("p",{className:f["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),r.jsx("div",{className:ye(f["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:St(de,3).map(t=>r.jsx("div",{className:f["compact-row"],role:"row",children:t.map(n=>r.jsx("button",{type:"button",className:ye(f["month-cell"],"month-cell"),role:"gridcell","aria-selected":n.isSelected,tabIndex:Bt(n.monthIndex),"data-cell-month-index":n.monthIndex,"data-active-date-month":R.getMonth(),"data-active-date-year":b.getFullYear(),"data-active-view-year":R.getFullYear(),"data-datepicker-active":n.monthIndex===b.getMonth()&&R.getFullYear()===b.getFullYear()?!0:void 0,"data-current":n.isCurrent,disabled:n.isDisabled,"data-selected":n.isSelected,onClick:()=>Ve(n.monthIndex),children:r.jsx("span",{className:f["month-cell__label"],children:n.label})},n.monthIndex))},t[0].monthIndex))})]}):r.jsxs(r.Fragment,{children:[r.jsx(Tt,{appearance:"brand"}),r.jsx("p",{className:f["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),r.jsx("div",{className:ye(f["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:St(me,3).map(t=>r.jsx("div",{className:f["compact-row"],role:"row",children:t.map(n=>r.jsx("button",{type:"button",className:ye(f["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(b==null?void 0:b.getFullYear())===n.year||null,"data-current":n.isCurrent,tabIndex:xt(n.year),"data-selected":n.isSelected,"aria-selected":n.isSelected,disabled:n.isDisabled,onClick:()=>X(n.year),children:n.label},n.year))},t[0].year))})]}),a&&r.jsxs("div",{className:f["rte-datepicker-dropdown-actions"],children:[r.jsx(Ht,{label:l,size:"s",hierarchy:"transparent",onClick:C,"data-datepicker-tab":V.cancel}),r.jsx(Ht,{label:s,size:"s",hierarchy:"transparent",onClick:ft,"data-datepicker-tab":V.confirm})]})]})})};Wa.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},cancelText:{required:!0,tsType:{name:"string"},description:""},confirmText:{required:!0,tsType:{name:"string"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""}}};const Nn=/^\d*$/,Nt=c=>c.dayDigits===""&&c.monthDigits===""&&c.yearDigits==="",[_e,Xe,qt]=Ja,Y=p.forwardRef(({id:c,label:i,required:a=!1,showLabelRequirement:l=!1,disabled:s=!1,value:w,defaultValue:v,readonly:S=!1,onChange:C,hasActions:ie=!0,cancelText:F="Annuler",confirmText:H="Confirmer",onCancel:A,onValidate:se,minDate:je,maxDate:Pe,disabledDates:k,isError:$,assistiveTextLabel:te,errorMessage:Oe,assistiveAppearance:Le="description",showAssistiveIcon:wt=!1,assistiveTextLink:Ke,width:R="248px",hasTodayButton:ae=!1,todayText:vt="Aujourd'hui",isCompact:ht=!1,placeholder:j=Ga,showResetIcon:Ee=!1},b)=>{var ke;const[P,z]=p.useState(!1),[le,ve]=p.useState(!1),O=c??`datepicker-${An()}`,ce=$&&Oe||te,ue=ce&&!le,Re=`${O}-assistive-text`,Ge=w!==void 0,ne=p.useRef(w??v??null),U=Ge?w??null:ne.current,de=F.trim().length>0?F:"Annuler",me=H.trim().length>0?H:"Confirmer",{increaseActiveSegmentValue:Dt,decreaseActiveSegmentValue:Ae,resetActiveSegmentValue:Ve,updateDateSegment:X,updateFullDate:he,internalValue:J,displayValue:Se,dateState:pe,updateDisplayedDate:We}=Bn(s?null:U,{minDate:je,maxDate:Pe,disabledDates:k}),{moveToNextSegment:$e,moveToPreviousSegment:bt,setActiveDateSegment:Ce,activeDateSegment:h}=xn(),N=p.useRef(C),oe=p.useRef(U??null);p.useEffect(()=>{N.current=C},[C]),p.useEffect(()=>{s||(oe.current=U??null)},[U,s]),p.useEffect(()=>{var m,g,E;if(s){ne.current=null,z(!1),ve(!1),he(null),(oe.current!==null||!Nt(pe))&&(oe.current=null,(m=N.current)==null||m.call(N,null));return}if(J===null&&!Nt(pe)){(g=N.current)==null||g.call(N,J);return}Sn(oe.current,J)||(oe.current=J,(E=N.current)==null||E.call(N,J))},[J,pe,s,he]);const De=p.useRef(null),be=p.useRef(null),ee=p.useRef(null),fe=$a(De.current),Fe=()=>{Bt(),q(h)},ft=m=>{var g;m.relatedTarget&&((g=be.current)!=null&&g.contains(m.relatedTarget))||le||z(!1)},Be=(m=!1)=>{var g;z(m),ve(!1),m&&((g=ee.current)==null||g.focus({preventScroll:!0}))},Bt=()=>{s||z(!0)},xt=()=>{s||ve(!0)},xe=m=>{const g=m.key;if(m.stopPropagation(),q(h),[qe,Me,He,Ne,En,Rn].includes(g))m.preventDefault(),t(g);else if(Nn.test(g))m.preventDefault(),n(g);else return},t=m=>{m===Ne?$e():m===He?bt():m===qe?Dt(h):m===Me?Ae(h):Ve(h)},n=m=>{const E=pe[`${h===_e?"day":h===Xe?"month":"year"}Digits`];h===qt&&E.length>=4?d(E,m):D(E,m)},d=(m,g)=>{const E=Array.from(m).findIndex(M=>M!=="0");if(E===0){const M=ge(Number(g),h);X(h,M)}else{const M=m.slice(E)+g,Z=ge(Math.min(Number(M),kt[h]),h);X(h,Z)}},D=(m,g)=>{if(m.length>=2)if(m[0]==="0"){const E=Number(m[1]+g),M=ge(Math.min(E,kt[h]),h);X(h,M),$e()}else{const E=ge(Number(g),h);X(h,E)}else{const E=`${m}${g}`,M=Za[h];if(m.length===0&&Number(g)>M){const Z=ge(Number(g),h);X(h,Z)}else if(E.length===2){const Z=ge(Math.min(Number(E),kt[h]),h);X(h,Z)}else{const Z=ge(Number(g),h);X(h,Z)}}},x=()=>{var M;le&&ve(!1);const m=((M=De.current)==null?void 0:M.selectionStart)??0,g=Fn(),E=1;m<=g[_e][E]+1?q(_e):m<=g[Xe][E]+1?q(Xe):q(qt)},q=p.useCallback(m=>{Ce(m);const g=3,E=m===_e?0:m===Xe?2+g:0+2*(2+g),M=m===qt?E+4:E+2;gt(()=>{var Z;(Z=De.current)==null||Z.setSelectionRange(E,M)})},[Ce]),L=()=>{A==null||A(),Be(!0)},G=()=>{se==null||se(),Be(!0)},_=m=>{var g;m.stopPropagation(),ne.current=null,oe.current=null,he(null),We(null),Ce(_e),(g=N.current)==null||g.call(N,null),Be(!0)};p.useEffect(()=>{q(h)},[h,q]);const K=Nt(pe)&&!/\d/.test(Se),Te=!!j&&!s&&!S&&K;return r.jsxs("div",{className:In["rte-date-picker"],style:{minWidth:"248px",width:R},ref:b,children:[r.jsx(za,{htmlFor:O,label:i,required:a,showLabelRequirement:l}),r.jsx(Ua,{style:{width:(ke=be.current)==null?void 0:ke.offsetWidth},isList:!1,isOpen:le&&!s,onClose:Be,offset:8,overlayLevel:fe,trigger:r.jsx(Cn,{id:O,ariaDescribedBy:ue?Re:void 0,icon:"calendar-month",onFocus:Fe,onBlur:ft,isFocused:P,pickerInputRef:De,onOpenPicker:xt,value:K||s?"":Se,placeholder:Te?j:void 0,onKeyDown:xe,onMouseUp:x,onChange:()=>{},fixedWidth:!1,pickerRef:be,openButtonRef:ee,openButtonAriaLabel:Tn(J),isError:$,disabled:s,readOnly:S,required:a,isCompact:ht,onClickReset:_,showResetIcon:Ee}),position:"bottom",children:!s&&r.jsx(Wa,{isOpen:le,currentValue:J,hasActions:ie,cancelText:de,confirmText:me,onValidate:G,onCancel:L,updateDisplayedDate:We,updateFullDate:he,displayValue:Se,minDate:je,maxDate:Pe,disabledDates:k,hasTodayButton:ae,todayText:vt})},s?"disabled":"enabled"),ue&&r.jsx(Xa,{id:Re,label:ce,appearance:$?"error":Le,showIcon:wt,href:Ke})]})});Y.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},cancelText:{defaultValue:{value:'"Annuler"',computed:!1},required:!1},confirmText:{defaultValue:{value:'"Confirmer"',computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:'"jj / mm / aaaa"',computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};const{userEvent:o,expect:e,fn:Pt,within:y,waitFor:u}=__STORYBOOK_MODULE_TEST__,$n={title:"Composants/DatePicker/DatePicker",component:Y,tags:["autodocs"],argTypes:{confirmText:{control:"text"},cancelText:{control:"text"}}},B={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1,isCompact:!1,placeholder:void 0,showResetIcon:!1,confirmText:void 0,cancelText:void 0},render:c=>{const[i,a]=p.useState(null),l=s=>{a(s)};return r.jsxs(r.Fragment,{children:[r.jsxs("p",{children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),r.jsx(Y,{...c,value:i,onChange:l})]})}},Je={args:{...B.args,hasTodayButton:!0,todayText:"Date du jour"},render:B.render,play:async({canvasElement:c})=>{await o.click(y(c).getByRole("button",{name:W}));const i=await I(),a=y(i);e(a.getByRole("button",{name:"Annuler"})).toBeInTheDocument();const l=a.getByRole("button",{name:"Date du jour"});e(l).toBeEnabled(),await o.click(a.getByRole("button",{name:"Mois précédent"})),await o.click(a.getByRole("button",{name:/afficher les mois/i})),await u(()=>e(i.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await o.tab({shift:!0}),e(l).toHaveFocus(),await o.tab({shift:!0}),e(a.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await o.click(a.getByRole("button",{name:/afficher les années/i})),await u(()=>e(i.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await o.tab({shift:!0}),e(l).toHaveFocus(),await o.tab({shift:!0}),e(a.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await o.tab(),e(l).toHaveFocus();const s=()=>u(()=>e(a.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await o.keyboard("{Enter}"),await s(),await o.tab({shift:!0}),e(l).toHaveFocus(),await o.keyboard(" "),await s(),await o.click(l),await s(),await o.click(a.getByRole("button",{name:"Confirmer"})),await u(()=>e(Q(c.querySelector("input"))).toBe(Va(new Date)))}},Ie={args:{...B.args,cancelText:"Revenir",confirmText:"Appliquer",onCancel:Pt(),onValidate:Pt()},render:B.render,play:async({args:c,canvasElement:i})=>{const a=y(i).getByRole("button",{name:W}),l=i.querySelector("input");await o.click(a);const s=await I();await o.click(y(s).getByRole("button",{name:"Revenir"})),await u(()=>e(s).not.toBeInTheDocument()),e(c.onCancel).toHaveBeenCalledTimes(1),e(c.onValidate).not.toHaveBeenCalled(),await o.click(a);const w=y(await I());await o.click(w.getByRole("gridcell",{current:"date"})),await o.click(w.getByRole("button",{name:"Appliquer"})),e(c.onValidate).toHaveBeenCalledTimes(1),await u(()=>e(Q(l)).toBe(Va(new Date)))}},Ze={args:{...B.args,cancelText:"",confirmText:"   "},render:B.render,play:async({canvasElement:c})=>{await o.click(y(c).getByRole("button",{name:W}));const i=y(await I());e(i.getByRole("button",{name:"Annuler"})).toBeInTheDocument(),e(i.getByRole("button",{name:"Confirmer"})).toBeInTheDocument()}},Qe={tags:["!autodocs"],args:{...Ie.args,hasActions:!1},render:B.render,play:async({canvasElement:c})=>{await o.click(y(c).getByRole("button",{name:W}));const i=y(await I());e(i.queryAllByRole("button",{name:/^(Revenir|Appliquer|Annuler|Confirmer)$/})).toHaveLength(0)}},et={tags:["!autodocs"],args:{...B.args},render:()=>{const c=new Date,i=new Date(c.getFullYear(),c.getMonth(),c.getDate()+1),a=new Date(c.getFullYear(),c.getMonth(),c.getDate()-1);return r.jsxs("div",{children:[r.jsx("section",{"data-case":"default",children:r.jsx(Y,{id:"today-default",label:"Date"})}),r.jsx("section",{"data-case":"min",children:r.jsx(Y,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:i,defaultValue:i})}),r.jsx("section",{"data-case":"max",children:r.jsx(Y,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:a,defaultValue:a})}),r.jsx("section",{"data-case":"disabled",children:r.jsx(Y,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[c],defaultValue:a})})]})},play:async({canvasElement:c})=>{for(const i of["default","min","max","disabled"]){const a=c.querySelector(`[data-case="${i}"]`);await o.click(y(a).getByRole("button",{name:W}));const l=await I(),s=y(l),w=s.queryByRole("button",{name:"Aujourd'hui"});if(await u(()=>{e(l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),i==="default")e(w).not.toBeInTheDocument();else{e(w).toBeDisabled();const v=l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await u(()=>e(v).toHaveFocus()),await o.tab({shift:!0}),e(s.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await o.tab(),e(v).toHaveFocus()}await o.keyboard(Ye),await u(()=>e(l).not.toBeInTheDocument())}}},tt={args:{...B.args,isCompact:!0},play:async({canvasElement:c})=>{var a;const i=y(c).getByRole("textbox",{name:"Date"});e(i).toHaveAttribute("placeholder",Ga),e((a=i.parentElement)==null?void 0:a.getBoundingClientRect().height).toBe(24)}},at={args:{...B.args,placeholder:"Choisir une date",showResetIcon:!0},render:B.render,play:async({canvasElement:c})=>{const i=y(c),a=i.getByRole("textbox",{name:"Date"});await o.click(a),e(a).toHaveAttribute("placeholder","Choisir une date"),await o.keyboard("15"),e(a).not.toHaveAttribute("placeholder"),await o.click(i.getByRole("button",{name:"Réinitialiser la valeur"})),e(a).toHaveValue(""),e(a).toHaveAttribute("placeholder","Choisir une date")}},nt={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...B.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:c})=>{await o.click(y(c).getByRole("button",{name:W}));const i=await I(),a=y(i);Ue(a.getByRole("grid",{name:"Calendrier"}),7);const l=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await u(()=>{jt(a.getByRole("grid",{name:"Calendrier"}),l)});const s=a.getByRole("status");e(s).toHaveAttribute("aria-atomic","true"),e(s).toHaveAttribute("aria-live","polite"),e(s.childElementCount).toBe(0),e(s.closest("button")).toBeNull(),e(a.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(s).toHaveTextContent(/^Mars 2026$/);const w=a.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(y(w).getByText("15")).toBeInTheDocument(),e(y(w).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(a.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(y(a.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(y(a.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await u(()=>{for(const v of a.getAllByRole("gridcell")){const S=y(v).getByText(/^\d+$/);e(S).toBeVisible(),e(S).toHaveAttribute("aria-hidden","true"),e(v).not.toHaveAttribute("aria-hidden","true"),e(v).not.toHaveAttribute("aria-label")}}),await u(()=>{e(a.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await o.keyboard(Mt),await u(()=>{e(a.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(s).toHaveTextContent("Avril 2026")}),e(a.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await o.keyboard(we),await u(()=>{e(a.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(s).toHaveTextContent("Mars 2026")}),await o.click(a.getByRole("button",{name:"Mois suivant"})),await u(()=>e(s).toHaveTextContent(/^Avril 2026$/)),e(a.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await o.click(a.getByRole("button",{name:"Année suivante"})),await u(()=>e(s).toHaveTextContent("Avril 2027")),await o.click(a.getByRole("button",{name:"Année précédente"})),await u(()=>e(s).toHaveTextContent("Avril 2026")),await o.click(a.getByRole("button",{name:"Mois précédent"})),await u(()=>e(s).toHaveTextContent("Mars 2026")),await o.click(a.getByRole("button",{name:"Mars 2026, afficher les mois"})),await u(()=>e(s).toHaveTextContent(/^2026$/)),Ue(a.getByRole("grid",{name:"Mois"}),3),await o.click(a.getByRole("button",{name:"Année suivante"})),await u(()=>e(s).toHaveTextContent(/^2027$/)),await o.click(a.getByRole("button",{name:"Année précédente"})),await u(()=>e(s).toHaveTextContent(/^2026$/)),a.getByRole("gridcell",{name:"mars"}).focus(),e(a.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const v of["février","janvier","décembre"])await o.keyboard(we),await u(()=>e(a.getByRole("gridcell",{name:v})).toHaveFocus());e(s).toHaveTextContent(/^2025$/),await o.click(a.getByRole("button",{name:"2025, afficher les années"})),await u(()=>e(s).toHaveTextContent("2020 – 2030")),Ue(a.getByRole("grid",{name:"Années"}),3),await o.click(a.getByRole("button",{name:"Décennie suivante"})),await u(()=>e(s).toHaveTextContent("2030 – 2040")),await o.click(a.getByRole("button",{name:"Décennie précédente"})),await u(()=>e(s).toHaveTextContent("2020 – 2030")),a.getByRole("gridcell",{name:"2025"}).focus();for(let v=2024;v>=2019;v--)await o.keyboard(we),await u(()=>e(a.getByRole("gridcell",{name:String(v)})).toHaveFocus());e(s).toHaveTextContent("2010 – 2020"),e(i.querySelector('[aria-live="polite"]')).toBe(s),await o.click(a.getByRole("gridcell",{name:"2019"})),await o.click(a.getByRole("gridcell",{name:"mars"})),await u(()=>{const v=a.getByRole("grid",{name:"Calendrier"});Ue(v,7),jt(v,l)})}},ot={args:{...B.args,disabled:!0}},rt={args:{...B.args,isError:!0},play:async({canvasElement:c})=>{const i=y(c);e(i.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},it={args:{...B.args,value:void 0},render:c=>{const{value:i,...a}=c;return r.jsx(Y,{...a,defaultValue:new Date(2026,5,15)})}},st={tags:["!autodocs"],args:{...B.args,value:null},render:c=>{const[i,a]=p.useState(null),l=s=>{a(s)};return r.jsxs(r.Fragment,{children:[r.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),r.jsx(Y,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{kn(),await o.tab();for(const a of"15062023")await o.keyboard(a);const i=c.querySelector("input");e(Q(i)).toBe("15/06/2023"),await o.keyboard(yt),e(Q(i)).toBe("15/06/2022"),await o.keyboard(Et),e(Q(i)).toBe("15/06/2023"),await o.keyboard(we),await o.keyboard(Et),e(Q(i)).toBe("15/07/2023"),await o.keyboard(we),await o.keyboard(Et),e(Q(i)).toBe("16/07/2023"),await o.keyboard(Mt),await o.keyboard(yt),await o.keyboard(yt),e(Q(i)).toBe("16/05/2023")}},lt={args:{...B.args,value:null},render:c=>{const[i,a]=p.useState(new Date(2026,5,10));return r.jsxs(r.Fragment,{children:[r.jsxs("div",{style:{display:"flex",gap:8},children:[r.jsx("button",{onClick:()=>a(new Date(2026,5,22)),children:"Set to 22/06/2026"}),r.jsx("button",{onClick:()=>a(null),children:"Clear"})]}),r.jsx(Y,{...c,value:i,onChange:a})]})}},ct={tags:["skip-ci","!autodocs"],args:{...B.args,value:null,hasActions:!0},render:c=>{const[i,a]=p.useState(null),l=s=>{a(s)};return r.jsxs(r.Fragment,{children:[r.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),r.jsx(Y,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const a=y(c).getByRole("button",{name:W});await o.click(a);let l=await I(),s=l.querySelector("[role='dialog']");e(s).toBeInTheDocument();const w=l.querySelectorAll(".day-cell");e(w.length).toBeGreaterThan(0),await o.click(w[10]),await o.click(y(l).getByRole("button",{name:/confirmer/i})),await u(()=>{e(s).not.toBeInTheDocument()}),await o.click(a),l=await I(),s=l.querySelector("[role='dialog']"),e(s).toBeInTheDocument();const v=l.querySelector(".day-cell[data-datepicker-active='true']");e(v).toBeInTheDocument(),e(v).toHaveFocus(),await o.keyboard("{Escape}")}},ut={tags:["!autodocs"],args:{...B.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:c})=>{await o.click(y(c).getByRole("button",{name:W}));const i=await I(),a=y(i),l=a.getByRole("gridcell",{selected:!0}),s=a.getByRole("button",{name:/^année suivante$/i});e(a.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await u(()=>e(l).toHaveFocus()),await o.tab({shift:!0}),await u(()=>e(s).toHaveFocus()),await o.tab(),await u(()=>e(l).toHaveFocus())}},dt={tags:["skip-ci","!autodocs"],args:{...B.args,value:null,hasActions:!0},render:c=>{const[i,a]=p.useState(null),l=s=>{a(s)};return r.jsxs(r.Fragment,{children:[r.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),r.jsx(Y,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const a=y(c).getByRole("button",{name:W});await o.click(a);let l=await I();await o.tab(),await u(()=>{e(y(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await o.tab(),await u(()=>{e(y(l).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await o.tab(),await u(()=>{e(y(l).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const s=y(l);e(s.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const w=l.querySelector('[data-datepicker-tab="month-label"]');e(w).toBeTruthy(),await o.click(w),await u(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(s.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(s.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(s.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(s.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const v=l.querySelector('[data-datepicker-tab="month-label"]');e(v).toBeTruthy(),await o.click(v),await u(()=>{e(l.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(s.getByText("Sélectionner une année")).toBeInTheDocument(),e(s.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(s.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(l.querySelector(".month-label-static")).toBeInTheDocument(),e(l.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(l.querySelectorAll(".year-cell").length).toBe(11),await o.keyboard(Ye),await u(()=>{e(l).not.toBeInTheDocument(),e(a).toHaveFocus()}),await o.click(a),l=await I(),await u(()=>{const A=l.querySelector('.day-cell[data-datepicker-active="true"]');e(A).toBeInTheDocument(),e(A).toHaveFocus()});const S=l.querySelector('.day-cell[data-datepicker-active="true"]');await o.tab();const C=y(l).getByRole("button",{name:/^annuler$/i});e(C).toHaveFocus(),await o.keyboard(yt),e(C).toHaveFocus(),await o.tab({shift:!0}),e(S).toHaveFocus(),await o.keyboard(Mt),await u(()=>{const A=l.querySelector('.day-cell[data-datepicker-active="true"]');e(A).toBeInTheDocument(),e(A).toHaveFocus(),e(A).not.toBe(S)}),await o.keyboard(Ye),await u(()=>{e(l).not.toBeInTheDocument(),e(a).toHaveFocus()}),await o.click(a),l=await I();const ie=l.querySelector('[data-datepicker-tab="month-label"]');e(ie).toBeTruthy(),await o.click(ie),await u(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const F=l.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(F).toBeTruthy(),await u(()=>{e(F).toHaveFocus()}),await o.tab(),await u(()=>{e(y(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await o.tab({shift:!0}),e(F).toHaveFocus();const H=y(l).getByRole("button",{name:/année suivante/i});await o.tab({shift:!0}),e(H).toHaveFocus(),await o.tab(),e(F).toHaveFocus()}},mt={tags:["!autodocs"],args:{...B.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:c=>{const[i,a]=p.useState(null),l=s=>{a(s)};return r.jsxs(r.Fragment,{children:[r.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),r.jsx(Y,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const i=y(c),a=i.getByRole("button",{name:W});a.focus();const l=c.querySelector("input");await o.click(i.getByRole("textbox")),await o.keyboard("03012020"),await u(()=>e(Q(l)).toBe("03/01/2020")),await o.click(a);let s=await I(),w=s.querySelector("[role='dialog']");e(w).toBeInTheDocument(),await u(()=>{const C=s.querySelector('.day-cell[data-datepicker-active="true"]');e(C).toBeInTheDocument(),e(C).toHaveFocus()});const v=s.querySelectorAll(".day-cell[disabled]");e(v.length).toBe(2),await o.keyboard(Ye),await u(()=>{e(w).not.toBeInTheDocument(),e(a).toHaveFocus()}),await o.tab({shift:!0}),await o.keyboard(Rt),await o.keyboard(we),await o.keyboard(Rt),await o.keyboard(we),await o.keyboard(Rt);for(const C of"20082024")await o.keyboard(C);await o.click(a),s=await I(),w=s.querySelector("[role='dialog']"),e(w).toBeInTheDocument(),await u(()=>{const C=s.querySelector('.day-cell[data-datepicker-active="true"]');e(C).toBeInTheDocument(),e(C).toHaveFocus()});const S=s.querySelectorAll(".day-cell[disabled]");e(S.length).toBe(7),await o.keyboard(Ye),await u(()=>{e(w).not.toBeInTheDocument(),e(a).toHaveFocus()})}},pt={tags:["!autodocs"],args:{...B.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:c=>{const[i,a]=p.useState(null),l=s=>{a(s)};return r.jsxs(r.Fragment,{children:[r.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),r.jsx(Y,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const i=y(c),a=i.getByRole("button",{name:W});a.focus();const l=c.querySelector("input");await o.click(i.getByRole("textbox")),await o.keyboard("14062023"),await u(()=>e(Q(l)).toBe("14/06/2023")),await o.click(a);const s=await I(),w=s.querySelector("[role='dialog']");e(w).toBeInTheDocument(),await u(()=>{const S=s.querySelector('.day-cell[data-datepicker-active="true"]');e(S).toBeInTheDocument(),e(S).toHaveFocus()});const v=s.querySelectorAll(".day-cell[disabled]");e(v.length).toBe(2)}};var Ot,Lt,Kt;B.parameters={...B.parameters,docs:{...(Ot=B.parameters)==null?void 0:Ot.docs,source:{originalSource:`{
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
    showResetIcon: false,
    confirmText: undefined,
    cancelText: undefined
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
}`,...(Kt=(Lt=B.parameters)==null?void 0:Lt.docs)==null?void 0:Kt.source}}};var Gt,Vt,Wt;Je.parameters={...Je.parameters,docs:{...(Gt=Je.parameters)==null?void 0:Gt.docs,source:{originalSource:`{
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
    expect(menu.getByRole("button", {
      name: "Annuler"
    })).toBeInTheDocument();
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
}`,...(Wt=(Vt=Je.parameters)==null?void 0:Vt.docs)==null?void 0:Wt.source}}};var $t,zt,Ut;Ie.parameters={...Ie.parameters,docs:{...($t=Ie.parameters)==null?void 0:$t.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    cancelText: "Revenir",
    confirmText: "Appliquer",
    onCancel: fn(),
    onValidate: fn()
  },
  render: Default.render,
  play: async ({
    args,
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    });
    const input = canvasElement.querySelector("input");
    await userEvent.click(trigger);
    const dropdown = await getDropdown();
    await userEvent.click(within(dropdown).getByRole("button", {
      name: "Revenir"
    }));
    await waitFor(() => expect(dropdown).not.toBeInTheDocument());
    expect(args.onCancel).toHaveBeenCalledTimes(1);
    expect(args.onValidate).not.toHaveBeenCalled();
    await userEvent.click(trigger);
    const reopenedMenu = within(await getDropdown());
    await userEvent.click(reopenedMenu.getByRole("gridcell", {
      current: "date"
    }));
    await userEvent.click(reopenedMenu.getByRole("button", {
      name: "Appliquer"
    }));
    expect(args.onValidate).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(normalizedDateInputValue(input)).toBe(formatDate(new Date())));
  }
}`,...(Ut=(zt=Ie.parameters)==null?void 0:zt.docs)==null?void 0:Ut.source}}};var Xt,Jt,Zt;Ze.parameters={...Ze.parameters,docs:{...(Xt=Ze.parameters)==null?void 0:Xt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    cancelText: "",
    confirmText: "   "
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const menu = within(await getDropdown());
    expect(menu.getByRole("button", {
      name: "Annuler"
    })).toBeInTheDocument();
    expect(menu.getByRole("button", {
      name: "Confirmer"
    })).toBeInTheDocument();
  }
}`,...(Zt=(Jt=Ze.parameters)==null?void 0:Jt.docs)==null?void 0:Zt.source}}};var Qt,ea,ta;Qe.parameters={...Qe.parameters,docs:{...(Qt=Qe.parameters)==null?void 0:Qt.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...CustomActionTexts.args,
    hasActions: false
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: calendarTriggerAccessibleName
    }));
    const menu = within(await getDropdown());
    expect(menu.queryAllByRole("button", {
      name: /^(Revenir|Appliquer|Annuler|Confirmer)$/
    })).toHaveLength(0);
  }
}`,...(ta=(ea=Qe.parameters)==null?void 0:ea.docs)==null?void 0:ta.source}}};var aa,na,oa;et.parameters={...et.parameters,docs:{...(aa=et.parameters)==null?void 0:aa.docs,source:{originalSource:`{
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
}`,...(oa=(na=et.parameters)==null?void 0:na.docs)==null?void 0:oa.source}}};var ra,ia,sa;tt.parameters={...tt.parameters,docs:{...(ra=tt.parameters)==null?void 0:ra.docs,source:{originalSource:`{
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
}`,...(sa=(ia=tt.parameters)==null?void 0:ia.docs)==null?void 0:sa.source}}};var la,ca,ua;at.parameters={...at.parameters,docs:{...(la=at.parameters)==null?void 0:la.docs,source:{originalSource:`{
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
}`,...(ua=(ca=at.parameters)==null?void 0:ca.docs)==null?void 0:ua.source}}};var da,ma,pa;nt.parameters={...nt.parameters,docs:{...(da=nt.parameters)==null?void 0:da.docs,source:{originalSource:`{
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
}`,...(pa=(ma=nt.parameters)==null?void 0:ma.docs)==null?void 0:pa.source}}};var ya,ga,wa;ot.parameters={...ot.parameters,docs:{...(ya=ot.parameters)==null?void 0:ya.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(wa=(ga=ot.parameters)==null?void 0:ga.docs)==null?void 0:wa.source}}};var va,ha,Da;rt.parameters={...rt.parameters,docs:{...(va=rt.parameters)==null?void 0:va.docs,source:{originalSource:`{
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
}`,...(Da=(ha=rt.parameters)==null?void 0:ha.docs)==null?void 0:Da.source}}};var ba,fa,Ba;it.parameters={...it.parameters,docs:{...(ba=it.parameters)==null?void 0:ba.docs,source:{originalSource:`{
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
}`,...(Ba=(fa=it.parameters)==null?void 0:fa.docs)==null?void 0:Ba.source}}};var xa,Ta,ka;st.parameters={...st.parameters,docs:{...(xa=st.parameters)==null?void 0:xa.docs,source:{originalSource:`{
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
}`,...(ka=(Ta=st.parameters)==null?void 0:Ta.docs)==null?void 0:ka.source}}};var Ea,Ra,Aa;lt.parameters={...lt.parameters,docs:{...(Ea=lt.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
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
}`,...(Aa=(Ra=lt.parameters)==null?void 0:Ra.docs)==null?void 0:Aa.source}}};var Sa,Ca,Fa;ct.parameters={...ct.parameters,docs:{...(Sa=ct.parameters)==null?void 0:Sa.docs,source:{originalSource:`{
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
}`,...(Fa=(Ca=ct.parameters)==null?void 0:Ca.docs)==null?void 0:Fa.source}}};var _a,Ia,Ha;ut.parameters={...ut.parameters,docs:{...(_a=ut.parameters)==null?void 0:_a.docs,source:{originalSource:`{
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
}`,...(Ha=(Ia=ut.parameters)==null?void 0:Ia.docs)==null?void 0:Ha.source}}};var Na,qa,Ma;dt.parameters={...dt.parameters,docs:{...(Na=dt.parameters)==null?void 0:Na.docs,source:{originalSource:`{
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
}`,...(Ma=(qa=dt.parameters)==null?void 0:qa.docs)==null?void 0:Ma.source}}};var Ya,ja,Pa;mt.parameters={...mt.parameters,docs:{...(Ya=mt.parameters)==null?void 0:Ya.docs,source:{originalSource:`{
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
}`,...(Pa=(ja=mt.parameters)==null?void 0:ja.docs)==null?void 0:Pa.source}}};var Oa,La,Ka;pt.parameters={...pt.parameters,docs:{...(Oa=pt.parameters)==null?void 0:Oa.docs,source:{originalSource:`{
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
}`,...(Ka=(La=pt.parameters)==null?void 0:La.docs)==null?void 0:Ka.source}}};const zn=["Default","TodayButton","CustomActionTexts","EmptyActionTexts","HiddenActions","TodayButtonConstraints","Compact","Placeholder","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates"];export{nt as AccessibleDateAnnouncements,tt as Compact,lt as ControlledPropUpdate,Ie as CustomActionTexts,B as Default,ot as Disabled,pt as DisabledDates,Ze as EmptyActionTexts,rt as Error,Qe as HiddenActions,at as Placeholder,dt as TabNavigation,ut as TabNavigationSkipsDisabled,Je as TodayButton,et as TodayButtonConstraints,st as TypingDate,it as UncontrolledDefaultValue,ct as WithAction,mt as WithMinMax,zn as __namedExportsOrder,$n as default};
