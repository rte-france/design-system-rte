import{j as e}from"./iframe-BiNNSB5X.js";import{a as H}from"./testing.utils-CqDjBm7P.js";import{R as n}from"./RadioButton-dRe9P3ZV.js";import"./preload-helper-Dp1pzeXC.js";const q="RadioButton requires a label, an aria-labelledby, or an aria-label to provide an accessible name.",{userEvent:U,within:p,expect:g}=__STORYBOOK_MODULE_TEST__,z={title:"Composants/RadioButton",component:n,tags:["autodocs"],argTypes:{label:{control:"text",defaultValue:"Radio Button"},groupName:{control:"text",defaultValue:"radio-group"},disabled:{control:"boolean",defaultValue:!1},error:{control:"boolean",defaultValue:!1},readOnly:{control:"boolean",defaultValue:!1}}},r={args:{label:"Radio Button",value:"radio-button",groupName:"radio-group",disabled:!1,error:!1,readOnly:!1},play:async({canvasElement:a})=>{const o=p(a).getByRole("radio",{name:/radio button/i});await U.click(o),g(o).toBeChecked()}},t={args:{...r.args,groupName:"states-radio-group"},render:a=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(n,{...a,label:"Disabled",value:"disabled-radio-button",disabled:!0}),e.jsx(n,{...a,label:"Error",value:"error-radio-button",error:!0}),e.jsx(n,{...a,label:"Read Only",value:"readonly-radio-button",readOnly:!0}),e.jsx(n,{...a,label:"Initially Checked",value:"initial-checked-radio-button",isChecked:!0})]})},s={args:{...r.args,groupName:"disabled-radio-group"},render:a=>e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(n,{...a,label:"Disabled",value:"disabled-radio-button",disabled:!0})})},l={args:{...r.args,groupName:"readonly-radio-group"},render:a=>e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(n,{...a,label:"Read Only",value:"readonly-radio-button",readOnly:!0})})},d={args:{...r.args,groupName:"error-radio-group"},render:a=>e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(n,{...a,label:"Error",value:"error-radio-button",error:!0})})},i={args:{...r.args,groupName:"initial-checked-radio-group",isChecked:!0},render:a=>e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(n,{...a,label:"Initially Checked",value:"initial-checked-radio-button"})}),play:async({canvasElement:a})=>{const o=p(a).getByRole("radio",{name:"Initially Checked"});g(o).toBeChecked()}},u={tags:["!autodocs"],args:{...r.args,label:"",groupName:"hidden-label-radio-group"},beforeEach:H(q),play:async({canvasElement:a})=>{const o=await p(a).queryByRole("radio");g(o).not.toBeInTheDocument()}},c={tags:["!autodocs"],args:{...r.args,label:"","aria-label":"Radio Button",groupName:"hidden-label-aria-only-radio-group"},play:async({canvasElement:a})=>{const o=p(a).getByRole("radio",{name:/radio button/i});g(o).toBeInTheDocument()}};var m,y,v;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Radio Button",
    value: "radio-button",
    groupName: "radio-group",
    disabled: false,
    error: false,
    readOnly: false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", {
      name: /radio button/i
    });
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
  }
}`,...(v=(y=r.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var B,h,R;t.parameters={...t.parameters,docs:{...(B=t.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "states-radio-group"
  },
  render: args => <div style={{
    display: "flex",
    gap: 8
  }}>
      <RadioButton {...args} label="Disabled" value="disabled-radio-button" disabled />
      <RadioButton {...args} label="Error" value="error-radio-button" error />
      <RadioButton {...args} label="Read Only" value="readonly-radio-button" readOnly />
      <RadioButton {...args} label="Initially Checked" value="initial-checked-radio-button" isChecked />
    </div>
}`,...(R=(h=t.parameters)==null?void 0:h.docs)==null?void 0:R.source}}};var f,x,E;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "disabled-radio-group"
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButton {...args} label="Disabled" value="disabled-radio-button" disabled={true} />
      </div>;
  }
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var O,k,N;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "readonly-radio-group"
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButton {...args} label="Read Only" value="readonly-radio-button" readOnly={true} />
      </div>;
  }
}`,...(N=(k=l.parameters)==null?void 0:k.docs)==null?void 0:N.source}}};var D,C,I;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "error-radio-group"
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButton {...args} label="Error" value="error-radio-button" error={true} />
      </div>;
  }
}`,...(I=(C=d.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var S,_,j;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "initial-checked-radio-group",
    isChecked: true
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButton {...args} label="Initially Checked" value="initial-checked-radio-button" />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", {
      name: "Initially Checked"
    });
    expect(radioButton).toBeChecked();
  }
}`,...(j=(_=i.parameters)==null?void 0:_.docs)==null?void 0:j.source}}};var T,L,w;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    label: "",
    groupName: "hidden-label-radio-group"
  },
  beforeEach: acceptLogError(RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radioButton = await canvas.queryByRole("radio");
    expect(radioButton).not.toBeInTheDocument();
  }
}`,...(w=(L=u.parameters)==null?void 0:L.docs)==null?void 0:w.source}}};var A,M,V;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    label: "",
    "aria-label": "Radio Button",
    groupName: "hidden-label-aria-only-radio-group"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", {
      name: /radio button/i
    });
    expect(radioButton).toBeInTheDocument();
  }
}`,...(V=(M=c.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};const F=["Default","States","Disabled","ReadOnly","Error","InitialChecked","HiddenLabel","HiddenLabelWithAriaLabelOnly"];export{r as Default,s as Disabled,d as Error,u as HiddenLabel,c as HiddenLabelWithAriaLabelOnly,i as InitialChecked,l as ReadOnly,t as States,F as __namedExportsOrder,z as default};
