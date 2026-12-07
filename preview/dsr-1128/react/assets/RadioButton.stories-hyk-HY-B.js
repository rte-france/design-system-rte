import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import"./timepicker.constants-5FRc0ceV.js";import{w as i,u as J,e as n}from"./index-4rjIhT2C.js";import{a as F}from"./testing.utils-DmLcTX3r.js";import{R as s}from"./RadioButton-COE3McAr.js";import"./index-yBjzXJbu.js";import"./log-handlers-Hz0GUguM.js";import"./id.utils-DsO5Uws7.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./AssistiveText-BxCbDzgx.js";import"./Icon-SJxAb3-7.js";import"./Link-jXW408Ax.js";import"./link.constants-kcvANsJQ.js";import"./index-DJ8f9STe.js";const K="RadioButton requires a label, an aria-labelledby, or an aria-label to provide an accessible name.",Q="RadioButton cannot be both read-only and in an error state. Please choose one state or the other.",pe={title:"Composants/RadioButton",component:s,tags:["autodocs"],argTypes:{labelText:{control:"text",defaultValue:"Radio Button"},groupName:{control:"text",defaultValue:"radio-group"},disabled:{control:"boolean",defaultValue:!1},isError:{control:"boolean",defaultValue:!1},isReadOnly:{control:"boolean",defaultValue:!1},errorText:{control:"text",defaultValue:""},descriptionText:{control:"text",defaultValue:""}}},r={args:{labelText:"Radio Button",value:"radio-button",groupName:"radio-group",disabled:!1,isError:!1,isReadOnly:!1},play:async({canvasElement:e})=>{const t=i(e).getByRole("radio",{name:/radio button/i});await J.click(t),n(t).toBeChecked()}},l={args:{...r.args,labelText:"Livraison standard",value:"standard-delivery",groupName:"assistive-text-radio-group",descriptionText:"Livraison sous 3 à 5 jours ouvrés.",errorText:""},play:async({canvasElement:e})=>{const o=i(e);await n(o.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible(),await n(o.getByRole("radio",{name:"Livraison standard"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}},c={args:{...r.args,groupName:"states-radio-group"},render:e=>a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx(s,{...e,labelText:"Disabled",value:"disabled-radio-button",disabled:!0}),a.jsx(s,{...e,labelText:"Error",value:"error-radio-button",isError:!0}),a.jsx(s,{...e,labelText:"Read Only",value:"readonly-radio-button",isReadOnly:!0}),a.jsx(s,{...e,labelText:"Initially Checked",value:"initial-checked-radio-button",isChecked:!0})]})},u={args:{...r.args,groupName:"disabled-radio-group"},render:e=>a.jsx("div",{style:{display:"flex",gap:8},children:a.jsx(s,{...e,labelText:"Disabled",value:"disabled-radio-button",disabled:!0})})},p={args:{...r.args,groupName:"readonly-radio-group"},render:e=>a.jsx("div",{style:{display:"flex",gap:8},children:a.jsx(s,{...e,labelText:"Read Only",value:"readonly-radio-button",isReadOnly:!0})})},d={args:{...l.args,labelText:"Error",value:"error-radio-button",groupName:"error-radio-group",isError:!0,errorText:"Sélectionnez une option valide."},play:async({canvasElement:e})=>{const o=i(e);await n(o.getByText("Sélectionnez une option valide.")).toBeVisible(),await n(o.getByRole("radio",{name:"Error"})).toHaveAccessibleDescription("Sélectionnez une option valide."),await n(o.queryByText("Livraison sous 3 à 5 jours ouvrés.")).not.toBeInTheDocument()}},g={tags:["!autodocs"],args:{...d.args,isReadOnly:!0},beforeEach:F(Q),play:async({canvasElement:e})=>{await n(i(e).queryByRole("radio")).not.toBeInTheDocument()}},v={args:{...r.args,groupName:"initial-checked-radio-group",isChecked:!0},render:e=>a.jsx("div",{style:{display:"flex",gap:8},children:a.jsx(s,{...e,labelText:"Initially Checked",value:"initial-checked-radio-button"})}),play:async({canvasElement:e})=>{const t=i(e).getByRole("radio",{name:"Initially Checked"});n(t).toBeChecked()}},m={tags:["!autodocs"],args:{...r.args,labelText:"",groupName:"hidden-label-radio-group"},beforeEach:F(K),play:async({canvasElement:e})=>{const t=await i(e).queryByRole("radio");n(t).not.toBeInTheDocument()}},y={tags:["!autodocs"],args:{...r.args,labelText:"","aria-label":"Radio Button",descriptionText:"Livraison sous 3 à 5 jours ouvrés.",groupName:"hidden-label-aria-only-radio-group"},play:async({canvasElement:e})=>{const t=i(e).getByRole("radio",{name:/radio button/i});await n(t).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}};var b,x,B;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    labelText: "Radio Button",
    value: "radio-button",
    groupName: "radio-group",
    disabled: false,
    isError: false,
    isReadOnly: false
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
}`,...(B=(x=r.parameters)==null?void 0:x.docs)==null?void 0:B.source}}};var R,T,h;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: "Livraison standard",
    value: "standard-delivery",
    groupName: "assistive-text-radio-group",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    errorText: ""
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible();
    await expect(canvas.getByRole("radio", {
      name: "Livraison standard"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  }
}`,...(h=(T=l.parameters)==null?void 0:T.docs)==null?void 0:h.source}}};var E,f,D;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "states-radio-group"
  },
  render: args => <div style={{
    display: "flex",
    gap: 8
  }}>
      <RadioButton {...args} labelText="Disabled" value="disabled-radio-button" disabled />
      <RadioButton {...args} labelText="Error" value="error-radio-button" isError />
      <RadioButton {...args} labelText="Read Only" value="readonly-radio-button" isReadOnly />
      <RadioButton {...args} labelText="Initially Checked" value="initial-checked-radio-button" isChecked />
    </div>
}`,...(D=(f=c.parameters)==null?void 0:f.docs)==null?void 0:D.source}}};var O,N,L;u.parameters={...u.parameters,docs:{...(O=u.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "disabled-radio-group"
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButton {...args} labelText="Disabled" value="disabled-radio-button" disabled={true} />
      </div>;
  }
}`,...(L=(N=u.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var w,S,j;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "readonly-radio-group"
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButton {...args} labelText="Read Only" value="readonly-radio-button" isReadOnly={true} />
      </div>;
  }
}`,...(j=(S=p.parameters)==null?void 0:S.docs)==null?void 0:j.source}}};var A,k,I;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...WithAssistiveText.args,
    labelText: "Error",
    value: "error-radio-button",
    groupName: "error-radio-group",
    isError: true,
    errorText: "Sélectionnez une option valide."
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    await expect(canvas.getByRole("radio", {
      name: "Error"
    })).toHaveAccessibleDescription("Sélectionnez une option valide.");
    await expect(canvas.queryByText("Livraison sous 3 à 5 jours ouvrés.")).not.toBeInTheDocument();
  }
}`,...(I=(k=d.parameters)==null?void 0:k.docs)==null?void 0:I.source}}};var _,C,V;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    isReadOnly: true
  },
  beforeEach: acceptLogError(RADIO_BUTTON_READ_ONLY_AND_ERROR),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("radio")).not.toBeInTheDocument();
  }
}`,...(V=(C=g.parameters)==null?void 0:C.docs)==null?void 0:V.source}}};var H,q,z;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
        <RadioButton {...args} labelText="Initially Checked" value="initial-checked-radio-button" />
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
}`,...(z=(q=v.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};var W,M,U;m.parameters={...m.parameters,docs:{...(W=m.parameters)==null?void 0:W.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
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
}`,...(U=(M=m.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var G,Y,P;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    labelText: "",
    "aria-label": "Radio Button",
    descriptionText: "Livraison sous 3 à 5 jours ouvrés.",
    groupName: "hidden-label-aria-only-radio-group"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", {
      name: /radio button/i
    });
    await expect(radioButton).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  }
}`,...(P=(Y=y.parameters)==null?void 0:Y.docs)==null?void 0:P.source}}};const ge=["Default","WithAssistiveText","States","Disabled","ReadOnly","Error","ReadOnlyAndError","InitialChecked","HiddenLabel","HiddenLabelWithAriaLabelOnly"];export{r as Default,u as Disabled,d as Error,m as HiddenLabel,y as HiddenLabelWithAriaLabelOnly,v as InitialChecked,p as ReadOnly,g as ReadOnlyAndError,c as States,l as WithAssistiveText,ge as __namedExportsOrder,pe as default};
