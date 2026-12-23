import{r as h,p as T,j as s,e as ve,q as X,c as Ee,D as It,t as yn,L as vn,f as wn,v as hn,w as Dn,x as dn,A as bn,y as Bn,z as fn,F as Yt,G as xn}from"./iframe-BOofSHis.js";import{a as Gt,b as Re,d as Ve,e as xt,f as Nt,g as qt}from"./keyboard-test.constants-Dt5VS2yg.js";import{u as kn,a as En,g as Tn,i as mn,b as Mt,r as Rn,c as Cn,d as Hn,e as An,f as Fn,h as Sn,j as _n,k as pn,l as In,m as Yn,n as jt,o as Nn,p as qn,q as $t,s as Mn,t as jn,v as Lt,w as Ot,x as Ln,y as Pt,z as On,A as Pn,B as Kn,C as Wn,D as Ze,E as Vn,F as Gn,G as $n,H as zn,I as Un,J as Xn,K as Jn,L as Qn,M as we,N as _,O as et,P as zt,Q as ue,R as Zn}from"./DatePicker.stories.util-wTPRN9nr.js";import{f as eo}from"./testing.utils-DWJWtQDP.js";import{w as kt}from"./animation-DwV-fHIC.js";import{E as Et,S as Kt,a as _e,A as Ie,c as Ye,d as We,B as Ut,D as Xt}from"./keyboard.constants-BbEVZD1I.js";import{g as to}from"./id.utils-DsO5Uws7.js";import{a as Jt,B as ao,c as no,f as Te}from"./picker.utils-BwCxksPx.js";import{c as oo}from"./string.utils-B_KtMSwu.js";import{B as Wt}from"./Button-CFxIxB8j.js";import"./preload-helper-Dp1pzeXC.js";const ro={"rte-date-picker":"_rte-date-picker_1e0u2_1"},io="_weekday_1uive_106",k={"visually-hidden":"_visually-hidden_1uive_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_1uive_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1uive_32","nav-left":"_nav-left_1uive_46","nav-right":"_nav-right_1uive_47","month-label":"_month-label_1uive_62","today-button-wrapper":"_today-button-wrapper_1uive_92","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1uive_97",weekday:io,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1uive_118","calendar-divider":"_calendar-divider_1uive_124","day-row":"_day-row_1uive_128","day-cell":"_day-cell_1uive_135","day-cell__label":"_day-cell__label_1uive_169","day-cell__surface":"_day-cell__surface_1uive_173","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1uive_288","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1uive_302","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1uive_303","compact-row":"_compact-row_1uive_310","month-cell":"_month-cell_1uive_316","month-cell__label":"_month-cell__label_1uive_351","year-cell":"_year-cell_1uive_413","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1uive_500"},gn=({isOpen:c,currentValue:i,hasActions:a,updateFullDate:l,updateDisplayedDate:o,onValidate:p,onCancel:v,displayValue:I,minDate:x,maxDate:M,disabledDates:F,onChange:L,hasTodayButton:G,todayText:qe,selectionType:W="date"})=>{const R=W==="year",[C,de]=h.useState(R?T.YEAR:T.DAY),he=h.useRef(null),[Me,De]=h.useState(null),[Tt,Ge]=h.useState(null);kn(he,c,C);const{viewDate:H,setViewDate:oe,getNextDateForDayNavigation:Rt,getNextDateForCompactNavigation:Ct}=En(i),[O,me]=h.useState(null),[f,S]=h.useState(i??H),[J]=h.useState(i),pe=h.useRef(!1),A=h.useMemo(()=>Tn(),[]),ge=new Date,Q=R?mn({year:ge.getFullYear(),minDate:x,maxDate:M,disabledDates:F}):Mt({date:ge,minDate:x,maxDate:M,disabledDates:F}),j=h.useMemo(()=>({minDate:x,maxDate:M,disabledDates:F}),[x,M,F]),be=n=>{const r=Rt(n);je(r)},Be=(n,r)=>{if(R){const w=Mn({viewDate:H,calendarType:"year",compactStep:n,selectionType:W}),b=jn({activeYear:f.getFullYear(),targetViewYear:w.getFullYear(),constraints:j});oe(w),b&&S(b);return}const m=Ct(n,r);je(m)},je=n=>{const r=Ln({anchorDay:Tt,viewDate:n,constraints:j});r!==null&&(me(r),S(r),o(r))},Ce=h.useCallback(()=>{const n=Rn({textValue:I.split(" ").join(""),constraints:j,pendingDate:O,selectedDate:i,selectionType:W});oe(n.viewDate),R&&S(n.menuInitialActiveDate),Ge(n.monthNavigationAnchorDay)},[I,O,i,j,oe,W,R]),He=h.useMemo(()=>{const n=H??i??new Date;return C===T.DAY?oo(Cn(n)):C===T.MONTH?Hn(n):An(n)},[C,H,i]),le=h.useMemo(()=>R?[]:Fn({viewDate:H,selectedDate:O??i,minDate:x,maxDate:M,disabledDates:F}),[O,i,H,x,M,F,R]),P=h.useMemo(()=>R?[]:Sn({viewDate:H,selectedDate:O??i,minDate:x,maxDate:M,disabledDates:F}),[O,i,H,x,M,F,R]),ye=h.useMemo(()=>_n({viewDate:H,selectedDate:O??i,minDate:x,maxDate:M,disabledDates:F,selectionType:W}),[O,i,H,x,M,F,W]),se=h.useCallback(n=>R?pn(n):new Date(n,0,1),[R]),$e=()=>{C===T.DAY?(de(T.MONTH),Ae()):C===T.MONTH?(de(T.YEAR),xe()):(de(T.DAY),te())},$=n=>{const r=Ot({date:n,constraints:j});if(r!==null)if(a)o(r),me(r),oe(r),S(r),Ge(r.getDate());else{l(r),De(r),L==null||L(r),p==null||p();return}},re=n=>{const r=new Date(H.getFullYear(),n,1);oe(r),S(r),de(T.DAY),te()},Z=n=>{if(R){ie(n);return}const r=new Date(n,H.getMonth(),1);oe(r),S(r),de(T.MONTH),Ae()},Le=n=>{const r=se(n);r&&r.getFullYear()!==f.getFullYear()&&S(r)},ie=n=>{const r=se(n),m=r&&Ot({date:r,constraints:j,selectionType:W});if(m){if(!a){De(m),l(m),o(m),L==null||L(m),p==null||p();return}me(m),oe(m),S(m),o(m)}},Oe=n=>{const r=O??i;return r!==null&&Lt(n,r)},ze=()=>{if(R){Q||(ie(ge.getFullYear()),a&&xe());return}Xe(ge)||($(ge),de(T.DAY),a&&te())},Ht=n=>{if(n.key==="Escape"){v==null||v();return}const r=C;r===T.DAY?Pe(n):r===T.MONTH?B(n):Y(n)},Pe=n=>{if(!ee(n.target))return;if(n.stopPropagation(),[Et,Kt].includes(n.key)){n.preventDefault();const m=f,w=le.find(b=>Lt(b.date,m));w&&!w.isDisabled&&$(m);return}[_e,Ie,Ye,We].includes(n.key)&&(n.preventDefault(),Ue(n.key))},B=n=>{if(!fe(n.target))return;if(n.stopPropagation(),[Et,Kt].includes(n.key)){n.preventDefault();const m=f.getMonth(),w=P.find(b=>b.monthIndex===m);w&&!w.isDisabled&&re(m);return}[_e,Ie,Ye,We].includes(n.key)&&(n.preventDefault(),At(n.key))},Y=n=>{if(!Ke(n.target))return;if(n.stopPropagation(),[Et,Kt].includes(n.key)){n.preventDefault();const m=f.getFullYear(),w=ye.find(b=>b.year===m);w&&!w.isDisabled&&Z(m);return}[_e,Ie,Ye,We].includes(n.key)&&(n.preventDefault(),Ft(n.key))},ee=n=>n instanceof HTMLElement?n.matches("button.day-cell")&&n.closest(".rte-datepicker-day-grid")!==null:!1,fe=n=>n instanceof HTMLElement?n.matches("button.month-cell")&&n.closest(".rte-datepicker-month-grid")!==null:!1,Ke=n=>n instanceof HTMLElement?n.matches("button.year-cell")&&n.closest(".rte-datepicker-year-grid")!==null:!1,Ue=n=>{const r=le,m=$t(r,f);if(m<0)return;const w=Pt(n,"day"),b=Math.abs(w)===7?7:1,ce=w>0?1:-1;let V=m+w;for(;V>=0&&V<r.length&&r[V].isDisabled;)V+=ce*b;if(V<0||V>=r.length){const N=On(Pn(f,w));if(Xe(N))return;Fe(N),te();return}const z=r[V].date;Kn(z,H)?S(z):Fe(z),te()},At=n=>{const r=P,m=f.getMonth(),w=r.findIndex(u=>u.monthIndex===m);if(w<0)return;const b=Pt(n,"monthYear"),ce=Wn(f,b);if(ce.getFullYear()!==H.getFullYear()){Fe(ce),Ae();return}const V=3,z=r.length;let N=Ze({currentIndex:w,key:n,columnCount:V,cellCount:z}),U=0;for(;N!==null&&r[N].isDisabled&&U<z;)N=Ze({currentIndex:N,key:n,columnCount:V,cellCount:z}),U+=1;if(N===null||r[N].isDisabled)return;const ke=r[N].monthIndex;S(new Date(H.getFullYear(),ke,1)),Ae()},Ft=n=>{const r=ye,m=f.getFullYear(),w=r.findIndex(D=>D.year===m);if(w<0)return;const b=Pt(n,"monthYear"),ce=m+b;if(!r.map(D=>D.year).includes(ce)){const D=se(ce);D&&(Fe(D),xe());return}const z=3,N=r.length;let U=Ze({currentIndex:w,key:n,columnCount:z,cellCount:N}),ke=0;for(;U!==null&&r[U].isDisabled&&ke<N;)U=Ze({currentIndex:U,key:n,columnCount:z,cellCount:N}),ke+=1;if(U===null||r[U].isDisabled)return;const u=r[U].year,g=se(u);g&&(S(g),xe())},Xe=n=>Mt({date:n,...j}),te=()=>{kt(()=>{const n=he.current,r=n==null?void 0:n.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');r==null||r.focus()})},Ae=()=>{kt(()=>{const n=he.current,r=n==null?void 0:n.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');r==null||r.focus()})},xe=()=>{kt(()=>{const n=he.current,r=n==null?void 0:n.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');r==null||r.focus()})},Je=()=>{const n=O??i,r=R&&n?Ot({date:n,constraints:j,selectionType:W}):n;if(n&&!r){me(null),De(i),l(i),o(i),v==null||v();return}R||p==null||p(),De(r),me(null),l(r),L==null||L(r),R&&(p==null||p())},Qe=(n,r)=>Lt(n,r)?0:-1,St=n=>n===f.getMonth()?0:-1,_t=n=>n===f.getFullYear()?0:-1,Fe=n=>{const r=j;let m=null;C===T.DAY?m=Vn({focusTargetDay:n,constraints:r}):C===T.MONTH?m=Gn({focusTargetMonthStart:n,constraints:r}):m=$n({focusTargetYear:n.getFullYear(),constraints:r,selectionType:W}),m!==null&&(oe(m.viewDate),S(m.menuInitialActiveDate))};return h.useEffect(()=>{if(R){c&&!pe.current?(Ce(),xe()):!c&&pe.current&&(Me||(l(i),o(i)),me(null),De(null)),pe.current=c;return}if(c)Ce(),te();else{if(Me)return;if(J===null)l(null);else if(!Mt({date:J,...j}))o(J);else{const n=In(J,j);n&&l(n)}}},[c,Ce,i,o,J,Me,x,M,F,l,j,R]),h.useEffect(()=>{(()=>{if(C===T.DAY){const r=le;if($t(r,f)>=0)return;const w=r.find(b=>!b.isDisabled);w&&S(w.date)}else if(C===T.MONTH){const r=P,m=f.getMonth();if(r.some(b=>b.monthIndex===m&&!b.isDisabled&&H.getFullYear()===f.getFullYear()))return;const w=r.find(b=>!b.isDisabled);w&&S(new Date(H.getFullYear(),w.monthIndex,1))}else{const r=ye,m=f.getFullYear();if(r.some(b=>b.year===m&&!b.isDisabled))return;const w=r.find(b=>!b.isDisabled);if(w){const b=se(w.year);b&&S(b)}}})()},[H,f,C,le,P,ye,se]),s.jsx(s.Fragment,{children:s.jsxs("div",{ref:he,className:k["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":qn(W),onKeyDown:Ht,children:[s.jsxs("div",{className:k["rte-datepicker-dropdown-header"],children:[s.jsx("div",{className:k["nav-left"],children:C===T.DAY?s.jsxs(s.Fragment,{children:[s.jsx(ve,{name:"arrow-double-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":X.navPrevYear,onClick:()=>be("prevYear")}),s.jsx(ve,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois précédent","data-datepicker-tab":X.navPrevMonth,onClick:()=>be("prevMonth")})]}):C===T.MONTH?s.jsx(ve,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":X.navPrevCompact,onClick:()=>Be("previous","month")}):s.jsx(ve,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":X.navPrevCompact,onClick:()=>Be("previous","year")})}),C===T.YEAR?s.jsx("span",{className:Ee(k["month-label"],"month-label-static"),children:He}):s.jsx("button",{className:k["month-label"],onClick:$e,"aria-label":`${He}, afficher les ${C===T.DAY?"mois":"années"}`,"data-datepicker-tab":X.monthLabel,children:He}),s.jsx("span",{className:k["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:He}),s.jsx("div",{className:k["nav-right"],children:C===T.DAY?s.jsxs(s.Fragment,{children:[s.jsx(ve,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois suivant","data-datepicker-tab":X.navNextMonth,onClick:()=>be("nextMonth")}),s.jsx(ve,{name:"arrow-double-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":X.navNextYear,onClick:()=>be("nextYear")})]}):C===T.MONTH?s.jsx(ve,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":X.navNextCompact,onClick:()=>Be("next","month")}):s.jsx(ve,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":X.navNextCompact,onClick:()=>Be("next","year")})})]}),G&&s.jsx("div",{className:k["today-button-wrapper"],children:s.jsx(Wt,{appearance:"brand",hierarchy:"transparent",onClick:ze,"data-datepicker-tab":X.today,disabled:Q,label:qe,size:"s"})}),C===T.DAY?s.jsxs("div",{className:Ee(k["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[s.jsx("div",{className:k["rte-datepicker-weekdays"],role:"row",children:Yn().map((n,r)=>s.jsx("div",{className:k.weekday,role:"columnheader","aria-label":A[r],children:n},r))}),s.jsx("div",{className:k["calendar-divider"],"aria-hidden":"true",children:s.jsx(It,{appearance:"brand"})}),jt(le,7).map((n,r)=>s.jsx("div",{className:k["day-row"],role:"row","aria-label":`${r}`,children:n.map(m=>s.jsxs("button",{type:"button",className:Ee(k["day-cell"],"day-cell"),role:"gridcell","aria-selected":Oe(m.date),onClick:()=>$(m.date),"aria-current":m.isCurrent?"date":void 0,tabIndex:Qe(m.date,f),disabled:m.isDisabled,"data-cell-type":m.cellType,"data-datepicker-active":(f==null?void 0:f.toDateString())===m.date.toDateString()||void 0,children:[s.jsx("span",{className:k["day-cell__surface"],"aria-hidden":"true"}),s.jsx("span",{id:`day-label-${m.date.toISOString()}`,className:k["visually-hidden"],children:Nn(m.date)}),s.jsx("span",{className:k["day-cell__label"],"aria-hidden":"true",children:m.label})]},m.date.toISOString()))},n[0].date.toISOString()+r))]}):C===T.MONTH?s.jsxs(s.Fragment,{children:[s.jsx(It,{appearance:"brand"}),s.jsx("p",{className:k["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),s.jsx("div",{className:Ee(k["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:jt(P,3).map(n=>s.jsx("div",{className:k["compact-row"],role:"row",children:n.map(r=>s.jsx("button",{type:"button",className:Ee(k["month-cell"],"month-cell"),role:"gridcell","aria-selected":r.isSelected,tabIndex:St(r.monthIndex),"data-cell-month-index":r.monthIndex,"data-active-date-month":H.getMonth(),"data-active-date-year":f.getFullYear(),"data-active-view-year":H.getFullYear(),"data-datepicker-active":r.monthIndex===f.getMonth()&&H.getFullYear()===f.getFullYear()?!0:void 0,"data-current":r.isCurrent,disabled:r.isDisabled,"data-selected":r.isSelected,onClick:()=>re(r.monthIndex),children:s.jsx("span",{className:k["month-cell__label"],children:r.label})},r.monthIndex))},n[0].monthIndex))})]}):s.jsxs(s.Fragment,{children:[s.jsx(It,{appearance:"brand"}),s.jsx("p",{className:k["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),s.jsx("div",{className:Ee(k["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:jt(ye,3).map(n=>s.jsx("div",{className:k["compact-row"],role:"row",children:n.map(r=>s.jsx("button",{type:"button",className:Ee(k["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(f==null?void 0:f.getFullYear())===r.year||null,"data-current":r.isCurrent,tabIndex:_t(r.year),"data-selected":r.isSelected,"aria-selected":r.isSelected,disabled:r.isDisabled,onClick:()=>Z(r.year),onFocus:R?()=>Le(r.year):void 0,children:r.label},r.year))},n[0].year))})]}),a&&s.jsxs("div",{className:k["rte-datepicker-dropdown-actions"],children:[s.jsx(Wt,{label:"Annuler",size:"s",hierarchy:"transparent",onClick:v,"data-datepicker-tab":X.cancel}),s.jsx(Wt,{label:"Confirmer",size:"s",hierarchy:"transparent",onClick:Je,"data-datepicker-tab":X.confirm})]})]})})};gn.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""},selectionType:{required:!1,tsType:{name:"DatepickerSelectionType"},description:"",defaultValue:{value:'"date"',computed:!1}}}};const lo=/^\d*$/,Vt=c=>c.dayDigits===""&&c.monthDigits===""&&c.yearDigits==="",[Se,tt,ne]=Bn,K=h.forwardRef(({id:c,label:i,required:a=!1,showLabelRequirement:l=!1,disabled:o=!1,value:p,defaultValue:v,readonly:I=!1,onChange:x,hasActions:M=!0,onCancel:F,onValidate:L,minDate:G,maxDate:qe,disabledDates:W,isError:R,assistiveTextLabel:C,errorMessage:de,assistiveAppearance:he="description",showAssistiveIcon:Me=!1,assistiveTextLink:De,width:Tt="248px",hasTodayButton:Ge=!1,todayText:H="Aujourd'hui",isCompact:oe=!1,placeholder:Rt,showResetIcon:Ct=!1,calendarType:O=hn},me)=>{var ke;const[f,S]=h.useState(!1),[J,pe]=h.useState(!1),A=O==="year",ge=Rt??(A?Dn:dn),Q=h.useRef(!0),j=c??`datepicker-${to()}`,be=R&&de||C,Be=be&&!J,je=`${j}-assistive-text`,Ce=p!==void 0,[He,le]=h.useState(p??v??null),P=Ce?p??null:He,{increaseActiveSegmentValue:ye,decreaseActiveSegmentValue:se,resetActiveSegmentValue:$e,updateDateSegment:$,updateFullDate:re,internalValue:Z,displayValue:Le,dateState:ie,updateDisplayedDate:Oe}=zn(o?null:P,{minDate:G,maxDate:qe,disabledDates:W,selectionType:O}),{moveToNextSegment:ze,moveToPreviousSegment:Ht,setActiveDateSegment:Pe,activeDateSegment:B}=Un(A?ne:Se),Y=h.useRef(x),ee=h.useRef(P??null);h.useEffect(()=>{Y.current=x},[x]),h.useEffect(()=>{Q.current=!0,o||(ee.current=P??null)},[P,o]),h.useEffect(()=>{var u,g,D;if(o){le(null),S(!1),pe(!1),re(null),(ee.current!==null||!Vt(ie))&&(ee.current=null,(u=Y.current)==null||u.call(Y,null));return}if(!A){if(Z===null&&!Vt(ie)){(g=Y.current)==null||g.call(Y,Z);return}Jt(ee.current,Z)||(ee.current=Z,(D=Y.current)==null||D.call(Y,Z))}},[Z,ie,o,A,re]);const fe=h.useRef(null),Ke=h.useRef(null),Ue=h.useRef(null),At=yn(fe.current),Ft=()=>{A&&(Q.current=!0),Ae(),w(B)},Xe=u=>{var g;A&&u.target===fe.current&&Qe(),!(u.relatedTarget&&((g=Ke.current)!=null&&g.contains(u.relatedTarget))||J)&&S(!1)},te=(u=!1)=>{var g;S(u),pe(!1),u&&((g=Ue.current)==null||g.focus({preventScroll:!0}))},Ae=()=>{o||S(!0)},xe=()=>{o||pe(!0)},Je=u=>{var g;Ce||le(u),Jt(ee.current,u)||(ee.current=u,(g=Y.current)==null||g.call(Y,u))},Qe=()=>{if(I||o)return;const u=Jn(ie.yearDigits),g=ee.current;if(re(u),(u==null?void 0:u.getFullYear())===(g==null?void 0:g.getFullYear()))return;const D=u&&!mn({year:u.getFullYear(),minDate:G,maxDate:qe,disabledDates:W})?u:null;!D&&!g||(u&&!D&&re(null,Qn(u)),Je(D))},St=u=>{const{key:g,nativeEvent:D}=u;if(A&&g===Et&&!D.isComposing){Q.current=!0,Qe(),w(ne);return}if(u.stopPropagation(),w(B),[Ye,We,_e,Ie,Ut,Xt].includes(g))u.preventDefault(),_t(g);else if(lo.test(g))u.preventDefault(),Fe(g);else return},_t=u=>{if(A){if(u===_e||u===Ie)return;if(Q.current=!0,u===Ut||u===Xt){$e(ne);return}u===Ye?ye(ne):se(ne);return}u===Ie?ze():u===_e?Ht():u===Ye?ye(B):u===We?se(B):$e(B)},Fe=u=>{if(A){const q=Q.current?"":ie.yearDigits;Q.current=!1,$(ne,q.length<fn?q+u:u);return}const D=ie[`${B===Se?"day":B===tt?"month":"year"}Digits`];B===ne&&D.length>=4?n(D,u):r(D,u)},n=(u,g)=>{const D=Array.from(u).findIndex(q=>q!=="0");if(D===0){const q=Te(Number(g),B);$(B,q)}else{const q=u.slice(D)+g,ae=Te(Math.min(Number(q),Yt[B]),B);$(B,ae)}},r=(u,g)=>{if(u.length>=2)if(u[0]==="0"){const D=Number(u[1]+g),q=Te(Math.min(D,Yt[B]),B);$(B,q),ze()}else{const D=Te(Number(g),B);$(B,D)}else{const D=`${u}${g}`,q=xn[B];if(u.length===0&&Number(g)>q){const ae=Te(Number(g),B);$(B,ae)}else if(D.length===2){const ae=Te(Math.min(Number(D),Yt[B]),B);$(B,ae)}else{const ae=Te(Number(g),B);$(B,ae)}}},m=()=>{var q;if(J&&(A&&(Oe(P),re(P)),pe(!1)),A){Q.current=!0,w(ne);return}const u=((q=fe.current)==null?void 0:q.selectionStart)??0,g=no(),D=1;u<=g[Se][D]+1?w(Se):u<=g[tt][D]+1?w(tt):w(ne)},w=h.useCallback(u=>{Pe(u);const g=3,D=A||u===Se?0:u===tt?2+g:0+2*(2+g),q=u===ne?D+4:D+2;kt(()=>{const ae=fe.current;ae&&ae.setSelectionRange(D,A?ae.value.length:q)})},[A,Pe]),b=()=>{F==null||F(),te(!0)},ce=()=>{L==null||L(),te(!0)},V=u=>{var g;u.stopPropagation(),Q.current=!0,le(null),ee.current=null,re(null),Oe(null),Pe(A?ne:Se),(g=Y.current)==null||g.call(Y,null),te(!0)},z=A?P:null;h.useEffect(()=>{w(B)},[B,w,z]);const N=Vt(ie)&&!/\d/.test(Le),U=!!ge&&!o&&!I&&N;return s.jsxs("div",{className:ro["rte-date-picker"],style:{minWidth:"248px",width:Tt},ref:me,children:[s.jsx(vn,{htmlFor:j,label:i,required:a,showLabelRequirement:l}),s.jsx(wn,{style:{width:(ke=Ke.current)==null?void 0:ke.offsetWidth},isList:!1,isOpen:J&&!o,onClose:te,offset:8,overlayLevel:At,trigger:s.jsx(ao,{id:j,ariaDescribedBy:Be?je:void 0,icon:"calendar-month",onFocus:Ft,onBlur:Xe,isFocused:f,pickerInputRef:fe,onOpenPicker:xe,value:N||o?"":Le,placeholder:U?ge:void 0,onKeyDown:St,onMouseUp:m,onChange:()=>{},fixedWidth:!1,pickerRef:Ke,openButtonRef:Ue,openButtonAriaLabel:Xn(A?P:Z,O),isError:R,disabled:o,readOnly:I,required:a,isCompact:oe,onClickReset:V,showResetIcon:Ct}),position:"bottom",children:!o&&s.jsx(gn,{isOpen:J,currentValue:A?P:Z,selectionType:O,hasActions:M,onValidate:ce,onCancel:b,updateDisplayedDate:Oe,updateFullDate:re,onChange:A?Je:void 0,displayValue:Le,minDate:G,maxDate:qe,disabledDates:W,hasTodayButton:Ge,todayText:H})},o?"disabled":"enabled"),Be&&s.jsx(bn,{id:je,label:be,appearance:R?"error":he,showIcon:Me,href:De})]})});K.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1},calendarType:{defaultValue:{value:'"date"',computed:!1},required:!1}},composes:["Omit"]};const{userEvent:t,expect:e,fireEvent:so,fn:Ne,within:y,waitFor:d}=__STORYBOOK_MODULE_TEST__,Bo={title:"Composants/DatePicker/DatePicker",component:K,tags:["autodocs"],argTypes:{calendarType:{control:"inline-radio",options:["date","year"]}},args:{calendarType:"date"}},E={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1,isCompact:!1,placeholder:void 0,showResetIcon:!1},render:c=>{const[i,a]=h.useState(null),l=o=>{a(o)};return s.jsxs(s.Fragment,{children:[s.jsxs("p",{children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),s.jsx(K,{...c,value:i,onChange:l})]})}},at={args:{...E.args,hasTodayButton:!0,todayText:"Date du jour"},render:E.render,play:async({canvasElement:c})=>{await t.click(y(c).getByRole("button",{name:we}));const i=await _(),a=y(i),l=a.getByRole("button",{name:"Date du jour"});e(l).toBeEnabled(),await t.click(a.getByRole("button",{name:"Mois précédent"})),await t.click(a.getByRole("button",{name:/afficher les mois/i})),await d(()=>e(i.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await t.tab({shift:!0}),e(l).toHaveFocus(),await t.tab({shift:!0}),e(a.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await t.click(a.getByRole("button",{name:/afficher les années/i})),await d(()=>e(i.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await t.tab({shift:!0}),e(l).toHaveFocus(),await t.tab({shift:!0}),e(a.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await t.tab(),e(l).toHaveFocus();const o=()=>d(()=>e(a.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await t.keyboard("{Enter}"),await o(),await t.tab({shift:!0}),e(l).toHaveFocus(),await t.keyboard(" "),await o(),await t.click(l),await o(),await t.click(a.getByRole("button",{name:"Confirmer"})),await d(()=>e(ue(c.querySelector("input"))).toBe(Zn(new Date)))}},nt={tags:["!autodocs"],args:{...E.args},render:()=>{const c=new Date,i=new Date(c.getFullYear(),c.getMonth(),c.getDate()+1),a=new Date(c.getFullYear(),c.getMonth(),c.getDate()-1);return s.jsxs("div",{children:[s.jsx("section",{"data-case":"default",children:s.jsx(K,{id:"today-default",label:"Date"})}),s.jsx("section",{"data-case":"min",children:s.jsx(K,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:i,defaultValue:i})}),s.jsx("section",{"data-case":"max",children:s.jsx(K,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:a,defaultValue:a})}),s.jsx("section",{"data-case":"disabled",children:s.jsx(K,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[c],defaultValue:a})})]})},play:async({canvasElement:c})=>{for(const i of["default","min","max","disabled"]){const a=c.querySelector(`[data-case="${i}"]`);await t.click(y(a).getByRole("button",{name:we}));const l=await _(),o=y(l),p=o.queryByRole("button",{name:"Aujourd'hui"});if(await d(()=>{e(l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),i==="default")e(p).not.toBeInTheDocument();else{e(p).toBeDisabled();const v=l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await d(()=>e(v).toHaveFocus()),await t.tab({shift:!0}),e(o.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await t.tab(),e(v).toHaveFocus()}await t.keyboard(Ve),await d(()=>e(l).not.toBeInTheDocument())}}},ot={args:{...E.args,isCompact:!0},play:async({canvasElement:c})=>{var a;const i=y(c).getByRole("textbox",{name:"Date"});e(i).toHaveAttribute("placeholder",dn),e((a=i.parentElement)==null?void 0:a.getBoundingClientRect().height).toBe(24)}},rt={args:{...E.args,placeholder:"Choisir une date",showResetIcon:!0},render:E.render,play:async({canvasElement:c})=>{const i=y(c),a=i.getByRole("textbox",{name:"Date"});await t.click(a),e(a).toHaveAttribute("placeholder","Choisir une date"),await t.keyboard("15"),e(a).not.toHaveAttribute("placeholder"),await t.click(i.getByRole("button",{name:"Réinitialiser la valeur"})),e(a).toHaveValue(""),e(a).toHaveAttribute("placeholder","Choisir une date")}},it={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...E.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:c})=>{await t.click(y(c).getByRole("button",{name:we}));const i=await _(),a=y(i);et(a.getByRole("grid",{name:"Calendrier"}),7);const l=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await d(()=>{zt(a.getByRole("grid",{name:"Calendrier"}),l)});const o=a.getByRole("status");e(o).toHaveAttribute("aria-atomic","true"),e(o).toHaveAttribute("aria-live","polite"),e(o.childElementCount).toBe(0),e(o.closest("button")).toBeNull(),e(a.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(o).toHaveTextContent(/^Mars 2026$/);const p=a.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(y(p).getByText("15")).toBeInTheDocument(),e(y(p).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(a.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(y(a.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(y(a.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await d(()=>{for(const v of a.getAllByRole("gridcell")){const I=y(v).getByText(/^\d+$/);e(I).toBeVisible(),e(I).toHaveAttribute("aria-hidden","true"),e(v).not.toHaveAttribute("aria-hidden","true"),e(v).not.toHaveAttribute("aria-label")}}),await d(()=>{e(a.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await t.keyboard(Gt),await d(()=>{e(a.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(o).toHaveTextContent("Avril 2026")}),e(a.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await t.keyboard(Re),await d(()=>{e(a.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(o).toHaveTextContent("Mars 2026")}),await t.click(a.getByRole("button",{name:"Mois suivant"})),await d(()=>e(o).toHaveTextContent(/^Avril 2026$/)),e(a.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await t.click(a.getByRole("button",{name:"Année suivante"})),await d(()=>e(o).toHaveTextContent("Avril 2027")),await t.click(a.getByRole("button",{name:"Année précédente"})),await d(()=>e(o).toHaveTextContent("Avril 2026")),await t.click(a.getByRole("button",{name:"Mois précédent"})),await d(()=>e(o).toHaveTextContent("Mars 2026")),await t.click(a.getByRole("button",{name:"Mars 2026, afficher les mois"})),await d(()=>e(o).toHaveTextContent(/^2026$/)),et(a.getByRole("grid",{name:"Mois"}),3),await t.click(a.getByRole("button",{name:"Année suivante"})),await d(()=>e(o).toHaveTextContent(/^2027$/)),await t.click(a.getByRole("button",{name:"Année précédente"})),await d(()=>e(o).toHaveTextContent(/^2026$/)),a.getByRole("gridcell",{name:"mars"}).focus(),e(a.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const v of["février","janvier","décembre"])await t.keyboard(Re),await d(()=>e(a.getByRole("gridcell",{name:v})).toHaveFocus());e(o).toHaveTextContent(/^2025$/),await t.click(a.getByRole("button",{name:"2025, afficher les années"})),await d(()=>e(o).toHaveTextContent("2020 – 2030")),et(a.getByRole("grid",{name:"Années"}),3),await t.click(a.getByRole("button",{name:"Décennie suivante"})),await d(()=>e(o).toHaveTextContent("2030 – 2040")),await t.click(a.getByRole("button",{name:"Décennie précédente"})),await d(()=>e(o).toHaveTextContent("2020 – 2030")),a.getByRole("gridcell",{name:"2025"}).focus();for(let v=2024;v>=2019;v--)await t.keyboard(Re),await d(()=>e(a.getByRole("gridcell",{name:String(v)})).toHaveFocus());e(o).toHaveTextContent("2010 – 2020"),e(i.querySelector('[aria-live="polite"]')).toBe(o),await t.click(a.getByRole("gridcell",{name:"2019"})),await t.click(a.getByRole("gridcell",{name:"mars"})),await d(()=>{const v=a.getByRole("grid",{name:"Calendrier"});et(v,7),zt(v,l)})}},lt={args:{...E.args,disabled:!0}},st={args:{...E.args,isError:!0},play:async({canvasElement:c})=>{const i=y(c);e(i.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},ct={args:{...E.args,value:void 0},render:c=>{const{value:i,...a}=c;return s.jsx(K,{...a,defaultValue:new Date(2026,5,15)})}},ut={tags:["!autodocs"],args:{...E.args,value:null},render:c=>{const[i,a]=h.useState(null),l=o=>{a(o)};return s.jsxs(s.Fragment,{children:[s.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),s.jsx(K,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{eo(),await t.tab();for(const a of"15062023")await t.keyboard(a);const i=c.querySelector("input");e(ue(i)).toBe("15/06/2023"),await t.keyboard(xt),e(ue(i)).toBe("15/06/2022"),await t.keyboard(Nt),e(ue(i)).toBe("15/06/2023"),await t.keyboard(Re),await t.keyboard(Nt),e(ue(i)).toBe("15/07/2023"),await t.keyboard(Re),await t.keyboard(Nt),e(ue(i)).toBe("16/07/2023"),await t.keyboard(Gt),await t.keyboard(xt),await t.keyboard(xt),e(ue(i)).toBe("16/05/2023")}},dt={args:{...E.args,value:null},render:c=>{const[i,a]=h.useState(new Date(2026,5,10));return s.jsxs(s.Fragment,{children:[s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{onClick:()=>a(new Date(2026,5,22)),children:"Set to 22/06/2026"}),s.jsx("button",{onClick:()=>a(null),children:"Clear"})]}),s.jsx(K,{...c,value:i,onChange:a})]})}},mt={tags:["skip-ci","!autodocs"],args:{...E.args,value:null,hasActions:!0},render:c=>{const[i,a]=h.useState(null),l=o=>{a(o)};return s.jsxs(s.Fragment,{children:[s.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),s.jsx(K,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const a=y(c).getByRole("button",{name:we});await t.click(a);let l=await _(),o=l.querySelector("[role='dialog']");e(o).toBeInTheDocument();const p=l.querySelectorAll(".day-cell");e(p.length).toBeGreaterThan(0),await t.click(p[10]),await t.click(y(l).getByRole("button",{name:/confirmer/i})),await d(()=>{e(o).not.toBeInTheDocument()}),await t.click(a),l=await _(),o=l.querySelector("[role='dialog']"),e(o).toBeInTheDocument();const v=l.querySelector(".day-cell[data-datepicker-active='true']");e(v).toBeInTheDocument(),e(v).toHaveFocus(),await t.keyboard("{Escape}")}},pt={tags:["!autodocs"],args:{...E.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:c})=>{await t.click(y(c).getByRole("button",{name:we}));const i=await _(),a=y(i),l=a.getByRole("gridcell",{selected:!0}),o=a.getByRole("button",{name:/^année suivante$/i});e(a.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await d(()=>e(l).toHaveFocus()),await t.tab({shift:!0}),await d(()=>e(o).toHaveFocus()),await t.tab(),await d(()=>e(l).toHaveFocus())}},gt={tags:["skip-ci","!autodocs"],args:{...E.args,value:null,hasActions:!0},render:c=>{const[i,a]=h.useState(null),l=o=>{a(o)};return s.jsxs(s.Fragment,{children:[s.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),s.jsx(K,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const a=y(c).getByRole("button",{name:we});await t.click(a);let l=await _();await t.tab(),await d(()=>{e(y(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await t.tab(),await d(()=>{e(y(l).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await t.tab(),await d(()=>{e(y(l).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const o=y(l);e(o.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const p=l.querySelector('[data-datepicker-tab="month-label"]');e(p).toBeTruthy(),await t.click(p),await d(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(o.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(o.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(o.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(o.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const v=l.querySelector('[data-datepicker-tab="month-label"]');e(v).toBeTruthy(),await t.click(v),await d(()=>{e(l.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(o.getByText("Sélectionner une année")).toBeInTheDocument(),e(o.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(o.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(l.querySelector(".month-label-static")).toBeInTheDocument(),e(l.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(l.querySelectorAll(".year-cell").length).toBe(11),await t.keyboard(Ve),await d(()=>{e(l).not.toBeInTheDocument(),e(a).toHaveFocus()}),await t.click(a),l=await _(),await d(()=>{const G=l.querySelector('.day-cell[data-datepicker-active="true"]');e(G).toBeInTheDocument(),e(G).toHaveFocus()});const I=l.querySelector('.day-cell[data-datepicker-active="true"]');await t.tab();const x=y(l).getByRole("button",{name:/^annuler$/i});e(x).toHaveFocus(),await t.keyboard(xt),e(x).toHaveFocus(),await t.tab({shift:!0}),e(I).toHaveFocus(),await t.keyboard(Gt),await d(()=>{const G=l.querySelector('.day-cell[data-datepicker-active="true"]');e(G).toBeInTheDocument(),e(G).toHaveFocus(),e(G).not.toBe(I)}),await t.keyboard(Ve),await d(()=>{e(l).not.toBeInTheDocument(),e(a).toHaveFocus()}),await t.click(a),l=await _();const M=l.querySelector('[data-datepicker-tab="month-label"]');e(M).toBeTruthy(),await t.click(M),await d(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const F=l.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(F).toBeTruthy(),await d(()=>{e(F).toHaveFocus()}),await t.tab(),await d(()=>{e(y(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await t.tab({shift:!0}),e(F).toHaveFocus();const L=y(l).getByRole("button",{name:/année suivante/i});await t.tab({shift:!0}),e(L).toHaveFocus(),await t.tab(),e(F).toHaveFocus()}},yt={tags:["!autodocs"],args:{...E.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:c=>{const[i,a]=h.useState(null),l=o=>{a(o)};return s.jsxs(s.Fragment,{children:[s.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),s.jsx(K,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const i=y(c),a=i.getByRole("button",{name:we});a.focus();const l=c.querySelector("input");await t.click(i.getByRole("textbox")),await t.keyboard("03012020"),await d(()=>e(ue(l)).toBe("03/01/2020")),await t.click(a);let o=await _(),p=o.querySelector("[role='dialog']");e(p).toBeInTheDocument(),await d(()=>{const x=o.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const v=o.querySelectorAll(".day-cell[disabled]");e(v.length).toBe(2),await t.keyboard(Ve),await d(()=>{e(p).not.toBeInTheDocument(),e(a).toHaveFocus()}),await t.tab({shift:!0}),await t.keyboard(qt),await t.keyboard(Re),await t.keyboard(qt),await t.keyboard(Re),await t.keyboard(qt);for(const x of"20082024")await t.keyboard(x);await t.click(a),o=await _(),p=o.querySelector("[role='dialog']"),e(p).toBeInTheDocument(),await d(()=>{const x=o.querySelector('.day-cell[data-datepicker-active="true"]');e(x).toBeInTheDocument(),e(x).toHaveFocus()});const I=o.querySelectorAll(".day-cell[disabled]");e(I.length).toBe(7),await t.keyboard(Ve),await d(()=>{e(p).not.toBeInTheDocument(),e(a).toHaveFocus()})}},vt={tags:["!autodocs"],args:{...E.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:c=>{const[i,a]=h.useState(null),l=o=>{a(o)};return s.jsxs(s.Fragment,{children:[s.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",i?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(i):"aucune"]}),s.jsx(K,{...c,value:i,onChange:l})]})},play:async({canvasElement:c})=>{const i=y(c),a=i.getByRole("button",{name:we});a.focus();const l=c.querySelector("input");await t.click(i.getByRole("textbox")),await t.keyboard("14062023"),await d(()=>e(ue(l)).toBe("14/06/2023")),await t.click(a);const o=await _(),p=o.querySelector("[role='dialog']");e(p).toBeInTheDocument(),await d(()=>{const I=o.querySelector('.day-cell[data-datepicker-active="true"]');e(I).toBeInTheDocument(),e(I).toHaveFocus()});const v=o.querySelectorAll(".day-cell[disabled]");e(v.length).toBe(2)}},wt={args:{...E.args,value:void 0,label:"Année",calendarType:"year",hasActions:!1,onChange:Ne(),hasTodayButton:!0},play:async({canvasElement:c,args:i})=>{const a=y(c),l=a.getByRole("textbox"),o=a.getByRole("button",{name:"Ouvrir le calendrier"}),p=new Date().getFullYear();e(l).toHaveAttribute("placeholder","aaaa"),await t.click(o);const v=y(await _());await d(()=>e(v.getByRole("dialog",{name:"Choisir une année"})).toBeVisible());const I=v.getByRole("gridcell",{name:String(p)}),x=v.getByRole("gridcell",{name:String(p+1)});e(v.getAllByRole("gridcell")).toHaveLength(11),e(v.queryByRole("button",{name:/afficher les/i})).not.toBeInTheDocument(),await d(()=>e(I).toHaveFocus()),await t.click(x),await d(()=>e(l).toHaveValue(String(p+1))),e(i.onChange).toHaveBeenCalledTimes(1),e(i.onChange).toHaveBeenLastCalledWith(new Date(p+1,0,1)),e(o).toHaveAccessibleName(`Changer l'année, ${p+1}`),e(o).toHaveFocus(),await t.click(o),await t.click(y(await _()).getByRole("button",{name:"Aujourd'hui"})),await d(()=>e(o).toHaveFocus()),e(i.onChange).toHaveBeenLastCalledWith(new Date(p,0,1))}},ht={args:{...E.args,value:void 0,label:"Année",calendarType:"year",defaultValue:new Date(2024,5,15),onChange:Ne()},play:async({canvasElement:c,args:i})=>{const a=y(c),l=a.getByRole("textbox"),o=a.getByRole("button",{name:/changer l'année/i});await t.click(o);let p=y(await _());await t.click(p.getByRole("gridcell",{name:"2026"})),e(l).toHaveValue("2026"),e(i.onChange).not.toHaveBeenCalled(),await t.click(p.getByRole("button",{name:"Annuler"})),await d(()=>e(l).toHaveValue("2024")),await t.click(o),p=y(await _()),await t.click(p.getByRole("gridcell",{name:"2026"})),await t.click(p.getByRole("button",{name:"Confirmer"})),e(i.onChange).toHaveBeenCalledTimes(1),e(i.onChange).toHaveBeenLastCalledWith(new Date(2026,0,1))}},Dt={tags:["!autodocs"],args:{...E.args,value:void 0,label:"Année",calendarType:"year",hasActions:!1,onChange:Ne(),showResetIcon:!0},play:async({canvasElement:c,args:i})=>{const a=y(c),l=a.getByRole("textbox");await t.click(l),await t.keyboard("{ArrowUp}"),e(l).toHaveValue(String(new Date().getFullYear())),await t.keyboard("2024{ArrowLeft}"),e(l).toHaveValue("2024"),e(i.onChange).not.toHaveBeenCalled(),await t.keyboard("{Enter}"),e(i.onChange).toHaveBeenCalledTimes(1),e(i.onChange).toHaveBeenLastCalledWith(new Date(2024,0,1)),e(a.getByRole("button",{name:"Changer l'année, 2024"})).toBeInTheDocument(),await t.keyboard("{ArrowUp}"),e(l).toHaveValue("2025"),await t.keyboard("{ArrowDown}"),e(l).toHaveValue("2024"),await t.keyboard("1999"),e(l).toHaveValue("1999"),e(i.onChange).toHaveBeenCalledTimes(1),await t.tab(),e(i.onChange).toHaveBeenLastCalledWith(new Date(1999,0,1)),await t.click(l),await t.keyboard("0099{Enter}"),e(l).toHaveValue("99"),e(i.onChange).toHaveBeenLastCalledWith(pn(99)),await t.keyboard("275760{Enter}"),e(i.onChange).toHaveBeenLastCalledWith(new Date(275760,0,1)),await t.keyboard("999999{Enter}"),e(l).toHaveValue(""),e(i.onChange).toHaveBeenLastCalledWith(null),await t.keyboard("2024"),await t.click(a.getByRole("button",{name:"Ouvrir le calendrier"})),e(i.onChange).toHaveBeenLastCalledWith(new Date(2024,0,1));const o=y(await _());await d(()=>e(o.getByRole("gridcell",{name:"2024"})).toHaveFocus()),await t.keyboard("{ArrowRight}"),await d(()=>e(o.getByRole("gridcell",{name:"2025"})).toHaveFocus()),await t.keyboard("{Enter}"),e(i.onChange).toHaveBeenLastCalledWith(new Date(2025,0,1)),await t.click(a.getByRole("button",{name:"Réinitialiser la valeur"})),e(l).toHaveValue(""),e(i.onChange).toHaveBeenLastCalledWith(null),e(i.onChange).toHaveBeenCalledTimes(8)}},bt={tags:["!autodocs"],args:{...E.args,value:void 0,label:"Année",calendarType:"year",minDate:new Date(2023,11,31),maxDate:new Date(2031,0,1),disabledDates:[new Date(2031,0,1)],onChange:Ne()},play:async({canvasElement:c,args:i})=>{const a=y(c),l=a.getByRole("textbox");await t.click(l),await t.keyboard("2022{Enter}"),e(l).toHaveValue("2022"),e(i.onChange).not.toHaveBeenCalled(),await t.keyboard("2023{Enter}"),e(i.onChange).toHaveBeenLastCalledWith(new Date(2023,0,1)),await t.click(a.getByRole("button",{name:"Changer l'année, 2023"}));const o=y(await _());await d(()=>e(o.getByRole("gridcell",{name:"2023"})).toHaveFocus()),e(o.getByRole("gridcell",{name:"2022"})).toBeDisabled();const p=o.getByRole("button",{name:"Décennie suivante"});await t.click(p),await d(()=>e(o.getByRole("gridcell",{name:"2030"})).toHaveAttribute("data-datepicker-active","true")),e(o.getByRole("gridcell",{name:"2031"})).toBeDisabled(),await t.keyboard("{Enter}"),await d(()=>e(o.getByRole("gridcell",{name:"2050"})).toBeDisabled()),e(p).toHaveFocus(),await t.keyboard("{Escape}"),await t.click(l),await t.keyboard("2022"),await t.tab(),e(l).toHaveValue("2022"),e(i.onChange).toHaveBeenLastCalledWith(null),e(i.onChange).toHaveBeenCalledTimes(2)}},Bt={tags:["!autodocs"],args:{...E.args,value:void 0,label:"Année",calendarType:"year",defaultValue:new Date(1999,0,1),minDate:new Date(2e3,0,1),onChange:Ne()},play:async({canvasElement:c,args:i})=>{const a=y(c),l=a.getByRole("textbox");await t.click(a.getByRole("button",{name:"Changer l'année, 1999"}));const o=await _();await t.click(y(o).getByRole("button",{name:"Annuler"})),await d(()=>e(o).not.toBeInTheDocument()),e(l).toHaveValue("1999"),await t.click(l),await t.tab(),await t.click(l),await t.keyboard("01999{Enter}"),e(l).toHaveValue("1999"),e(i.onChange).not.toHaveBeenCalled()}},ft={args:{...E.args,label:"Date",calendarType:"year",value:new Date(2025,5,15),onChange:Ne()},render:c=>{const[i,a]=h.useState(),l=()=>a(new Date(2025,11,31));return s.jsxs(s.Fragment,{children:[s.jsx("button",{type:"button",onClick:l,children:"Restreindre la période"}),s.jsx(K,{...c,maxDate:i})]})},play:async({canvasElement:c,args:i})=>{const a=y(c),l=a.getByRole("textbox");e(l).toHaveValue("2025"),await t.click(a.getByRole("button",{name:"Changer l'année, 2025"}));const o=await _();await t.click(y(o).getByRole("gridcell",{name:"2026"})),so.click(a.getByRole("button",{name:"Restreindre la période"})),await d(()=>e(y(o).getByRole("gridcell",{name:"2026"})).toBeDisabled()),await t.click(y(o).getByRole("button",{name:"Confirmer"})),await d(()=>{e(o).not.toBeInTheDocument(),e(l).toHaveValue("2025")}),e(i.onChange).not.toHaveBeenCalled()}};var Qt,Zt,ea;E.parameters={...E.parameters,docs:{...(Qt=E.parameters)==null?void 0:Qt.docs,source:{originalSource:`{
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
}`,...(ea=(Zt=E.parameters)==null?void 0:Zt.docs)==null?void 0:ea.source}}};var ta,aa,na;at.parameters={...at.parameters,docs:{...(ta=at.parameters)==null?void 0:ta.docs,source:{originalSource:`{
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
}`,...(na=(aa=at.parameters)==null?void 0:aa.docs)==null?void 0:na.source}}};var oa,ra,ia;nt.parameters={...nt.parameters,docs:{...(oa=nt.parameters)==null?void 0:oa.docs,source:{originalSource:`{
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
}`,...(ia=(ra=nt.parameters)==null?void 0:ra.docs)==null?void 0:ia.source}}};var la,sa,ca;ot.parameters={...ot.parameters,docs:{...(la=ot.parameters)==null?void 0:la.docs,source:{originalSource:`{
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
}`,...(ca=(sa=ot.parameters)==null?void 0:sa.docs)==null?void 0:ca.source}}};var ua,da,ma;rt.parameters={...rt.parameters,docs:{...(ua=rt.parameters)==null?void 0:ua.docs,source:{originalSource:`{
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
}`,...(ma=(da=rt.parameters)==null?void 0:da.docs)==null?void 0:ma.source}}};var pa,ga,ya;it.parameters={...it.parameters,docs:{...(pa=it.parameters)==null?void 0:pa.docs,source:{originalSource:`{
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
}`,...(ya=(ga=it.parameters)==null?void 0:ga.docs)==null?void 0:ya.source}}};var va,wa,ha;lt.parameters={...lt.parameters,docs:{...(va=lt.parameters)==null?void 0:va.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(ha=(wa=lt.parameters)==null?void 0:wa.docs)==null?void 0:ha.source}}};var Da,ba,Ba;st.parameters={...st.parameters,docs:{...(Da=st.parameters)==null?void 0:Da.docs,source:{originalSource:`{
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
}`,...(Ba=(ba=st.parameters)==null?void 0:ba.docs)==null?void 0:Ba.source}}};var fa,xa,ka;ct.parameters={...ct.parameters,docs:{...(fa=ct.parameters)==null?void 0:fa.docs,source:{originalSource:`{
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
}`,...(ka=(xa=ct.parameters)==null?void 0:xa.docs)==null?void 0:ka.source}}};var Ea,Ta,Ra;ut.parameters={...ut.parameters,docs:{...(Ea=ut.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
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
}`,...(Ra=(Ta=ut.parameters)==null?void 0:Ta.docs)==null?void 0:Ra.source}}};var Ca,Ha,Aa;dt.parameters={...dt.parameters,docs:{...(Ca=dt.parameters)==null?void 0:Ca.docs,source:{originalSource:`{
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
}`,...(Aa=(Ha=dt.parameters)==null?void 0:Ha.docs)==null?void 0:Aa.source}}};var Fa,Sa,_a;mt.parameters={...mt.parameters,docs:{...(Fa=mt.parameters)==null?void 0:Fa.docs,source:{originalSource:`{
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
}`,...(_a=(Sa=mt.parameters)==null?void 0:Sa.docs)==null?void 0:_a.source}}};var Ia,Ya,Na;pt.parameters={...pt.parameters,docs:{...(Ia=pt.parameters)==null?void 0:Ia.docs,source:{originalSource:`{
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
}`,...(Na=(Ya=pt.parameters)==null?void 0:Ya.docs)==null?void 0:Na.source}}};var qa,Ma,ja;gt.parameters={...gt.parameters,docs:{...(qa=gt.parameters)==null?void 0:qa.docs,source:{originalSource:`{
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
}`,...(ja=(Ma=gt.parameters)==null?void 0:Ma.docs)==null?void 0:ja.source}}};var La,Oa,Pa;yt.parameters={...yt.parameters,docs:{...(La=yt.parameters)==null?void 0:La.docs,source:{originalSource:`{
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
}`,...(Pa=(Oa=yt.parameters)==null?void 0:Oa.docs)==null?void 0:Pa.source}}};var Ka,Wa,Va;vt.parameters={...vt.parameters,docs:{...(Ka=vt.parameters)==null?void 0:Ka.docs,source:{originalSource:`{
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
}`,...(Va=(Wa=vt.parameters)==null?void 0:Wa.docs)==null?void 0:Va.source}}};var Ga,$a,za;wt.parameters={...wt.parameters,docs:{...(Ga=wt.parameters)==null?void 0:Ga.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    hasActions: false,
    onChange: fn(),
    hasTodayButton: true
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const trigger = canvas.getByRole("button", {
      name: "Ouvrir le calendrier"
    });
    const year = new Date().getFullYear();
    expect(input).toHaveAttribute("placeholder", "aaaa");
    await userEvent.click(trigger);
    const menu = within(await getDropdown());
    await waitFor(() => expect(menu.getByRole("dialog", {
      name: "Choisir une année"
    })).toBeVisible());
    const currentCell = menu.getByRole("gridcell", {
      name: String(year)
    });
    const cell = menu.getByRole("gridcell", {
      name: String(year + 1)
    });
    expect(menu.getAllByRole("gridcell")).toHaveLength(11);
    expect(menu.queryByRole("button", {
      name: /afficher les/i
    })).not.toBeInTheDocument();
    await waitFor(() => expect(currentCell).toHaveFocus());
    await userEvent.click(cell);
    await waitFor(() => expect(input).toHaveValue(String(year + 1)));
    expect(args.onChange).toHaveBeenCalledTimes(1);
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(year + 1, 0, 1));
    expect(trigger).toHaveAccessibleName(\`Changer l'année, \${year + 1}\`);
    expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await userEvent.click(within(await getDropdown()).getByRole("button", {
      name: "Aujourd'hui"
    }));
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(year, 0, 1));
  }
}`,...(za=($a=wt.parameters)==null?void 0:$a.docs)==null?void 0:za.source}}};var Ua,Xa,Ja;ht.parameters={...ht.parameters,docs:{...(Ua=ht.parameters)==null?void 0:Ua.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    defaultValue: new Date(2024, 5, 15),
    onChange: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const trigger = canvas.getByRole("button", {
      name: /changer l'année/i
    });
    await userEvent.click(trigger);
    let menu = within(await getDropdown());
    await userEvent.click(menu.getByRole("gridcell", {
      name: "2026"
    }));
    expect(input).toHaveValue("2026");
    expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.click(menu.getByRole("button", {
      name: "Annuler"
    }));
    await waitFor(() => expect(input).toHaveValue("2024"));
    await userEvent.click(trigger);
    menu = within(await getDropdown());
    await userEvent.click(menu.getByRole("gridcell", {
      name: "2026"
    }));
    await userEvent.click(menu.getByRole("button", {
      name: "Confirmer"
    }));
    expect(args.onChange).toHaveBeenCalledTimes(1);
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2026, 0, 1));
  }
}`,...(Ja=(Xa=ht.parameters)==null?void 0:Xa.docs)==null?void 0:Ja.source}}};var Qa,Za,en;Dt.parameters={...Dt.parameters,docs:{...(Qa=Dt.parameters)==null?void 0:Qa.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    hasActions: false,
    onChange: fn(),
    showResetIcon: true
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowUp}");
    expect(input).toHaveValue(String(new Date().getFullYear()));
    await userEvent.keyboard("2024{ArrowLeft}");
    expect(input).toHaveValue("2024");
    expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    expect(args.onChange).toHaveBeenCalledTimes(1);
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2024, 0, 1));
    expect(canvas.getByRole("button", {
      name: "Changer l'année, 2024"
    })).toBeInTheDocument();
    await userEvent.keyboard("{ArrowUp}");
    expect(input).toHaveValue("2025");
    await userEvent.keyboard("{ArrowDown}");
    expect(input).toHaveValue("2024");
    await userEvent.keyboard("1999");
    expect(input).toHaveValue("1999");
    expect(args.onChange).toHaveBeenCalledTimes(1);
    await userEvent.tab();
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(1999, 0, 1));
    await userEvent.click(input);
    await userEvent.keyboard("0099{Enter}");
    expect(input).toHaveValue("99");
    expect(args.onChange).toHaveBeenLastCalledWith(createDatepickerYearDate(99));
    await userEvent.keyboard("275760{Enter}");
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(275760, 0, 1));
    await userEvent.keyboard("999999{Enter}");
    expect(input).toHaveValue("");
    expect(args.onChange).toHaveBeenLastCalledWith(null);
    await userEvent.keyboard("2024");
    await userEvent.click(canvas.getByRole("button", {
      name: "Ouvrir le calendrier"
    }));
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2024, 0, 1));
    const menu = within(await getDropdown());
    await waitFor(() => expect(menu.getByRole("gridcell", {
      name: "2024"
    })).toHaveFocus());
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(menu.getByRole("gridcell", {
      name: "2025"
    })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2025, 0, 1));
    await userEvent.click(canvas.getByRole("button", {
      name: "Réinitialiser la valeur"
    }));
    expect(input).toHaveValue("");
    expect(args.onChange).toHaveBeenLastCalledWith(null);
    expect(args.onChange).toHaveBeenCalledTimes(8);
  }
}`,...(en=(Za=Dt.parameters)==null?void 0:Za.docs)==null?void 0:en.source}}};var tn,an,nn;bt.parameters={...bt.parameters,docs:{...(tn=bt.parameters)==null?void 0:tn.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    minDate: new Date(2023, 11, 31),
    maxDate: new Date(2031, 0, 1),
    disabledDates: [new Date(2031, 0, 1)],
    onChange: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.keyboard("2022{Enter}");
    expect(input).toHaveValue("2022");
    expect(args.onChange).not.toHaveBeenCalled();
    await userEvent.keyboard("2023{Enter}");
    expect(args.onChange).toHaveBeenLastCalledWith(new Date(2023, 0, 1));
    await userEvent.click(canvas.getByRole("button", {
      name: "Changer l'année, 2023"
    }));
    const menu = within(await getDropdown());
    await waitFor(() => expect(menu.getByRole("gridcell", {
      name: "2023"
    })).toHaveFocus());
    expect(menu.getByRole("gridcell", {
      name: "2022"
    })).toBeDisabled();
    const nextDecade = menu.getByRole("button", {
      name: "Décennie suivante"
    });
    await userEvent.click(nextDecade);
    await waitFor(() => expect(menu.getByRole("gridcell", {
      name: "2030"
    })).toHaveAttribute("data-datepicker-active", "true"));
    expect(menu.getByRole("gridcell", {
      name: "2031"
    })).toBeDisabled();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(menu.getByRole("gridcell", {
      name: "2050"
    })).toBeDisabled());
    expect(nextDecade).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await userEvent.click(input);
    await userEvent.keyboard("2022");
    await userEvent.tab();
    expect(input).toHaveValue("2022");
    expect(args.onChange).toHaveBeenLastCalledWith(null);
    expect(args.onChange).toHaveBeenCalledTimes(2);
  }
}`,...(nn=(an=bt.parameters)==null?void 0:an.docs)==null?void 0:nn.source}}};var on,rn,ln;Bt.parameters={...Bt.parameters,docs:{...(on=Bt.parameters)==null?void 0:on.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    value: undefined,
    label: "Année",
    calendarType: "year",
    defaultValue: new Date(1999, 0, 1),
    minDate: new Date(2000, 0, 1),
    onChange: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.click(canvas.getByRole("button", {
      name: "Changer l'année, 1999"
    }));
    const menu = await getDropdown();
    await userEvent.click(within(menu).getByRole("button", {
      name: "Annuler"
    }));
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    expect(input).toHaveValue("1999");
    await userEvent.click(input);
    await userEvent.tab();
    await userEvent.click(input);
    await userEvent.keyboard("01999{Enter}");
    expect(input).toHaveValue("1999");
    expect(args.onChange).not.toHaveBeenCalled();
  }
}`,...(ln=(rn=Bt.parameters)==null?void 0:rn.docs)==null?void 0:ln.source}}};var sn,cn,un;ft.parameters={...ft.parameters,docs:{...(sn=ft.parameters)==null?void 0:sn.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    label: "Date",
    calendarType: "year",
    value: new Date(2025, 5, 15),
    onChange: fn()
  },
  render: args => {
    const [maxDate, setMaxDate] = useState<Date>();
    const restrictYear = () => setMaxDate(new Date(2025, 11, 31));
    return <>
        <button type="button" onClick={restrictYear}>
          Restreindre la période
        </button>
        <DatePicker {...args} maxDate={maxDate} />
      </>;
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    expect(input).toHaveValue("2025");
    await userEvent.click(canvas.getByRole("button", {
      name: "Changer l'année, 2025"
    }));
    const menu = await getDropdown();
    await userEvent.click(within(menu).getByRole("gridcell", {
      name: "2026"
    }));
    fireEvent.click(canvas.getByRole("button", {
      name: "Restreindre la période"
    }));
    await waitFor(() => expect(within(menu).getByRole("gridcell", {
      name: "2026"
    })).toBeDisabled());
    await userEvent.click(within(menu).getByRole("button", {
      name: "Confirmer"
    }));
    await waitFor(() => {
      expect(menu).not.toBeInTheDocument();
      expect(input).toHaveValue("2025");
    });
    expect(args.onChange).not.toHaveBeenCalled();
  }
}`,...(un=(cn=ft.parameters)==null?void 0:cn.docs)==null?void 0:un.source}}};const fo=["Default","TodayButton","TodayButtonConstraints","Compact","Placeholder","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates","YearOnly","YearOnlyWithActions","YearOnlyKeyboard","YearOnlyConstraints","YearOnlyOutOfBoundsValue","YearOnlyControlled"];export{it as AccessibleDateAnnouncements,ot as Compact,dt as ControlledPropUpdate,E as Default,lt as Disabled,vt as DisabledDates,st as Error,rt as Placeholder,gt as TabNavigation,pt as TabNavigationSkipsDisabled,at as TodayButton,nt as TodayButtonConstraints,ut as TypingDate,ct as UncontrolledDefaultValue,mt as WithAction,yt as WithMinMax,wt as YearOnly,bt as YearOnlyConstraints,ft as YearOnlyControlled,Dt as YearOnlyKeyboard,Bt as YearOnlyOutOfBoundsValue,ht as YearOnlyWithActions,fo as __namedExportsOrder,Bo as default};
