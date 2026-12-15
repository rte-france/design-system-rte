import{r as p,b as me,S as B,E as W,j as e}from"./iframe-BslZ5kE0.js";import{a as fe}from"./testing.utils-CqDjBm7P.js";import{B as h}from"./Button-GUsV8XIP.js";import{l as be}from"./log-handlers-Yqqou6H5.js";import"./preload-helper-Dp1pzeXC.js";const Ce="Clickable cards must have an accessible name via aria-label, aria-labelledby, or text content.",ie="480px",ve="Clickable cards must have an accessible name via aria-label, aria-labelledby, or text content.",ke={width:{control:"text",description:"Width of the card (e.g. '480px', '50%'). Defaults to 480px."},cardType:{control:"select",options:["default","outlined"],description:"Type of card styling"},clickable:{control:"boolean",description:"Whether the card is clickable"},disabled:{control:"boolean",description:"Whether the card is disabled"}},Se=[{label:"Extra Small",width:"240px"},{label:"Small",width:"360px"},{label:"Medium",width:"480px"},{label:"Large",width:"600px"},{label:"Extra Large",width:"720px"}],le=[{cardType:"default",title:"Default Card",description:"This card uses the default styling with elevation shadow."},{cardType:"outlined",title:"Outlined Card",description:"This card uses outlined styling with a border instead of shadow."}],c={width:ie,cardType:"default",clickable:!1,disabled:!1},w={...c,clickable:!0},Te={...c,clickable:!0,disabled:!0},je={"rte-card":"_rte-card_2of6a_1"},n=p.forwardRef(({width:t=ie,height:a="auto",cardType:i="default",clickable:E=!1,disabled:o=!1,children:se,onClick:s,role:de,"aria-label":S,"aria-labelledby":T,...oe},g)=>{const A=p.useRef(null),[ce,pe]=p.useState(!0),l=!!s||E,j=o&&l;p.useLayoutEffect(()=>{var r,D;l&&!S&&!T&&!((D=(r=A.current)==null?void 0:r.textContent)!=null&&D.trim())&&(be("Card",ve),pe(!1))},[S,T,l]);const he=r=>{!j&&(r.key===B||r.key===W)&&(r.preventDefault(),s==null||s())},ge=()=>{j||s==null||s()},{onKeyDown:ue,onKeyUp:xe,onBlur:ye}=me({onKeyUp:he},{interactiveKeyCodes:[B,W]});return ce?e.jsx("div",{ref:r=>{A.current=r,typeof g=="function"?g(r):g&&(g.current=r)},className:je["rte-card"],style:{width:t,height:a},"data-card-type":i,"data-clickable":l,"data-disabled":j,"aria-disabled":l?o:void 0,tabIndex:l&&!o?0:-1,role:de??(l?"button":void 0),"aria-label":S,"aria-labelledby":T,onClick:ge,onKeyDown:l?ue:void 0,onKeyUp:l?xe:void 0,onBlur:ye,...oe,children:se}):null});n.__docgenInfo={description:"",methods:[],displayName:"Card",props:{clickable:{required:!1,tsType:{name:"boolean"},description:"@deprecated Using the `onClick` prop already provides clickable behavior.",defaultValue:{value:"false",computed:!1}},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},width:{defaultValue:{value:'"480px"',computed:!1},required:!1},height:{defaultValue:{value:'"auto"',computed:!1},required:!1},cardType:{defaultValue:{value:'"default"',computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["CardPropsCore","Omit"]};const{fn:we,userEvent:Ee,within:Ae,expect:d}=__STORYBOOK_MODULE_TEST__,Re={title:"Composants/Card",component:n,tags:["autodocs"],argTypes:{...ke,onClick:{action:"clicked"}},args:{onClick:we().mockImplementation(()=>console.log("Card clicked"))}},De=e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Card Title"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"This is a sample card with some content. You can add any content you want here, including text, images, buttons, or other components."})]}),u={args:{...c,onClick:void 0,children:De}},x={args:c,render:t=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:Se.map(a=>e.jsx(n,{...t,width:a.width,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 8px 0",fontSize:"16px",fontWeight:"600"},children:a.label}),e.jsx("p",{style:{margin:"0",color:"#666",fontSize:"14px"},children:a.width})]})},a.width))})},y={args:c,render:t=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:le.map(a=>e.jsx(n,{...t,cardType:a.cardType,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 8px 0",fontSize:"18px",fontWeight:"600"},children:a.title}),e.jsx("p",{style:{margin:"0",color:"#666",lineHeight:"1.5"},children:a.description})]})},a.cardType))})},m={render:({onClick:t})=>e.jsx("div",{style:{background:"var(--background-neutral-regular-default)",padding:"16px",display:"flex",flexDirection:"column",gap:"16px"},children:le.map(({cardType:a,title:i})=>e.jsxs(p.Fragment,{children:[e.jsx(n,{cardType:a,children:e.jsxs("div",{style:{padding:"16px"},children:[i," (static)"]})}),e.jsx(n,{cardType:a,onClick:t,children:e.jsxs("div",{style:{padding:"16px"},children:[i," (clickable)"]})})]},a))})},f={tags:["!autodocs"],args:w,render:t=>e.jsx(n,{...t,onClick:t.onClick,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Clickable Card"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"This card is clickable. Click anywhere on the card to trigger an action."}),e.jsx("p",{style:{margin:"0",color:"#999",fontSize:"14px"},children:"Check the console or Actions panel to see the click event."})]})}),play:async({canvasElement:t,args:a})=>{const o=Ae(t).getByText("Clickable Card").closest("[data-clickable='true']");d(o).toBeInTheDocument(),await Ee.click(o),d(a.onClick).toHaveBeenCalled()}},b={tags:["!autodocs"],args:{...w,children:void 0},beforeEach:fe(`[Card] ${Ce}`),play:async({canvasElement:t})=>{d(t.querySelector("[data-clickable='true']")).not.toBeInTheDocument()}},C={args:Te,render:t=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(n,{...t,cardType:"default",children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Disabled Default Card"}),e.jsx("p",{style:{margin:"0",color:"#666",lineHeight:"1.5"},children:"This card is disabled and cannot be clicked."})]})}),e.jsx(n,{...t,cardType:"outlined",children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Disabled Outlined Card"}),e.jsx("p",{style:{margin:"0",color:"#666",lineHeight:"1.5"},children:"This outlined card is also disabled."})]})})]}),play:async({canvasElement:t})=>{const a=t.querySelectorAll("[data-disabled='true']");d(a.length).toBeGreaterThan(0),a.forEach(i=>{d(i).toHaveAttribute("data-disabled","true"),d(i).toHaveAttribute("aria-disabled","true"),d(i).toHaveAttribute("tabindex","-1")})}},v={args:c,render:t=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 12px 0",fontSize:"18px",fontWeight:"600"},children:"Primary Button"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"Card with primary button variant"}),e.jsx(h,{hierarchy:"primary",label:"Primary Action",onClick:a=>{a.preventDefault(),a.stopPropagation()}})]})}),e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 12px 0",fontSize:"18px",fontWeight:"600"},children:"Secondary Button"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"Card with secondary button variant"}),e.jsx(h,{hierarchy:"secondary",label:"Secondary Action",onClick:()=>console.log("Secondary clicked")})]})}),e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 12px 0",fontSize:"18px",fontWeight:"600"},children:"Multiple Buttons"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"Card with multiple button actions"}),e.jsxs("div",{style:{display:"flex",gap:"8px"},children:[e.jsx(h,{hierarchy:"primary",label:"Save",onClick:a=>{a.stopPropagation()}}),e.jsx(h,{appearance:"neutral",hierarchy:"transparent",label:"Cancel",onClick:a=>{a.stopPropagation()}})]})]})})]})},k={args:w,render:t=>e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Clickable Card with Button"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"This card is clickable. Click anywhere on the card to trigger the card click event. The button inside will stop propagation, so clicking it won't trigger the card click."}),e.jsx(h,{hierarchy:"primary",label:"Action Button",onClick:a=>{a.stopPropagation()}})]})})};var _,H,z;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...defaultStoryArgs,
    onClick: undefined,
    children: defaultContent
  }
}`,...(z=(H=u.parameters)==null?void 0:H.docs)==null?void 0:z.source}}};var R,I,O;x.parameters={...x.parameters,docs:{...(R=x.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: defaultStoryArgs,
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  }}>
      {widthExamples.map(example => <Card key={example.width} {...args} width={example.width}>
          <div style={{
        padding: "16px"
      }}>
            <h3 style={{
          margin: "0 0 8px 0",
          fontSize: "16px",
          fontWeight: "600"
        }}>{example.label}</h3>
            <p style={{
          margin: "0",
          color: "#666",
          fontSize: "14px"
        }}>{example.width}</p>
          </div>
        </Card>)}
    </div>
}`,...(O=(I=x.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var P,N,M;y.parameters={...y.parameters,docs:{...(P=y.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: defaultStoryArgs,
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  }}>
      {cardTypeExamples.map(example => <Card key={example.cardType} {...args} cardType={example.cardType}>
          <div style={{
        padding: "16px"
      }}>
            <h3 style={{
          margin: "0 0 8px 0",
          fontSize: "18px",
          fontWeight: "600"
        }}>{example.title}</h3>
            <p style={{
          margin: "0",
          color: "#666",
          lineHeight: "1.5"
        }}>{example.description}</p>
          </div>
        </Card>)}
    </div>
}`,...(M=(N=y.parameters)==null?void 0:N.docs)==null?void 0:M.source}}};var q,K,L;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: ({
    onClick
  }) => <div style={{
    background: "var(--background-neutral-regular-default)",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  }}>
      {cardTypeExamples.map(({
      cardType,
      title
    }) => <Fragment key={cardType}>
          <Card cardType={cardType}>
            <div style={{
          padding: "16px"
        }}>{title} (static)</div>
          </Card>
          <Card cardType={cardType} onClick={onClick}>
            <div style={{
          padding: "16px"
        }}>{title} (clickable)</div>
          </Card>
        </Fragment>)}
    </div>
}`,...(L=(K=m.parameters)==null?void 0:K.docs)==null?void 0:L.source}}};var U,G,V;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: clickableStoryArgs,
  render: args => <Card {...args} onClick={args.onClick}>
      <div style={{
      padding: "16px"
    }}>
        <h2 style={{
        margin: "0 0 12px 0",
        fontSize: "20px",
        fontWeight: "600"
      }}>Clickable Card</h2>
        <p style={{
        margin: "0 0 16px 0",
        color: "#666",
        lineHeight: "1.5"
      }}>
          This card is clickable. Click anywhere on the card to trigger an action.
        </p>
        <p style={{
        margin: "0",
        color: "#999",
        fontSize: "14px"
      }}>
          Check the console or Actions panel to see the click event.
        </p>
      </div>
    </Card>,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const cardText = canvas.getByText("Clickable Card");
    const card = cardText.closest("[data-clickable='true']") as HTMLElement;
    expect(card).toBeInTheDocument();
    await userEvent.click(card);
    expect(args.onClick).toHaveBeenCalled();
  }
}`,...(V=(G=f.parameters)==null?void 0:G.docs)==null?void 0:V.source}}};var F,Y,$;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...clickableStoryArgs,
    children: undefined
  },
  beforeEach: acceptLogError(\`[Card] \${CARD_MISSING_ACCESSIBLE_NAME_ERROR}\`),
  play: async ({
    canvasElement
  }) => {
    expect(canvasElement.querySelector("[data-clickable='true']")).not.toBeInTheDocument();
  }
}`,...($=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:$.source}}};var J,Q,X;C.parameters={...C.parameters,docs:{...(J=C.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: disabledStoryArgs,
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  }}>
      <Card {...args} cardType="default">
        <div style={{
        padding: "16px"
      }}>
          <h2 style={{
          margin: "0 0 12px 0",
          fontSize: "20px",
          fontWeight: "600"
        }}>Disabled Default Card</h2>
          <p style={{
          margin: "0",
          color: "#666",
          lineHeight: "1.5"
        }}>This card is disabled and cannot be clicked.</p>
        </div>
      </Card>
      <Card {...args} cardType="outlined">
        <div style={{
        padding: "16px"
      }}>
          <h2 style={{
          margin: "0 0 12px 0",
          fontSize: "20px",
          fontWeight: "600"
        }}>Disabled Outlined Card</h2>
          <p style={{
          margin: "0",
          color: "#666",
          lineHeight: "1.5"
        }}>This outlined card is also disabled.</p>
        </div>
      </Card>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const cards = canvasElement.querySelectorAll("[data-disabled='true']");
    expect(cards.length).toBeGreaterThan(0);
    cards.forEach(card => {
      expect(card).toHaveAttribute("data-disabled", "true");
      expect(card).toHaveAttribute("aria-disabled", "true");
      expect(card).toHaveAttribute("tabindex", "-1");
    });
  }
}`,...(X=(Q=C.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ae;v.parameters={...v.parameters,docs:{...(Z=v.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: defaultStoryArgs,
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  }}>
      <Card {...args}>
        <div style={{
        padding: "16px"
      }}>
          <h3 style={{
          margin: "0 0 12px 0",
          fontSize: "18px",
          fontWeight: "600"
        }}>Primary Button</h3>
          <p style={{
          margin: "0 0 16px 0",
          color: "#666",
          lineHeight: "1.5"
        }}>Card with primary button variant</p>
          <Button hierarchy="primary" label="Primary Action" onClick={e => {
          e.preventDefault();
          e.stopPropagation();
        }} />
        </div>
      </Card>
      <Card {...args}>
        <div style={{
        padding: "16px"
      }}>
          <h3 style={{
          margin: "0 0 12px 0",
          fontSize: "18px",
          fontWeight: "600"
        }}>Secondary Button</h3>
          <p style={{
          margin: "0 0 16px 0",
          color: "#666",
          lineHeight: "1.5"
        }}>Card with secondary button variant</p>
          <Button hierarchy="secondary" label="Secondary Action" onClick={() => console.log("Secondary clicked")} />
        </div>
      </Card>
      <Card {...args}>
        <div style={{
        padding: "16px"
      }}>
          <h3 style={{
          margin: "0 0 12px 0",
          fontSize: "18px",
          fontWeight: "600"
        }}>Multiple Buttons</h3>
          <p style={{
          margin: "0 0 16px 0",
          color: "#666",
          lineHeight: "1.5"
        }}>Card with multiple button actions</p>
          <div style={{
          display: "flex",
          gap: "8px"
        }}>
            <Button hierarchy="primary" label="Save" onClick={e => {
            e.stopPropagation();
          }} />
            <Button appearance="neutral" hierarchy="transparent" label="Cancel" onClick={e => {
            e.stopPropagation();
          }} />
          </div>
        </div>
      </Card>
    </div>
}`,...(ae=(ee=v.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,ne,re;k.parameters={...k.parameters,docs:{...(te=k.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: clickableStoryArgs,
  render: args => <Card {...args}>
      <div style={{
      padding: "16px"
    }}>
        <h2 style={{
        margin: "0 0 12px 0",
        fontSize: "20px",
        fontWeight: "600"
      }}>Clickable Card with Button</h2>
        <p style={{
        margin: "0 0 16px 0",
        color: "#666",
        lineHeight: "1.5"
      }}>
          This card is clickable. Click anywhere on the card to trigger the card click event. The button inside will
          stop propagation, so clicking it won't trigger the card click.
        </p>
        <Button hierarchy="primary" label="Action Button" onClick={e => {
        e.stopPropagation();
      }} />
      </div>
    </Card>
}`,...(re=(ne=k.parameters)==null?void 0:ne.docs)==null?void 0:re.source}}};const Ie=["Default","Widths","CardTypes","OnNeutralBackground","Clickable","ClickableWithoutAccessibleName","Disabled","WithButtons","ClickableWithContent"];export{y as CardTypes,f as Clickable,k as ClickableWithContent,b as ClickableWithoutAccessibleName,u as Default,C as Disabled,m as OnNeutralBackground,x as Widths,v as WithButtons,Ie as __namedExportsOrder,Re as default};
