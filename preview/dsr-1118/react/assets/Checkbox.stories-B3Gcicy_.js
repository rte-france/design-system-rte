import{T as V}from"./keyboard-test.constants-BLfu6vvq.js";import{w as s,e as n,u as o}from"./index-4rjIhT2C.js";import{f as K}from"./testing.utils-DmLcTX3r.js";import{C as L}from"./Checkbox-Bg9WJZqI.js";import"./keyboard.constants-DMoGODOQ.js";import"./jsx-runtime-Cf8x2fCZ.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./Icon-DBkoQNiA.js";const M={title:"Composants/Checkbox/Checkbox",component:L,tags:["autodocs"],argTypes:{labelText:{control:"text",defaultValue:"Label"},descriptionText:{control:"text",defaultValue:"Description"},isError:{control:"boolean",defaultValue:!1},isDisabled:{control:"boolean",defaultValue:!1},indeterminate:{control:"boolean",defaultValue:!1},errorText:{control:"text",defaultValue:""},isReadOnly:{control:"boolean",defaultValue:!1}}},a={args:{id:"my-checkbox",labelText:"Label",descriptionText:"Description",isDisabled:!1,isReadOnly:!1,indeterminate:!1,errorText:""},play:async({canvasElement:t})=>{const e=s(t).getByRole("checkbox"),m=e.getBoundingClientRect();n(m.width).toBeGreaterThanOrEqual(24),n(m.height).toBeGreaterThanOrEqual(24),await o.click(e),n(e).toBeChecked(),e.blur()}},r={args:{...a.args,labelText:"",descriptionText:"","aria-label":"Accessible checkbox label"},play:async({canvasElement:t})=>{const c=s(t);n(c.getByRole("checkbox",{name:"Accessible checkbox label"})).toBeInTheDocument()}},l={args:{...a.args,isDisabled:!0},play:async({canvasElement:t})=>{const e=s(t).getByRole("checkbox");n(e).toBeDisabled(),await o.click(e),n(e).not.toBeChecked()}},i={args:{...a.args,indeterminate:!0}},d={args:{...a.args,isReadOnly:!0,defaultChecked:!0},play:async({canvasElement:t})=>{const c=s(t);K();const e=c.getByRole("checkbox");await o.tab(),n(e).toHaveFocus(),await o.keyboard(V),n(e).toBeChecked()}},b={args:{...a.args,isError:!0,errorText:"Error message"}},u={tags:["!autodocs"],args:{...a.args},play:async({canvasElement:t})=>{K();const e=s(t).getByRole("checkbox");await o.tab(),n(e).toHaveFocus(),await o.keyboard(V),n(e).toBeChecked(),e.blur()}};var p,x,h;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(h=(x=a.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var k,g,y;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(y=(g=r.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var E,f,v;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var B,T,C;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    indeterminate: true
  }
}`,...(C=(T=i.parameters)==null?void 0:T.docs)==null?void 0:C.source}}};var D,w,R;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(R=(w=d.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var S,O,A;b.parameters={...b.parameters,docs:{...(S=b.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isError: true,
    errorText: "Error message"
  }
}`,...(A=(O=b.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};var I,_,G;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(G=(_=u.parameters)==null?void 0:_.docs)==null?void 0:G.source}}};const Q=["Default","WithAriaLabel","Disabled","Indeterminated","ReadOnly","Error","KeyboardInteractions"];export{a as Default,l as Disabled,b as Error,i as Indeterminated,u as KeyboardInteractions,d as ReadOnly,r as WithAriaLabel,Q as __namedExportsOrder,M as default};
