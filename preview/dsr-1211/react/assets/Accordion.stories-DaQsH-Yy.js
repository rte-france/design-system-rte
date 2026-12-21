import{r as d,u as pn,j as n,I as D,c as gn,D as bn}from"./iframe-_qQUY0CR.js";import{f as yn}from"./testing.utils-DWJWtQDP.js";import{g as xn}from"./id.utils-DsO5Uws7.js";import"./preload-helper-Dp1pzeXC.js";const j={small:16,large:32,s:16,l:32},fn="_accordion_9ztqt_1",o={accordion:fn,"accordion-summary-container":"_accordion-summary-container_9ztqt_7","accordion-summary":"_accordion-summary_9ztqt_7","accordion-chevron":"_accordion-chevron_9ztqt_65","accordion-title":"_accordion-title_9ztqt_76","accordion-content":"_accordion-content_9ztqt_96"},e=d.forwardRef(({id:i,children:a,icon:s,alignement:c,alignment:p,disabled:l=!1,isOpen:A,appearance:sn="brand",isCompact:tn=!1,compactSpacing:an=!1,size:u="s",title:cn,onClick:S,className:on,...ln},rn)=>{var B;const[r,F]=d.useState(A??!1),w=d.useRef(null),L=d.useRef(i??xn()),C=`accordion-summary-${L.current}`,z=`accordion-content-${L.current}`,E=p??c??"right",_=tn||an;d.useEffect(()=>{F(A??!1)},[A]);const dn=mn=>{l||(F(un=>!un),S&&S(mn))},{isAnimating:q}=pn(r,120);return n.jsx(n.Fragment,{children:n.jsxs("div",{className:o.accordion,"data-open":r,children:[n.jsx("button",{ref:rn,type:"button","data-testid":"accordion-button","data-appearance":sn,"data-compact-spacing":_,"data-size":u,className:gn(o["accordion-summary-container"],on),onClick:dn,disabled:l,"aria-expanded":r,"aria-controls":z,...ln,children:n.jsxs("div",{className:o["accordion-summary"],id:C,children:[E==="left"&&n.jsx(D,{className:o["accordion-chevron"],"data-animating":q,name:"arrow-chevron-down",size:j[u],"aria-hidden":"true"}),s&&n.jsx(D,{name:s,size:j[u],"aria-hidden":"true"}),n.jsx("span",{className:o["accordion-title"],"data-size":u,children:cn}),E==="right"&&n.jsx(D,{className:o["accordion-chevron"],"data-animating":q,name:"arrow-chevron-down",size:j[u],"aria-hidden":"true"})]})}),n.jsx("div",{className:o["accordion-content"],"data-open":r,"data-animating":q,"data-disabled":l,"data-is-compact":_,id:z,"aria-hidden":!r,"aria-labelledby":C,role:"region",style:{height:r?(B=w.current)==null?void 0:B.scrollHeight:0},children:n.jsx("div",{ref:w,children:a})}),n.jsx(bn,{thickness:"light"})]})})});e.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{children:{required:!1,tsType:{name:"union",raw:"React.ReactNode | React.ReactNode[]",elements:[{name:"ReactReactNode",raw:"React.ReactNode"},{name:"Array",elements:[{name:"ReactReactNode",raw:"React.ReactNode"}],raw:"React.ReactNode[]"}]},description:""},disabled:{defaultValue:{value:"false",computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},compactSpacing:{defaultValue:{value:"false",computed:!1},required:!1},size:{defaultValue:{value:'"s"',computed:!1},required:!1}},composes:["coreAccordionProps","Omit"]};const{userEvent:g,within:en,expect:m}=__STORYBOOK_MODULE_TEST__,Dn={title:"Composants/Accordion",component:e,argTypes:{alignment:{options:["left","right"],control:{type:"radio"}},appearance:{options:["brand","neutral"],control:{type:"radio"}},compactSpacing:{control:{type:"boolean"}},disabled:{control:{type:"boolean"}},size:{options:["s","l"],control:{type:"radio"}},title:{control:{type:"text"}}}},t={tags:["!autodocs"],args:{alignment:"right",icon:"power-wind",disabled:!1,isOpen:!1,appearance:"brand",compactSpacing:!1,size:"s",title:"Accordion title"},render:i=>n.jsxs("div",{style:{width:"400px",background:"#C7DBF0",padding:"16px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),play:async({canvasElement:i})=>{const s=await en(i).findAllByTestId("accordion-button");yn(),await g.tab(),await g.keyboard("{Enter}"),await g.tab(),await g.keyboard("{Enter}"),m(s[0]).toHaveAttribute("aria-expanded","true"),m(s[1]).toHaveAttribute("aria-expanded","true")}},b={tags:["!autodocs"],args:{title:"Accordion title"},render:()=>n.jsxs(n.Fragment,{children:[n.jsx(e,{title:"Legacy",alignement:"left",compactSpacing:!0,size:"large"}),n.jsx(e,{title:"Current",alignement:"left",alignment:"right",isCompact:!0,size:"l"})]}),play:async({canvasElement:i})=>{var p,l;const a=en(i),s=a.getByRole("button",{name:"Legacy"}),c=a.getByRole("button",{name:"Current"});await m((p=s.firstElementChild)==null?void 0:p.firstElementChild).toHaveAttribute("width","32"),await m((l=c.firstElementChild)==null?void 0:l.lastElementChild).toHaveAttribute("width","32"),await m(s).toHaveAttribute("data-compact-spacing","true"),await m(c).toHaveAttribute("data-compact-spacing","true")}},y={args:{...t.args},render:i=>n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})},x={args:{...t.args,appearance:"neutral"},render:i=>n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})},f={args:{...t.args,isCompact:!0},render:i=>n.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]}),n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})]})},v={args:{...t.args,disabled:!0},render:i=>n.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]}),n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})]})},h={args:{...t.args},render:i=>{const[a,s]=d.useState(null);return n.jsxs("div",{style:{width:"400px",background:"#C7DBF0",padding:"16px",overflow:"scroll",height:"200px"},children:[n.jsx(e,{...i,isOpen:a===0,onClick:()=>s(c=>c===0?null:0),children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,isOpen:a===1,onClick:()=>s(c=>c===1?null:1),children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nsl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})}};var k,I,R;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    alignment: "right",
    icon: "power-wind",
    disabled: false,
    isOpen: false,
    appearance: "brand",
    compactSpacing: false,
    size: "s",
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
}`,...(R=(I=t.parameters)==null?void 0:I.docs)==null?void 0:R.source}}};var N,O,H;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    title: "Accordion title"
  },
  render: () => <>
      <Accordion title="Legacy" alignement="left" compactSpacing size="large" />
      <Accordion title="Current" alignement="left" alignment="right" isCompact size="l" />
    </>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const legacy = canvas.getByRole("button", {
      name: "Legacy"
    });
    const current = canvas.getByRole("button", {
      name: "Current"
    });
    await expect(legacy.firstElementChild?.firstElementChild).toHaveAttribute("width", "32");
    await expect(current.firstElementChild?.lastElementChild).toHaveAttribute("width", "32");
    await expect(legacy).toHaveAttribute("data-compact-spacing", "true");
    await expect(current).toHaveAttribute("data-compact-spacing", "true");
  }
}`,...(H=(O=b.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};var T,V,M;y.parameters={...y.parameters,docs:{...(T=y.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
        <Accordion {...args} alignment="left">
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
        <Accordion {...args} alignment="left" size="l">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignment="right" size="l">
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
}`,...(M=(V=y.parameters)==null?void 0:V.docs)==null?void 0:M.source}}};var $,K,P;x.parameters={...x.parameters,docs:{...($=x.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
        <Accordion {...args} alignment="left">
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
        <Accordion {...args} alignment="left" size="l">
          <p style={{
          margin: 0,
          fontFamily: "Arial"
        }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
            tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
          </p>
        </Accordion>
        <Accordion {...args} alignment="right" size="l">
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
}`,...(P=(K=x.parameters)==null?void 0:K.docs)==null?void 0:P.source}}};var U,Y,G;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isCompact: true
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
          <Accordion {...args} alignment="left">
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
          <Accordion {...args} alignment="left" size="l">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l">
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
          <Accordion {...args} alignment="left" appearance="neutral">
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
          <Accordion {...args} alignment="left" size="l" appearance="neutral">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l" appearance="neutral">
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
}`,...(G=(Y=f.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var J,Q,W;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
          <Accordion {...args} alignment="left">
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
          <Accordion {...args} alignment="left" size="l">
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l">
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
          <Accordion {...args} alignment="left" compactSpacing>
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
          <Accordion {...args} alignment="left" size="l" compactSpacing>
            <p style={{
            margin: 0,
            fontFamily: "Arial"
          }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed
              tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi.
            </p>
          </Accordion>
          <Accordion {...args} alignment="right" size="l" compactSpacing>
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
}`,...(W=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:W.source}}};var X,Z,nn;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(nn=(Z=h.parameters)==null?void 0:Z.docs)==null?void 0:nn.source}}};const jn=["Default","Compatibility","Brand","Neutral","Compact","Disabled","Exclusive"];export{y as Brand,f as Compact,b as Compatibility,t as Default,v as Disabled,h as Exclusive,x as Neutral,jn as __namedExportsOrder,Dn as default};
