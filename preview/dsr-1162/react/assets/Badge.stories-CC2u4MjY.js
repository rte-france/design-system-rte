import{B as t,j as e,r as se,R as ie,T as oe}from"./iframe-CuZqedhN.js";import"./preload-helper-Dp1pzeXC.js";const{within:v,userEvent:r,waitFor:j,expect:i}=__STORYBOOK_MODULE_TEST__,ce=Object.keys(ie),de=Object.keys(oe),pe={title:"Composants/Badge/Badge",component:t,tags:["autodocs"],argTypes:{badgeType:{control:"select",options:["brand","neutral","indicator"],description:"Type of badge",defaultValue:"brand"},size:{control:"select",options:["xs","s","m","l"],description:"Size of the badge",defaultValue:"M"},content:{control:"select",options:["number","icon","empty"],description:"Content type of the badge",defaultValue:"number"},count:{control:"number",description:"Count to display when content is 'text'",defaultValue:1},icon:{control:"select",options:[...ce,...de].sort((n,a)=>n.localeCompare(a)),description:"Icon to display when content is 'icon'"}}},c=e.jsx("span",{style:{display:"inline-block",width:48,height:48,background:"orange",borderRadius:12,boxShadow:"0 2px 8px rgba(0,0,0,0.08)",alignItems:"center",justifyContent:"center",color:"#000",fontWeight:"bold",fontSize:16}}),d={args:{badgeType:"brand",size:"m",content:"number",count:1,children:c}},g={args:{badgeType:"brand",size:"m",content:"number",count:1}},l={args:{badgeType:"brand",size:"m",content:"icon",icon:"notification",children:c}},p={args:{icon:"notification",count:1,children:c},render:n=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",fontFamily:"Nunito Sans, sans-serif"},children:[e.jsx("h4",{children:"content: Text"}),e.jsxs("div",{style:{display:"flex",gap:"16px"},children:[e.jsx(t,{...n,size:"xs"}),e.jsx(t,{...n,size:"s","data-testid":"badge-text-s"}),e.jsx(t,{...n,size:"m","data-testid":"badge-text-m"}),e.jsx(t,{...n,size:"l"})]}),e.jsx("h4",{children:"content: Icon"}),e.jsxs("div",{style:{display:"flex",gap:"16px"},children:[e.jsx(t,{...n,size:"xs",content:"icon"}),e.jsx(t,{...n,size:"s",content:"icon","data-testid":"badge-icon-s"}),e.jsx(t,{...n,size:"m",content:"icon","data-testid":"badge-icon-m"}),e.jsx(t,{...n,size:"l",content:"icon"})]}),e.jsx("h4",{children:"content: Empty"}),e.jsxs("div",{style:{display:"flex",gap:"16px"},children:[e.jsx(t,{...n,size:"xs",content:"empty"}),e.jsx(t,{...n,size:"s",content:"empty","data-testid":"badge-empty-s"}),e.jsx(t,{...n,size:"m",content:"empty"}),e.jsx(t,{...n,size:"l",content:"empty"})]})]}),play:async({canvasElement:n})=>{const a=v(n),s=a.getByTestId("badge-text-s").querySelector("[data-testid='badge']");i(s).not.toBeVisible();const o=a.getByTestId("badge-icon-s").querySelector("[data-testid='badge']");i(o).not.toBeVisible();const ne=a.getByTestId("badge-empty-s").querySelector("[data-testid='badge']");i(ne).toBeVisible();const te=a.getByTestId("badge-text-m").querySelector("[data-testid='badge']");i(te).toBeVisible();const ae=a.getByTestId("badge-icon-m").querySelector("[data-testid='badge']");i(ae).toBeVisible()}},m={args:{content:"empty",count:1,children:c},argTypes:{size:{control:"select",options:["xs","s","m","l"]}},render:n=>e.jsxs("div",{style:{display:"flex",gap:"16px",alignItems:"center"},children:[e.jsx(t,{...n,size:"xs"}),e.jsx(t,{...n,size:"s"}),e.jsx(t,{...n,size:"m"}),e.jsx(t,{...n,size:"l"})]})},b={args:{badgeType:"indicator",content:"number",size:"m",children:c},render:n=>e.jsxs("div",{style:{display:"flex",gap:"16px",alignItems:"center"},children:[e.jsx(t,{...n,count:5}),e.jsx(t,{...n,count:99}),e.jsx(t,{...n,count:100})]})},u={args:{badgeType:"brand",content:"number",size:"m",count:5,withPlusSign:!0}},y={args:{badgeType:"brand",content:"icon",size:"m",icon:"notification",children:c},render:n=>e.jsxs("div",{style:{display:"flex",gap:"16px",alignItems:"center"},children:[e.jsx(t,{...n,icon:"notification"}),e.jsx(t,{...n,icon:"home"}),e.jsx(t,{...n,icon:"user"}),e.jsx(t,{...n,icon:"search"}),e.jsx(t,{...n,icon:"heart"}),e.jsx(t,{...n,icon:"star"})]})},re=n=>{const[a,s]=se.useState(1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("div",{children:e.jsx(t,{...n,count:a})}),e.jsx("hr",{}),e.jsx("label",{children:"Badge Count"}),e.jsx("input",{id:"badge-count-input",type:"number",value:a,onChange:o=>s(Number(o.target.value)),"data-testid":"badge-count-input"})]})},x={args:{badgeType:"brand",content:"number",size:"m",count:1,children:c},render:re,play:async({canvasElement:n})=>{const a=v(n),s=a.getByTestId("badge-count-input"),o=a.getByTestId("badge");i(o).toBeVisible(),await r.clear(s),await r.type(s,"0"),await j(()=>i(o).not.toBeVisible()),await r.clear(s),await r.type(s,"1"),await j(()=>i(o).toBeVisible())}},h={args:d.args,play:async({canvasElement:n})=>{const s=v(n).getByTestId("badge");await r.tab(),i(s).not.toHaveFocus()}},B={args:d.args,render:n=>e.jsxs("div",{style:{display:"flex",gap:"24px",alignItems:"center",fontFamily:"Nunito Sans, sans-serif"},children:[e.jsxs("div",{children:[e.jsx("h4",{children:"Brand"}),e.jsx(t,{...n,badgeType:"brand"})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"Neutral"}),e.jsx(t,{...n,badgeType:"neutral"})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"Indicator"}),e.jsx(t,{...n,badgeType:"indicator"})]})]})};var T,I,z;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    size: "m",
    content: "number",
    count: 1,
    children: mockChildren
  }
}`,...(z=(I=d.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var f,S,w;g.parameters={...g.parameters,docs:{...(f=g.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    size: "m",
    content: "number",
    count: 1
  }
}`,...(w=(S=g.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var C,V,E;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    size: "m",
    content: "icon",
    icon: "notification",
    children: mockChildren
  }
}`,...(E=(V=l.parameters)==null?void 0:V.docs)==null?void 0:E.source}}};var k,D,q;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    icon: "notification",
    count: 1,
    children: mockChildren
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "Nunito Sans, sans-serif"
  }}>
      <h4>content: Text</h4>
      <div style={{
      display: "flex",
      gap: "16px"
    }}>
        <Badge {...args} size="xs" />
        <Badge {...args} size="s" data-testid="badge-text-s" />
        <Badge {...args} size="m" data-testid="badge-text-m" />
        <Badge {...args} size="l" />
      </div>
      <h4>content: Icon</h4>
      <div style={{
      display: "flex",
      gap: "16px"
    }}>
        <Badge {...args} size="xs" content="icon" />
        <Badge {...args} size="s" content="icon" data-testid="badge-icon-s" />
        <Badge {...args} size="m" content="icon" data-testid="badge-icon-m" />
        <Badge {...args} size="l" content="icon" />
      </div>
      <h4>content: Empty</h4>
      <div style={{
      display: "flex",
      gap: "16px"
    }}>
        <Badge {...args} size="xs" content="empty" />
        <Badge {...args} size="s" content="empty" data-testid="badge-empty-s" />
        <Badge {...args} size="m" content="empty" />
        <Badge {...args} size="l" content="empty" />
      </div>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const badgeTextS = canvas.getByTestId("badge-text-s").querySelector("[data-testid='badge']");
    expect(badgeTextS).not.toBeVisible();
    const badgeIconS = canvas.getByTestId("badge-icon-s").querySelector("[data-testid='badge']");
    expect(badgeIconS).not.toBeVisible();
    const badgeEmptyS = canvas.getByTestId("badge-empty-s").querySelector("[data-testid='badge']");
    expect(badgeEmptyS).toBeVisible();
    const badgeTextM = canvas.getByTestId("badge-text-m").querySelector("[data-testid='badge']");
    expect(badgeTextM).toBeVisible();
    const badgeIconM = canvas.getByTestId("badge-icon-m").querySelector("[data-testid='badge']");
    expect(badgeIconM).toBeVisible();
  }
}`,...(q=(D=p.parameters)==null?void 0:D.docs)==null?void 0:q.source}}};var F,M,_;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    content: "empty",
    count: 1,
    children: mockChildren
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "s", "m", "l"]
    }
  },
  render: args => <div style={{
    display: "flex",
    gap: "16px",
    alignItems: "center"
  }}>
      <Badge {...args} size="xs" />
      <Badge {...args} size="s" />
      <Badge {...args} size="m" />
      <Badge {...args} size="l" />
    </div>
}`,...(_=(M=m.parameters)==null?void 0:M.docs)==null?void 0:_.source}}};var N,O,R;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    badgeType: "indicator",
    content: "number",
    size: "m",
    children: mockChildren
  },
  render: args => <div style={{
    display: "flex",
    gap: "16px",
    alignItems: "center"
  }}>
      <Badge {...args} count={5} />
      <Badge {...args} count={99} />
      <Badge {...args} count={100} />
    </div>
}`,...(R=(O=b.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};var P,K,L;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    content: "number",
    size: "m",
    count: 5,
    withPlusSign: true
  }
}`,...(L=(K=u.parameters)==null?void 0:K.docs)==null?void 0:L.source}}};var W,H,U;y.parameters={...y.parameters,docs:{...(W=y.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    content: "icon",
    size: "m",
    icon: "notification",
    children: mockChildren
  },
  render: args => <div style={{
    display: "flex",
    gap: "16px",
    alignItems: "center"
  }}>
      <Badge {...args} icon="notification" />
      <Badge {...args} icon="home" />
      <Badge {...args} icon="user" />
      <Badge {...args} icon="search" />
      <Badge {...args} icon="heart" />
      <Badge {...args} icon="star" />
    </div>
}`,...(U=(H=y.parameters)==null?void 0:H.docs)==null?void 0:U.source}}};var Y,A,G;x.parameters={...x.parameters,docs:{...(Y=x.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    badgeType: "brand",
    content: "number",
    size: "m",
    count: 1,
    children: mockChildren
  },
  render: BadgeVisibilityDemo,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const badgeCountInput = canvas.getByTestId("badge-count-input");
    const badge = canvas.getByTestId("badge");
    expect(badge).toBeVisible();
    await userEvent.clear(badgeCountInput);
    await userEvent.type(badgeCountInput, "0");
    await waitFor(() => expect(badge).not.toBeVisible());
    await userEvent.clear(badgeCountInput);
    await userEvent.type(badgeCountInput, "1");
    await waitFor(() => expect(badge).toBeVisible());
  }
}`,...(G=(A=x.parameters)==null?void 0:A.docs)==null?void 0:G.source}}};var J,Q,X;h.parameters={...h.parameters,docs:{...(J=h.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: Default.args,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByTestId("badge");
    await userEvent.tab();
    expect(badge).not.toHaveFocus();
  }
}`,...(X=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,$,ee;B.parameters={...B.parameters,docs:{...(Z=B.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: Default.args,
  render: args => <div style={{
    display: "flex",
    gap: "24px",
    alignItems: "center",
    fontFamily: "Nunito Sans, sans-serif"
  }}>
      <div>
        <h4>Brand</h4>
        <Badge {...args} badgeType="brand" />
      </div>
      <div>
        <h4>Neutral</h4>
        <Badge {...args} badgeType="neutral" />
      </div>
      <div>
        <h4>Indicator</h4>
        <Badge {...args} badgeType="indicator" />
      </div>
    </div>
}`,...(ee=($=B.parameters)==null?void 0:$.docs)==null?void 0:ee.source}}};const me=["Default","StandaloneBadge","IconBadge","BadgeDisplay","Sizes","CountLimit","WithPlusSign","Icons","BadgeVisibility","KeyboardInteraction","BadgeType"];export{p as BadgeDisplay,B as BadgeType,x as BadgeVisibility,b as CountLimit,d as Default,l as IconBadge,y as Icons,h as KeyboardInteraction,m as Sizes,g as StandaloneBadge,u as WithPlusSign,me as __namedExportsOrder,pe as default};
