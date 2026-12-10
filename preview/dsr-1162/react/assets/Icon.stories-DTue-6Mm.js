import{I as r,j as n,r as l,R as O,T as z}from"./iframe-Cdpd9jCV.js";import"./preload-helper-Dp1pzeXC.js";const{expect:d}=__STORYBOOK_MODULE_TEST__,k=Object.keys(O),A=Object.keys(z),p="icon-story-target",_=a=>a.querySelector(`[data-testid="${p}"] svg`),$={title:"Composants/Icon",component:r,tags:["autodocs"],argTypes:{name:{control:"select",options:[...k,...A].sort((a,e)=>a.localeCompare(e)),description:"Nom de l’icône à afficher",defaultValue:"check"},appearance:{control:"select",options:["outlined","filled"],description:"Apparence de l’icône (pour les icônes togglables)",defaultValue:"outlined"},size:{control:{type:"number",min:20,step:1},description:"Taille de l’icône en pixels",defaultValue:20},color:{control:"color",description:"Couleur de l’icône",defaultValue:"#000000"}}},s={args:{name:"add",size:20,color:"#000000",appearance:"outlined"},render:a=>n.jsx(r,{...a,color:"var(--content-primary)","aria-label":a.name})},t={args:{name:"add",size:20,appearance:"outlined"},render:a=>n.jsx("div",{"data-testid":p,children:n.jsx(r,{...a})}),play:async({canvasElement:a})=>{const e=_(a);d(e).toHaveAttribute("aria-hidden","true")}},o={args:{name:"add",size:20,appearance:"outlined","aria-label":"Add item","aria-hidden":!1},render:a=>n.jsx("div",{"data-testid":p,children:n.jsx(r,{...a})}),play:async({canvasElement:a})=>{const e=_(a);d(e).toHaveAttribute("aria-label","Add item"),d(e).not.toHaveAttribute("aria-hidden","true")}},c={args:{name:"add",size:20},render:a=>n.jsx("div",{style:{display:"flex",flexDirection:"column",flexWrap:"wrap",gap:"10px",height:"700px"},children:k.map(e=>n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5px",border:"1px solid #ccc",padding:"5px"},children:[l.createElement(r,{...a,key:e,name:e,"aria-label":e}),n.jsx("span",{children:e})]},e))})},i={args:{name:"add",size:20},render:a=>n.jsx("div",{style:{display:"flex",flexDirection:"column",flexWrap:"wrap",gap:"10px",height:"700px"},children:A.map(e=>n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5px",border:"1px solid #ccc",padding:"5px"},children:[l.createElement(r,{...a,key:e,name:e,"aria-label":e}),l.createElement(r,{...a,name:e,key:`${e}-filled`,appearance:"filled","aria-label":`${e}-filled`}),n.jsx("span",{children:e})]},e))})};var g,m,u;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20,
    color: "#000000",
    appearance: "outlined"
  },
  render: args => <Icon {...args} color="var(--content-primary)" aria-label={args.name} />
}`,...(u=(m=s.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var x,y,v;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20,
    appearance: "outlined"
  },
  render: args => <div data-testid={STORY_ICON_TARGET}>
      <Icon {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const iconSvg = getStoryIconSvg(canvasElement);
    expect(iconSvg).toHaveAttribute("aria-hidden", "true");
  }
}`,...(v=(y=t.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var f,I,b;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20,
    appearance: "outlined",
    "aria-label": "Add item",
    "aria-hidden": false
  },
  render: args => <div data-testid={STORY_ICON_TARGET}>
      <Icon {...args} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const iconSvg = getStoryIconSvg(canvasElement);
    expect(iconSvg).toHaveAttribute("aria-label", "Add item");
    expect(iconSvg).not.toHaveAttribute("aria-hidden", "true");
  }
}`,...(b=(I=o.parameters)==null?void 0:I.docs)==null?void 0:b.source}}};var S,h,T;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    flexWrap: "wrap",
    gap: "10px",
    height: "700px"
  }}>
      {RegularIconIds.map(iconName => <div key={iconName} style={{
      display: "flex",
      alignItems: "center",
      gap: "5px",
      border: "1px solid #ccc",
      padding: "5px"
    }}>
          <Icon {...args} key={iconName} name={iconName as keyof typeof RegularIconsList} aria-label={iconName} />
          <span>{iconName}</span>
        </div>)}
    </div>
}`,...(T=(h=c.parameters)==null?void 0:h.docs)==null?void 0:T.source}}};var j,E,R;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    name: "add",
    size: 20
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    flexWrap: "wrap",
    gap: "10px",
    height: "700px"
  }}>
      {TogglableIconIds.map(iconName => <div key={iconName} style={{
      display: "flex",
      alignItems: "center",
      gap: "5px",
      border: "1px solid #ccc",
      padding: "5px"
    }}>
          <Icon {...args} key={iconName} name={iconName as keyof typeof TogglableIconsList} aria-label={iconName} />
          <Icon {...args} name={iconName as keyof typeof TogglableIconsList} key={\`\${iconName}-filled\`} appearance="filled" aria-label={\`\${iconName}-filled\`} />
          <span>{iconName}</span>
        </div>)}
    </div>
}`,...(R=(E=i.parameters)==null?void 0:E.docs)==null?void 0:R.source}}};const C=["Default","DecorativeIcon","SemanticIcon","RegularIcons","TogglableIcons"];export{t as DecorativeIcon,s as Default,c as RegularIcons,o as SemanticIcon,i as TogglableIcons,C as __namedExportsOrder,$ as default};
