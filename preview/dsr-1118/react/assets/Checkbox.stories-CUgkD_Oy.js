import{T as K}from"./keyboard-test.constants-BLfu6vvq.js";import{w as s,e as n,u as o}from"./index-4rjIhT2C.js";import{f as L}from"./testing.utils-DmLcTX3r.js";import{C as V}from"./Checkbox-ghSVG_Z0.js";import"./keyboard.constants-DMoGODOQ.js";import"./jsx-runtime-Cf8x2fCZ.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-DBkoQNiA.js";const M={title:"Composants/Checkbox/Checkbox",component:V,tags:["autodocs"],argTypes:{labelText:{control:"text",defaultValue:"Label"},isError:{control:"boolean",defaultValue:!1},isDisabled:{control:"boolean",defaultValue:!1},errorText:{control:"text",defaultValue:""},isReadOnly:{control:"boolean",defaultValue:!1}}},a={args:{id:"my-checkbox",labelText:"Label",descriptionText:"Description",isDisabled:!1,isReadOnly:!1,indeterminate:!1,errorText:""},play:async({canvasElement:c})=>{const e=s(c).getByRole("checkbox"),m=e.getBoundingClientRect();n(m.width).toBeGreaterThanOrEqual(24),n(m.height).toBeGreaterThanOrEqual(24),await o.click(e),n(e).toBeChecked(),e.blur()}},r={args:{...a.args,labelText:"",descriptionText:"","aria-label":"Accessible checkbox label"},play:async({canvasElement:c})=>{const t=s(c);n(t.getByRole("checkbox",{name:"Accessible checkbox label"})).toBeInTheDocument()}},l={args:{...a.args,isDisabled:!0},play:async({canvasElement:c})=>{const e=s(c).getByRole("checkbox");n(e).toBeDisabled(),await o.click(e),n(e).not.toBeChecked()}},i={args:{...a.args,indeterminate:!0}},b={args:{...a.args,isReadOnly:!0,defaultChecked:!0},play:async({canvasElement:c})=>{const t=s(c);L();const e=t.getByRole("checkbox");await o.tab(),n(e).toHaveFocus(),await o.keyboard(K),n(e).toBeChecked()}},d={args:{...a.args,isError:!0,errorText:"Error message"}},u={tags:["!autodocs"],args:{...a.args},play:async({canvasElement:c})=>{L();const e=s(c).getByRole("checkbox");await o.tab(),n(e).toHaveFocus(),await o.keyboard(K),n(e).toBeChecked(),e.blur()}};var h,p,x;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    id: "my-checkbox",
    labelText: "Label",
    descriptionText: "Description",
    isDisabled: false,
    isReadOnly: false,
    indeterminate: false,
    errorText: ""
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");
    const checkboxBounds = checkbox.getBoundingClientRect();
    expect(checkboxBounds.width).toBeGreaterThanOrEqual(24);
    expect(checkboxBounds.height).toBeGreaterThanOrEqual(24);
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  }
}`,...(x=(p=a.parameters)==null?void 0:p.docs)==null?void 0:x.source}}};var k,g,y;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    labelText: "",
    descriptionText: "",
    "aria-label": "Accessible checkbox label"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("checkbox", {
      name: "Accessible checkbox label"
    })).toBeInTheDocument();
  }
}`,...(y=(g=r.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var E,v,f;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");
    expect(checkbox).toBeDisabled();
    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  }
}`,...(f=(v=l.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var B,T,C;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    indeterminate: true
  }
}`,...(C=(T=i.parameters)==null?void 0:T.docs)==null?void 0:C.source}}};var w,D,R;b.parameters={...b.parameters,docs:{...(w=b.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isReadOnly: true,
    defaultChecked: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    focusElementBeforeComponent();
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(checkbox).toBeChecked();
  }
}`,...(R=(D=b.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};var S,O,A;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    errorText: "Error message"
  }
}`,...(A=(O=d.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};var I,_,G;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvasElement
  }) => {
    focusElementBeforeComponent();
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole("checkbox");
    await userEvent.tab();
    expect(checkbox).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(checkbox).toBeChecked();
    checkbox.blur();
  }
}`,...(G=(_=u.parameters)==null?void 0:_.docs)==null?void 0:G.source}}};const Q=["Default","WithAriaLabel","Disabled","Indeterminated","ReadOnly","Error","KeyboardInteractions"];export{a as Default,l as Disabled,d as Error,i as Indeterminated,u as KeyboardInteractions,b as ReadOnly,r as WithAriaLabel,Q as __namedExportsOrder,M as default};
