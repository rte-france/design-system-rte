import{r as O,j as r,C as re,c as ae}from"./iframe-DMhjPgHI.js";import{g as oe}from"./id.utils-DsO5Uws7.js";import"./preload-helper-Dp1pzeXC.js";const te="_checkboxGroupContainer_t393r_1",se="_groupTitle_t393r_12",le="_checkboxGroupSubheader_t393r_45",ne="_groupHelpText_t393r_45",ce="_errorMessage_t393r_57",ie="_checkboxGroup_t393r_1",s={checkboxGroupContainer:te,groupTitle:se,checkboxGroupSubheader:le,groupHelpText:ne,errorMessage:ce,checkboxGroup:ie},T=O.forwardRef(({items:a,direction:o="vertical",showItemsLabel:c=!0,groupTitle:l="",showGroupTitle:J=!1,groupHelpText:k="",showHelpText:Q=!1,errorMessage:b="",error:t=!1,disabled:n=!1,readOnly:x=!1,className:X="",...Z},ee)=>{const w=O.useRef(oe()).current;if(!(n&&t))return r.jsxs("fieldset",{ref:ee,className:ae(s.checkboxGroupContainer,X),disabled:n,"aria-describedby":t&&b?w:void 0,...Z,children:[l&&r.jsx("legend",{className:s.groupTitle,"data-visible":J,"data-error":t,"data-disabled":n,"data-read-only":x,children:l}),r.jsxs("div",{className:s.checkboxGroupSubheader,"data-error":t,"data-disabled":n,"data-read-only":x,children:[k&&Q&&r.jsx("p",{className:s.groupHelpText,children:k}),b&&t&&r.jsx("p",{id:w,className:s.errorMessage,children:b})]}),r.jsx("div",{className:s.checkboxGroup,"data-direction":o,children:a.map((i,y)=>r.jsx(re,{id:`${i}-${y}`,labelText:c?i:"",isDisabled:n,isError:t,isReadOnly:x,"aria-label":c?void 0:i},`${i}-${y}`))})]})});T.__docgenInfo={description:"",methods:[],displayName:"CheckboxGroup",props:{direction:{defaultValue:{value:'"vertical"',computed:!1},required:!1},showItemsLabel:{defaultValue:{value:"true",computed:!1},required:!1},groupTitle:{defaultValue:{value:'""',computed:!1},required:!1},showGroupTitle:{defaultValue:{value:"false",computed:!1},required:!1},groupHelpText:{defaultValue:{value:'""',computed:!1},required:!1},showHelpText:{defaultValue:{value:"false",computed:!1},required:!1},errorMessage:{defaultValue:{value:'""',computed:!1},required:!1},error:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1},className:{defaultValue:{value:'""',computed:!1},required:!1}},composes:["CoreCheckboxGroupProps"]};const{userEvent:ue,within:F,expect:v}=__STORYBOOK_MODULE_TEST__,ge={title:"Composants/CheckboxGroup",component:T,tags:["autodocs","checkboxgroup"],argTypes:{items:{control:"object",description:"The items in the checkbox group.",defaultValue:["Option 1","Option 2","Option 3"]},direction:{control:"select",options:["horizontal","vertical"],description:"The direction of the checkbox group.",defaultValue:"vertical"},showItemsLabel:{control:"boolean",description:"Whether to show the label for each item.",defaultValue:!0},groupTitle:{control:"text",description:"The title of the checkbox group.",defaultValue:"Checkbox Group Title"},showGroupTitle:{control:"boolean",description:"Whether to show the group title.",defaultValue:!0},groupHelpText:{control:"text",description:"The help text for the checkbox group.",defaultValue:"This is a help text for the checkbox group."},showHelpText:{control:"boolean",description:"Whether to show the help text.",defaultValue:!0},errorMessage:{control:"text",description:"The error message to display when there is an error. Use `error` prop to trigger this message.",defaultValue:"This is an error message. Please select an option."},error:{control:"boolean",description:"Whether to show the error message. Use `errorMessage` prop to set the message.",defaultValue:!1},disabled:{control:"boolean",description:"Whether the checkbox group is disabled. This will disable all checkboxs in the group.",defaultValue:!1},readOnly:{control:"boolean",description:"Whether the checkbox group is read-only. This will make all checkboxs in the group read-only.",defaultValue:!1}}},e={args:{items:["Option 1","Option 2","Option 3"],showItemsLabel:!0,groupTitle:"Checkbox Group Title",showGroupTitle:!0,groupHelpText:"This is a help text for the checkbox group.",showHelpText:!0,errorMessage:"This is an error message. Please select an option.",error:!1,disabled:!1,readOnly:!1},play:async({canvasElement:a})=>{const o=F(a),c=o.getByRole("group",{name:"Checkbox Group Title"});v(c.querySelector("[data-direction]")).toHaveAttribute("data-direction","vertical");const l=o.getByRole("checkbox",{name:"Option 1"});await ue.click(l),v(l).toBeChecked()}},u={args:{...e.args,disabled:!0}},p={args:{...e.args,showItemsLabel:!1},play:async({canvasElement:a})=>{const o=F(a);v(o.getByRole("checkbox",{name:"Option 1"})).toBeInTheDocument()}},d={args:{...e.args,error:!0,errorMessage:"This is an error message. Please select an option."}},h={args:{...e.args,readOnly:!0}},g={args:{...e.args,direction:"horizontal"}},m={args:{...e.args,direction:"vertical"}},f={args:{...e.args,direction:"vertical",items:["Option 1 with a very long label that should wrap to the next line","Option 2 with a very long label that should wrap to the next line","Option 3 with a very long label that should wrap to the next line"]},render:a=>r.jsx("div",{style:{width:"300px"},children:r.jsx(T,{...a})})};var V,_,G;e.parameters={...e.parameters,docs:{...(V=e.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    items: ["Option 1", "Option 2", "Option 3"],
    showItemsLabel: true,
    groupTitle: "Checkbox Group Title",
    showGroupTitle: true,
    groupHelpText: "This is a help text for the checkbox group.",
    showHelpText: true,
    errorMessage: "This is an error message. Please select an option.",
    error: false,
    disabled: false,
    readOnly: false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole("group", {
      name: "Checkbox Group Title"
    });
    expect(group.querySelector("[data-direction]")).toHaveAttribute("data-direction", "vertical");
    const checkbox = canvas.getByRole("checkbox", {
      name: "Option 1"
    });
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  }
}`,...(G=(_=e.parameters)==null?void 0:_.docs)==null?void 0:G.source}}};var C,S,D;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...(D=(S=u.parameters)==null?void 0:S.docs)==null?void 0:D.source}}};var H,E,q;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showItemsLabel: false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole("checkbox", {
      name: "Option 1"
    })).toBeInTheDocument();
  }
}`,...(q=(E=p.parameters)==null?void 0:E.docs)==null?void 0:q.source}}};var R,j,I;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    error: true,
    errorMessage: "This is an error message. Please select an option."
  }
}`,...(I=(j=d.parameters)==null?void 0:j.docs)==null?void 0:I.source}}};var L,B,M;h.parameters={...h.parameters,docs:{...(L=h.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    readOnly: true
  }
}`,...(M=(B=h.parameters)==null?void 0:B.docs)==null?void 0:M.source}}};var N,W,P;g.parameters={...g.parameters,docs:{...(N=g.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "horizontal"
  }
}`,...(P=(W=g.parameters)==null?void 0:W.docs)==null?void 0:P.source}}};var z,$,U;m.parameters={...m.parameters,docs:{...(z=m.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "vertical"
  }
}`,...(U=($=m.parameters)==null?void 0:$.docs)==null?void 0:U.source}}};var A,K,Y;f.parameters={...f.parameters,docs:{...(A=f.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "vertical",
    items: ["Option 1 with a very long label that should wrap to the next line", "Option 2 with a very long label that should wrap to the next line", "Option 3 with a very long label that should wrap to the next line"]
  },
  render: args => <div style={{
    width: "300px"
  }}>
      <CheckboxGroup {...args} />
    </div>
}`,...(Y=(K=f.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};const me=["Default","Disabled","WithoutVisibleItemLabels","Error","ReadOnly","Horizontal","Vertical","VerticalLongLabel"];export{e as Default,u as Disabled,d as Error,g as Horizontal,h as ReadOnly,m as Vertical,f as VerticalLongLabel,p as WithoutVisibleItemLabels,me as __namedExportsOrder,ge as default};
