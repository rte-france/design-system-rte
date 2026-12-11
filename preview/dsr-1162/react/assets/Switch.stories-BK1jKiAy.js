import{j as c,S as u,E as K,r as Y}from"./iframe-CuZqedhN.js";import{f as V}from"./testing.utils-CqDjBm7P.js";import{S as o}from"./Switch-ByzcD84V.js";import"./preload-helper-Dp1pzeXC.js";import"./log-handlers-BBbCh0Xp.js";import"./id.utils-DsO5Uws7.js";const{expect:t,fn:T,within:H,userEvent:s}=__STORYBOOK_MODULE_TEST__,M={title:"Composants/Switch/Switch",component:o,tags:["autodocs"],argTypes:{label:{control:"text",description:"Label for the switch",defaultValue:"Label"},appearance:{control:"select",options:["brand","neutral"],description:"Appearance of the switch",defaultValue:"brand"},showIcon:{control:"boolean",description:"Whether to show the icon",defaultValue:!0},disabled:{control:"boolean",description:"Whether the switch is disabled",defaultValue:!1},readOnly:{control:"boolean",description:"Whether the switch is read-only",defaultValue:!1},checked:{control:"boolean",description:"Checked state (controlled)",defaultValue:!1},defaultChecked:{control:"boolean",description:"Default checked state (uncontrolled)",defaultValue:!1},onChange:{description:"Function called when the switch state changes"}}},l={args:{label:"Label",disabled:!1,readOnly:!1,appearance:"brand",showIcon:!0,checked:!1},render:e=>{const[r,a]=Y.useState(!!e.checked);return c.jsx(o,{...e,checked:r,onChange:n=>{var b;a(n.target.checked),(b=e.onChange)==null||b.call(e,n)}})},play:async({canvasElement:e})=>{const a=H(e).getByRole("switch");V(),await s.tab(),await t(a).toHaveFocus(),await s.keyboard(u),await t(a).toBeChecked(),await s.keyboard(u),await t(a).not.toBeChecked(),await s.keyboard(K),await t(a).not.toBeChecked()}},i={render:()=>c.jsxs("div",{style:{display:"flex",gap:"16px"},children:[c.jsx(o,{label:"Brand Switch",appearance:"brand"}),c.jsx(o,{label:"Neutral Switch",appearance:"neutral"})]})},d={render:()=>c.jsxs("div",{style:{display:"flex",gap:"16px"},children:[c.jsx(o,{label:"Avec label et icône",showIcon:!0}),c.jsx(o,{label:"Sans icône",showIcon:!1})]})},h={args:{label:"Uncontrolled Switch",defaultChecked:!0},render:e=>c.jsx(o,{...e,onChange:r=>{var a;(a=e.onChange)==null||a.call(e,r)}})},p={args:{label:"Disabled Switch",disabled:!0}},w={args:{label:"Read-Only Switch",readOnly:!0,onChange:T()},play:async({canvasElement:e,args:r})=>{const n=H(e).getByRole("switch");await t(n).toHaveAttribute("aria-readonly","true"),await t(n).not.toBeDisabled(),V(),await s.tab(),await t(n).toHaveFocus(),await s.keyboard(u),await t(n).not.toBeChecked(),await s.click(n),await t(n).not.toBeChecked(),await t(r.onChange).not.toHaveBeenCalled()}};var m,E,f;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Label",
    disabled: false,
    readOnly: false,
    appearance: "brand",
    showIcon: true,
    checked: false
  },
  render: args => {
    const [checked, setChecked] = useState(!!args.checked);
    return <Switch {...args} checked={checked} onChange={e => {
      setChecked(e.target.checked);
      args.onChange?.(e);
    }} />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const switchElement = canvas.getByRole("switch");
    focusElementBeforeComponent();
    await userEvent.tab();
    await expect(switchElement).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    await expect(switchElement).toBeChecked();
    await userEvent.keyboard(SPACE_KEY);
    await expect(switchElement).not.toBeChecked();
    await userEvent.keyboard(ENTER_KEY);
    await expect(switchElement).not.toBeChecked();
  }
}`,...(f=(E=l.parameters)==null?void 0:E.docs)==null?void 0:f.source}}};var y,C,k;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: "16px"
  }}>
      <Switch label="Brand Switch" appearance="brand" />
      <Switch label="Neutral Switch" appearance="neutral" />
    </div>
}`,...(k=(C=i.parameters)==null?void 0:C.docs)==null?void 0:k.source}}};var g,S,v;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: "16px"
  }}>
      <Switch label="Avec label et icône" showIcon />
      <Switch label="Sans icône" showIcon={false} />
    </div>
}`,...(v=(S=d.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var x,B,O;h.parameters={...h.parameters,docs:{...(x=h.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: "Uncontrolled Switch",
    defaultChecked: true
  },
  render: args => {
    return <Switch {...args} onChange={e => {
      args.onChange?.(e);
    }} />;
  }
}`,...(O=(B=h.parameters)==null?void 0:B.docs)==null?void 0:O.source}}};var _,R,A;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    label: "Disabled Switch",
    disabled: true
  }
}`,...(A=(R=p.parameters)==null?void 0:R.docs)==null?void 0:A.source}}};var j,D,I;w.parameters={...w.parameters,docs:{...(j=w.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    label: "Read-Only Switch",
    readOnly: true,
    onChange: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const switchElement = canvas.getByRole("switch");
    await expect(switchElement).toHaveAttribute("aria-readonly", "true");
    await expect(switchElement).not.toBeDisabled();
    focusElementBeforeComponent();
    await userEvent.tab();
    await expect(switchElement).toHaveFocus();
    await userEvent.keyboard(SPACE_KEY);
    await expect(switchElement).not.toBeChecked();
    await userEvent.click(switchElement);
    await expect(switchElement).not.toBeChecked();
    await expect(args.onChange).not.toHaveBeenCalled();
  }
}`,...(I=(D=w.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};const q=["Default","Appearances","IconVisibility","Uncontrolled","Disabled","ReadOnly"];export{i as Appearances,l as Default,p as Disabled,d as IconVisibility,w as ReadOnly,h as Uncontrolled,q as __namedExportsOrder,M as default};
