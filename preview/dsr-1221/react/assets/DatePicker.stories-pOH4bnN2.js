import{r as v,p as E,j as c,e as ve,q as X,c as Re,D as Ot,t as Sn,L as In,f as _n,v as Yn,w as Nn,x as Rn,A as qn,y as Mn,z as Ln,F as Pt,G as jn}from"./iframe-0M9TAy8F.js";import{a as Zt,b as Ae,d as Qe,e as St,f as Vt,g as Kt}from"./keyboard-test.constants-Dt5VS2yg.js";import{u as On,a as Pn,g as Vn,i as Cn,b as Wt,r as Kn,c as Wn,d as Gn,e as $n,f as zn,h as Un,j as Xn,k as An,l as Jn,m as Qn,n as Gt,o as Zn,p as eo,q as ea,s as to,t as ao,v as $t,w as zt,x as no,y as Ut,z as oo,A as ro,B as io,C as lo,D as it,E as co,F as so,G as uo,H as mo,I as po,J as go,K as yo,L as wo,M as oe,N as C,O as lt,P as ta,Q as le,R as Hn}from"./DatePicker.stories.util-DRjU47Z1.js";import{f as vo}from"./testing.utils-DWJWtQDP.js";import{w as It}from"./animation-DwV-fHIC.js";import{E as _t,S as Xt,a as Ne,A as qe,c as Me,d as Je,B as aa,D as na}from"./keyboard.constants-BbEVZD1I.js";import{g as ho}from"./id.utils-DsO5Uws7.js";import{a as oa,B as Do,c as bo,f as Ce}from"./picker.utils-dVuu1YlG.js";import{c as Bo}from"./string.utils-B_KtMSwu.js";import{B as Jt}from"./Button-ComSsNn3.js";import"./preload-helper-Dp1pzeXC.js";const fo={"rte-date-picker":"_rte-date-picker_1e0u2_1"},xo="_weekday_1npcw_106",T={"visually-hidden":"_visually-hidden_1npcw_1","rte-datepicker-dropdown":"_rte-datepicker-dropdown_1npcw_13","rte-datepicker-dropdown-header":"_rte-datepicker-dropdown-header_1npcw_32","nav-left":"_nav-left_1npcw_46","nav-right":"_nav-right_1npcw_47","month-label":"_month-label_1npcw_62","today-button-wrapper":"_today-button-wrapper_1npcw_92","rte-datepicker-weekdays":"_rte-datepicker-weekdays_1npcw_97",weekday:xo,"rte-datepicker-day-grid":"_rte-datepicker-day-grid_1npcw_118","calendar-divider":"_calendar-divider_1npcw_124","day-row":"_day-row_1npcw_128","day-cell":"_day-cell_1npcw_135","day-cell__label":"_day-cell__label_1npcw_169","day-cell__surface":"_day-cell__surface_1npcw_173","rte-datepicker-view-instruction":"_rte-datepicker-view-instruction_1npcw_288","rte-datepicker-month-grid":"_rte-datepicker-month-grid_1npcw_302","rte-datepicker-year-grid":"_rte-datepicker-year-grid_1npcw_303","compact-row":"_compact-row_1npcw_310","month-cell":"_month-cell_1npcw_316","month-cell__label":"_month-cell__label_1npcw_351","year-cell":"_year-cell_1npcw_413","rte-datepicker-dropdown-actions":"_rte-datepicker-dropdown-actions_1npcw_500"},Fn=({isOpen:s,currentValue:n,hasActions:a,cancelText:l,confirmText:i,updateFullDate:p,updateDisplayedDate:y,onValidate:f,onCancel:R,displayValue:De,minDate:Y,maxDate:L,disabledDates:S,onChange:G,hasTodayButton:Le,todayText:je,selectionType:W="date"})=>{const A=W==="year",[H,de]=v.useState(A?E.YEAR:E.DAY),be=v.useRef(null),[Oe,Be]=v.useState(null),[Yt,Ze]=v.useState(null);On(be,s,H);const{viewDate:F,setViewDate:re,getNextDateForDayNavigation:Nt,getNextDateForCompactNavigation:qt}=Pn(n),[P,me]=v.useState(null),[x,_]=v.useState(n??F),[J]=v.useState(n),pe=v.useRef(!1),I=v.useMemo(()=>Vn(),[]),ge=new Date,Q=A?Cn({year:ge.getFullYear(),minDate:Y,maxDate:L,disabledDates:S}):Wt({date:ge,minDate:Y,maxDate:L,disabledDates:S}),j=v.useMemo(()=>({minDate:Y,maxDate:L,disabledDates:S}),[Y,L,S]),fe=o=>{const r=Nt(o);Pe(r)},xe=(o,r)=>{if(A){const h=to({viewDate:F,calendarType:"year",compactStep:o,selectionType:W}),b=ao({activeYear:x.getFullYear(),targetViewYear:h.getFullYear(),constraints:j});re(h),b&&_(b);return}const m=qt(o,r);Pe(m)},Pe=o=>{const r=no({anchorDay:Yt,viewDate:o,constraints:j});r!==null&&(me(r),_(r),y(r))},He=v.useCallback(()=>{const o=Kn({textValue:De.split(" ").join(""),constraints:j,pendingDate:P,selectedDate:n,selectionType:W});re(o.viewDate),A&&_(o.menuInitialActiveDate),Ze(o.monthNavigationAnchorDay)},[De,P,n,j,re,W,A]),Fe=v.useMemo(()=>{const o=F??n??new Date;return H===E.DAY?Bo(Wn(o)):H===E.MONTH?Gn(o):$n(o)},[H,F,n]),ce=v.useMemo(()=>A?[]:zn({viewDate:F,selectedDate:P??n,minDate:Y,maxDate:L,disabledDates:S}),[P,n,F,Y,L,S,A]),V=v.useMemo(()=>A?[]:Un({viewDate:F,selectedDate:P??n,minDate:Y,maxDate:L,disabledDates:S}),[P,n,F,Y,L,S,A]),ke=v.useMemo(()=>Xn({viewDate:F,selectedDate:P??n,minDate:Y,maxDate:L,disabledDates:S,selectionType:W}),[P,n,F,Y,L,S,W]),ye=v.useCallback(o=>A?An(o):new Date(o,0,1),[A]),et=()=>{H===E.DAY?(de(E.MONTH),Ie()):H===E.MONTH?(de(E.YEAR),ie()):(de(E.DAY),we())},Se=o=>{const r=zt({date:o,constraints:j});if(r!==null)if(a)y(r),me(r),re(r),_(r),Ze(r.getDate());else{p(r),Be(r),G==null||G(r),f==null||f();return}},Ve=o=>{const r=new Date(F.getFullYear(),o,1);re(r),_(r),de(E.DAY),we()},Z=o=>{if(A){ee(o);return}const r=new Date(o,F.getMonth(),1);re(r),_(r),de(E.MONTH),Ie()},se=o=>{const r=ye(o);r&&r.getFullYear()!==x.getFullYear()&&_(r)},ee=o=>{const r=ye(o),m=r&&zt({date:r,constraints:j,selectionType:W});if(m){if(!a){Be(m),p(m),y(m),G==null||G(m),f==null||f();return}me(m),re(m),_(m),y(m)}},Ke=o=>{const r=P??n;return r!==null&&$t(o,r)},ue=()=>{if(A){Q||(ee(ge.getFullYear()),a&&ie());return}nt(ge)||(Se(ge),de(E.DAY),a&&we())},We=o=>{if(o.key==="Escape"){R==null||R();return}const r=H;r===E.DAY?tt(o):r===E.MONTH?Mt(o):Ge(o)},tt=o=>{if(!B(o.target))return;if(o.stopPropagation(),[_t,Xt].includes(o.key)){o.preventDefault();const m=x,h=ce.find(b=>$t(b.date,m));h&&!h.isDisabled&&Se(m);return}[Ne,qe,Me,Je].includes(o.key)&&(o.preventDefault(),Te(o.key))},Mt=o=>{if(!N(o.target))return;if(o.stopPropagation(),[_t,Xt].includes(o.key)){o.preventDefault();const m=x.getMonth(),h=V.find(b=>b.monthIndex===m);h&&!h.isDisabled&&Ve(m);return}[Ne,qe,Me,Je].includes(o.key)&&(o.preventDefault(),$e(o.key))},Ge=o=>{if(!te(o.target))return;if(o.stopPropagation(),[_t,Xt].includes(o.key)){o.preventDefault();const m=x.getFullYear(),h=ke.find(b=>b.year===m);h&&!h.isDisabled&&Z(m);return}[Ne,qe,Me,Je].includes(o.key)&&(o.preventDefault(),at(o.key))},B=o=>o instanceof HTMLElement?o.matches("button.day-cell")&&o.closest(".rte-datepicker-day-grid")!==null:!1,N=o=>o instanceof HTMLElement?o.matches("button.month-cell")&&o.closest(".rte-datepicker-month-grid")!==null:!1,te=o=>o instanceof HTMLElement?o.matches("button.year-cell")&&o.closest(".rte-datepicker-year-grid")!==null:!1,Te=o=>{const r=ce,m=ea(r,x);if(m<0)return;const h=Ut(o,"day"),b=Math.abs(h)===7?7:1,q=h>0?1:-1;let $=m+h;for(;$>=0&&$<r.length&&r[$].isDisabled;)$+=q*b;if($<0||$>=r.length){const O=oo(ro(x,h));if(nt(O))return;_e(O),we();return}const z=r[$].date;io(z,F)?_(z):_e(z),we()},$e=o=>{const r=V,m=x.getMonth(),h=r.findIndex(ze=>ze.monthIndex===m);if(h<0)return;const b=Ut(o,"monthYear"),q=lo(x,b);if(q.getFullYear()!==F.getFullYear()){_e(q),Ie();return}const $=3,z=r.length;let O=it({currentIndex:h,key:o,columnCount:$,cellCount:z}),U=0;for(;O!==null&&r[O].isDisabled&&U<z;)O=it({currentIndex:O,key:o,columnCount:$,cellCount:z}),U+=1;if(O===null||r[O].isDisabled)return;const Ee=r[O].monthIndex;_(new Date(F.getFullYear(),Ee,1)),Ie()},at=o=>{const r=ke,m=x.getFullYear(),h=r.findIndex(u=>u.year===m);if(h<0)return;const b=Ut(o,"monthYear"),q=m+b;if(!r.map(u=>u.year).includes(q)){const u=ye(q);u&&(_e(u),ie());return}const z=3,O=r.length;let U=it({currentIndex:h,key:o,columnCount:z,cellCount:O}),Ee=0;for(;U!==null&&r[U].isDisabled&&Ee<O;)U=it({currentIndex:U,key:o,columnCount:z,cellCount:O}),Ee+=1;if(U===null||r[U].isDisabled)return;const ze=r[U].year,Ue=ye(ze);Ue&&(_(Ue),ie())},nt=o=>Wt({date:o,...j}),we=()=>{It(()=>{const o=be.current,r=o==null?void 0:o.querySelector('.rte-datepicker-day-grid .day-cell[data-datepicker-active="true"]:not([disabled])');r==null||r.focus()})},Ie=()=>{It(()=>{const o=be.current,r=o==null?void 0:o.querySelector('.rte-datepicker-month-grid .month-cell[data-datepicker-active="true"]:not([disabled])');r==null||r.focus()})},ie=()=>{It(()=>{const o=be.current,r=o==null?void 0:o.querySelector('.rte-datepicker-year-grid .year-cell[data-datepicker-active="true"]:not([disabled])');r==null||r.focus()})},Lt=()=>{const o=P??n,r=A&&o?zt({date:o,constraints:j,selectionType:W}):o;if(o&&!r){me(null),Be(n),p(n),y(n),R==null||R();return}A||f==null||f(),Be(r),me(null),p(r),G==null||G(r),A&&(f==null||f())},jt=(o,r)=>$t(o,r)?0:-1,ot=o=>o===x.getMonth()?0:-1,rt=o=>o===x.getFullYear()?0:-1,_e=o=>{const r=j;let m=null;H===E.DAY?m=co({focusTargetDay:o,constraints:r}):H===E.MONTH?m=so({focusTargetMonthStart:o,constraints:r}):m=uo({focusTargetYear:o.getFullYear(),constraints:r,selectionType:W}),m!==null&&(re(m.viewDate),_(m.menuInitialActiveDate))};return v.useEffect(()=>{if(A){s&&!pe.current?(He(),ie()):!s&&pe.current&&(Oe||(p(n),y(n)),me(null),Be(null)),pe.current=s;return}if(s)He(),we();else{if(Oe)return;if(J===null)p(null);else if(!Wt({date:J,...j}))y(J);else{const o=Jn(J,j);o&&p(o)}}},[s,He,n,y,J,Oe,Y,L,S,p,j,A]),v.useEffect(()=>{(()=>{if(H===E.DAY){const r=ce;if(ea(r,x)>=0)return;const h=r.find(b=>!b.isDisabled);h&&_(h.date)}else if(H===E.MONTH){const r=V,m=x.getMonth();if(r.some(b=>b.monthIndex===m&&!b.isDisabled&&F.getFullYear()===x.getFullYear()))return;const h=r.find(b=>!b.isDisabled);h&&_(new Date(F.getFullYear(),h.monthIndex,1))}else{const r=ke,m=x.getFullYear();if(r.some(b=>b.year===m&&!b.isDisabled))return;const h=r.find(b=>!b.isDisabled);if(h){const b=ye(h.year);b&&_(b)}}})()},[F,x,H,ce,V,ke,ye]),c.jsx(c.Fragment,{children:c.jsxs("div",{ref:be,className:T["rte-datepicker-dropdown"],role:"dialog","aria-modal":"true","aria-label":eo(W),onKeyDown:We,children:[c.jsxs("div",{className:T["rte-datepicker-dropdown-header"],children:[c.jsx("div",{className:T["nav-left"],children:H===E.DAY?c.jsxs(c.Fragment,{children:[c.jsx(ve,{name:"arrow-double-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":X.navPrevYear,onClick:()=>fe("prevYear")}),c.jsx(ve,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois précédent","data-datepicker-tab":X.navPrevMonth,onClick:()=>fe("prevMonth")})]}):H===E.MONTH?c.jsx(ve,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année précédente","data-datepicker-tab":X.navPrevCompact,onClick:()=>xe("previous","month")}):c.jsx(ve,{name:"arrow-chevron-left",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie précédente","data-datepicker-tab":X.navPrevCompact,onClick:()=>xe("previous","year")})}),H===E.YEAR?c.jsx("span",{className:Re(T["month-label"],"month-label-static"),children:Fe}):c.jsx("button",{className:T["month-label"],onClick:et,"aria-label":`${Fe}, afficher les ${H===E.DAY?"mois":"années"}`,"data-datepicker-tab":X.monthLabel,children:Fe}),c.jsx("span",{className:T["visually-hidden"],role:"status","aria-live":"polite","aria-atomic":"true",children:Fe}),c.jsx("div",{className:T["nav-right"],children:H===E.DAY?c.jsxs(c.Fragment,{children:[c.jsx(ve,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Mois suivant","data-datepicker-tab":X.navNextMonth,onClick:()=>fe("nextMonth")}),c.jsx(ve,{name:"arrow-double-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":X.navNextYear,onClick:()=>fe("nextYear")})]}):H===E.MONTH?c.jsx(ve,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Année suivante","data-datepicker-tab":X.navNextCompact,onClick:()=>xe("next","month")}):c.jsx(ve,{name:"arrow-chevron-right",appearance:"neutral",hierarchy:"transparent",size:"s","aria-label":"Décennie suivante","data-datepicker-tab":X.navNextCompact,onClick:()=>xe("next","year")})})]}),Le&&c.jsx("div",{className:T["today-button-wrapper"],children:c.jsx(Jt,{appearance:"brand",hierarchy:"transparent",onClick:ue,"data-datepicker-tab":X.today,disabled:Q,label:je,size:"s"})}),H===E.DAY?c.jsxs("div",{className:Re(T["rte-datepicker-day-grid"],"rte-datepicker-day-grid"),role:"grid","aria-label":"Calendrier",children:[c.jsx("div",{className:T["rte-datepicker-weekdays"],role:"row",children:Qn().map((o,r)=>c.jsx("div",{className:T.weekday,role:"columnheader","aria-label":I[r],children:o},r))}),c.jsx("div",{className:T["calendar-divider"],"aria-hidden":"true",children:c.jsx(Ot,{appearance:"brand"})}),Gt(ce,7).map((o,r)=>c.jsx("div",{className:T["day-row"],role:"row","aria-label":`${r}`,children:o.map(m=>c.jsxs("button",{type:"button",className:Re(T["day-cell"],"day-cell"),role:"gridcell","aria-selected":Ke(m.date),onClick:()=>Se(m.date),"aria-current":m.isCurrent?"date":void 0,tabIndex:jt(m.date,x),disabled:m.isDisabled,"data-cell-type":m.cellType,"data-datepicker-active":(x==null?void 0:x.toDateString())===m.date.toDateString()||void 0,children:[c.jsx("span",{className:T["day-cell__surface"],"aria-hidden":"true"}),c.jsx("span",{id:`day-label-${m.date.toISOString()}`,className:T["visually-hidden"],children:Zn(m.date)}),c.jsx("span",{className:T["day-cell__label"],"aria-hidden":"true",children:m.label})]},m.date.toISOString()))},o[0].date.toISOString()+r))]}):H===E.MONTH?c.jsxs(c.Fragment,{children:[c.jsx(Ot,{appearance:"brand"}),c.jsx("p",{className:T["rte-datepicker-view-instruction"],id:"rte-datepicker-month-instruction",children:"Sélectionner un mois"}),c.jsx("div",{className:Re(T["rte-datepicker-month-grid"],"rte-datepicker-month-grid"),role:"grid","aria-label":"Mois",children:Gt(V,3).map(o=>c.jsx("div",{className:T["compact-row"],role:"row",children:o.map(r=>c.jsx("button",{type:"button",className:Re(T["month-cell"],"month-cell"),role:"gridcell","aria-selected":r.isSelected,tabIndex:ot(r.monthIndex),"data-cell-month-index":r.monthIndex,"data-active-date-month":F.getMonth(),"data-active-date-year":x.getFullYear(),"data-active-view-year":F.getFullYear(),"data-datepicker-active":r.monthIndex===x.getMonth()&&F.getFullYear()===x.getFullYear()?!0:void 0,"data-current":r.isCurrent,disabled:r.isDisabled,"data-selected":r.isSelected,onClick:()=>Ve(r.monthIndex),children:c.jsx("span",{className:T["month-cell__label"],children:r.label})},r.monthIndex))},o[0].monthIndex))})]}):c.jsxs(c.Fragment,{children:[c.jsx(Ot,{appearance:"brand"}),c.jsx("p",{className:T["rte-datepicker-view-instruction"],id:"rte-datepicker-year-instruction",children:"Sélectionner une année"}),c.jsx("div",{className:Re(T["rte-datepicker-year-grid"],"rte-datepicker-year-grid"),role:"grid","aria-label":"Années",children:Gt(ke,3).map(o=>c.jsx("div",{className:T["compact-row"],role:"row",children:o.map(r=>c.jsx("button",{type:"button",className:Re(T["year-cell"],"year-cell"),role:"gridcell","data-datepicker-active":(x==null?void 0:x.getFullYear())===r.year||null,"data-current":r.isCurrent,tabIndex:rt(r.year),"data-selected":r.isSelected,"aria-selected":r.isSelected,disabled:r.isDisabled,onClick:()=>Z(r.year),onFocus:A?()=>se(r.year):void 0,children:r.label},r.year))},o[0].year))})]}),a&&c.jsxs("div",{className:T["rte-datepicker-dropdown-actions"],children:[c.jsx(Jt,{label:l,size:"s",hierarchy:"transparent",onClick:R,"data-datepicker-tab":X.cancel}),c.jsx(Jt,{label:i,size:"s",hierarchy:"transparent",onClick:Lt,"data-datepicker-tab":X.confirm})]})]})})};Fn.__docgenInfo={description:"",methods:[],displayName:"DatePickerMenu",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},currentValue:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},updateFullDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},updateDisplayedDate:{required:!0,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasActions:{required:!1,tsType:{name:"boolean"},description:""},cancelText:{required:!0,tsType:{name:"string"},description:""},confirmText:{required:!0,tsType:{name:"string"},description:""},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},displayValue:{required:!0,tsType:{name:"string"},description:""},minDate:{required:!1,tsType:{name:"Date"},description:""},maxDate:{required:!1,tsType:{name:"Date"},description:""},disabledDates:{required:!1,tsType:{name:"unknown"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(date: Date | null) => void",signature:{arguments:[{type:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},name:"date"}],return:{name:"void"}}},description:""},hasTodayButton:{required:!1,tsType:{name:"boolean"},description:""},todayText:{required:!0,tsType:{name:"string"},description:""},selectionType:{required:!1,tsType:{name:"DatepickerSelectionType"},description:"",defaultValue:{value:'"date"',computed:!1}}}};const ko=/^\d*$/,Qt=s=>s.dayDigits===""&&s.monthDigits===""&&s.yearDigits==="",[Ye,ct,ne]=Mn,K=v.forwardRef(({id:s,label:n,required:a=!1,showLabelRequirement:l=!1,disabled:i=!1,value:p,defaultValue:y,readonly:f=!1,onChange:R,hasActions:De=!0,cancelText:Y="Annuler",confirmText:L="Confirmer",onCancel:S,onValidate:G,minDate:Le,maxDate:je,disabledDates:W,isError:A,assistiveTextLabel:H,errorMessage:de,assistiveAppearance:be="description",showAssistiveIcon:Oe=!1,assistiveTextLink:Be,width:Yt="248px",hasTodayButton:Ze=!1,todayText:F="Aujourd'hui",isCompact:re=!1,placeholder:Nt,showResetIcon:qt=!1,calendarType:P=Yn},me)=>{var Ue;const[x,_]=v.useState(!1),[J,pe]=v.useState(!1),I=P==="year",ge=Nt??(I?Nn:Rn),Q=v.useRef(!0),j=s??`datepicker-${ho()}`,fe=A&&de||H,xe=fe&&!J,Pe=`${j}-assistive-text`,He=p!==void 0,[Fe,ce]=v.useState(p??y??null),V=He?p??null:Fe,ke=Y.trim().length>0?Y:"Annuler",ye=L.trim().length>0?L:"Confirmer",{increaseActiveSegmentValue:et,decreaseActiveSegmentValue:Se,resetActiveSegmentValue:Ve,updateDateSegment:Z,updateFullDate:se,internalValue:ee,displayValue:Ke,dateState:ue,updateDisplayedDate:We}=mo(i?null:V,{minDate:Le,maxDate:je,disabledDates:W,selectionType:P}),{moveToNextSegment:tt,moveToPreviousSegment:Mt,setActiveDateSegment:Ge,activeDateSegment:B}=po(I?ne:Ye),N=v.useRef(R),te=v.useRef(V??null);v.useEffect(()=>{N.current=R},[R]),v.useEffect(()=>{Q.current=!0,i||(te.current=V??null)},[V,i]),v.useEffect(()=>{var u,w,k;if(i){ce(null),_(!1),pe(!1),se(null),(te.current!==null||!Qt(ue))&&(te.current=null,(u=N.current)==null||u.call(N,null));return}if(!I){if(ee===null&&!Qt(ue)){(w=N.current)==null||w.call(N,ee);return}oa(te.current,ee)||(te.current=ee,(k=N.current)==null||k.call(N,ee))}},[ee,ue,i,I,se]);const Te=v.useRef(null),$e=v.useRef(null),at=v.useRef(null),nt=Sn(Te.current),we=()=>{I&&(Q.current=!0),Lt(),q(B)},Ie=u=>{var w;I&&u.target===Te.current&&rt(),!(u.relatedTarget&&((w=$e.current)!=null&&w.contains(u.relatedTarget))||J)&&_(!1)},ie=(u=!1)=>{var w;_(u),pe(!1),u&&((w=at.current)==null||w.focus({preventScroll:!0}))},Lt=()=>{i||_(!0)},jt=()=>{i||pe(!0)},ot=u=>{var w;He||ce(u),oa(te.current,u)||(te.current=u,(w=N.current)==null||w.call(N,u))},rt=()=>{if(f||i)return;const u=yo(ue.yearDigits),w=te.current;if(se(u),(u==null?void 0:u.getFullYear())===(w==null?void 0:w.getFullYear()))return;const k=u&&!Cn({year:u.getFullYear(),minDate:Le,maxDate:je,disabledDates:W})?u:null;!k&&!w||(u&&!k&&se(null,wo(u)),ot(k))},_e=u=>{const{key:w,nativeEvent:k}=u;if(I&&w===_t&&!k.isComposing){Q.current=!0,rt(),q(ne);return}if(u.stopPropagation(),q(B),[Me,Je,Ne,qe,aa,na].includes(w))u.preventDefault(),o(w);else if(ko.test(w))u.preventDefault(),r(w);else return},o=u=>{if(I){if(u===Ne||u===qe)return;if(Q.current=!0,u===aa||u===na){Ve(ne);return}u===Me?et(ne):Se(ne);return}u===qe?tt():u===Ne?Mt():u===Me?et(B):u===Je?Se(B):Ve(B)},r=u=>{if(I){const M=Q.current?"":ue.yearDigits;Q.current=!1,Z(ne,M.length<Ln?M+u:u);return}const k=ue[`${B===Ye?"day":B===ct?"month":"year"}Digits`];B===ne&&k.length>=4?m(k,u):h(k,u)},m=(u,w)=>{const k=Array.from(u).findIndex(M=>M!=="0");if(k===0){const M=Ce(Number(w),B);Z(B,M)}else{const M=u.slice(k)+w,ae=Ce(Math.min(Number(M),Pt[B]),B);Z(B,ae)}},h=(u,w)=>{if(u.length>=2)if(u[0]==="0"){const k=Number(u[1]+w),M=Ce(Math.min(k,Pt[B]),B);Z(B,M),tt()}else{const k=Ce(Number(w),B);Z(B,k)}else{const k=`${u}${w}`,M=jn[B];if(u.length===0&&Number(w)>M){const ae=Ce(Number(w),B);Z(B,ae)}else if(k.length===2){const ae=Ce(Math.min(Number(k),Pt[B]),B);Z(B,ae)}else{const ae=Ce(Number(w),B);Z(B,ae)}}},b=()=>{var M;if(J&&(I&&(We(V),se(V)),pe(!1)),I){Q.current=!0,q(ne);return}const u=((M=Te.current)==null?void 0:M.selectionStart)??0,w=bo(),k=1;u<=w[Ye][k]+1?q(Ye):u<=w[ct][k]+1?q(ct):q(ne)},q=v.useCallback(u=>{Ge(u);const w=3,k=I||u===Ye?0:u===ct?2+w:0+2*(2+w),M=u===ne?k+4:k+2;It(()=>{const ae=Te.current;ae&&ae.setSelectionRange(k,I?ae.value.length:M)})},[I,Ge]),$=()=>{S==null||S(),ie(!0)},z=()=>{G==null||G(),ie(!0)},O=u=>{var w;u.stopPropagation(),Q.current=!0,ce(null),te.current=null,se(null),We(null),Ge(I?ne:Ye),(w=N.current)==null||w.call(N,null),ie(!0)},U=I?V:null;v.useEffect(()=>{q(B)},[B,q,U]);const Ee=Qt(ue)&&!/\d/.test(Ke),ze=!!ge&&!i&&!f&&Ee;return c.jsxs("div",{className:fo["rte-date-picker"],style:{minWidth:"248px",width:Yt},ref:me,children:[c.jsx(In,{htmlFor:j,label:n,required:a,showLabelRequirement:l}),c.jsx(_n,{style:{width:(Ue=$e.current)==null?void 0:Ue.offsetWidth},isList:!1,isOpen:J&&!i,onClose:ie,offset:8,overlayLevel:nt,trigger:c.jsx(Do,{id:j,ariaDescribedBy:xe?Pe:void 0,icon:"calendar-month",onFocus:we,onBlur:Ie,isFocused:x,pickerInputRef:Te,onOpenPicker:jt,value:Ee||i?"":Ke,placeholder:ze?ge:void 0,onKeyDown:_e,onMouseUp:b,onChange:()=>{},fixedWidth:!1,pickerRef:$e,openButtonRef:at,openButtonAriaLabel:go(I?V:ee,P),isError:A,disabled:i,readOnly:f,required:a,isCompact:re,onClickReset:O,showResetIcon:qt}),position:"bottom",children:!i&&c.jsx(Fn,{isOpen:J,currentValue:I?V:ee,selectionType:P,hasActions:De,cancelText:ke,confirmText:ye,onValidate:z,onCancel:$,updateDisplayedDate:We,updateFullDate:se,onChange:I?ot:void 0,displayValue:Ke,minDate:Le,maxDate:je,disabledDates:W,hasTodayButton:Ze,todayText:F})},i?"disabled":"enabled"),xe&&c.jsx(qn,{id:Pe,label:fe,appearance:A?"error":be,showIcon:Oe,href:Be})]})});K.__docgenInfo={description:"",methods:[],displayName:"DatePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readonly:{defaultValue:{value:"false",computed:!1},required:!1},hasActions:{defaultValue:{value:"true",computed:!1},required:!1},cancelText:{defaultValue:{value:'"Annuler"',computed:!1},required:!1},confirmText:{defaultValue:{value:'"Confirmer"',computed:!1},required:!1},assistiveAppearance:{defaultValue:{value:'"description"',computed:!1},required:!1},showAssistiveIcon:{defaultValue:{value:"false",computed:!1},required:!1},width:{defaultValue:{value:'"248px"',computed:!1},required:!1},hasTodayButton:{defaultValue:{value:"false",computed:!1},required:!1},todayText:{defaultValue:{value:`"Aujourd'hui"`,computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1},calendarType:{defaultValue:{value:'"date"',computed:!1},required:!1}},composes:["Omit"]};const{userEvent:t,expect:e,fireEvent:To,fn:he,within:g,waitFor:d}=__STORYBOOK_MODULE_TEST__,qo={title:"Composants/DatePicker/DatePicker",component:K,tags:["autodocs"],argTypes:{calendarType:{control:"inline-radio",options:["date","year"]},confirmText:{control:"text"},cancelText:{control:"text"}},args:{calendarType:"date"}},D={args:{id:"default-datepicker",label:"Date",value:null,assistiveAppearance:"description",assistiveTextLabel:"Assistive text",showAssistiveIcon:!0,readonly:!1,hasActions:!0,required:!1,showLabelRequirement:!1,hasTodayButton:!1,isCompact:!1,placeholder:void 0,showResetIcon:!1,confirmText:void 0,cancelText:void 0},render:s=>{const[n,a]=v.useState(null),l=i=>{a(i)};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{children:["Date sélectionnée:"," ",n?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(n):"aucune"]}),c.jsx(K,{...s,value:n,onChange:l})]})}},st={args:{...D.args,hasTodayButton:!0,todayText:"Date du jour"},render:D.render,play:async({canvasElement:s})=>{await t.click(g(s).getByRole("button",{name:oe}));const n=await C(),a=g(n);e(a.getByRole("button",{name:"Annuler"})).toBeInTheDocument();const l=a.getByRole("button",{name:"Date du jour"});e(l).toBeEnabled(),await t.click(a.getByRole("button",{name:"Mois précédent"})),await t.click(a.getByRole("button",{name:/afficher les mois/i})),await d(()=>e(n.querySelector(".month-cell[data-datepicker-active='true']")).toHaveFocus()),await t.tab({shift:!0}),e(l).toHaveFocus(),await t.tab({shift:!0}),e(a.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await t.click(a.getByRole("button",{name:/afficher les années/i})),await d(()=>e(n.querySelector(".year-cell[data-datepicker-active='true']")).toHaveFocus()),await t.tab({shift:!0}),e(l).toHaveFocus(),await t.tab({shift:!0}),e(a.getByRole("button",{name:"Décennie suivante"})).toHaveFocus(),await t.tab(),e(l).toHaveFocus();const i=()=>d(()=>e(a.getByRole("gridcell",{current:"date",selected:!0})).toHaveFocus());await t.keyboard("{Enter}"),await i(),await t.tab({shift:!0}),e(l).toHaveFocus(),await t.keyboard(" "),await i(),await t.click(l),await i(),await t.click(a.getByRole("button",{name:"Confirmer"})),await d(()=>e(le(s.querySelector("input"))).toBe(Hn(new Date)))}},Xe={args:{...D.args,cancelText:"Revenir",confirmText:"Appliquer",onCancel:he(),onValidate:he()},render:D.render,play:async({args:s,canvasElement:n})=>{const a=g(n).getByRole("button",{name:oe}),l=n.querySelector("input");await t.click(a);const i=await C();await t.click(g(i).getByRole("button",{name:"Revenir"})),await d(()=>e(i).not.toBeInTheDocument()),e(s.onCancel).toHaveBeenCalledTimes(1),e(s.onValidate).not.toHaveBeenCalled(),await t.click(a);const p=g(await C());await t.click(p.getByRole("gridcell",{current:"date"})),await t.click(p.getByRole("button",{name:"Appliquer"})),e(s.onValidate).toHaveBeenCalledTimes(1),await d(()=>e(le(l)).toBe(Hn(new Date)))}},ut={args:{...D.args,cancelText:"",confirmText:"   "},render:D.render,play:async({canvasElement:s})=>{await t.click(g(s).getByRole("button",{name:oe}));const n=g(await C());e(n.getByRole("button",{name:"Annuler"})).toBeInTheDocument(),e(n.getByRole("button",{name:"Confirmer"})).toBeInTheDocument()}},dt={tags:["!autodocs"],args:{...Xe.args,hasActions:!1},render:D.render,play:async({canvasElement:s})=>{await t.click(g(s).getByRole("button",{name:oe}));const n=g(await C());e(n.queryAllByRole("button",{name:/^(Revenir|Appliquer|Annuler|Confirmer)$/})).toHaveLength(0)}},mt={tags:["!autodocs"],args:{...D.args},render:()=>{const s=new Date,n=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1),a=new Date(s.getFullYear(),s.getMonth(),s.getDate()-1);return c.jsxs("div",{children:[c.jsx("section",{"data-case":"default",children:c.jsx(K,{id:"today-default",label:"Date"})}),c.jsx("section",{"data-case":"min",children:c.jsx(K,{id:"today-min",label:"Date",hasTodayButton:!0,minDate:n,defaultValue:n})}),c.jsx("section",{"data-case":"max",children:c.jsx(K,{id:"today-max",label:"Date",hasTodayButton:!0,maxDate:a,defaultValue:a})}),c.jsx("section",{"data-case":"disabled",children:c.jsx(K,{id:"today-disabled",label:"Date",hasTodayButton:!0,disabledDates:[s],defaultValue:a})})]})},play:async({canvasElement:s})=>{for(const n of["default","min","max","disabled"]){const a=s.querySelector(`[data-case="${n}"]`);await t.click(g(a).getByRole("button",{name:oe}));const l=await C(),i=g(l),p=i.queryByRole("button",{name:"Aujourd'hui"});if(await d(()=>{e(l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])")).toHaveFocus()}),n==="default")e(p).not.toBeInTheDocument();else{e(p).toBeDisabled();const y=l.querySelector(".day-cell[data-datepicker-active='true']:not([disabled])");await d(()=>e(y).toHaveFocus()),await t.tab({shift:!0}),e(i.getByRole("button",{name:"Année suivante"})).toHaveFocus(),await t.tab(),e(y).toHaveFocus()}await t.keyboard(Qe),await d(()=>e(l).not.toBeInTheDocument())}}},pt={args:{...D.args,isCompact:!0},play:async({canvasElement:s})=>{var a;const n=g(s).getByRole("textbox",{name:"Date"});e(n).toHaveAttribute("placeholder",Rn),e((a=n.parentElement)==null?void 0:a.getBoundingClientRect().height).toBe(24)}},gt={args:{...D.args,placeholder:"Choisir une date",showResetIcon:!0},render:D.render,play:async({canvasElement:s})=>{const n=g(s),a=n.getByRole("textbox",{name:"Date"});await t.click(a),e(a).toHaveAttribute("placeholder","Choisir une date"),await t.keyboard("15"),e(a).not.toHaveAttribute("placeholder"),await t.click(n.getByRole("button",{name:"Réinitialiser la valeur"})),e(a).toHaveValue(""),e(a).toHaveAttribute("placeholder","Choisir une date")}},yt={tags:["!autodocs"],parameters:{a11y:{test:"error",options:{runOnly:{type:"rule",values:["aria-required-parent","aria-required-children"]}}}},args:{...D.args,value:void 0,defaultValue:new Date(2026,2,31),disabledDates:[new Date(2026,2,16)]},play:async({canvasElement:s})=>{await t.click(g(s).getByRole("button",{name:oe}));const n=await C(),a=g(n);lt(a.getByRole("grid",{name:"Calendrier"}),7);const l=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];await d(()=>{ta(a.getByRole("grid",{name:"Calendrier"}),l)});const i=a.getByRole("status");e(i).toHaveAttribute("aria-atomic","true"),e(i).toHaveAttribute("aria-live","polite"),e(i.childElementCount).toBe(0),e(i.closest("button")).toBeNull(),e(a.getByRole("button",{name:"Mars 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),e(i).toHaveTextContent(/^Mars 2026$/);const p=a.getByRole("gridcell",{name:"dimanche 15 mars 2026"});e(g(p).getByText("15")).toBeInTheDocument(),e(g(p).getByText("dimanche 15 mars 2026")).not.toHaveAttribute("aria-hidden","true"),e(a.getByRole("gridcell",{name:"lundi 16 mars 2026"})).toBeDisabled(),e(g(a.getByRole("gridcell",{name:"lundi 23 février 2026"})).getByText("23")).toBeInTheDocument(),e(g(a.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).getByText("1")).toBeInTheDocument(),await d(()=>{for(const y of a.getAllByRole("gridcell")){const f=g(y).getByText(/^\d+$/);e(f).toBeVisible(),e(f).toHaveAttribute("aria-hidden","true"),e(y).not.toHaveAttribute("aria-hidden","true"),e(y).not.toHaveAttribute("aria-label")}}),await d(()=>{e(a.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toHaveFocus()}),await t.keyboard(Zt),await d(()=>{e(a.getByRole("gridcell",{name:"mercredi 1 avril 2026"})).toHaveFocus(),e(i).toHaveTextContent("Avril 2026")}),e(a.getByRole("gridcell",{name:"mardi 31 mars 2026",selected:!0})).toBeInTheDocument(),await t.keyboard(Ae),await d(()=>{e(a.getByRole("gridcell",{name:"mardi 31 mars 2026"})).toHaveFocus(),e(i).toHaveTextContent("Mars 2026")}),await t.click(a.getByRole("button",{name:"Mois suivant"})),await d(()=>e(i).toHaveTextContent(/^Avril 2026$/)),e(a.getByRole("button",{name:"Avril 2026, afficher les mois"}).closest("[aria-live]")).toBeNull(),await t.click(a.getByRole("button",{name:"Année suivante"})),await d(()=>e(i).toHaveTextContent("Avril 2027")),await t.click(a.getByRole("button",{name:"Année précédente"})),await d(()=>e(i).toHaveTextContent("Avril 2026")),await t.click(a.getByRole("button",{name:"Mois précédent"})),await d(()=>e(i).toHaveTextContent("Mars 2026")),await t.click(a.getByRole("button",{name:"Mars 2026, afficher les mois"})),await d(()=>e(i).toHaveTextContent(/^2026$/)),lt(a.getByRole("grid",{name:"Mois"}),3),await t.click(a.getByRole("button",{name:"Année suivante"})),await d(()=>e(i).toHaveTextContent(/^2027$/)),await t.click(a.getByRole("button",{name:"Année précédente"})),await d(()=>e(i).toHaveTextContent(/^2026$/)),a.getByRole("gridcell",{name:"mars"}).focus(),e(a.getByRole("gridcell",{name:"mars"})).toHaveFocus();for(const y of["février","janvier","décembre"])await t.keyboard(Ae),await d(()=>e(a.getByRole("gridcell",{name:y})).toHaveFocus());e(i).toHaveTextContent(/^2025$/),await t.click(a.getByRole("button",{name:"2025, afficher les années"})),await d(()=>e(i).toHaveTextContent("2020 – 2030")),lt(a.getByRole("grid",{name:"Années"}),3),await t.click(a.getByRole("button",{name:"Décennie suivante"})),await d(()=>e(i).toHaveTextContent("2030 – 2040")),await t.click(a.getByRole("button",{name:"Décennie précédente"})),await d(()=>e(i).toHaveTextContent("2020 – 2030")),a.getByRole("gridcell",{name:"2025"}).focus();for(let y=2024;y>=2019;y--)await t.keyboard(Ae),await d(()=>e(a.getByRole("gridcell",{name:String(y)})).toHaveFocus());e(i).toHaveTextContent("2010 – 2020"),e(n.querySelector('[aria-live="polite"]')).toBe(i),await t.click(a.getByRole("gridcell",{name:"2019"})),await t.click(a.getByRole("gridcell",{name:"mars"})),await d(()=>{const y=a.getByRole("grid",{name:"Calendrier"});lt(y,7),ta(y,l)})}},wt={args:{...D.args,disabled:!0}},vt={args:{...D.args,isError:!0},play:async({canvasElement:s})=>{const n=g(s);e(n.getByRole("textbox")).toHaveAttribute("aria-describedby","default-datepicker-assistive-text")}},ht={args:{...D.args,value:void 0},render:s=>{const{value:n,...a}=s;return c.jsx(K,{...a,defaultValue:new Date(2026,5,15)})}},Dt={tags:["!autodocs"],args:{...D.args,value:null},render:s=>{const[n,a]=v.useState(null),l=i=>{a(i)};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",n?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(n):"aucune"]}),c.jsx(K,{...s,value:n,onChange:l})]})},play:async({canvasElement:s})=>{vo(),await t.tab();for(const a of"15062023")await t.keyboard(a);const n=s.querySelector("input");e(le(n)).toBe("15/06/2023"),await t.keyboard(St),e(le(n)).toBe("15/06/2022"),await t.keyboard(Vt),e(le(n)).toBe("15/06/2023"),await t.keyboard(Ae),await t.keyboard(Vt),e(le(n)).toBe("15/07/2023"),await t.keyboard(Ae),await t.keyboard(Vt),e(le(n)).toBe("16/07/2023"),await t.keyboard(Zt),await t.keyboard(St),await t.keyboard(St),e(le(n)).toBe("16/05/2023")}},bt={args:{...D.args,value:null},render:s=>{const[n,a]=v.useState(new Date(2026,5,10));return c.jsxs(c.Fragment,{children:[c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{onClick:()=>a(new Date(2026,5,22)),children:"Set to 22/06/2026"}),c.jsx("button",{onClick:()=>a(null),children:"Clear"})]}),c.jsx(K,{...s,value:n,onChange:a})]})}},Bt={tags:["skip-ci","!autodocs"],args:{...D.args,value:null,hasActions:!0},render:s=>{const[n,a]=v.useState(null),l=i=>{a(i)};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",n?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(n):"aucune"]}),c.jsx(K,{...s,value:n,onChange:l})]})},play:async({canvasElement:s})=>{const a=g(s).getByRole("button",{name:oe});await t.click(a);let l=await C(),i=l.querySelector("[role='dialog']");e(i).toBeInTheDocument();const p=l.querySelectorAll(".day-cell");e(p.length).toBeGreaterThan(0),await t.click(p[10]),await t.click(g(l).getByRole("button",{name:/confirmer/i})),await d(()=>{e(i).not.toBeInTheDocument()}),await t.click(a),l=await C(),i=l.querySelector("[role='dialog']"),e(i).toBeInTheDocument();const y=l.querySelector(".day-cell[data-datepicker-active='true']");e(y).toBeInTheDocument(),e(y).toHaveFocus(),await t.keyboard("{Escape}")}},ft={tags:["!autodocs"],args:{...D.args,value:new Date(new Date().getFullYear()+1,5,15),minDate:new Date(new Date().getFullYear()+1,0,1),hasTodayButton:!0},play:async({canvasElement:s})=>{await t.click(g(s).getByRole("button",{name:oe}));const n=await C(),a=g(n),l=a.getByRole("gridcell",{selected:!0}),i=a.getByRole("button",{name:/^année suivante$/i});e(a.getByRole("button",{name:"Aujourd'hui"})).toBeDisabled(),await d(()=>e(l).toHaveFocus()),await t.tab({shift:!0}),await d(()=>e(i).toHaveFocus()),await t.tab(),await d(()=>e(l).toHaveFocus())}},xt={tags:["skip-ci","!autodocs"],args:{...D.args,value:null,hasActions:!0},render:s=>{const[n,a]=v.useState(null),l=i=>{a(i)};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",n?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(n):"aucune"]}),c.jsx(K,{...s,value:n,onChange:l})]})},play:async({canvasElement:s})=>{const a=g(s).getByRole("button",{name:oe});await t.click(a);let l=await C();await t.tab(),await d(()=>{e(g(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await t.tab(),await d(()=>{e(g(l).getByRole("button",{name:/^confirmer$/i})).toHaveFocus()}),await t.tab(),await d(()=>{e(g(l).getByRole("button",{name:/année précédente/i})).toHaveFocus()});const i=g(l);e(i.getByRole("button",{name:/année précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois précédent/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/mois suivant/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/année suivante/i})).toBeInTheDocument();const p=l.querySelector('[data-datepicker-tab="month-label"]');e(p).toBeTruthy(),await t.click(p),await d(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-day-grid")).not.toBeInTheDocument(),e(i.queryAllByRole("button",{name:/année précédente/i})).toHaveLength(1),e(i.queryAllByRole("button",{name:/année suivante/i})).toHaveLength(1),e(i.queryByRole("button",{name:/mois précédent/i})).not.toBeInTheDocument(),e(i.queryByRole("button",{name:/mois suivant/i})).not.toBeInTheDocument();const y=l.querySelector('[data-datepicker-tab="month-label"]');e(y).toBeTruthy(),await t.click(y),await d(()=>{e(l.querySelector(".rte-datepicker-year-grid")).toBeInTheDocument()}),e(l.querySelector(".rte-datepicker-month-grid")).not.toBeInTheDocument(),e(i.getByText("Sélectionner une année")).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie précédente/i})).toBeInTheDocument(),e(i.getByRole("button",{name:/décennie suivante/i})).toBeInTheDocument(),e(l.querySelector(".month-label-static")).toBeInTheDocument(),e(l.querySelector('[data-datepicker-tab="month-label"]')).not.toBeInTheDocument(),e(l.querySelectorAll(".year-cell").length).toBe(11),await t.keyboard(Qe),await d(()=>{e(l).not.toBeInTheDocument(),e(a).toHaveFocus()}),await t.click(a),l=await C(),await d(()=>{const S=l.querySelector('.day-cell[data-datepicker-active="true"]');e(S).toBeInTheDocument(),e(S).toHaveFocus()});const f=l.querySelector('.day-cell[data-datepicker-active="true"]');await t.tab();const R=g(l).getByRole("button",{name:/^annuler$/i});e(R).toHaveFocus(),await t.keyboard(St),e(R).toHaveFocus(),await t.tab({shift:!0}),e(f).toHaveFocus(),await t.keyboard(Zt),await d(()=>{const S=l.querySelector('.day-cell[data-datepicker-active="true"]');e(S).toBeInTheDocument(),e(S).toHaveFocus(),e(S).not.toBe(f)}),await t.keyboard(Qe),await d(()=>{e(l).not.toBeInTheDocument(),e(a).toHaveFocus()}),await t.click(a),l=await C();const De=l.querySelector('[data-datepicker-tab="month-label"]');e(De).toBeTruthy(),await t.click(De),await d(()=>{e(l.querySelector(".rte-datepicker-month-grid")).toBeInTheDocument()});const Y=l.querySelector(".month-cell[data-datepicker-active='true']:not([disabled])");e(Y).toBeTruthy(),await d(()=>{e(Y).toHaveFocus()}),await t.tab(),await d(()=>{e(g(l).getByRole("button",{name:/^annuler$/i})).toHaveFocus()}),await t.tab({shift:!0}),e(Y).toHaveFocus();const L=g(l).getByRole("button",{name:/année suivante/i});await t.tab({shift:!0}),e(L).toHaveFocus(),await t.tab(),e(Y).toHaveFocus()}},kt={tags:["!autodocs"],args:{...D.args,value:null,minDate:new Date(2020,0,1),maxDate:new Date(2024,7,25),hasActions:!0},render:s=>{const[n,a]=v.useState(null),l=i=>{a(i)};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",n?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(n):"aucune"]}),c.jsx(K,{...s,value:n,onChange:l})]})},play:async({canvasElement:s})=>{const n=g(s),a=n.getByRole("button",{name:oe});a.focus();const l=s.querySelector("input");await t.click(n.getByRole("textbox")),await t.keyboard("03012020"),await d(()=>e(le(l)).toBe("03/01/2020")),await t.click(a);let i=await C(),p=i.querySelector("[role='dialog']");e(p).toBeInTheDocument(),await d(()=>{const R=i.querySelector('.day-cell[data-datepicker-active="true"]');e(R).toBeInTheDocument(),e(R).toHaveFocus()});const y=i.querySelectorAll(".day-cell[disabled]");e(y.length).toBe(2),await t.keyboard(Qe),await d(()=>{e(p).not.toBeInTheDocument(),e(a).toHaveFocus()}),await t.tab({shift:!0}),await t.keyboard(Kt),await t.keyboard(Ae),await t.keyboard(Kt),await t.keyboard(Ae),await t.keyboard(Kt);for(const R of"20082024")await t.keyboard(R);await t.click(a),i=await C(),p=i.querySelector("[role='dialog']"),e(p).toBeInTheDocument(),await d(()=>{const R=i.querySelector('.day-cell[data-datepicker-active="true"]');e(R).toBeInTheDocument(),e(R).toHaveFocus()});const f=i.querySelectorAll(".day-cell[disabled]");e(f.length).toBe(7),await t.keyboard(Qe),await d(()=>{e(p).not.toBeInTheDocument(),e(a).toHaveFocus()})}},Tt={tags:["!autodocs"],args:{...D.args,value:null,disabledDates:[new Date(2023,5,15),new Date(2023,5,20)],hasActions:!0},render:s=>{const[n,a]=v.useState(null),l=i=>{a(i)};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{style:{fontFamily:"Arial, sans-serif"},children:["Date sélectionnée:"," ",n?new Intl.DateTimeFormat(navigator.language,{dateStyle:"long"}).format(n):"aucune"]}),c.jsx(K,{...s,value:n,onChange:l})]})},play:async({canvasElement:s})=>{const n=g(s),a=n.getByRole("button",{name:oe});a.focus();const l=s.querySelector("input");await t.click(n.getByRole("textbox")),await t.keyboard("14062023"),await d(()=>e(le(l)).toBe("14/06/2023")),await t.click(a);const i=await C(),p=i.querySelector("[role='dialog']");e(p).toBeInTheDocument(),await d(()=>{const f=i.querySelector('.day-cell[data-datepicker-active="true"]');e(f).toBeInTheDocument(),e(f).toHaveFocus()});const y=i.querySelectorAll(".day-cell[disabled]");e(y.length).toBe(2)}},Et={args:{...D.args,value:void 0,label:"Année",calendarType:"year",hasActions:!1,onChange:he(),hasTodayButton:!0},play:async({canvasElement:s,args:n})=>{const a=g(s),l=a.getByRole("textbox"),i=a.getByRole("button",{name:"Ouvrir le calendrier"}),p=new Date().getFullYear();e(l).toHaveAttribute("placeholder","aaaa"),await t.click(i);const y=g(await C());await d(()=>e(y.getByRole("dialog",{name:"Choisir une année"})).toBeVisible());const f=y.getByRole("gridcell",{name:String(p)}),R=y.getByRole("gridcell",{name:String(p+1)});e(y.getAllByRole("gridcell")).toHaveLength(11),e(y.queryByRole("button",{name:/afficher les/i})).not.toBeInTheDocument(),await d(()=>e(f).toHaveFocus()),await t.click(R),await d(()=>e(l).toHaveValue(String(p+1))),e(n.onChange).toHaveBeenCalledTimes(1),e(n.onChange).toHaveBeenLastCalledWith(new Date(p+1,0,1)),e(i).toHaveAccessibleName(`Changer l'année, ${p+1}`),e(i).toHaveFocus(),await t.click(i),await t.click(g(await C()).getByRole("button",{name:"Aujourd'hui"})),await d(()=>e(i).toHaveFocus()),e(n.onChange).toHaveBeenLastCalledWith(new Date(p,0,1))}},Rt={args:{...D.args,value:void 0,label:"Année",calendarType:"year",defaultValue:new Date(2024,5,15),onChange:he()},play:async({canvasElement:s,args:n})=>{const a=g(s),l=a.getByRole("textbox"),i=a.getByRole("button",{name:/changer l'année/i});await t.click(i);let p=g(await C());await t.click(p.getByRole("gridcell",{name:"2026"})),e(l).toHaveValue("2026"),e(n.onChange).not.toHaveBeenCalled(),await t.click(p.getByRole("button",{name:"Annuler"})),await d(()=>e(l).toHaveValue("2024")),await t.click(i),p=g(await C()),await t.click(p.getByRole("gridcell",{name:"2026"})),await t.click(p.getByRole("button",{name:"Confirmer"})),e(n.onChange).toHaveBeenCalledTimes(1),e(n.onChange).toHaveBeenLastCalledWith(new Date(2026,0,1))}},Ct={tags:["!autodocs"],args:{...D.args,value:void 0,label:"Année",calendarType:"year",hasActions:!1,onChange:he(),showResetIcon:!0},play:async({canvasElement:s,args:n})=>{const a=g(s),l=a.getByRole("textbox");await t.click(l),await t.keyboard("{ArrowUp}"),e(l).toHaveValue(String(new Date().getFullYear())),await t.keyboard("2024{ArrowLeft}"),e(l).toHaveValue("2024"),e(n.onChange).not.toHaveBeenCalled(),await t.keyboard("{Enter}"),e(n.onChange).toHaveBeenCalledTimes(1),e(n.onChange).toHaveBeenLastCalledWith(new Date(2024,0,1)),e(a.getByRole("button",{name:"Changer l'année, 2024"})).toBeInTheDocument(),await t.keyboard("{ArrowUp}"),e(l).toHaveValue("2025"),await t.keyboard("{ArrowDown}"),e(l).toHaveValue("2024"),await t.keyboard("1999"),e(l).toHaveValue("1999"),e(n.onChange).toHaveBeenCalledTimes(1),await t.tab(),e(n.onChange).toHaveBeenLastCalledWith(new Date(1999,0,1)),await t.click(l),await t.keyboard("0099{Enter}"),e(l).toHaveValue("99"),e(n.onChange).toHaveBeenLastCalledWith(An(99)),await t.keyboard("275760{Enter}"),e(n.onChange).toHaveBeenLastCalledWith(new Date(275760,0,1)),await t.keyboard("999999{Enter}"),e(l).toHaveValue(""),e(n.onChange).toHaveBeenLastCalledWith(null),await t.keyboard("2024"),await t.click(a.getByRole("button",{name:"Ouvrir le calendrier"})),e(n.onChange).toHaveBeenLastCalledWith(new Date(2024,0,1));const i=g(await C());await d(()=>e(i.getByRole("gridcell",{name:"2024"})).toHaveFocus()),await t.keyboard("{ArrowRight}"),await d(()=>e(i.getByRole("gridcell",{name:"2025"})).toHaveFocus()),await t.keyboard("{Enter}"),e(n.onChange).toHaveBeenLastCalledWith(new Date(2025,0,1)),await t.click(a.getByRole("button",{name:"Réinitialiser la valeur"})),e(l).toHaveValue(""),e(n.onChange).toHaveBeenLastCalledWith(null),e(n.onChange).toHaveBeenCalledTimes(8)}},At={tags:["!autodocs"],args:{...D.args,value:void 0,label:"Année",calendarType:"year",minDate:new Date(2023,11,31),maxDate:new Date(2031,0,1),disabledDates:[new Date(2031,0,1)],onChange:he()},play:async({canvasElement:s,args:n})=>{const a=g(s),l=a.getByRole("textbox");await t.click(l),await t.keyboard("2022{Enter}"),e(l).toHaveValue("2022"),e(n.onChange).not.toHaveBeenCalled(),await t.keyboard("2023{Enter}"),e(n.onChange).toHaveBeenLastCalledWith(new Date(2023,0,1)),await t.click(a.getByRole("button",{name:"Changer l'année, 2023"}));const i=g(await C());await d(()=>e(i.getByRole("gridcell",{name:"2023"})).toHaveFocus()),e(i.getByRole("gridcell",{name:"2022"})).toBeDisabled();const p=i.getByRole("button",{name:"Décennie suivante"});await t.click(p),await d(()=>e(i.getByRole("gridcell",{name:"2030"})).toHaveAttribute("data-datepicker-active","true")),e(i.getByRole("gridcell",{name:"2031"})).toBeDisabled(),await t.keyboard("{Enter}"),await d(()=>e(i.getByRole("gridcell",{name:"2050"})).toBeDisabled()),e(p).toHaveFocus(),await t.keyboard("{Escape}"),await t.click(l),await t.keyboard("2022"),await t.tab(),e(l).toHaveValue("2022"),e(n.onChange).toHaveBeenLastCalledWith(null),e(n.onChange).toHaveBeenCalledTimes(2)}},Ht={tags:["!autodocs"],args:{...D.args,value:void 0,label:"Année",calendarType:"year",defaultValue:new Date(1999,0,1),minDate:new Date(2e3,0,1),onChange:he()},play:async({canvasElement:s,args:n})=>{const a=g(s),l=a.getByRole("textbox");await t.click(a.getByRole("button",{name:"Changer l'année, 1999"}));const i=await C();await t.click(g(i).getByRole("button",{name:"Annuler"})),await d(()=>e(i).not.toBeInTheDocument()),e(l).toHaveValue("1999"),await t.click(l),await t.tab(),await t.click(l),await t.keyboard("01999{Enter}"),e(l).toHaveValue("1999"),e(n.onChange).not.toHaveBeenCalled()}},Ft={args:{...D.args,label:"Date",calendarType:"year",value:new Date(2025,5,15),onChange:he()},render:s=>{const[n,a]=v.useState(),l=()=>a(new Date(2025,11,31));return c.jsxs(c.Fragment,{children:[c.jsx("button",{type:"button",onClick:l,children:"Restreindre la période"}),c.jsx(K,{...s,maxDate:n})]})},play:async({canvasElement:s,args:n})=>{const a=g(s),l=a.getByRole("textbox");e(l).toHaveValue("2025"),await t.click(a.getByRole("button",{name:"Changer l'année, 2025"}));const i=await C();await t.click(g(i).getByRole("gridcell",{name:"2026"})),To.click(a.getByRole("button",{name:"Restreindre la période"})),await d(()=>e(g(i).getByRole("gridcell",{name:"2026"})).toBeDisabled()),await t.click(g(i).getByRole("button",{name:"Confirmer"})),await d(()=>{e(i).not.toBeInTheDocument(),e(l).toHaveValue("2025")}),e(n.onChange).not.toHaveBeenCalled()}};var ra,ia,la;D.parameters={...D.parameters,docs:{...(ra=D.parameters)==null?void 0:ra.docs,source:{originalSource:`{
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
}`,...(la=(ia=D.parameters)==null?void 0:ia.docs)==null?void 0:la.source}}};var ca,sa,ua;st.parameters={...st.parameters,docs:{...(ca=st.parameters)==null?void 0:ca.docs,source:{originalSource:`{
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
}`,...(ua=(sa=st.parameters)==null?void 0:sa.docs)==null?void 0:ua.source}}};var da,ma,pa;Xe.parameters={...Xe.parameters,docs:{...(da=Xe.parameters)==null?void 0:da.docs,source:{originalSource:`{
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
}`,...(pa=(ma=Xe.parameters)==null?void 0:ma.docs)==null?void 0:pa.source}}};var ga,ya,wa;ut.parameters={...ut.parameters,docs:{...(ga=ut.parameters)==null?void 0:ga.docs,source:{originalSource:`{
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
}`,...(wa=(ya=ut.parameters)==null?void 0:ya.docs)==null?void 0:wa.source}}};var va,ha,Da;dt.parameters={...dt.parameters,docs:{...(va=dt.parameters)==null?void 0:va.docs,source:{originalSource:`{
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
}`,...(Da=(ha=dt.parameters)==null?void 0:ha.docs)==null?void 0:Da.source}}};var ba,Ba,fa;mt.parameters={...mt.parameters,docs:{...(ba=mt.parameters)==null?void 0:ba.docs,source:{originalSource:`{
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
}`,...(fa=(Ba=mt.parameters)==null?void 0:Ba.docs)==null?void 0:fa.source}}};var xa,ka,Ta;pt.parameters={...pt.parameters,docs:{...(xa=pt.parameters)==null?void 0:xa.docs,source:{originalSource:`{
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
}`,...(Ta=(ka=pt.parameters)==null?void 0:ka.docs)==null?void 0:Ta.source}}};var Ea,Ra,Ca;gt.parameters={...gt.parameters,docs:{...(Ea=gt.parameters)==null?void 0:Ea.docs,source:{originalSource:`{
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
}`,...(Ca=(Ra=gt.parameters)==null?void 0:Ra.docs)==null?void 0:Ca.source}}};var Aa,Ha,Fa;yt.parameters={...yt.parameters,docs:{...(Aa=yt.parameters)==null?void 0:Aa.docs,source:{originalSource:`{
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
}`,...(Fa=(Ha=yt.parameters)==null?void 0:Ha.docs)==null?void 0:Fa.source}}};var Sa,Ia,_a;wt.parameters={...wt.parameters,docs:{...(Sa=wt.parameters)==null?void 0:Sa.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(_a=(Ia=wt.parameters)==null?void 0:Ia.docs)==null?void 0:_a.source}}};var Ya,Na,qa;vt.parameters={...vt.parameters,docs:{...(Ya=vt.parameters)==null?void 0:Ya.docs,source:{originalSource:`{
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
}`,...(qa=(Na=vt.parameters)==null?void 0:Na.docs)==null?void 0:qa.source}}};var Ma,La,ja;ht.parameters={...ht.parameters,docs:{...(Ma=ht.parameters)==null?void 0:Ma.docs,source:{originalSource:`{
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
}`,...(ja=(La=ht.parameters)==null?void 0:La.docs)==null?void 0:ja.source}}};var Oa,Pa,Va;Dt.parameters={...Dt.parameters,docs:{...(Oa=Dt.parameters)==null?void 0:Oa.docs,source:{originalSource:`{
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
}`,...(Va=(Pa=Dt.parameters)==null?void 0:Pa.docs)==null?void 0:Va.source}}};var Ka,Wa,Ga;bt.parameters={...bt.parameters,docs:{...(Ka=bt.parameters)==null?void 0:Ka.docs,source:{originalSource:`{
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
}`,...(Ga=(Wa=bt.parameters)==null?void 0:Wa.docs)==null?void 0:Ga.source}}};var $a,za,Ua;Bt.parameters={...Bt.parameters,docs:{...($a=Bt.parameters)==null?void 0:$a.docs,source:{originalSource:`{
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
}`,...(Ua=(za=Bt.parameters)==null?void 0:za.docs)==null?void 0:Ua.source}}};var Xa,Ja,Qa;ft.parameters={...ft.parameters,docs:{...(Xa=ft.parameters)==null?void 0:Xa.docs,source:{originalSource:`{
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
}`,...(Qa=(Ja=ft.parameters)==null?void 0:Ja.docs)==null?void 0:Qa.source}}};var Za,en,tn;xt.parameters={...xt.parameters,docs:{...(Za=xt.parameters)==null?void 0:Za.docs,source:{originalSource:`{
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
}`,...(tn=(en=xt.parameters)==null?void 0:en.docs)==null?void 0:tn.source}}};var an,nn,on;kt.parameters={...kt.parameters,docs:{...(an=kt.parameters)==null?void 0:an.docs,source:{originalSource:`{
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
}`,...(on=(nn=kt.parameters)==null?void 0:nn.docs)==null?void 0:on.source}}};var rn,ln,cn;Tt.parameters={...Tt.parameters,docs:{...(rn=Tt.parameters)==null?void 0:rn.docs,source:{originalSource:`{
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
}`,...(cn=(ln=Tt.parameters)==null?void 0:ln.docs)==null?void 0:cn.source}}};var sn,un,dn;Et.parameters={...Et.parameters,docs:{...(sn=Et.parameters)==null?void 0:sn.docs,source:{originalSource:`{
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
}`,...(dn=(un=Et.parameters)==null?void 0:un.docs)==null?void 0:dn.source}}};var mn,pn,gn;Rt.parameters={...Rt.parameters,docs:{...(mn=Rt.parameters)==null?void 0:mn.docs,source:{originalSource:`{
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
}`,...(gn=(pn=Rt.parameters)==null?void 0:pn.docs)==null?void 0:gn.source}}};var yn,wn,vn;Ct.parameters={...Ct.parameters,docs:{...(yn=Ct.parameters)==null?void 0:yn.docs,source:{originalSource:`{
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
}`,...(vn=(wn=Ct.parameters)==null?void 0:wn.docs)==null?void 0:vn.source}}};var hn,Dn,bn;At.parameters={...At.parameters,docs:{...(hn=At.parameters)==null?void 0:hn.docs,source:{originalSource:`{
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
}`,...(bn=(Dn=At.parameters)==null?void 0:Dn.docs)==null?void 0:bn.source}}};var Bn,fn,xn;Ht.parameters={...Ht.parameters,docs:{...(Bn=Ht.parameters)==null?void 0:Bn.docs,source:{originalSource:`{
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
}`,...(xn=(fn=Ht.parameters)==null?void 0:fn.docs)==null?void 0:xn.source}}};var kn,Tn,En;Ft.parameters={...Ft.parameters,docs:{...(kn=Ft.parameters)==null?void 0:kn.docs,source:{originalSource:`{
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
}`,...(En=(Tn=Ft.parameters)==null?void 0:Tn.docs)==null?void 0:En.source}}};const Mo=["Default","TodayButton","CustomActionTexts","EmptyActionTexts","HiddenActions","TodayButtonConstraints","Compact","Placeholder","AccessibleDateAnnouncements","Disabled","Error","UncontrolledDefaultValue","TypingDate","ControlledPropUpdate","WithAction","TabNavigationSkipsDisabled","TabNavigation","WithMinMax","DisabledDates","YearOnly","YearOnlyWithActions","YearOnlyKeyboard","YearOnlyConstraints","YearOnlyOutOfBoundsValue","YearOnlyControlled"];export{yt as AccessibleDateAnnouncements,pt as Compact,bt as ControlledPropUpdate,Xe as CustomActionTexts,D as Default,wt as Disabled,Tt as DisabledDates,ut as EmptyActionTexts,vt as Error,dt as HiddenActions,gt as Placeholder,xt as TabNavigation,ft as TabNavigationSkipsDisabled,st as TodayButton,mt as TodayButtonConstraints,Dt as TypingDate,ht as UncontrolledDefaultValue,Bt as WithAction,kt as WithMinMax,Et as YearOnly,At as YearOnlyConstraints,Ft as YearOnlyControlled,Ct as YearOnlyKeyboard,Ht as YearOnlyOutOfBoundsValue,Rt as YearOnlyWithActions,Mo as __namedExportsOrder,qo as default};
