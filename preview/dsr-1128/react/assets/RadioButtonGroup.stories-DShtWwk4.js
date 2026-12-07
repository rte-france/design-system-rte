import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{w as Y,e as p,u as pe}from"./index-4rjIhT2C.js";import{r as B}from"./index-G8LIXM5I.js";import"./timepicker.constants-5FRc0ceV.js";import{g as ce}from"./id.utils-DsO5Uws7.js";import{R as ge}from"./RadioButton-C7NZ0VtU.js";import{R as me}from"./RequiredIndicator-DnK9V5Hr.js";import{c as he}from"./index-DJ8f9STe.js";import"./index-yBjzXJbu.js";import"./_commonjsHelpers-CqkleIqs.js";import"./log-handlers-Hz0GUguM.js";import"./AssistiveText-BxCbDzgx.js";import"./Icon-SJxAb3-7.js";import"./Link-jXW408Ax.js";import"./link.constants-kcvANsJQ.js";const fe="_radioButtonGroupContainer_1su8i_1",xe="_radioButtonGroupFieldset_1su8i_8",ve="_groupTitle_1su8i_26",be="_groupHelpText_1su8i_40",ye="_errorMessage_1su8i_52",Be="_radioButtonGroup_1su8i_1",l={radioButtonGroupContainer:fe,radioButtonGroupFieldset:xe,"rte-radioButtonGroupTitleContainer":"_rte-radioButtonGroupTitleContainer_1su8i_19",groupTitle:ve,groupHelpText:be,errorMessage:ye,radioButtonGroup:Be},o=B.forwardRef(({groupName:t,items:n,direction:s="horizontal",showItemsLabel:r=!0,groupTitleText:i="",groupHelpText:u="",errorText:T="",isError:d=!1,disabled:c=!1,isReadOnly:R=!1,className:Z="",onValueChange:V,selectedValue:$,required:ee=!1,showLabelRequirement:G=!1,...te},ae)=>{const re=B.useRef(ce()).current,[oe,ne]=B.useState($);if(c&&d)return console.warn("RadioButtonGroup cannot be both disabled and in an error state. Please choose one state or the other."),null;const se=g=>{c||R||(V==null||V(g.target.value),ne(g.target.value))};return e.jsx("div",{ref:ae,className:he(l.radioButtonGroupContainer,Z),...te,children:e.jsxs("fieldset",{className:l.radioButtonGroupFieldset,"data-error":d,"data-disabled":c,"data-read-only":R,"aria-describedby":d&&T?re:void 0,children:[e.jsxs("div",{className:l.radioButtonGroupHeader,children:[e.jsxs("div",{className:l["rte-radioButtonGroupTitleContainer"],"data-show-label-requirement":G,children:[i&&e.jsx("legend",{className:l.groupTitle,children:i}),e.jsx(me,{required:ee,showLabelRequirement:G})]}),u&&e.jsx("p",{className:l.groupHelpText,children:u}),T&&d&&e.jsx("p",{className:l.errorMessage,children:T})]}),e.jsx("div",{className:l.radioButtonGroup,"data-direction":s,children:n.map(({label:g,labelText:le,value:w,ariaLabel:ie,ariaLabelledBy:ue},de)=>e.jsx(ge,{labelText:r?le||g:void 0,value:w,groupName:t,disabled:c,isError:d,isReadOnly:R,onChange:se,isChecked:oe===w,"aria-label":ie,"aria-labelledby":ue},w+de))})]})})});o.__docgenInfo={description:"",methods:[],displayName:"RadioButtonGroup",props:{direction:{defaultValue:{value:'"horizontal"',computed:!1},required:!1},showItemsLabel:{defaultValue:{value:"true",computed:!1},required:!1},groupTitleText:{defaultValue:{value:'""',computed:!1},required:!1},groupHelpText:{defaultValue:{value:'""',computed:!1},required:!1},errorText:{defaultValue:{value:'""',computed:!1},required:!1},isError:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},isReadOnly:{defaultValue:{value:"false",computed:!1},required:!1},className:{defaultValue:{value:'""',computed:!1},required:!1},required:{defaultValue:{value:"false",computed:!1},required:!1},showLabelRequirement:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["CoreRadioButtonGroupProps"]};const Ie={title:"Composants/RadioButtonGroup",component:o,tags:["autodocs"],argTypes:{groupName:{control:"text",description:"The name of the radio button group.",defaultValue:"group1"},items:{control:"object",description:"The items in the radio button group.",defaultValue:["Option 1","Option 2","Option 3"]},direction:{control:"select",options:["horizontal","vertical"],description:"The direction of the radio button group.",defaultValue:"horizontal"},showItemsLabel:{control:"boolean",description:"Whether to show the label for each item.",defaultValue:!0},groupTitleText:{control:"text",description:"The title of the radio button group.",defaultValue:"Radio Button Group Title"},groupHelpText:{control:"text",description:"The help text for the radio button group.",defaultValue:"This is a help text for the radio button group."},isError:{control:"boolean",description:"Whether to show the error message. Use `errorText` prop to set the message.",defaultValue:!1},disabled:{control:"boolean",description:"Whether the radio button group is disabled. This will disable all radio buttons in the group.",defaultValue:!1},isReadOnly:{control:"boolean",description:"Whether the radio button group is read-only. This will make all radio buttons in the group read-only.",defaultValue:!1}}},a={args:{groupName:"radio-group",items:[{labelText:"Option 1",value:"option1"},{labelText:"Option 2",value:"option2"},{labelText:"Option 3",value:"option3"}],direction:"horizontal",showItemsLabel:!0,groupTitleText:"Radio Button Group Title",groupHelpText:"This is a help text for the radio button group.",errorText:"This is an error message. Please select an option.",isError:!1,disabled:!1,isReadOnly:!1},play:async({canvasElement:t})=>{const n=Y(t),s=n.getByRole("radio",{name:"Option 1"});await p(n.getByRole("radio",{name:"Option 2"})).toBeVisible();const r=t.querySelector("fieldset"),i=r==null?void 0:r.querySelector("legend");p(r).not.toBeNull(),p(i).toHaveTextContent("Radio Button Group Title"),await pe.click(s),p(s).toBeChecked()}},m={args:{...a.args,groupName:"disabled-radio-group",disabled:!0},render:t=>e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(o,{...t})})},h={args:{...a.args,groupName:"error-radio-group",isError:!0},render:t=>e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(o,{...t})})},f={args:{...a.args,groupName:"readonly-radio-group",isReadOnly:!0},render:t=>e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(o,{...t})})},x={args:{...a.args},render:t=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(o,{...t,direction:"horizontal",groupName:"horizontal"}),e.jsx(o,{...t,direction:"vertical",groupName:"vertical"})]})},v={args:{...a.args,selectedValue:"option2"},render:t=>{const[n,s]=B.useState(t.selectedValue),r=t.items.find(u=>u.value===n),i=(r==null?void 0:r.labelText)||"";return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{display:"flex",gap:8},children:e.jsx(o,{...t,onValueChange:u=>s(u),selectedValue:n})}),e.jsxs("p",{children:["Selected Value: ",i," "]})]})},play:async({canvasElement:t})=>{const s=Y(t).getByRole("radio",{name:"Option 2"});p(s).toBeChecked()}},b={args:{...a.args,direction:"vertical",items:[{labelText:"Option 1 with a very long label that should wrap to the next line",value:"option1"},{labelText:"Option 2 with a very long label that should wrap to the next line",value:"option2"},{labelText:"Option 3 with a very long label that should wrap to the next line",value:"option3"}]},render:t=>e.jsx("div",{style:{width:"300px"},children:e.jsx(o,{...t})})},y={args:{...a.args,groupName:"with-required-radio-group",required:!0,showLabelRequirement:!0},render:t=>e.jsx(o,{...t})};var j,O,N;a.parameters={...a.parameters,docs:{...(j=a.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    groupName: "radio-group",
    items: [{
      labelText: "Option 1",
      value: "option1"
    }, {
      labelText: "Option 2",
      value: "option2"
    }, {
      labelText: "Option 3",
      value: "option3"
    }],
    direction: "horizontal",
    showItemsLabel: true,
    groupTitleText: "Radio Button Group Title",
    groupHelpText: "This is a help text for the radio button group.",
    errorText: "This is an error message. Please select an option.",
    isError: false,
    disabled: false,
    isReadOnly: false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", {
      name: "Option 1"
    });
    await expect(canvas.getByRole("radio", {
      name: "Option 2"
    })).toBeVisible();
    const fieldset = canvasElement.querySelector("fieldset");
    const legend = fieldset?.querySelector("legend");
    expect(fieldset).not.toBeNull();
    expect(legend).toHaveTextContent("Radio Button Group Title");
    await userEvent.click(radioButton);
    expect(radioButton).toBeChecked();
  }
}`,...(N=(O=a.parameters)==null?void 0:O.docs)==null?void 0:N.source}}};var q,_,S;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "disabled-radio-group",
    disabled: true
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButtonGroup {...args} />
      </div>;
  }
}`,...(S=(_=m.parameters)==null?void 0:_.docs)==null?void 0:S.source}}};var C,D,E;h.parameters={...h.parameters,docs:{...(C=h.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "error-radio-group",
    isError: true
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButtonGroup {...args} />
      </div>;
  }
}`,...(E=(D=h.parameters)==null?void 0:D.docs)==null?void 0:E.source}}};var L,I,z;f.parameters={...f.parameters,docs:{...(L=f.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "readonly-radio-group",
    isReadOnly: true
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButtonGroup {...args} />
      </div>;
  }
}`,...(z=(I=f.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var H,k,W;x.parameters={...x.parameters,docs:{...(H=x.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <RadioButtonGroup {...args} direction="horizontal" groupName="horizontal" />
        <RadioButtonGroup {...args} direction="vertical" groupName="vertical" />
      </div>;
  }
}`,...(W=(k=x.parameters)==null?void 0:k.docs)==null?void 0:W.source}}};var F,M,P;v.parameters={...v.parameters,docs:{...(F=v.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selectedValue: "option2"
  },
  render: args => {
    const [selectedValue, setSelectedValue] = useState(args.selectedValue);
    const selectedItem = args.items.find(item => item.value === selectedValue);
    const selectedLabel = selectedItem?.labelText || "";
    return <>
        <div style={{
        display: "flex",
        gap: 8
      }}>
          <RadioButtonGroup {...args} onValueChange={value => setSelectedValue(value)} selectedValue={selectedValue} />
        </div>
        <p>Selected Value: {selectedLabel} </p>
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const radioButton = canvas.getByRole("radio", {
      name: "Option 2"
    });
    expect(radioButton).toBeChecked();
  }
}`,...(P=(M=v.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var U,A,J;b.parameters={...b.parameters,docs:{...(U=b.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    direction: "vertical",
    items: [{
      labelText: "Option 1 with a very long label that should wrap to the next line",
      value: "option1"
    }, {
      labelText: "Option 2 with a very long label that should wrap to the next line",
      value: "option2"
    }, {
      labelText: "Option 3 with a very long label that should wrap to the next line",
      value: "option3"
    }]
  },
  render: args => <div style={{
    width: "300px"
  }}>
      <RadioButtonGroup {...args} />
    </div>
}`,...(J=(A=b.parameters)==null?void 0:A.docs)==null?void 0:J.source}}};var K,Q,X;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    groupName: "with-required-radio-group",
    required: true,
    showLabelRequirement: true
  },
  render: args => {
    return <RadioButtonGroup {...args} />;
  }
}`,...(X=(Q=y.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};const ze=["Default","Disabled","Error","ReadOnly","Directions","InitialValueSelected","VerticalLongLabel","WithRequired"];export{a as Default,x as Directions,m as Disabled,h as Error,v as InitialValueSelected,f as ReadOnly,b as VerticalLongLabel,y as WithRequired,ze as __namedExportsOrder,Ie as default};
