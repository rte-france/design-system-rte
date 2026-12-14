import{j as n,a8 as L,R as M,T as A}from"./iframe-CuZqedhN.js";import{f as H}from"./testing.utils-CqDjBm7P.js";import{S as t}from"./SplitButton-n4oiacO5.js";import"./preload-helper-Dp1pzeXC.js";const{expect:g,fn:W,userEvent:d,waitFor:N,within:V}=__STORYBOOK_MODULE_TEST__,u=Object.keys(M),m=Object.keys(A),J={title:"Composants/SplitButton",id:"SplitButton",component:t,tags:["autodocs"],argTypes:{appearance:{control:"select",options:["primary","secondary"]},size:{control:"select",options:["s","m","l"]},compactSpacing:{control:"boolean"},position:{control:"select",options:["bottom-start","bottom-end","top-start","top-end"]},disabled:{control:"boolean"},icon:{control:"select",options:["",...u,...m].sort((e,a)=>e.localeCompare(a)),description:"Nom de l’icône à afficher",defaultValue:""},badgeContent:{control:"select",options:["number","icon","empty"]},badgeType:{control:"select",options:["brand","neutral","indicator"]},badgeIcon:{control:"select",options:["",...u,...m].sort((e,a)=>e.localeCompare(a))},showBadge:{control:"boolean"},badgeCount:{control:"number"},badgeSize:{control:"select",options:["xs","s","m","l"]}},args:{onClick:W()}},Y=W(),q=[{id:"option-1",label:"Option 1",onClick:()=>console.log("Option 1 clicked")},{id:"option-2",label:"Option 2",onClick:()=>console.log("Option 2 clicked")},{id:"option-3",label:"Option 3",onClick:()=>console.log("Option 3 clicked")}],o={args:{appearance:"primary",label:"Button Label",compactSpacing:!1,position:"bottom-start",disabled:!1,ariaLabelRight:"Open menu",onClick:Y(),options:q},render:e=>n.jsx(t,{...e})},s={render:e=>n.jsxs("div",{style:{display:"flex",gap:16},children:[n.jsx(t,{...e,appearance:"primary"}),n.jsx(t,{...e,appearance:"secondary"})]}),args:{...o.args}},r={render:e=>n.jsxs("div",{style:{display:"flex",gap:16},children:[n.jsx(t,{...e,size:"s"}),n.jsx(t,{...e,size:"m"}),n.jsx(t,{...e,size:"l"})]}),args:{...o.args}},i={render:e=>n.jsxs("div",{style:{display:"flex",gap:16},children:[n.jsx(t,{...e,size:"s",compactSpacing:!0}),n.jsx(t,{...e,size:"m",compactSpacing:!0}),n.jsx(t,{...e,size:"l",compactSpacing:!0})]}),args:{...o.args}},c={render:e=>n.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",minHeight:600},children:n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"2fr 2fr",gap:24},children:[n.jsx(t,{...e,position:"top-end"}),n.jsx(t,{...e,position:"top-start"}),n.jsx(t,{...e,position:"bottom-end"}),n.jsx(t,{...e,position:"bottom-start"})]})}),args:{...o.args}},l={args:{...o.args,showBadge:!0,badgeContent:"empty",badgeType:"indicator",badgeIcon:"star",badgeCount:7,options:[{id:"option-1",label:"Option 1",onClick:()=>console.log("Option 1 clicked"),showBadge:!0,badgeCount:2,badgeContent:"number",badgeType:"indicator"},{id:"option-2",label:"Option 2",onClick:()=>console.log("Option 2 clicked")},{id:"option-3",label:"Option 3",onClick:()=>console.log("Option 3 clicked"),showBadge:!0,badgeCount:5,badgeContent:"number",badgeType:"indicator"}]}},p={tags:["!autodocs"],args:{...o.args},play:async({canvasElement:e})=>{const K=V(e).getByTestId("Menu button");H(),await d.tab(),await d.tab(),g(K).toHaveFocus(),await d.keyboard(`{${L}}`),await N(()=>g(document.body.querySelector('[data-testid = "Menu container"]')).toBeVisible())}};var b,y,S;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    appearance: "primary",
    label: "Button Label",
    compactSpacing: false,
    position: "bottom-start",
    disabled: false,
    ariaLabelRight: "Open menu",
    onClick: mockFn(),
    options: defaultOptions
  },
  render: args => <SplitButton {...args} />
}`,...(S=(y=o.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var f,C,x;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    gap: 16
  }}>
      <SplitButton {...args} appearance="primary" />
      <SplitButton {...args} appearance="secondary" />
    </div>,
  args: {
    ...Default.args
  }
}`,...(x=(C=s.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var B,O,k;r.parameters={...r.parameters,docs:{...(B=r.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    gap: 16
  }}>
      <SplitButton {...args} size="s" />
      <SplitButton {...args} size="m" />
      <SplitButton {...args} size="l" />
    </div>,
  args: {
    ...Default.args
  }
}`,...(k=(O=r.parameters)==null?void 0:O.docs)==null?void 0:k.source}}};var v,j,h;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    gap: 16
  }}>
      <SplitButton {...args} size="s" compactSpacing={true} />
      <SplitButton {...args} size="m" compactSpacing={true} />
      <SplitButton {...args} size="l" compactSpacing={true} />
    </div>,
  args: {
    ...Default.args
  }
}`,...(h=(j=i.parameters)==null?void 0:j.docs)==null?void 0:h.source}}};var w,T,z;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: 600
  }}>
      <div style={{
      display: "grid",
      gridTemplateColumns: "2fr 2fr",
      gap: 24
    }}>
        <SplitButton {...args} position="top-end" />
        <SplitButton {...args} position="top-start" />
        <SplitButton {...args} position="bottom-end" />
        <SplitButton {...args} position="bottom-start" />
      </div>
    </div>,
  args: {
    ...Default.args
  }
}`,...(z=(T=c.parameters)==null?void 0:T.docs)==null?void 0:z.source}}};var I,E,_;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showBadge: true,
    badgeContent: "empty",
    badgeType: "indicator",
    badgeIcon: "star",
    badgeCount: 7,
    options: [{
      id: "option-1",
      label: "Option 1",
      onClick: () => console.log("Option 1 clicked"),
      showBadge: true,
      badgeCount: 2,
      badgeContent: "number",
      badgeType: "indicator"
    }, {
      id: "option-2",
      label: "Option 2",
      onClick: () => console.log("Option 2 clicked")
    }, {
      id: "option-3",
      label: "Option 3",
      onClick: () => console.log("Option 3 clicked"),
      showBadge: true,
      badgeCount: 5,
      badgeContent: "number",
      badgeType: "indicator"
    }]
  }
}`,...(_=(E=l.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var D,R,F;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("Menu button");
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(\`{\${ARROW_DOWN_KEY}}\`);
    await waitFor(() => expect(document.body.querySelector('[data-testid = "Menu container"]')).toBeVisible());
  }
}`,...(F=(R=p.parameters)==null?void 0:R.docs)==null?void 0:F.source}}};const Q=["Default","Appearance","Size","CompactSpacing","Position","WithBadge","KeyboardInteraction"];export{s as Appearance,i as CompactSpacing,o as Default,p as KeyboardInteraction,c as Position,r as Size,l as WithBadge,Q as __namedExportsOrder,J as default};
