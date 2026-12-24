import{j as s}from"./iframe-DyJFz-GI.js";import{a as E}from"./testing.utils-DWJWtQDP.js";import{R as i}from"./RadioButton-D4JH1RVa.js";import"./preload-helper-Dp1pzeXC.js";import"./log-handlers-BBbCh0Xp.js";import"./id.utils-DsO5Uws7.js";const ge="RadioButton requires a label, an aria-labelledby, or an aria-label to provide an accessible name.",ye="RadioButton cannot be both read-only and in an error state. Please choose one state or the other.",me="RadioButton cannot be both disabled and in an error state. Please choose one state or the other.",{userEvent:be,within:t,expect:n}=__STORYBOOK_MODULE_TEST__,De={title:"Composants/RadioButton",component:i,tags:["autodocs"],argTypes:{labelText:{control:"text",defaultValue:"Radio Button"},groupName:{control:"text",defaultValue:"radio-group"},disabled:{control:"boolean",description:"Déprécié. Utilisez isDisabled.",defaultValue:!1},isDisabled:{control:"boolean",defaultValue:!1},isError:{control:"boolean",defaultValue:!1},isReadOnly:{control:"boolean",defaultValue:!1},errorText:{control:"text",defaultValue:""},descriptionText:{control:"text",defaultValue:""}}},o={args:{labelText:"Radio Button",value:"radio-button",groupName:"radio-group",isDisabled:!1,isError:!1,isReadOnly:!1},play:async({canvasElement:e})=>{const r=t(e).getByRole("radio",{name:/radio button/i});await be.click(r),n(r).toBeChecked()}},l={args:{...o.args,labelText:"Livraison standard",value:"standard-delivery",groupName:"assistive-text-radio-group",descriptionText:"Livraison sous 3 à 5 jours ouvrés.",errorText:""},play:async({canvasElement:e})=>{const a=t(e),r=a.getByText("Livraison sous 3 à 5 jours ouvrés.");await n(r).toBeVisible(),await n(a.getByRole("radio",{name:"Livraison standard"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}},d={args:{...o.args,groupName:"states-radio-group"},render:e=>s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx(i,{...e,labelText:"Disabled",value:"disabled-radio-button",isDisabled:!0}),s.jsx(i,{...e,labelText:"Error",value:"error-radio-button",isError:!0}),s.jsx(i,{...e,labelText:"Read Only",value:"readonly-radio-button",isReadOnly:!0}),s.jsx(i,{...e,labelText:"Initially Checked",value:"initial-checked-radio-button",isChecked:!0})]})},u={args:{...o.args,groupName:"disabled-radio-group",isDisabled:!0},render:e=>s.jsx("div",{style:{display:"flex",gap:8},children:s.jsx(i,{...e,labelText:"Disabled",value:"disabled-radio-button"})})},p={args:{...l.args,isDisabled:!0},play:async({canvasElement:e})=>{var r;const a=t(e);await n(a.getByRole("radio",{name:"Livraison standard"})).toBeDisabled(),n((r=a.getByText("Livraison sous 3 à 5 jours ouvrés.").parentElement)==null?void 0:r.getAttribute("data-disabled")).toBe("true")}},v={args:{...o.args,groupName:"readonly-radio-group"},render:e=>s.jsx("div",{style:{display:"flex",gap:8},children:s.jsx(i,{...e,labelText:"Read Only",value:"readonly-radio-button",isReadOnly:!0})})},c={args:{...l.args,labelText:"Error",value:"error-radio-button",groupName:"error-radio-group",isError:!0,errorText:"Sélectionnez une option valide."},play:async({canvasElement:e})=>{const a=t(e);await n(a.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible(),await n(a.getByText("Sélectionnez une option valide.")).toBeVisible(),await n(a.getByRole("radio",{name:"Error"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.")}},g={tags:["!autodocs"],args:{...l.args,errorText:"Sélectionnez une option valide."},play:async({canvasElement:e})=>{const a=t(e);await n(a.queryByText("Sélectionnez une option valide.")).not.toBeInTheDocument(),await n(a.getByRole("radio",{name:"Livraison standard"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}},y={tags:["!autodocs"],args:{...c.args,disabled:!0},beforeEach:()=>E(me),play:async({canvasElement:e})=>{await n(t(e).queryByRole("radio")).not.toBeInTheDocument()}},m={tags:["!autodocs"],args:{...o.args,disabled:!0},play:async({canvasElement:e})=>{await n(t(e).getByRole("radio",{name:"Radio Button"})).toBeDisabled()}},b={tags:["!autodocs"],args:{...l.args,error:!0,errorText:"Sélectionnez une option valide."},play:async({canvasElement:e})=>{const a=t(e);await n(a.getByText("Sélectionnez une option valide.")).toBeVisible(),await n(a.getByRole("radio",{name:"Livraison standard"})).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.")}},x={tags:["!autodocs"],args:{...c.args,isReadOnly:!0},beforeEach:E(ye),play:async({canvasElement:e})=>{await n(t(e).queryByRole("radio")).not.toBeInTheDocument()}},B={args:{...o.args,groupName:"initial-checked-radio-group",isChecked:!0},render:e=>s.jsx("div",{style:{display:"flex",gap:8},children:s.jsx(i,{...e,labelText:"Initially Checked",value:"initial-checked-radio-button"})}),play:async({canvasElement:e})=>{const r=t(e).getByRole("radio",{name:"Initially Checked"});n(r).toBeChecked()}},R={tags:["!autodocs"],args:{...o.args,labelText:"",groupName:"hidden-label-radio-group"},beforeEach:E(ge),play:async({canvasElement:e})=>{const r=await t(e).queryByRole("radio");n(r).not.toBeInTheDocument()}},T={tags:["!autodocs"],args:{...o.args,labelText:"","aria-label":"Radio Button",descriptionText:"Livraison sous 3 à 5 jours ouvrés.",groupName:"hidden-label-aria-only-radio-group"},play:async({canvasElement:e})=>{const r=t(e).getByRole("radio",{name:/radio button/i});await n(r).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.")}};var h,D,L;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    labelText: "Radio Button",
    value: "radio-button",
    groupName: "radio-group",
    isDisabled: false,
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
}`,...(L=(D=o.parameters)==null?void 0:D.docs)==null?void 0:L.source}}};var f,w,S;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
    const description = canvas.getByText("Livraison sous 3 à 5 jours ouvrés.");
    await expect(description).toBeVisible();
    await expect(canvas.getByRole("radio", {
      name: "Livraison standard"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  }
}`,...(S=(w=l.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var A,O,_;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "states-radio-group"
  },
  render: args => <div style={{
    display: "flex",
    gap: 8
  }}>
      <RadioButton {...args} labelText="Disabled" value="disabled-radio-button" isDisabled />
      <RadioButton {...args} labelText="Error" value="error-radio-button" isError />
      <RadioButton {...args} labelText="Read Only" value="readonly-radio-button" isReadOnly />
      <RadioButton {...args} labelText="Initially Checked" value="initial-checked-radio-button" isChecked />
    </div>
}`,...(_=(O=d.parameters)==null?void 0:O.docs)==null?void 0:_.source}}};var N,j,I;u.parameters={...u.parameters,docs:{...(N=u.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
    isDisabled: true
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButton {...args} labelText="Disabled" value="disabled-radio-button" />
      </div>;
  }
}`,...(I=(j=u.parameters)==null?void 0:j.docs)==null?void 0:I.source}}};var k,C,z;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...WithAssistiveText.args,
    isDisabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Livraison standard"
    })).toBeDisabled();
    expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.").parentElement?.getAttribute("data-disabled")).toBe("true");
  }
}`,...(z=(C=p.parameters)==null?void 0:C.docs)==null?void 0:z.source}}};var V,H,W;v.parameters={...v.parameters,docs:{...(V=v.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(W=(H=v.parameters)==null?void 0:H.docs)==null?void 0:W.source}}};var q,U,M;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
    await expect(canvas.getByText("Livraison sous 3 à 5 jours ouvrés.")).toBeVisible();
    await expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    await expect(canvas.getByRole("radio", {
      name: "Error"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.");
  }
}`,...(M=(U=c.parameters)==null?void 0:U.docs)==null?void 0:M.source}}};var Y,G,P;g.parameters={...g.parameters,docs:{...(Y=g.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithAssistiveText.args,
    errorText: "Sélectionnez une option valide."
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText("Sélectionnez une option valide.")).not.toBeInTheDocument();
    await expect(canvas.getByRole("radio", {
      name: "Livraison standard"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés.");
  }
}`,...(P=(G=g.parameters)==null?void 0:G.docs)==null?void 0:P.source}}};var K,F,J;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Error.args,
    disabled: true
  },
  beforeEach: () => acceptLogError(RADIO_BUTTON_DISABLED_AND_ERROR),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("radio")).not.toBeInTheDocument();
  }
}`,...(J=(F=y.parameters)==null?void 0:F.docs)==null?void 0:J.source}}};var Q,X,Z;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("radio", {
      name: "Radio Button"
    })).toBeDisabled();
  }
}`,...(Z=(X=m.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var $,ee,ae;b.parameters={...b.parameters,docs:{...($=b.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...WithAssistiveText.args,
    error: true,
    errorText: "Sélectionnez une option valide."
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Sélectionnez une option valide.")).toBeVisible();
    await expect(canvas.getByRole("radio", {
      name: "Livraison standard"
    })).toHaveAccessibleDescription("Livraison sous 3 à 5 jours ouvrés. Sélectionnez une option valide.");
  }
}`,...(ae=(ee=b.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var ne,re,oe;x.parameters={...x.parameters,docs:{...(ne=x.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(oe=(re=x.parameters)==null?void 0:re.docs)==null?void 0:oe.source}}};var te,se,ie;B.parameters={...B.parameters,docs:{...(te=B.parameters)==null?void 0:te.docs,source:{originalSource:`{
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
}`,...(ie=(se=B.parameters)==null?void 0:se.docs)==null?void 0:ie.source}}};var le,ce,de;R.parameters={...R.parameters,docs:{...(le=R.parameters)==null?void 0:le.docs,source:{originalSource:`{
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
}`,...(de=(ce=R.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var ue,pe,ve;T.parameters={...T.parameters,docs:{...(ue=T.parameters)==null?void 0:ue.docs,source:{originalSource:`{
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
}`,...(ve=(pe=T.parameters)==null?void 0:pe.docs)==null?void 0:ve.source}}};const Le=["Default","WithAssistiveText","States","Disabled","DisabledWithAssistiveText","ReadOnly","Error","InactiveErrorText","DisabledAndError","LegacyDisabled","LegacyError","ReadOnlyAndError","InitialChecked","HiddenLabel","HiddenLabelWithAriaLabelOnly"];export{o as Default,u as Disabled,y as DisabledAndError,p as DisabledWithAssistiveText,c as Error,R as HiddenLabel,T as HiddenLabelWithAriaLabelOnly,g as InactiveErrorText,B as InitialChecked,m as LegacyDisabled,b as LegacyError,v as ReadOnly,x as ReadOnlyAndError,d as States,l as WithAssistiveText,Le as __namedExportsOrder,De as default};
