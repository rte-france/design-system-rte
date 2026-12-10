import{O as p,P as ge,r,j as o,I as Ge,t as yn,Q as Rn,U as Tn,L as bn,f as wn,A as kn,V as xn,W as xe}from"./iframe-Cdpd9jCV.js";import{a as We,c as Lt,f as fe}from"./keyboard-test.constants-Dt5VS2yg.js";import{f as qt}from"./testing.utils-CqDjBm7P.js";import{c as Q,d as J,a as Fe,A as Ye,B as $e,D as ze}from"./keyboard.constants-BbEVZD1I.js";import{u as On}from"./useFocusTrap-BrnjaNYN.js";import{h as In,B as _n}from"./picker.utils-Cysc13D4.js";import{w as Cn}from"./animation-DwV-fHIC.js";import"./preload-helper-Dp1pzeXC.js";const N=e=>e.toString().padStart(2,"0"),j=e=>{const t=e[p.HOURS].toString().length,a=1,i=t+a,c=e[p.MINUTES].toString().length,u=i+c+a;return{[p.HOURS]:[0,t],[p.MINUTES]:[i,i+c],[p.SECONDS]:[u,u+e[p.SECONDS].toString().length]}},Nn=e=>ge[Math.max(ge.indexOf(e)-1,0)],Dn=({vals:e,activeSegment:t,displaySeconds:a=!1})=>t===p.HOURS?!!e[p.MINUTES]:t===p.MINUTES?!!e[p.SECONDS]&&a:!0,Vn=({vals:e,activeSegment:t,displaySeconds:a=!1})=>{const i=e[p.HOURS],c=e[p.MINUTES],u=e[p.SECONDS];let y=i;return i===""&&c===""&&(!a||u==="")?"":((t!==p.HOURS||c)&&(y+=":"+c),a&&(t===p.SECONDS||u)&&(y+=":"+u),y)};var b=(e=>(e.HOURS="hh",e.MINUTES="mm",e.SECONDS="ss",e))(b||{});const he=0,Xe={hh:"",mm:"",ss:""},ve=["hh","mm","ss"],Qe={hh:23,mm:59,ss:59},Bn=(e,t,a)=>{const c=(isNaN(e)?he:e)+a,u=c>t?he:c;return Ee(u)},Mn=(e,t,a)=>{const c=(isNaN(e)?he:e)-a;return c<0?Ee(t):Ee(c)},Ee=e=>e.toString().padStart(2,"0"),An=e=>ve[Math.min(ve.indexOf(e)+1,2)],Hn=e=>ve[Math.max(ve.indexOf(e)-1,0)],Pn=()=>{const[e,t]=r.useState(b.HOURS),a=An(e),i=Hn(e),c=r.useCallback(()=>{t(a)},[a]),u=r.useCallback(()=>{t(i)},[i]);return{moveToNextSegment:c,moveToPreviousSegment:u,setActiveTimeSegment:t,activeTimeSegment:e,prevSegment:i,nextSegment:a}},Un=e=>{const[t,a]=r.useState(null),i=r.useRef(null);return r.useEffect(()=>{e?Cn(()=>{a(i.current)}):a(null)},[e]),{timePickerDropdownElement:t,timePickerDropdownRef:i}},Ln=/^\d*$/,qn=(e,t,a=!1)=>{const[i,c]=r.useState(e??Xe);r.useEffect(()=>{if(!a)return;const m=e??Xe;c(h=>h.hh===m.hh&&h.mm===m.mm&&h.ss===m.ss?h:m)},[e,a]);const{hourIncrement:u=1,minuteIncrement:y=1,secondIncrement:T=1}=t??{},R=(m,h)=>{h.length>2||!Ln.test(h)||c(E=>({...E,[m]:h}))},D=r.useCallback(m=>{const h=m.target.value;R(b.HOURS,h)},[]),_=r.useCallback(m=>{const h=m.target.value;R(b.MINUTES,h)},[]),A=r.useCallback(m=>{const h=m.target.value;R(b.SECONDS,h)},[]),k=r.useCallback((m,h)=>{if(i[m]==="")R(m,Ee(he));else{const E=Bn(Number(i[m]),Qe[m],h);R(m,E)}},[i]),x=r.useCallback((m,h)=>{const E=Mn(Number(i[m]),Qe[m],h);R(m,E)},[i]),G=r.useCallback(()=>{k(b.SECONDS,T)},[T,k]),V=r.useCallback(()=>{x(b.SECONDS,T)},[T,x]),H=r.useCallback(()=>{k(b.MINUTES,y)},[y,k]),P=r.useCallback(()=>{x(b.MINUTES,y)},[y,x]),U=r.useCallback(()=>{k(b.HOURS,u)},[u,k]),L=r.useCallback(()=>{x(b.HOURS,u)},[u,x]),ye=r.useCallback(()=>{R(b.HOURS,""),R(b.MINUTES,""),R(b.SECONDS,"")},[R]);return{internalTimeValue:i,updateTimeSegment:R,handleOnChangeHours:D,handleOnChangeMinutes:_,handleOnChangeSeconds:A,increaseSeconds:G,decreaseSeconds:V,increaseMinutes:H,decreaseMinutes:P,increaseHours:U,decreaseHours:L,resetValue:ye}},jn={"rte-time-picker-dropdown":"_rte-time-picker-dropdown_1wpg8_19"},M={"rte-time-picker-segment-container":"_rte-time-picker-segment-container_tosmg_1","rte-time-picker-segment-separator":"_rte-time-picker-segment-separator_tosmg_17","rte-time-picker-segment-controls":"_rte-time-picker-segment-controls_tosmg_28","rte-time-picker-segment-controls-button":"_rte-time-picker-segment-controls-button_tosmg_34","rte-time-picker-segment-input":"_rte-time-picker-segment-input_tosmg_47"},pe=r.forwardRef(({value:e,onChange:t,increase:a,decrease:i,onKeyDown:c,unit:u,withSeparator:y,readOnly:T},R)=>{const D=k=>{T||c==null||c(k)},_=()=>{T||a==null||a()},A=()=>{T||i==null||i()};return o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:M["rte-time-picker-segment-container"],children:[o.jsxs("div",{className:M["rte-time-picker-segment-controls"],children:[o.jsx("button",{className:M["rte-time-picker-segment-controls-button"],onClick:_,tabIndex:-1,type:"button","aria-label":`Increase ${u==="h"?"hours":u==="m"?"minutes":"seconds"} value`,children:o.jsx(Ge,{name:"arrow-chevron-up",appearance:"outlined",size:24})}),o.jsx("input",{ref:R,type:"text",value:e??"00",onChange:t,onKeyDown:D,tabIndex:T?-1:0,className:M["rte-time-picker-segment-input"],readOnly:T}),o.jsx("button",{className:M["rte-time-picker-segment-controls-button"],onClick:A,tabIndex:-1,type:"button","aria-label":`Decrease ${u==="h"?"hours":u==="m"?"minutes":"seconds"} value`,children:o.jsx(Ge,{name:"arrow-chevron-down",appearance:"outlined",size:24})})]}),o.jsx("span",{children:u})]}),y&&o.jsx("span",{className:M["rte-time-picker-segment-separator"],children:":"})]})});pe.__docgenInfo={description:"",methods:[],displayName:"TimePickerDigit",props:{value:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: React.ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactChangeEvent",raw:"React.ChangeEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"e"}],return:{name:"void"}}},description:""},increase:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},decrease:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyDown:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: React.KeyboardEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactKeyboardEvent",raw:"React.KeyboardEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"e"}],return:{name:"void"}}},description:""},unit:{required:!0,tsType:{name:"union",raw:'"h" | "m" | "s"',elements:[{name:"literal",value:'"h"'},{name:"literal",value:'"m"'},{name:"literal",value:'"s"'}]},description:""},withSeparator:{required:!1,tsType:{name:"boolean"},description:""},readOnly:{required:!1,tsType:{name:"boolean"},description:""}}};const Kn=/^\d*$/,[K,Z,Gn]=ge,I=r.forwardRef(({id:e,labelId:t,value:a,defaultValue:i,onChange:c,label:u,showLabel:y,required:T=!1,showLabelRequirement:R=!1,readOnly:D,assistiveTextLabel:_,errorMessage:A,assistiveAppearance:k,showAssistiveIcon:x,assistiveTextLink:G,isError:V,disabled:H,isHourReadOnly:P=!1,isMinuteReadOnly:U=!1,isSecondReadOnly:L=!1,hourIncrement:ye=1,minuteIncrement:m=1,secondIncrement:h=1,displaySeconds:E=!0,placeholder:Oe,isCompact:jt=!1,showResetIcon:Kt=!1},W)=>{var je;const[B,Re]=r.useState(!1),[Gt,Ie]=r.useState(!1),_e=r.useRef(null),C=r.useRef(null),Wt=yn(C.current),F=r.useRef(c),Ce=a!==void 0,Ft=r.useRef(a??i),Y=Ce?a:Ft.current,Te=r.useRef(Y??null),{timePickerDropdownElement:Yt,timePickerDropdownRef:$t}=Un(B),{moveToNextSegment:q,moveToPreviousSegment:Ne,setActiveTimeSegment:$,activeTimeSegment:l,prevSegment:zt,nextSegment:Xt}=Pn(),{internalTimeValue:d,updateTimeSegment:w,handleOnChangeHours:Qt,handleOnChangeMinutes:Jt,handleOnChangeSeconds:Zt,increaseMinutes:De,decreaseMinutes:Ve,increaseSeconds:Be,decreaseSeconds:Me,increaseHours:Ae,decreaseHours:He,resetValue:en}=qn(Y,{hourIncrement:ye,minuteIncrement:m,secondIncrement:h},Ce);On(Yt,B);const tn=Vn({vals:d,activeSegment:l,displaySeconds:E}),nn=B&&!H,be=V&&A||_,Pe=`${e}-assistive-text`,an=n=>{C.current=n,typeof W=="function"?W(n):W&&(W.current=n)},Ue=()=>l===K?P:l===Z?U:L,sn=n=>n===K?P:n===Z?U:L,rn=n=>{const s=n.key;s===Q?(n.preventDefault(),Be()):s===J&&(n.preventDefault(),Me())},on=n=>{const s=n.key;s===Q?(n.preventDefault(),De()):s===J&&(n.preventDefault(),Ve())},cn=n=>{const s=n.key;s===Q?(n.preventDefault(),Ae()):s===J&&(n.preventDefault(),He())},ln=n=>{if(n===$e||n===ze){if(Ue())return;mn()}n===Fe&&(Ne(),requestAnimationFrame(()=>{requestAnimationFrame(()=>{var g;const s=j(d)[zt];(g=C.current)==null||g.setSelectionRange(s[0],s[1])})})),n===Ye&&Dn({vals:d,activeSegment:l,displaySeconds:E})&&(q(),requestAnimationFrame(()=>{requestAnimationFrame(()=>{var g;const s=j(d)[Xt];(g=C.current)==null||g.setSelectionRange(s[0],s[1])})}))},un=n=>{const s=n.key;if([Q,J,Fe,Ye,$e,ze].includes(s)){n.preventDefault(),ln(s);return}if(!Kn.test(s)){z();return}if(Ue()){z();return}else{if(!E&&(w(p.SECONDS,"00"),l===p.SECONDS))return;const g=d[l];if(g.length>=2)dn(g,N(Number(s)));else{const O=g+s,Ke=xn[l];if(g.length===0&&Number(s)>Ke){if(w(l,N(Number(s))),l===p.MINUTES&&!E)return;q()}else if(O.length===2){const X=N(Math.min(Number(O),xe[l]));if(w(l,X),l===p.MINUTES&&!E)return;q()}else w(l,N(Number(s)))}}},mn=()=>{if(d[l]!=="")w(l,""),Le({[l]:""});else{const n=Nn(l);if(n!==l){if(sn(n))return;w(n,""),Le({[n]:""}),Ne()}}},Le=n=>{const s={...d,...n};!E&&s.hh===""&&s.mm===""&&s.ss!==""&&w(p.SECONDS,"")},dn=(n,s)=>{var X;const g=j(d)[l][0];if((((X=C.current)==null?void 0:X.selectionStart)??0)-g===0)if(n[0]==="0"){const we=n[1]+s[1],ke=N(Math.min(Number(we),xe[l]));if(w(l,ke),l===p.MINUTES&&!E)return;q()}else w(l,s);else{const we=Number(n[0]+s),ke=N(Math.min(we,xe[l]));if(w(l,ke),l===p.MINUTES&&!E)return;q()}},pn=()=>{var O;B&&Re(!1);const n=((O=C.current)==null?void 0:O.selectionStart)??0,s=j(d),g=1;n<=s[K][g]?$(K):n<=s[Z][g]?$(Z):$(Gn)},qe=()=>{var n;H||(Ie(!0),(n=C.current)==null||n.focus())},gn=()=>{Ie(!1)},fn=()=>{qe()},hn=()=>{Object.values(d).forEach((n,s)=>{const g=ge[s],O=Number(n);isNaN(O)?w(g,N(0)):w(g,N(O))})},vn=()=>{qe(),Re(n=>!n),hn()},En=()=>{Re(!1),gn()},Sn=()=>{en(),$(K)},z=r.useCallback(()=>{const s=j(d)[l];requestAnimationFrame(()=>{var g;(g=C.current)==null||g.setSelectionRange(s[0],s[1])})},[l,d]);return r.useEffect(()=>{z()},[z]),r.useEffect(()=>{F.current=c},[c]),r.useEffect(()=>{Te.current=Y??null},[Y]),r.useEffect(()=>{var n;In(Te.current,d)||(Te.current=d,(n=F.current)==null||n.call(F,d))},[d]),D&&(d.hh===""||d.mm===""||d.ss==="")?(console.warn(Rn),null):V&&!_?(console.warn(Tn),null):o.jsxs("div",{children:[y&&o.jsx(bn,{label:u,required:T,showLabelRequirement:R}),o.jsx(wn,{dropdownId:e?`${e}-dropdown`:void 0,isList:!1,onClose:En,offset:8,overlayLevel:Wt,style:{width:(je=_e.current)==null?void 0:je.offsetWidth},trigger:o.jsx(_n,{id:e,ariaLabelledBy:t,ariaDescribedBy:be&&!B?Pe:void 0,"aria-label":y?void 0:u,value:tn,readOnly:D,onFocus:fn,onKeyDown:un,onMouseUp:pn,pickerInputRef:an,pickerRef:_e,isFocused:Gt,onOpenPicker:vn,assistiveTextLabel:_,assistiveAppearance:k,showAssistiveIcon:x,assistiveTextLink:G,isError:V,disabled:H,onChange:()=>{},onClickReset:Sn,openButtonAriaLabel:"Open time picker dropdown",placeholder:Oe,isCompact:jt,showResetIcon:Kt}),isOpen:nn,children:o.jsxs("div",{className:jn["rte-time-picker-dropdown"],ref:$t,children:[o.jsx(pe,{value:d.hh,onChange:Qt,onKeyDown:cn,increase:Ae,decrease:He,unit:"h",withSeparator:!0,readOnly:P}),o.jsx(pe,{value:d.mm,onChange:Jt,onKeyDown:on,increase:De,decrease:Ve,unit:"m",withSeparator:E,readOnly:U}),E&&o.jsx(pe,{value:d.ss,onChange:Zt,onKeyDown:rn,increase:Be,decrease:Me,unit:"s",readOnly:L})]})}),be&&!B&&o.jsx(kn,{id:Pe,label:be,appearance:V?"error":k,showIcon:x,href:G})]})});I.__docgenInfo={description:"",methods:[],displayName:"TimePicker",props:{required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1},isHourReadOnly:{defaultValue:{value:"false",computed:!1},required:!1},isMinuteReadOnly:{defaultValue:{value:"false",computed:!1},required:!1},isSecondReadOnly:{defaultValue:{value:"false",computed:!1},required:!1},hourIncrement:{defaultValue:{value:"1",computed:!1},required:!1},minuteIncrement:{defaultValue:{value:"1",computed:!1},required:!1},secondIncrement:{defaultValue:{value:"1",computed:!1},required:!1},displaySeconds:{defaultValue:{value:"true",computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},showResetIcon:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["coreTimePickerProps","Omit"]};const{userEvent:v,expect:f,within:Se}=__STORYBOOK_MODULE_TEST__,Zn={title:"Composants/TimePicker/TimePicker",component:I,tags:["autodocs"],argTypes:{assistiveAppearance:{options:["description","success","error"],control:{type:"radio"}},placeholder:{control:{type:"text"}},isCompact:{control:{type:"boolean"}},showResetIcon:{control:{type:"boolean"}}}},S={args:{id:"time-picker",label:"Label",labelId:"time-picker-label",showLabel:!0,required:!0,showLabelRequirement:!0,assistiveTextLabel:"Assistive text",assistiveAppearance:"description",showAssistiveIcon:!0,assistiveTextLink:"https://www.example.com",isError:!1,disabled:!1,readOnly:!1,isHourReadOnly:!1,isMinuteReadOnly:!1,isSecondReadOnly:!1,displaySeconds:!0,placeholder:"Enter time",isCompact:!1,showResetIcon:!1},render:e=>{const[t,a]=r.useState({hh:"",mm:"",ss:""});return o.jsx(I,{...e,id:"time-picker",value:t,onChange:a})}},ee={args:{...S.args,isCompact:!0}},te={args:{...S.args},render:e=>o.jsx(I,{...e,defaultValue:{hh:"08",mm:"15",ss:"00"},onChange:()=>{}})},ne={args:{...S.args},render:e=>{const[t,a]=r.useState({hh:"12",mm:"30",ss:"45"});return o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",gap:8},children:[o.jsx("button",{onClick:()=>a({hh:"09",mm:"00",ss:"00"}),children:"Set to 09:00:00"}),o.jsx("button",{onClick:()=>a({hh:"",mm:"",ss:""}),children:"Clear"})]}),o.jsx(I,{...e,value:t,onChange:a})]})}},ae={args:{...S.args,disabled:!0,value:{hh:"12",mm:"30",ss:"45"}},play:async({canvasElement:e})=>{const t=Se(e).getByRole("textbox");await f(t).toBeDisabled(),await f(t).toHaveValue(""),await f(t).not.toHaveAttribute("placeholder")}},se={args:{...S.args,readOnly:!0,value:{hh:"12",mm:"30",ss:"45"}},play:async({canvasElement:e})=>{await f(Se(e).getByRole("textbox")).toHaveValue("12:30:45")}},re={args:{...S.args,isError:!0,assistiveAppearance:"error",assistiveTextLabel:"Assistive text",errorMessage:"Error message"},play:async({canvasElement:e})=>{var a;const t=Se(e);f(t.getByRole("textbox")).toHaveAttribute("aria-describedby","time-picker-assistive-text"),await f((a=t.getByRole("textbox").parentElement)==null?void 0:a.querySelectorAll("svg")).toHaveLength(1)}},oe={args:{...S.args,showResetIcon:!0},render:e=>{const[t,a]=r.useState({hh:"12",mm:"30",ss:"45"});return o.jsx(I,{...e,value:t,onChange:a})},play:async({canvasElement:e})=>{const t=Se(e),a=t.getByRole("textbox"),i=t.getByRole("button",{name:"Réinitialiser la valeur"}),c=i.querySelector("svg");await f(c==null?void 0:c.querySelector("path")).toHaveStyle({fill:getComputedStyle(a).color}),await f(a).toHaveValue("12:30:45");const u=i.getBoundingClientRect(),y=a.getBoundingClientRect(),T=t.getByRole("button",{name:"Open time picker dropdown"}).getBoundingClientRect();await f(u.left-y.right).toBeCloseTo(8),await f(T.left-u.right).toBeCloseTo(8),await v.click(i),await f(a).toHaveValue(""),await f(t.queryByRole("button",{name:"Réinitialiser la valeur"})).not.toBeInTheDocument()}},ie={args:{...S.args,isHourReadOnly:!0,value:{hh:"12",mm:"10",ss:"15"}}},ce={args:{...S.args,isMinuteReadOnly:!0,value:{hh:"12",mm:"30",ss:"15"}}},le={args:{...S.args,isSecondReadOnly:!0,value:{hh:"12",mm:"30",ss:"45"}}},ue={args:{...S.args},render:e=>o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[o.jsx(I,{...e,id:"hour-read-only-time-picker",isHourReadOnly:!0,value:{hh:"12",mm:"30",ss:"45"}}),o.jsx(I,{...e,id:"minute-read-only-time-picker",isMinuteReadOnly:!0,value:{hh:"12",mm:"30",ss:"45"}}),o.jsx(I,{...e,id:"second-read-only-time-picker",isSecondReadOnly:!0,value:{hh:"12",mm:"30",ss:"45"}})]})},me={tags:["skip-ci"],args:{...S.args,minuteIncrement:15},play:async({canvasElement:e})=>{await qt();const t=e.querySelector("input");await v.tab(),await v.tab(),await v.keyboard(Lt),f(t.value).toBe("00:00:00"),await v.tab(),await v.keyboard(fe),f(t.value).toBe("00:15:00"),await v.keyboard(fe),f(t.value).toBe("00:30:00")}},de={tags:["skip-ci"],args:{...S.args,value:{hh:"12",mm:"30",ss:"45"}},play:async({canvasElement:e})=>{await qt();const t=e.querySelector("input");await v.tab(),await v.keyboard("a"),f(t.value).toBe("12:30:45"),await v.keyboard(We),await v.keyboard("3"),f(t.value).toBe("12:03:45"),await v.keyboard("2"),f(t.value).toBe("12:32:45"),await v.keyboard(We),await v.keyboard("2"),f(t.value).toBe("12:32:02"),await v.tab(),await v.keyboard(Lt),await v.keyboard(fe),f(t.value).toBe("13:32:02"),await v.tab(),await v.keyboard(fe),f(t.value).toBe("13:33:02")}};var Je,Ze,et;S.parameters={...S.parameters,docs:{...(Je=S.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  args: {
    id: "time-picker",
    label: "Label",
    labelId: "time-picker-label",
    showLabel: true,
    required: true,
    showLabelRequirement: true,
    assistiveTextLabel: "Assistive text",
    assistiveAppearance: "description",
    showAssistiveIcon: true,
    assistiveTextLink: "https://www.example.com",
    isError: false,
    disabled: false,
    readOnly: false,
    isHourReadOnly: false,
    isMinuteReadOnly: false,
    isSecondReadOnly: false,
    displaySeconds: true,
    placeholder: "Enter time",
    isCompact: false,
    showResetIcon: false
  },
  render: args => {
    const [value, setValue] = useState<TimeFormat>({
      hh: "",
      mm: "",
      ss: ""
    });
    return <TimePicker {...args} id="time-picker" value={value} onChange={setValue} />;
  }
}`,...(et=(Ze=S.parameters)==null?void 0:Ze.docs)==null?void 0:et.source}}};var tt,nt,at;ee.parameters={...ee.parameters,docs:{...(tt=ee.parameters)==null?void 0:tt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
  }
}`,...(at=(nt=ee.parameters)==null?void 0:nt.docs)==null?void 0:at.source}}};var st,rt,ot;te.parameters={...te.parameters,docs:{...(st=te.parameters)==null?void 0:st.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <TimePicker {...args} defaultValue={{
      hh: "08",
      mm: "15",
      ss: "00"
    }} onChange={() => {}} />;
  }
}`,...(ot=(rt=te.parameters)==null?void 0:rt.docs)==null?void 0:ot.source}}};var it,ct,lt;ne.parameters={...ne.parameters,docs:{...(it=ne.parameters)==null?void 0:it.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    const [value, setValue] = useState<TimeFormat>({
      hh: "12",
      mm: "30",
      ss: "45"
    });
    return <>
        <div style={{
        display: "flex",
        gap: 8
      }}>
          <button onClick={() => setValue({
          hh: "09",
          mm: "00",
          ss: "00"
        })}>Set to 09:00:00</button>
          <button onClick={() => setValue({
          hh: "",
          mm: "",
          ss: ""
        })}>Clear</button>
        </div>
        <TimePicker {...args} value={value} onChange={setValue} />
      </>;
  }
}`,...(lt=(ct=ne.parameters)==null?void 0:ct.docs)==null?void 0:lt.source}}};var ut,mt,dt;ae.parameters={...ae.parameters,docs:{...(ut=ae.parameters)==null?void 0:ut.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = within(canvasElement).getByRole("textbox");
    await expect(input).toBeDisabled();
    await expect(input).toHaveValue("");
    await expect(input).not.toHaveAttribute("placeholder");
  }
}`,...(dt=(mt=ae.parameters)==null?void 0:mt.docs)==null?void 0:dt.source}}};var pt,gt,ft;se.parameters={...se.parameters,docs:{...(pt=se.parameters)==null?void 0:pt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    readOnly: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("textbox")).toHaveValue("12:30:45");
  }
}`,...(ft=(gt=se.parameters)==null?void 0:gt.docs)==null?void 0:ft.source}}};var ht,vt,Et;re.parameters={...re.parameters,docs:{...(ht=re.parameters)==null?void 0:ht.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    assistiveAppearance: "error",
    assistiveTextLabel: "Assistive text",
    errorMessage: "Error message"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("textbox")).toHaveAttribute("aria-describedby", "time-picker-assistive-text");
    await expect(canvas.getByRole("textbox").parentElement?.querySelectorAll("svg")).toHaveLength(1);
  }
}`,...(Et=(vt=re.parameters)==null?void 0:vt.docs)==null?void 0:Et.source}}};var St,yt,Rt;oe.parameters={...oe.parameters,docs:{...(St=oe.parameters)==null?void 0:St.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showResetIcon: true
  },
  render: args => {
    const [value, setValue] = useState<TimeFormat>({
      hh: "12",
      mm: "30",
      ss: "45"
    });
    return <TimePicker {...args} value={value} onChange={setValue} />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const resetButton = canvas.getByRole("button", {
      name: "Réinitialiser la valeur"
    });
    const icon = resetButton.querySelector("svg");
    await expect(icon?.querySelector("path")).toHaveStyle({
      fill: getComputedStyle(input).color
    });
    await expect(input).toHaveValue("12:30:45");
    const resetBounds = resetButton.getBoundingClientRect();
    const inputBounds = input.getBoundingClientRect();
    const clockBounds = canvas.getByRole("button", {
      name: "Open time picker dropdown"
    }).getBoundingClientRect();
    await expect(resetBounds.left - inputBounds.right).toBeCloseTo(8);
    await expect(clockBounds.left - resetBounds.right).toBeCloseTo(8);
    await userEvent.click(resetButton);
    await expect(input).toHaveValue("");
    await expect(canvas.queryByRole("button", {
      name: "Réinitialiser la valeur"
    })).not.toBeInTheDocument();
  }
}`,...(Rt=(yt=oe.parameters)==null?void 0:yt.docs)==null?void 0:Rt.source}}};var Tt,bt,wt;ie.parameters={...ie.parameters,docs:{...(Tt=ie.parameters)==null?void 0:Tt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isHourReadOnly: true,
    value: {
      hh: "12",
      mm: "10",
      ss: "15"
    }
  }
}`,...(wt=(bt=ie.parameters)==null?void 0:bt.docs)==null?void 0:wt.source}}};var kt,xt,Ot;ce.parameters={...ce.parameters,docs:{...(kt=ce.parameters)==null?void 0:kt.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isMinuteReadOnly: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "15"
    }
  }
}`,...(Ot=(xt=ce.parameters)==null?void 0:xt.docs)==null?void 0:Ot.source}}};var It,_t,Ct;le.parameters={...le.parameters,docs:{...(It=le.parameters)==null?void 0:It.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isSecondReadOnly: true,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  }
}`,...(Ct=(_t=le.parameters)==null?void 0:_t.docs)==null?void 0:Ct.source}}};var Nt,Dt,Vt;ue.parameters={...ue.parameters,docs:{...(Nt=ue.parameters)==null?void 0:Nt.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 16
  }}>
      <TimePicker {...args} id="hour-read-only-time-picker" isHourReadOnly value={{
      hh: "12",
      mm: "30",
      ss: "45"
    }} />
      <TimePicker {...args} id="minute-read-only-time-picker" isMinuteReadOnly value={{
      hh: "12",
      mm: "30",
      ss: "45"
    }} />
      <TimePicker {...args} id="second-read-only-time-picker" isSecondReadOnly value={{
      hh: "12",
      mm: "30",
      ss: "45"
    }} />
    </div>
}`,...(Vt=(Dt=ue.parameters)==null?void 0:Dt.docs)==null?void 0:Vt.source}}};var Bt,Mt,At;me.parameters={...me.parameters,docs:{...(Bt=me.parameters)==null?void 0:Bt.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    ...Default.args,
    minuteIncrement: 15
  },
  play: async ({
    canvasElement
  }) => {
    await focusElementBeforeComponent();
    const input = canvasElement.querySelector("input") as HTMLInputElement;
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(input.value).toBe("00:00:00");
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("00:15:00");
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("00:30:00");
  }
}`,...(At=(Mt=me.parameters)==null?void 0:Mt.docs)==null?void 0:At.source}}};var Ht,Pt,Ut;de.parameters={...de.parameters,docs:{...(Ht=de.parameters)==null?void 0:Ht.docs,source:{originalSource:`{
  tags: ["skip-ci"],
  args: {
    ...Default.args,
    value: {
      hh: "12",
      mm: "30",
      ss: "45"
    }
  },
  play: async ({
    canvasElement
  }) => {
    await focusElementBeforeComponent();
    const input = canvasElement.querySelector("input") as HTMLInputElement;
    await userEvent.tab();
    await userEvent.keyboard("a");
    expect(input.value).toBe("12:30:45");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard("3");
    expect(input.value).toBe("12:03:45");
    await userEvent.keyboard("2");
    expect(input.value).toBe("12:32:45");
    await userEvent.keyboard(TESTING_ARROW_RIGHT_KEY);
    await userEvent.keyboard("2");
    expect(input.value).toBe("12:32:02");
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("13:32:02");
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ARROW_UP_KEY);
    expect(input.value).toBe("13:33:02");
  }
}`,...(Ut=(Pt=de.parameters)==null?void 0:Pt.docs)==null?void 0:Ut.source}}};const ea=["Default","Compact","UncontrolledDefaultValue","ControlledPropUpdate","Disabled","ReadOnly","Error","WithResetIcon","HourReadOnly","MinuteReadOnly","SecondReadOnly","AllSegmentsReadOnly","WithIncrement","KeyboardInteractions"];export{ue as AllSegmentsReadOnly,ee as Compact,ne as ControlledPropUpdate,S as Default,ae as Disabled,re as Error,ie as HourReadOnly,de as KeyboardInteractions,ce as MinuteReadOnly,se as ReadOnly,le as SecondReadOnly,te as UncontrolledDefaultValue,me as WithIncrement,oe as WithResetIcon,ea as __namedExportsOrder,Zn as default};
