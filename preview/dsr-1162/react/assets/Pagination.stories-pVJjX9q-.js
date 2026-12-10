import{r as w,j as i,I as m}from"./iframe-DMhjPgHI.js";import{c as Ee,T as Ie}from"./keyboard-test.constants-Dt5VS2yg.js";import"./preload-helper-Dp1pzeXC.js";import"./keyboard.constants-BbEVZD1I.js";const Ae="Pagination",De="Première page",Ge="Page précédente",Ce="Page suivante",He="Dernière page",Ne=7;function we(n){return`Page ${n}`}function y(n,r){return Array.from({length:r-n+1},(o,e)=>({type:"page",page:n+e}))}function Oe(n,r,o=Ne){if(!r)return[];if(r<=o)return y(1,r);const e=o-2,G=e-1,C=r-(e-2);if(n<=G)return[...y(1,e),{type:"ellipsis"},{type:"page",page:r}];if(n>=C)return[{type:"page",page:1},{type:"ellipsis"},...y(r-e+1,r)];const v=Math.floor((o-5)/2);return[{type:"page",page:1},{type:"ellipsis"},...y(n-v,n+v),{type:"ellipsis"},{type:"page",page:r}]}const l={"rte-pagination":"_rte-pagination_a7pbt_1","rte-pagination-nav-control":"_rte-pagination-nav-control_a7pbt_7","rte-pagination-pages":"_rte-pagination-pages_a7pbt_30","rte-pagination-page":"_rte-pagination-page_a7pbt_30","rte-pagination-ellipsis":"_rte-pagination-ellipsis_a7pbt_38"},O=({appearance:n="neutral",activePage:r,totalPages:o,onPageChange:e,hasGoToFirst:G=!0,hasGoToPrev:C=!0,hasGoToNext:v=!0,hasGoToLast:Pe=!0,["aria-label"]:Te=Ae})=>{const[g,S]=w.useState(r),b=16,me=o>1,ye=Oe(g,o),H=()=>g>=o,N=()=>g<=1,P=N()?"true":void 0,T=H()?"true":void 0,xe=s=>{s!==g&&u(s)},he=()=>{N()||u(1)},fe=()=>{N()||u(g-1)},Be=()=>{H()||u(g+1)},Le=()=>{H()||u(o)},u=s=>{s<1||s>o||s===g||(S(s),e==null||e(s))};return w.useEffect(()=>{S(r)},[r]),me?i.jsxs("nav",{className:l["rte-pagination"],"data-testid":"pagination","data-appearance":n,"aria-label":Te,children:[G&&i.jsx("button",{type:"button",className:l["rte-pagination-nav-control"],"data-testid":"pagination-go-to-first","aria-disabled":P,"data-disabled":P,"aria-label":De,onClick:he,children:i.jsx(m,{name:"first-page",appearance:"filled",size:b})}),C&&i.jsx("button",{type:"button",className:l["rte-pagination-nav-control"],"data-testid":"pagination-go-to-prev","aria-disabled":P,"data-disabled":P,"aria-label":Ge,onClick:fe,children:i.jsx(m,{name:"arrow-chevron-left",appearance:"filled",size:b})}),i.jsx("div",{className:l["rte-pagination-pages"],children:ye.map((s,_e)=>s.type==="ellipsis"?i.jsx("span",{className:l["rte-pagination-ellipsis"],"aria-hidden":"true",children:"..."},`ellipsis-${_e}`):i.jsx("button",{type:"button",className:l["rte-pagination-page"],"aria-current":s.page===g?"page":void 0,"data-active":s.page===g?"true":void 0,"aria-label":we(s.page),"data-testid":`pagination-page-${s.page}`,onClick:()=>xe(s.page),children:s.page},`page-${s.page}`))}),v&&i.jsx("button",{type:"button",className:l["rte-pagination-nav-control"],"data-testid":"pagination-go-to-next","aria-disabled":T,"data-disabled":T,"aria-label":Ce,onClick:Be,children:i.jsx(m,{name:"arrow-chevron-right",appearance:"filled",size:b})}),Pe&&i.jsx("button",{type:"button",className:l["rte-pagination-nav-control"],"data-testid":"pagination-go-to-last","aria-disabled":T,"data-disabled":T,"aria-label":He,onClick:Le,children:i.jsx(m,{name:"last-page",appearance:"filled",size:b})})]}):null};O.__docgenInfo={description:"",methods:[],displayName:"Pagination",props:{onPageChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:""},appearance:{defaultValue:{value:'"neutral"',computed:!1},required:!1},hasGoToFirst:{defaultValue:{value:"true",computed:!1},required:!1},hasGoToPrev:{defaultValue:{value:"true",computed:!1},required:!1},hasGoToNext:{defaultValue:{value:"true",computed:!1},required:!1},hasGoToLast:{defaultValue:{value:"true",computed:!1},required:!1},"aria-label":{defaultValue:{value:'"Pagination"',computed:!1},required:!1}},composes:["CorePaginationProps"]};const{expect:a,fn:Se,userEvent:c,within:d}=__STORYBOOK_MODULE_TEST__,qe={title:"Composants/Pagination/Pagination",component:O,tags:["autodocs"],argTypes:{activePage:{control:"number",description:"Current active page (1-based)"},totalPages:{control:"number",description:"Total number of pages"},appearance:{control:"select",options:["brand","neutral"]},hasGoToFirst:{control:"boolean"},hasGoToPrev:{control:"boolean"},hasGoToNext:{control:"boolean"},hasGoToLast:{control:"boolean"},ariaLabel:{control:"text"}}},p=Se(),t={args:{activePage:1,totalPages:10,appearance:"neutral",hasGoToFirst:!0,hasGoToPrev:!0,hasGoToNext:!0,hasGoToLast:!0},render:n=>{const[r,o]=w.useState(n.activePage);return i.jsx(O,{...n,activePage:r,onPageChange:e=>o(e)})}},x={args:{...t.args,appearance:"brand",activePage:1,totalPages:10},render:t.render},h={args:{...t.args,appearance:"neutral",activePage:5,totalPages:10},render:t.render},f={args:{...t.args,appearance:"brand",activePage:1,totalPages:10},render:t.render},B={args:{...t.args,appearance:"brand",activePage:5,totalPages:10},render:t.render},L={args:{...t.args,appearance:"brand",activePage:10,totalPages:10},render:t.render},_={args:{...t.args,appearance:"brand",activePage:4,totalPages:7},render:t.render},E={args:{...t.args,activePage:3,totalPages:10,hasGoToFirst:!1,hasGoToPrev:!1,hasGoToNext:!1,hasGoToLast:!1},render:t.render},I={args:{...t.args,activePage:1,totalPages:1},render:t.render,play:async({canvasElement:n})=>{const r=d(n);a(r.queryByTestId("pagination")).not.toBeInTheDocument()}},A={tags:["!autodocs"],args:{...t.args,appearance:"brand",activePage:1,totalPages:10,onPageChange:p},play:async({canvasElement:n})=>{const o=d(n).getByTestId("pagination"),e=d(o);a(e.getByTestId("pagination-page-1")).toHaveAttribute("aria-current","page"),a(e.getByLabelText("Première page")).toHaveAttribute("aria-disabled","true"),a(e.getByLabelText("Page précédente")).toHaveAttribute("aria-disabled","true"),a(e.getByLabelText("Page suivante")).not.toHaveAttribute("aria-disabled"),a(e.getByLabelText("Dernière page")).not.toHaveAttribute("aria-disabled"),await c.click(e.getByTestId("pagination-page-3")),a(p).toHaveBeenCalledWith(3),await c.click(e.getByLabelText("Page suivante")),a(p).toHaveBeenCalledWith(4),await c.click(e.getByLabelText("Dernière page")),a(p).toHaveBeenCalledWith(10),a(e.getByLabelText("Dernière page")).toHaveFocus(),a(e.getByLabelText("Dernière page")).toHaveAttribute("aria-disabled","true"),a(e.getByLabelText("Page suivante")).toHaveAttribute("aria-disabled","true"),await e.getByLabelText("Première page").focus(),await c.keyboard(Ee),a(p).toHaveBeenCalledWith(1)}},D={tags:["!autodocs"],args:{...t.args,appearance:"neutral",activePage:5,totalPages:10,onPageChange:p},play:async({canvasElement:n})=>{const o=d(n).getByTestId("pagination"),e=d(o);a(e.getByTestId("pagination-page-5")).toHaveAttribute("aria-current","page"),a(e.getByLabelText("Première page")).toBeInTheDocument(),a(e.getByLabelText("Page précédente")).toBeInTheDocument(),a(e.getByLabelText("Page suivante")).toBeInTheDocument(),a(e.getByLabelText("Dernière page")).toBeInTheDocument(),await e.getByLabelText("Première page").focus(),await c.tab(),a(e.getByLabelText("Page précédente")).toHaveFocus(),await c.tab(),a(e.getByLabelText("Page 1")).toHaveFocus(),await c.tab(),a(e.getByLabelText("Page 4")).toHaveFocus(),await c.tab(),a(e.getByLabelText("Page 5")).toHaveFocus(),await c.tab(),a(e.getByLabelText("Page 6")).toHaveFocus(),await c.keyboard(Ie),a(p).toHaveBeenCalledWith(6)}};var k,F,j;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    activePage: 1,
    totalPages: 10,
    appearance: "neutral",
    hasGoToFirst: true,
    hasGoToPrev: true,
    hasGoToNext: true,
    hasGoToLast: true
  },
  render: args => {
    const [activePage, setActivePage] = useState(args.activePage);
    return <Pagination {...args} activePage={activePage} onPageChange={page => setActivePage(page)} />;
  }
}`,...(j=(F=t.parameters)==null?void 0:F.docs)==null?void 0:j.source}}};var W,q,K;x.parameters={...x.parameters,docs:{...(W=x.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10
  },
  render: Default.render
}`,...(K=(q=x.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};var R,V,z;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "neutral",
    activePage: 5,
    totalPages: 10
  },
  render: Default.render
}`,...(z=(V=h.parameters)==null?void 0:V.docs)==null?void 0:z.source}}};var M,Y,$;f.parameters={...f.parameters,docs:{...(M=f.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10
  },
  render: Default.render
}`,...($=(Y=f.parameters)==null?void 0:Y.docs)==null?void 0:$.source}}};var U,X,Z;B.parameters={...B.parameters,docs:{...(U=B.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 5,
    totalPages: 10
  },
  render: Default.render
}`,...(Z=(X=B.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var J,Q,ee;L.parameters={...L.parameters,docs:{...(J=L.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 10,
    totalPages: 10
  },
  render: Default.render
}`,...(ee=(Q=L.parameters)==null?void 0:Q.docs)==null?void 0:ee.source}}};var ae,te,ne;_.parameters={..._.parameters,docs:{...(ae=_.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 4,
    totalPages: 7
  },
  render: Default.render
}`,...(ne=(te=_.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var re,se,oe;E.parameters={...E.parameters,docs:{...(re=E.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    activePage: 3,
    totalPages: 10,
    hasGoToFirst: false,
    hasGoToPrev: false,
    hasGoToNext: false,
    hasGoToLast: false
  },
  render: Default.render
}`,...(oe=(se=E.parameters)==null?void 0:se.docs)==null?void 0:oe.source}}};var ie,ce,ge;I.parameters={...I.parameters,docs:{...(ie=I.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    activePage: 1,
    totalPages: 1
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    expect(canvas.queryByTestId("pagination")).not.toBeInTheDocument();
  }
}`,...(ge=(ce=I.parameters)==null?void 0:ce.docs)==null?void 0:ge.source}}};var le,pe,ue;A.parameters={...A.parameters,docs:{...(le=A.parameters)==null?void 0:le.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "brand",
    activePage: 1,
    totalPages: 10,
    onPageChange: mockOnPageChange
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const pagination = canvas.getByTestId("pagination");
    const nav = within(pagination);
    expect(nav.getByTestId("pagination-page-1")).toHaveAttribute("aria-current", "page");
    expect(nav.getByLabelText("Première page")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page précédente")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page suivante")).not.toHaveAttribute("aria-disabled");
    expect(nav.getByLabelText("Dernière page")).not.toHaveAttribute("aria-disabled");
    await userEvent.click(nav.getByTestId("pagination-page-3"));
    expect(mockOnPageChange).toHaveBeenCalledWith(3);
    await userEvent.click(nav.getByLabelText("Page suivante"));
    expect(mockOnPageChange).toHaveBeenCalledWith(4);
    await userEvent.click(nav.getByLabelText("Dernière page"));
    expect(mockOnPageChange).toHaveBeenCalledWith(10);
    expect(nav.getByLabelText("Dernière page")).toHaveFocus();
    expect(nav.getByLabelText("Dernière page")).toHaveAttribute("aria-disabled", "true");
    expect(nav.getByLabelText("Page suivante")).toHaveAttribute("aria-disabled", "true");
    await nav.getByLabelText("Première page").focus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(mockOnPageChange).toHaveBeenCalledWith(1);
  }
}`,...(ue=(pe=A.parameters)==null?void 0:pe.docs)==null?void 0:ue.source}}};var de,ve,be;D.parameters={...D.parameters,docs:{...(de=D.parameters)==null?void 0:de.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    appearance: "neutral",
    activePage: 5,
    totalPages: 10,
    onPageChange: mockOnPageChange
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const pagination = canvas.getByTestId("pagination");
    const nav = within(pagination);
    expect(nav.getByTestId("pagination-page-5")).toHaveAttribute("aria-current", "page");
    expect(nav.getByLabelText("Première page")).toBeInTheDocument();
    expect(nav.getByLabelText("Page précédente")).toBeInTheDocument();
    expect(nav.getByLabelText("Page suivante")).toBeInTheDocument();
    expect(nav.getByLabelText("Dernière page")).toBeInTheDocument();
    await nav.getByLabelText("Première page").focus();
    await userEvent.tab();
    expect(nav.getByLabelText("Page précédente")).toHaveFocus();
    await userEvent.tab();
    expect(nav.getByLabelText("Page 1")).toHaveFocus();
    await userEvent.tab();
    expect(nav.getByLabelText("Page 4")).toHaveFocus();
    await userEvent.tab();
    expect(nav.getByLabelText("Page 5")).toHaveFocus();
    await userEvent.tab();
    expect(nav.getByLabelText("Page 6")).toHaveFocus();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(mockOnPageChange).toHaveBeenCalledWith(6);
  }
}`,...(be=(ve=D.parameters)==null?void 0:ve.docs)==null?void 0:be.source}}};const Ke=["Default","Brand","Neutral","StartPosition","MidPosition","EndPosition","WithoutEllipsis","HiddenEndControls","SinglePage","Interactions","KeyboardNavigation"];export{x as Brand,t as Default,L as EndPosition,E as HiddenEndControls,A as Interactions,D as KeyboardNavigation,B as MidPosition,h as Neutral,I as SinglePage,f as StartPosition,_ as WithoutEllipsis,Ke as __namedExportsOrder,qe as default};
