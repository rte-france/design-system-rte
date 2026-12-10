import{r as l,u as an,j as n,I as h,c as cn,D as tn}from"./iframe-Cdpd9jCV.js";import{f as on}from"./testing.utils-CqDjBm7P.js";import{g as ln}from"./id.utils-DsO5Uws7.js";import"./preload-helper-Dp1pzeXC.js";const A={small:16,large:32},rn="_accordion_1904k_1",c={accordion:rn,"accordion-summary-container":"_accordion-summary-container_1904k_7","accordion-summary":"_accordion-summary_1904k_7","accordion-chevron":"_accordion-chevron_1904k_65","accordion-title":"_accordion-title_1904k_76","accordion-content":"_accordion-content_1904k_96"},e=l.forwardRef(({id:i,children:r,icon:a,alignement:t="right",disabled:x=!1,isOpen:f,appearance:G="brand",compactSpacing:J=!1,size:d="small",title:Q,onClick:q,className:W,...X},Z)=>{var w;const[o,D]=l.useState(f??!1),j=l.useRef(null),S=l.useRef(i??ln()),F=`accordion-summary-${S.current}`,L=`accordion-content-${S.current}`;l.useEffect(()=>{D(f??!1)},[f]);const nn=en=>{x||(D(sn=>!sn),q&&q(en))},{isAnimating:v}=an(o,120);return n.jsx(n.Fragment,{children:n.jsxs("div",{className:c.accordion,"data-open":o,children:[n.jsx("button",{ref:Z,type:"button","data-testid":"accordion-button","data-appearance":G,"data-compact-spacing":J,"data-size":d,className:cn(c["accordion-summary-container"],W),onClick:nn,disabled:x,"aria-expanded":o,"aria-controls":L,...X,children:n.jsxs("div",{className:c["accordion-summary"],id:F,children:[t==="left"&&n.jsx(h,{className:c["accordion-chevron"],"data-animating":v,name:"arrow-chevron-down",size:A[d],"aria-hidden":"true"}),a&&n.jsx(h,{name:a,size:A[d],"aria-hidden":"true"}),n.jsx("span",{className:c["accordion-title"],"data-size":d,children:Q}),t==="right"&&n.jsx(h,{className:c["accordion-chevron"],"data-animating":v,name:"arrow-chevron-down",size:A[d],"aria-hidden":"true"})]})}),n.jsx("div",{className:c["accordion-content"],"data-open":o,"data-animating":v,"data-disabled":x,id:L,"aria-hidden":!o,"aria-labelledby":F,role:"region",style:{height:o?(w=j.current)==null?void 0:w.scrollHeight:0},children:n.jsx("div",{ref:j,children:r})}),n.jsx(tn,{thickness:"light"})]})})});e.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{children:{required:!1,tsType:{name:"union",raw:"React.ReactNode | React.ReactNode[]",elements:[{name:"ReactReactNode",raw:"React.ReactNode"},{name:"Array",elements:[{name:"ReactReactNode",raw:"React.ReactNode"}],raw:"React.ReactNode[]"}]},description:""},alignement:{defaultValue:{value:'"right"',computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1},compactSpacing:{defaultValue:{value:"false",computed:!1},required:!1},size:{defaultValue:{value:'"small"',computed:!1},required:!1}},composes:["coreAccordionProps","Omit"]};const{userEvent:u,within:dn,expect:k}=__STORYBOOK_MODULE_TEST__,bn={title:"Composants/Accordion",component:e,argTypes:{alignement:{options:["left","right"],control:{type:"radio"}},appearance:{options:["brand","neutral"],control:{type:"radio"}},compactSpacing:{control:{type:"boolean"}},disabled:{control:{type:"boolean"}},size:{options:["small","large"],control:{type:"radio"}},title:{control:{type:"text"}}}},s={tags:["!autodocs"],args:{alignement:"right",icon:"power-wind",disabled:!1,isOpen:!1,appearance:"brand",compactSpacing:!1,size:"small",title:"Accordion title"},render:i=>n.jsxs("div",{style:{width:"400px",background:"#C7DBF0",padding:"16px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),play:async({canvasElement:i})=>{const a=await dn(i).findAllByTestId("accordion-button");on(),await u.tab(),await u.keyboard("{Enter}"),await u.tab(),await u.keyboard("{Enter}"),k(a[0]).toHaveAttribute("aria-expanded","true"),k(a[1]).toHaveAttribute("aria-expanded","true")}},m={args:{...s.args},render:i=>n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignement:"left",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"right",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})},p={args:{...s.args,appearance:"neutral"},render:i=>n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignement:"left",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"right",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})},g={args:{...s.args,compactSpacing:!0},render:i=>n.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignement:"left",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"right",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]}),n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"left",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignement:"left",size:"large",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"right",size:"large",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})]})},b={args:{...s.args,disabled:!0},render:i=>n.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignement:"left",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"right",size:"large",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]}),n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"left",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignement:"left",size:"large",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignement:"right",size:"large",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})]})},y={args:{...s.args},render:i=>{const[r,a]=l.useState(null);return n.jsxs("div",{style:{width:"400px",background:"#C7DBF0",padding:"16px",overflow:"scroll",height:"200px"},children:[n.jsx(e,{...i,isOpen:r===0,onClick:()=>a(t=>t===0?null:0),children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,isOpen:r===1,onClick:()=>a(t=>t===1?null:1),children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nsl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})}};var z,C,_;s.parameters={...s.parameters,docs:{...(z=s.parameters)==null?void 0:z.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    alignement: "right",
    icon: "power-wind",
    disabled: false,
    isOpen: false,
    appearance: "brand",
    compactSpacing: false,
    size: "small",
    title: "Accordion title"
  },
  render: args => <div style={{
    width: "400px",
    background: "#C7DBF0",
    padding: "16px"
  }}>
      <Accordion {...args}>
        <p style={{
        margin: 0,
        fontFamily: "Arial"
      }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
          tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
        </p>
      </Accordion>
      <Accordion {...args}>
        <p style={{
        margin: 0,
        fontFamily: "Arial"
      }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
          tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
        </p>
      </Accordion>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const buttons = await canvas.findAllByTestId("accordion-button");
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
  }
}`,...(_=(C=s.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};var I,B,E;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => <div style={{
    background: "#C7DBF0",
    padding: "16px",
    display: "flex",
    flexDirection: "column"
  }}>
      <div style={{
      width: "400px"
    }}>
        <Accordion {...args}>
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignement="left">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
      <div style={{
      width: "400px"
    }}>
        <Accordion {...args} alignement="left" size="large">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignement="right" size="large">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
    </div>
}`,...(E=(B=m.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var R,N,O;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral"
  },
  render: args => <div style={{
    background: "#C7DBF0",
    padding: "16px",
    display: "flex",
    flexDirection: "column"
  }}>
      <div style={{
      width: "400px"
    }}>
        <Accordion {...args}>
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignement="left">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
      <div style={{
      width: "400px"
    }}>
        <Accordion {...args} alignement="left" size="large">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignement="right" size="large">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>
    </div>
}`,...(O=(N=p.parameters)==null?void 0:N.docs)==null?void 0:O.source}}};var T,H,V;g.parameters={...g.parameters,docs:{...(T=g.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column"
  }}>
      <div style={{
      background: "#C7DBF0",
      padding: "16px",
      display: "flex",
      flexDirection: "column"
    }}>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args}>
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="left">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args} alignement="left" size="large">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="right" size="large">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
      <div style={{
      background: "#C7DBF0",
      padding: "16px",
      display: "flex",
      flexDirection: "column"
    }}>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args} appearance="neutral">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="left" appearance="neutral">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args} alignement="left" size="large" appearance="neutral">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="right" size="large" appearance="neutral">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
    </div>
}`,...(V=(H=g.parameters)==null?void 0:H.docs)==null?void 0:V.source}}};var M,$,K;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column"
  }}>
      <div style={{
      background: "#C7DBF0",
      padding: "16px",
      display: "flex",
      flexDirection: "column"
    }}>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args}>
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="left">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args} alignement="left" size="large">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="right" size="large">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
      <div style={{
      background: "#C7DBF0",
      padding: "16px",
      display: "flex",
      flexDirection: "column"
    }}>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args} compactSpacing>
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="left" compactSpacing>
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
        <div style={{
        width: "400px"
      }}>
          <Accordion {...args} alignement="left" size="large" compactSpacing>
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignement="right" size="large" compactSpacing>
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
        </div>
      </div>
    </div>
}`,...(K=($=b.parameters)==null?void 0:$.docs)==null?void 0:K.source}}};var P,U,Y;y.parameters={...y.parameters,docs:{...(P=y.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    return <div style={{
      width: "400px",
      background: "#C7DBF0",
      padding: "16px",
      overflow: "scroll",
      height: "200px"
    }}>
        <Accordion {...args} isOpen={openIndex === 0} onClick={() => setOpenIndex(prevIndex => prevIndex === 0 ? null : 0)}>
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} isOpen={openIndex === 1} onClick={() => setOpenIndex(prevIndex => prevIndex === 1 ? null : 1)}>
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nsl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
      </div>;
  }
}`,...(Y=(U=y.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};const yn=["Default","Brand","Neutral","Compact","Disabled","Exclusive"];export{m as Brand,g as Compact,s as Default,b as Disabled,y as Exclusive,p as Neutral,yn as __namedExportsOrder,bn as default};
