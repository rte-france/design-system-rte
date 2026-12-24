import{r as p,b as ke,S as W,E as _,j as e}from"./iframe-DyJFz-GI.js";import{a as Se,e as Te}from"./testing.utils-DWJWtQDP.js";import{B as h}from"./Button-C7oZ4U1Z.js";import{l as je,a as Ae}from"./log-handlers-CnSfaRmQ.js";import"./preload-helper-Dp1pzeXC.js";const Ee="Clickable cards must have an accessible name via aria-label, aria-labelledby, or text content.",De="The disabled prop has no effect on a non-clickable card.",ce="480px",we="Clickable cards must have an accessible name via aria-label, aria-labelledby, or text content.",Be="The disabled prop has no effect on a non-clickable card.",We={width:{control:"text",description:"Width of the card (e.g. '480px', '50%'). Defaults to 480px."},cardType:{control:"select",options:["default","outlined"],description:"Type of card styling"},clickable:{control:"boolean",description:"Whether the card is clickable"},disabled:{control:"boolean",description:"Whether the card is disabled"}},_e=[{label:"Extra Small",width:"240px"},{label:"Small",width:"360px"},{label:"Medium",width:"480px"},{label:"Large",width:"600px"},{label:"Extra Large",width:"720px"}],oe=[{cardType:"default",title:"Default Card",description:"This card uses the default styling with elevation shadow."},{cardType:"outlined",title:"Outlined Card",description:"This card uses outlined styling with a border instead of shadow."}],o={width:ce,cardType:"default",clickable:!1,disabled:!1},E={...o,clickable:!0},He={...o,clickable:!0,disabled:!0},Ie={"rte-card":"_rte-card_2of6a_1"},n=p.forwardRef(({width:t=ce,height:a="auto",cardType:s="default",clickable:D=!1,disabled:d=!1,children:he,onClick:c,role:ge,"aria-label":T,"aria-labelledby":j,...ue},g)=>{const w=p.useRef(null),[xe,ye]=p.useState(!0),r=!!c||D,A=d&&r;p.useLayoutEffect(()=>{var i,B;d&&!r&&je("Card",Be),r&&!T&&!j&&!((B=(i=w.current)==null?void 0:i.textContent)!=null&&B.trim())&&(Ae("Card",we),ye(!1))},[T,j,d,r]);const me=i=>{!A&&(i.key===W||i.key===_)&&(i.preventDefault(),c==null||c())},fe=()=>{A||c==null||c()},{onKeyDown:be,onKeyUp:Ce,onBlur:ve}=ke({onKeyUp:me},{interactiveKeyCodes:[W,_]});return xe?e.jsx("div",{ref:i=>{w.current=i,typeof g=="function"?g(i):g&&(g.current=i)},className:Ie["rte-card"],style:{width:t,height:a},"data-card-type":s,"data-clickable":r,"data-disabled":A,"aria-disabled":r?d:void 0,tabIndex:r&&!d?0:-1,role:ge??(r?"button":void 0),"aria-label":T,"aria-labelledby":j,onClick:fe,onKeyDown:r?be:void 0,onKeyUp:r?Ce:void 0,onBlur:ve,...ue,children:he}):null});n.__docgenInfo={description:"",methods:[],displayName:"Card",props:{clickable:{required:!1,tsType:{name:"boolean"},description:"@deprecated Using the `onClick` prop already provides clickable behavior.",defaultValue:{value:"false",computed:!1}},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},width:{defaultValue:{value:'"480px"',computed:!1},required:!1},height:{defaultValue:{value:'"auto"',computed:!1},required:!1},cardType:{defaultValue:{value:'"default"',computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["CardPropsCore","Omit"]};const{fn:Re,userEvent:ze,within:pe,expect:l}=__STORYBOOK_MODULE_TEST__,qe={title:"Composants/Card",component:n,tags:["autodocs"],argTypes:{...We,onClick:{action:"clicked"}},args:{onClick:Re().mockImplementation(()=>console.log("Card clicked"))}},Ne=e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Card Title"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"This is a sample card with some content. You can add any content you want here, including text, images, buttons, or other components."})]}),u={args:{...o,onClick:void 0,children:Ne}},x={args:o,render:t=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:_e.map(a=>e.jsx(n,{...t,width:a.width,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 8px 0",fontSize:"16px",fontWeight:"600"},children:a.label}),e.jsx("p",{style:{margin:"0",color:"#666",fontSize:"14px"},children:a.width})]})},a.width))})},y={args:o,render:t=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:oe.map(a=>e.jsx(n,{...t,cardType:a.cardType,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 8px 0",fontSize:"18px",fontWeight:"600"},children:a.title}),e.jsx("p",{style:{margin:"0",color:"#666",lineHeight:"1.5"},children:a.description})]})},a.cardType))})},m={render:({onClick:t})=>e.jsx("div",{style:{background:"var(--background-neutral-regular-default)",padding:"16px",display:"flex",flexDirection:"column",gap:"16px"},children:oe.map(({cardType:a,title:s})=>e.jsxs(p.Fragment,{children:[e.jsx(n,{cardType:a,children:e.jsxs("div",{style:{padding:"16px"},children:[s," (static)"]})}),e.jsx(n,{cardType:a,onClick:t,children:e.jsxs("div",{style:{padding:"16px"},children:[s," (clickable)"]})})]},a))})},f={tags:["!autodocs"],args:E,render:t=>e.jsx(n,{...t,onClick:t.onClick,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Clickable Card"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"This card is clickable. Click anywhere on the card to trigger an action."}),e.jsx("p",{style:{margin:"0",color:"#999",fontSize:"14px"},children:"Check the console or Actions panel to see the click event."})]})}),play:async({canvasElement:t,args:a})=>{const d=pe(t).getByText("Clickable Card").closest("[data-clickable='true']");l(d).toBeInTheDocument(),await ze.click(d),l(a.onClick).toHaveBeenCalled()}},b={tags:["!autodocs"],args:{...E,children:void 0},beforeEach:Se(`[Card] ${Ee}`),play:async({canvasElement:t})=>{l(t.querySelector("[data-clickable='true']")).not.toBeInTheDocument()}},C={args:He,render:t=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(n,{...t,cardType:"default",children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Disabled Default Card"}),e.jsx("p",{style:{margin:"0",color:"#666",lineHeight:"1.5"},children:"This card is disabled and cannot be clicked."})]})}),e.jsx(n,{...t,cardType:"outlined",children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Disabled Outlined Card"}),e.jsx("p",{style:{margin:"0",color:"#666",lineHeight:"1.5"},children:"This outlined card is also disabled."})]})})]}),play:async({canvasElement:t})=>{const a=t.querySelectorAll("[data-disabled='true']");l(a.length).toBeGreaterThan(0),a.forEach(s=>{l(s).toHaveAttribute("data-disabled","true"),l(s).toHaveAttribute("aria-disabled","true"),l(s).toHaveAttribute("tabindex","-1")})}},v={tags:["!autodocs"],args:{...o,disabled:!0,onClick:void 0},beforeEach:Te(`[Card] ${De}`),play:async({canvasElement:t})=>{const a=pe(t).getByText("Disabled non-clickable Card").closest("[data-clickable='false']");l(a).toBeInTheDocument(),l(a).toHaveAttribute("data-clickable","false"),l(a).toHaveAttribute("data-disabled","false")},render:t=>e.jsx(n,{...t,children:e.jsx("div",{children:"Disabled non-clickable Card"})})},k={args:o,render:t=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 12px 0",fontSize:"18px",fontWeight:"600"},children:"Primary Button"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"Card with primary button variant"}),e.jsx(h,{hierarchy:"primary",label:"Primary Action",onClick:a=>{a.preventDefault(),a.stopPropagation()}})]})}),e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 12px 0",fontSize:"18px",fontWeight:"600"},children:"Secondary Button"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"Card with secondary button variant"}),e.jsx(h,{hierarchy:"secondary",label:"Secondary Action",onClick:()=>console.log("Secondary clicked")})]})}),e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h3",{style:{margin:"0 0 12px 0",fontSize:"18px",fontWeight:"600"},children:"Multiple Buttons"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"Card with multiple button actions"}),e.jsxs("div",{style:{display:"flex",gap:"8px"},children:[e.jsx(h,{hierarchy:"primary",label:"Save",onClick:a=>{a.stopPropagation()}}),e.jsx(h,{appearance:"neutral",hierarchy:"transparent",label:"Cancel",onClick:a=>{a.stopPropagation()}})]})]})})]})},S={args:E,render:t=>e.jsx(n,{...t,children:e.jsxs("div",{style:{padding:"16px"},children:[e.jsx("h2",{style:{margin:"0 0 12px 0",fontSize:"20px",fontWeight:"600"},children:"Clickable Card with Button"}),e.jsx("p",{style:{margin:"0 0 16px 0",color:"#666",lineHeight:"1.5"},children:"This card is clickable. Click anywhere on the card to trigger the card click event. The button inside will stop propagation, so clicking it won't trigger the card click."}),e.jsx(h,{hierarchy:"primary",label:"Action Button",onClick:a=>{a.stopPropagation()}})]})})};var H,I,R;u.parameters={...u.parameters,docs:{...(H=u.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...defaultStoryArgs,
    onClick: undefined,
    children: defaultContent
  }
}`,...(R=(I=u.parameters)==null?void 0:I.docs)==null?void 0:R.source}}};var z,N,L;x.parameters={...x.parameters,docs:{...(z=x.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(L=(N=x.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var O,P,K;y.parameters={...y.parameters,docs:{...(O=y.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(K=(P=y.parameters)==null?void 0:P.docs)==null?void 0:K.source}}};var M,q,U;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(U=(q=m.parameters)==null?void 0:q.docs)==null?void 0:U.source}}};var G,$,V;f.parameters={...f.parameters,docs:{...(G=f.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(V=($=f.parameters)==null?void 0:$.docs)==null?void 0:V.source}}};var F,Y,J;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(J=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:J.source}}};var Q,X,Z;C.parameters={...C.parameters,docs:{...(Q=C.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(Z=(X=C.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,ae,te;v.parameters={...v.parameters,docs:{...(ee=v.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...defaultStoryArgs,
    disabled: true,
    onClick: undefined
  },
  beforeEach: expectLogWarn(\`[Card] \${CARD_DISABLED_WITHOUT_CLICKABLE_WARNING}\`),
  play: async ({
    canvasElement
  }) => {
    const card = within(canvasElement).getByText("Disabled non-clickable Card").closest("[data-clickable='false']");
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute("data-clickable", "false");
    expect(card).toHaveAttribute("data-disabled", "false");
  },
  render: args => <Card {...args}>
      <div>Disabled non-clickable Card</div>
    </Card>
}`,...(te=(ae=v.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var ne,re,ie;k.parameters={...k.parameters,docs:{...(ne=k.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(ie=(re=k.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var le,se,de;S.parameters={...S.parameters,docs:{...(le=S.parameters)==null?void 0:le.docs,source:{originalSource:`{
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
}`,...(de=(se=S.parameters)==null?void 0:se.docs)==null?void 0:de.source}}};const Ue=["Default","Widths","CardTypes","OnNeutralBackground","Clickable","ClickableWithoutAccessibleName","Disabled","DisabledWithoutClickable","WithButtons","ClickableWithContent"];export{y as CardTypes,f as Clickable,S as ClickableWithContent,b as ClickableWithoutAccessibleName,u as Default,C as Disabled,v as DisabledWithoutClickable,m as OnNeutralBackground,x as Widths,k as WithButtons,Ue as __namedExportsOrder,qe as default};
