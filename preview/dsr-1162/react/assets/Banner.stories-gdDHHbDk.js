import{r as i,u as ce,j as e,I as T,a as de,c as q,i as ue}from"./iframe-Cdpd9jCV.js";import{f as pe}from"./testing.utils-CqDjBm7P.js";import{B as v}from"./Button-GMRayhU0.js";import{S as ge}from"./Switch-DsSpohE8.js";import{g as me}from"./id.utils-DsO5Uws7.js";import"./preload-helper-Dp1pzeXC.js";import"./log-handlers-BBbCh0Xp.js";const be="Fermer la bannière",he={info:"Information : ",error:"Erreur : ",success:"Succès : ",warning:"Avertissement : "},xe={info:"info",error:"dangerous",success:"check-circle",warning:"warning"},l={"rte-banner":"_rte-banner_2fiqw_1","rte-banner-content":"_rte-banner-content_2fiqw_37","rte-banner-title":"_rte-banner-title_2fiqw_40","rte-banner-message":"_rte-banner-message_2fiqw_49","rte-banner-icon":"_rte-banner-icon_2fiqw_74","rte-banner-close-button":"_rte-banner-close-button_2fiqw_86","rte-sr-only":"_rte-sr-only_2fiqw_131"},r=i.forwardRef(({title:t,message:a,type:n="info",closable:s=!1,onClose:u,position:c="push",actionCallback:j,actionLabel:y,className:ae="",isOpen:w=!0,isCompact:S=!1,...te},p)=>{const[se,k]=i.useState(w),re=n==="error"?"alert":"status",{shouldRender:B,isAnimating:oe}=ce(se,200),_=i.useRef(null),O=me(),I=`banner-title-${O}`,E=`banner-message-${O}`;i.useEffect(()=>{k(w)},[w]),i.useEffect(()=>{var d;n==="error"&&B&&((d=_.current)==null||d.focus())},[B,n]);const ie=()=>{k(!1),u==null||u()},le=s||c==="overlay";return B&&e.jsxs("section",{role:re,className:q(l["rte-banner"],ae),ref:d=>{_.current=d,typeof p=="function"?p(d):p&&(p.current=d)},"aria-labelledby":t?I:void 0,"aria-describedby":a?E:void 0,"data-type":n,"data-position":c,"data-compact":S?"true":void 0,"data-open":oe||void 0,tabIndex:-1,...te,children:[e.jsx("div",{className:l["rte-banner-icon"],children:e.jsx(T,{name:xe[n],size:32,"aria-hidden":"true"})}),e.jsxs("div",{className:l["rte-banner-content"],children:[t&&e.jsx(e.Fragment,{children:e.jsxs("span",{id:I,className:l["rte-banner-title"],children:[e.jsxs("span",{className:l["rte-sr-only"],children:[he[n]," "]}),t]})}),a&&e.jsx("div",{id:E,className:l["rte-banner-message"],children:e.jsx("span",{children:a})})]}),j&&y&&e.jsx(v,{label:y,onClick:j,hierarchy:"text","aria-label":y,size:S?"s":"m"}),le&&e.jsx("button",{type:"button",className:q(ue["icon-button"],l["rte-banner-close-button"]),"data-size":"m","data-variant":"neutral","data-compact-spacing":!0,"aria-label":be,onClick:ie,children:e.jsx(T,{name:"close",size:de.m})})]})});r.__docgenInfo={description:"",methods:[],displayName:"Banner",props:{type:{defaultValue:{value:'"info"',computed:!1},required:!1},closable:{defaultValue:{value:"false",computed:!1},required:!1},position:{defaultValue:{value:'"push"',computed:!1},required:!1},className:{defaultValue:{value:'""',computed:!1},required:!1},isOpen:{defaultValue:{value:"true",computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["CoreBannerProps"]};const{within:D,userEvent:C,waitFor:fe,expect:L}=__STORYBOOK_MODULE_TEST__,ke={title:"Composants/Banner/Banner",component:r,tags:["autodocs"],argTypes:{title:{control:"text"},message:{control:"text"},type:{control:"select",options:["info","error","success","warning"]},isCompact:{control:"boolean"},closable:{control:"boolean"},actionCallback:{action:"actionCallback"},actionLabel:{control:"text"}}},o={args:{title:"La mise à jour est disponible !",message:"Une nouvelle mise à jour a été déployée sur l’environnement de production. Pour découvrir toutes les fonctionnalités et corrections d’anomalies, veuillez cliquer sur le bouton ci-contre.",type:"info",actionLabel:"Voir les détails",closable:!0}},g={args:{...o.args},render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px",width:"700px"},children:[e.jsx(r,{title:"Information",message:"Votre demande a été prise en compte.",type:"info"}),e.jsx(r,{title:"Erreur",message:"L’application est indisponible.",type:"error"}),e.jsx(r,{title:"Succès",message:"Le fichier a été enregistré.",type:"success"}),e.jsx(r,{title:"Attention",message:"Une action est requise.",type:"warning"})]})},m={args:{...o.args,isCompact:!0,message:"Consultez les nouveautés.",actionLabel:"Visualiser",closable:!0},render:t=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:e.jsx(r,{...t,isCompact:!0})})},b={args:{...o.args,closable:!0},render:t=>{const[a,n]=i.useState(!1);return e.jsxs("div",{children:[e.jsx(r,{...t,closable:!0,isOpen:a,onClose:()=>n(!1)}),e.jsx(v,{label:a?"Hide banner":"Show banner",onClick:()=>n(s=>!s),style:{marginTop:"16px"}})]})}},h={args:{...o.args,actionLabel:"Voir les détails",actionCallback:()=>{console.log("Action button clicked")}}},x={args:{...o.args,closable:!0},render:t=>{const[a,n]=i.useState(!1),[s,u]=i.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,onClose:()=>n(!1),isOpen:a,position:s?"overlay":"push"}),e.jsxs("div",{style:{gap:"16px",display:"flex",flexDirection:"column",alignItems:"flex-start",marginTop:"10px"},children:[e.jsx(v,{label:a?"Hide banner":"Show banner",onClick:()=>n(c=>!c),style:{marginTop:"16px"}}),e.jsx(ge,{label:`${s?"Overlay":"Push"} mode`,checked:s,onChange:()=>u(c=>!c)}),e.jsxs("div",{style:{width:"100%",display:"flex",gap:"16px",flexWrap:"wrap"},children:[e.jsx("div",{style:{width:"200px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"400px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"200px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"400px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"200px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"200px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"200px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"200px",height:"300px",backgroundColor:"#e1e1e0"}}),e.jsx("div",{style:{width:"400px",height:"300px",backgroundColor:"#e1e1e0"}})]})]})]})}},f={tags:["!autodocs"],args:{...o.args,closable:!0,isOpen:!0,actionLabel:"Voir les détails",actionCallback:()=>{console.log("Action button clicked")}},render:t=>{const[a,n]=i.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,closable:!0,onClose:()=>n(!1),isOpen:a}),e.jsx(v,{label:a?"Hide banner":"Show banner",onClick:()=>n(s=>!s),style:{marginTop:"16px"}})]})},play:async({canvasElement:t})=>{const a=D(t);pe();const n=await a.getByRole("status"),s=await D(n).getAllByRole("button")[1];await C.tab(),await C.tab(),L(s).toHaveFocus(),await C.keyboard("{Enter}"),await fe(()=>L(n).not.toBeInTheDocument())}};var V,A,R;o.parameters={...o.parameters,docs:{...(V=o.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    title: "La mise à jour est disponible !",
    message: "Une nouvelle mise à jour a été déployée sur l’environnement de production. Pour découvrir toutes les fonctionnalités et corrections d’anomalies, veuillez cliquer sur le bouton ci-contre.",
    type: "info",
    actionLabel: "Voir les détails",
    closable: true
  }
}`,...(R=(A=o.parameters)==null?void 0:A.docs)==null?void 0:R.source}}};var N,z,F;g.parameters={...g.parameters,docs:{...(N=g.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: () => {
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      width: "700px"
    }}>
        <Banner title="Information" message="Votre demande a été prise en compte." type="info" />
        <Banner title="Erreur" message="L’application est indisponible." type="error" />
        <Banner title="Succès" message="Le fichier a été enregistré." type="success" />
        <Banner title="Attention" message="Une action est requise." type="warning" />
      </div>;
  }
}`,...(F=(z=g.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};var H,P,U;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true,
    message: "Consultez les nouveautés.",
    actionLabel: "Visualiser",
    closable: true
  },
  render: args => {
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>
        <Banner {...args} isCompact />
      </div>;
  }
}`,...(U=(P=m.parameters)==null?void 0:P.docs)==null?void 0:U.source}}};var W,$,K;b.parameters={...b.parameters,docs:{...(W=b.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    closable: true
  },
  render: args => {
    const [showBanner, setShowBanner] = useState(false);
    return <div>
        <Banner {...args} closable isOpen={showBanner} onClose={() => setShowBanner(false)} />
        <Button label={showBanner ? "Hide banner" : "Show banner"} onClick={() => setShowBanner(prev => !prev)} style={{
        marginTop: "16px"
      }} />
      </div>;
  }
}`,...(K=($=b.parameters)==null?void 0:$.docs)==null?void 0:K.source}}};var M,Y,G;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    actionLabel: "Voir les détails",
    actionCallback: () => {
      console.log("Action button clicked");
    }
  }
}`,...(G=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var J,Q,X;x.parameters={...x.parameters,docs:{...(J=x.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    closable: true
  },
  render: args => {
    const [showBanner, setShowBanner] = useState(false);
    const [isOverlay, setIsOverlay] = useState(true);
    return <>
        <Banner {...args} onClose={() => setShowBanner(false)} isOpen={showBanner} position={isOverlay ? "overlay" : "push"} />
        <div style={{
        gap: "16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        marginTop: "10px"
      }}>
          <Button label={showBanner ? "Hide banner" : "Show banner"} onClick={() => setShowBanner(prev => !prev)} style={{
          marginTop: "16px"
        }} />
          <Switch label={\`\${isOverlay ? "Overlay" : "Push"} mode\`} checked={isOverlay} onChange={() => setIsOverlay(prev => !prev)} />
          <div style={{
          width: "100%",
          display: "flex",
          gap: "16px",
          flexWrap: "wrap"
        }}>
            <div style={{
            width: "200px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "400px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "200px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "400px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "200px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "200px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "200px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "200px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
            <div style={{
            width: "400px",
            height: "300px",
            backgroundColor: "#e1e1e0"
          }}></div>
          </div>
        </div>
      </>;
  }
}`,...(X=(Q=x.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ne;f.parameters={...f.parameters,docs:{...(Z=f.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    closable: true,
    isOpen: true,
    actionLabel: "Voir les détails",
    actionCallback: () => {
      console.log("Action button clicked");
    }
  },
  render: args => {
    const [showBanner, setShowBanner] = useState(true);
    return <>
        <Banner {...args} closable onClose={() => setShowBanner(false)} isOpen={showBanner} />
        <Button label={showBanner ? "Hide banner" : "Show banner"} onClick={() => setShowBanner(prev => !prev)} style={{
        marginTop: "16px"
      }} />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    focusElementBeforeComponent();
    const banner = await canvas.getByRole("status");
    const closeButton = await within(banner).getAllByRole("button")[1];
    await userEvent.tab();
    await userEvent.tab();
    expect(closeButton).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(banner).not.toBeInTheDocument());
  }
}`,...(ne=(ee=f.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};const _e=["Default","Type","Compact","Closable","WithAction","Overlay","KeyboardInteraction"];export{b as Closable,m as Compact,o as Default,f as KeyboardInteraction,x as Overlay,g as Type,h as WithAction,_e as __namedExportsOrder,ke as default};
