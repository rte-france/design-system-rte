import{j as o}from"./iframe-Cdpd9jCV.js";import{f as k}from"./testing.utils-CqDjBm7P.js";import{T as r}from"./Textarea-5P6c_tRw.js";import"./preload-helper-Dp1pzeXC.js";const{userEvent:c,within:l,expect:n,fn:q}=__STORYBOOK_MODULE_TEST__,V={title:"Composants/Textarea/Textarea",tags:["autodocs"],component:r,args:{disabled:!1},argTypes:{value:{control:"text"},label:{control:"text"},labelPosition:{control:"select",options:["top","side"],description:"Position of the label relative to the textarea"},disabled:{control:"boolean"},rows:{control:"number"},onChange:{action:"changed"},assistiveTextAppearance:{control:"select",options:["description","error","success","link"],description:"Appearance of the assistive text"},assistiveTextLink:{control:"text",description:"Link for the assistive text when appearance is 'link'"},required:{control:"boolean",description:"Whether the textarea is required"},showLabelRequirement:{control:"boolean",description:"Whether to show the requirement indicator in the label"},maxLength:{control:"number",description:"Maximum number of characters allowed in the textarea"},showCounter:{control:"boolean",description:"Whether to display the character count"},readOnly:{control:"boolean",description:"Whether the textarea is read-only"},placeholder:{control:"text"}}},g=q(),a={args:{id:"my-textarea",label:"Label",labelId:"LabelId",assistiveTextLabel:"Assistive text for the textarea",required:!1,showLabelRequirement:!1,onChange:g,readOnly:!1,rows:3,placeholder:"Enter text here"},render:e=>o.jsx(r,{...e})},i={tags:["!autodocs"],args:{...a.args,maxLength:10},render:e=>o.jsx(r,{...e}),play:async({canvasElement:e})=>{const t=l(e).getByRole("textbox");await c.type(t,"Hello World"),n(g).toHaveBeenCalledTimes(10),n(t).toHaveValue("Hello Worl")}},d={args:{...a.args,maxLength:100,assistiveTextLabel:"Error message",assistiveTextAppearance:"error"},render:e=>o.jsx(r,{...e}),play:async({canvasElement:e})=>{const s=l(e);n(s.getByRole("textbox")).toHaveAttribute("aria-describedby","my-textarea-assistive-text")}},x={tags:["!autodocs"],args:{...a.args,readOnly:!0,value:"This is a read-only textarea."},render:e=>o.jsx(r,{...e}),play:async({canvasElement:e,args:s})=>{const m=l(e).getByRole("textbox");k(),await c.tab(),n(m).toHaveFocus(),await c.type(m,"Hello World"),n(g).not.toHaveBeenCalled(),n(m).toHaveValue(s.value)}},u={tags:["!autodocs"],args:{...a.args,disabled:!0},render:e=>o.jsx(r,{...e}),play:async({canvasElement:e})=>{const t=l(e).getByRole("textbox");await c.tab(),n(t).not.toHaveFocus()}},p={tags:["!autodocs"],args:{...a.args},render:e=>o.jsx(r,{...e}),play:async({canvasElement:e})=>{const t=l(e).getByRole("textbox");k(),await c.tab(),n(t).toHaveFocus(),t.blur()}};var v,b,y;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    id: "my-textarea",
    label: "Label",
    labelId: "LabelId",
    assistiveTextLabel: "Assistive text for the textarea",
    required: false,
    showLabelRequirement: false,
    onChange: mockFn,
    readOnly: false,
    rows: 3,
    placeholder: "Enter text here"
  },
  render: args => {
    return <Textarea {...args} />;
  }
}`,...(y=(b=a.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var h,f,E;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    maxLength: 10
  },
  render: args => {
    return <Textarea {...args} />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, "Hello World");
    expect(mockFn).toHaveBeenCalledTimes(10);
    expect(textarea).toHaveValue("Hello Worl");
  }
}`,...(E=(f=i.parameters)==null?void 0:f.docs)==null?void 0:E.source}}};var w,T,H;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    maxLength: 100,
    assistiveTextLabel: "Error message",
    assistiveTextAppearance: "error"
  },
  render: args => {
    return <Textarea {...args} />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("textbox")).toHaveAttribute("aria-describedby", "my-textarea-assistive-text");
  }
}`,...(H=(T=d.parameters)==null?void 0:T.docs)==null?void 0:H.source}}};var L,B,R;x.parameters={...x.parameters,docs:{...(L=x.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    readOnly: true,
    value: "This is a read-only textarea."
  },
  render: args => {
    return <Textarea {...args} />;
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox");
    focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    await userEvent.type(textarea, "Hello World");
    expect(mockFn).not.toHaveBeenCalled();
    expect(textarea).toHaveValue(args.value);
  }
}`,...(R=(B=x.parameters)==null?void 0:B.docs)==null?void 0:R.source}}};var C,O,D;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    disabled: true
  },
  render: args => {
    return <Textarea {...args} />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox");
    await userEvent.tab();
    expect(textarea).not.toHaveFocus();
  }
}`,...(D=(O=u.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};var F,W,j;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  render: args => {
    return <Textarea {...args} />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox");
    focusElementBeforeComponent();
    await userEvent.tab();
    expect(textarea).toHaveFocus();
    textarea.blur();
  }
}`,...(j=(W=p.parameters)==null?void 0:W.docs)==null?void 0:j.source}}};const K=["Default","CharacterCount","Error","ReadOnly","Disabled","KeyboardInteraction"];export{i as CharacterCount,a as Default,u as Disabled,d as Error,p as KeyboardInteraction,x as ReadOnly,K as __namedExportsOrder,V as default};
