import{r as u,u as gn,j as n,I as w,c as bn,D as yn}from"./iframe-DyJFz-GI.js";import{f as xn}from"./testing.utils-DWJWtQDP.js";import{g as fn}from"./id.utils-DsO5Uws7.js";import"./preload-helper-Dp1pzeXC.js";const F={small:16,large:32,s:16,l:32},vn="_accordion_9ztqt_1",r={accordion:vn,"accordion-summary-container":"_accordion-summary-container_9ztqt_7","accordion-summary":"_accordion-summary_9ztqt_7","accordion-chevron":"_accordion-chevron_9ztqt_65","accordion-title":"_accordion-title_9ztqt_76","accordion-content":"_accordion-content_9ztqt_96"},e=u.forwardRef(({id:i,children:c,icon:s,alignement:t,alignment:d,disabled:a=!1,isOpen:p,appearance:g="brand",isCompact:b=!1,compactSpacing:j=!1,size:y="s",title:on,onClick:L,className:ln,...rn},dn)=>{var k;const[m,C]=u.useState(p??!1),z=u.useRef(null),B=u.useRef(i??fn()),E=`accordion-summary-${B.current}`,R=`accordion-content-${B.current}`,I=d??t??"right",_=b||j;u.useEffect(()=>{C(p??!1)},[p]);const mn=un=>{a||(C(pn=>!pn),L&&L(un))},{isAnimating:S}=gn(m,120);return n.jsx(n.Fragment,{children:n.jsxs("div",{className:r.accordion,"data-open":m,children:[n.jsx("button",{ref:dn,type:"button","data-testid":"accordion-button","data-appearance":g,"data-compact-spacing":_,"data-size":y,className:bn(r["accordion-summary-container"],ln),onClick:mn,disabled:a,"aria-expanded":m,"aria-controls":R,...rn,children:n.jsxs("div",{className:r["accordion-summary"],id:E,children:[I==="left"&&n.jsx(w,{className:r["accordion-chevron"],"data-animating":S,name:"arrow-chevron-down",size:F[y],"aria-hidden":"true"}),s&&n.jsx(w,{name:s,size:F[y],"aria-hidden":"true"}),n.jsx("span",{className:r["accordion-title"],"data-size":y,children:on}),I==="right"&&n.jsx(w,{className:r["accordion-chevron"],"data-animating":S,name:"arrow-chevron-down",size:F[y],"aria-hidden":"true"})]})}),n.jsx("div",{className:r["accordion-content"],"data-open":m,"data-animating":S,"data-disabled":a,"data-is-compact":_,id:R,"aria-hidden":!m,"aria-labelledby":E,role:"region",style:{height:m?(k=z.current)==null?void 0:k.scrollHeight:0},children:n.jsx("div",{ref:z,children:c})}),n.jsx(yn,{thickness:"light"})]})})});e.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{children:{required:!1,tsType:{name:"union",raw:"React.ReactNode | React.ReactNode[]",elements:[{name:"ReactReactNode",raw:"React.ReactNode"},{name:"Array",elements:[{name:"ReactReactNode",raw:"React.ReactNode"}],raw:"React.ReactNode[]"}]},description:""},disabled:{defaultValue:{value:"false",computed:!1},required:!1},appearance:{defaultValue:{value:'"brand"',computed:!1},required:!1},isCompact:{defaultValue:{value:"false",computed:!1},required:!1},compactSpacing:{defaultValue:{value:"false",computed:!1},required:!1},size:{defaultValue:{value:'"s"',computed:!1},required:!1}},composes:["coreAccordionProps","Omit"]};const{userEvent:x,within:cn,expect:l}=__STORYBOOK_MODULE_TEST__,jn={title:"Composants/Accordion",component:e,argTypes:{alignment:{options:["left","right"],control:{type:"radio"}},appearance:{options:["brand","neutral"],control:{type:"radio"}},compactSpacing:{control:{type:"boolean"}},disabled:{control:{type:"boolean"}},size:{options:["s","l"],control:{type:"radio"}},title:{control:{type:"text"}}}},N="Second accordion title",o={tags:["!autodocs"],args:{alignment:"right",icon:"power-wind",disabled:!1,isOpen:!1,appearance:"brand",compactSpacing:!1,size:"s",title:"Accordion title"},render:i=>n.jsxs("div",{style:{width:"400px",background:"#C7DBF0",padding:"16px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,title:N,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),play:async({args:i,canvasElement:c})=>{const s=cn(c),t=[i.title,N],d=await Promise.all(t.map(a=>s.findByRole("button",{name:a})));await l(s.queryByRole("region")).not.toBeInTheDocument(),xn(),await x.tab(),await x.keyboard("{Enter}"),await x.tab(),await x.keyboard("{Enter}");for(const[a,p]of t.entries()){const g=d[a],b=s.getByRole("region",{name:p});await l(g).toHaveAttribute("aria-expanded","true"),await l(g).toHaveAttribute("aria-controls",b.id);const j=b.ownerDocument.getElementById(b.getAttribute("aria-labelledby")??"");await l(g).toContainElement(j)}}},f={tags:["!autodocs"],args:{title:"Accordion title"},render:()=>n.jsxs(n.Fragment,{children:[n.jsx(e,{title:"Legacy",alignement:"left",compactSpacing:!0,size:"large"}),n.jsx(e,{title:"Current",alignement:"left",alignment:"right",isCompact:!0,size:"l"})]}),play:async({canvasElement:i})=>{var d,a;const c=cn(i),s=c.getByRole("button",{name:"Legacy"}),t=c.getByRole("button",{name:"Current"});await l((d=s.firstElementChild)==null?void 0:d.firstElementChild).toHaveAttribute("width","32"),await l((a=t.firstElementChild)==null?void 0:a.lastElementChild).toHaveAttribute("width","32"),await l(s).toHaveAttribute("data-compact-spacing","true"),await l(t).toHaveAttribute("data-compact-spacing","true")}},v={args:{...o.args},render:i=>n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})},h={args:{...o.args,appearance:"neutral"},render:i=>n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})},A={args:{...o.args,isCompact:!0},render:i=>n.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]}),n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",appearance:"neutral",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})]})},q={args:{...o.args,disabled:!0},render:i=>n.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]}),n.jsxs("div",{style:{background:"#C7DBF0",padding:"16px",display:"flex",flexDirection:"column"},children:[n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"left",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]}),n.jsxs("div",{style:{width:"400px"},children:[n.jsx(e,{...i,alignment:"left",size:"l",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,alignment:"right",size:"l",compactSpacing:!0,children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})]})]})},D={args:{...o.args},render:i=>{const[c,s]=u.useState(null);return n.jsxs("div",{style:{width:"400px",background:"#C7DBF0",padding:"16px",overflow:"scroll",height:"200px"},children:[n.jsx(e,{...i,isOpen:c===0,onClick:()=>s(t=>t===0?null:0),children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nisl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})}),n.jsx(e,{...i,isOpen:c===1,onClick:()=>s(t=>t===1?null:1),children:n.jsx("p",{style:{margin:0,fontFamily:"Arial"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc accumsan bibendum. Sed tristique, nsl a bibendum commodo, nisl nunc consectetur nisi, euismod aliquam nisl nunc euismod nisi."})})]})}};var O,H,T;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
      <Accordion {...args} title={secondTitle}>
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
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const titles = [args.title, secondTitle];
    const buttons = await Promise.all(titles.map(name => canvas.findByRole("button", {
      name
    })));
    await expect(canvas.queryByRole("region")).not.toBeInTheDocument();
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    for (const [index, name] of titles.entries()) {
      const button = buttons[index];
      const panel = canvas.getByRole("region", {
        name
      });
      await expect(button).toHaveAttribute("aria-expanded", "true");
      await expect(button).toHaveAttribute("aria-controls", panel.id);
      const label = panel.ownerDocument.getElementById(panel.getAttribute("aria-labelledby") ?? "");
      await expect(button).toContainElement(label);
    }
  }
}`,...(T=(H=o.parameters)==null?void 0:H.docs)==null?void 0:T.source}}};var V,M,P;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(P=(M=f.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var $,K,U;v.parameters={...v.parameters,docs:{...($=v.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(U=(K=v.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,G,J;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(J=(G=h.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var Q,W,X;A.parameters={...A.parameters,docs:{...(Q=A.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(X=(W=A.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var Z,nn,en;q.parameters={...q.parameters,docs:{...(Z=q.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(en=(nn=q.parameters)==null?void 0:nn.docs)==null?void 0:en.source}}};var sn,tn,an;D.parameters={...D.parameters,docs:{...(sn=D.parameters)==null?void 0:sn.docs,source:{originalSource:`{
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
}`,...(an=(tn=D.parameters)==null?void 0:tn.docs)==null?void 0:an.source}}};const Sn=["Default","Compatibility","Brand","Neutral","Compact","Disabled","Exclusive"];export{v as Brand,A as Compact,f as Compatibility,o as Default,q as Disabled,D as Exclusive,h as Neutral,Sn as __namedExportsOrder,jn as default};
