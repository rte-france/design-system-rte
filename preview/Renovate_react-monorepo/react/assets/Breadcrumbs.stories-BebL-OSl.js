import{r as ee,j as t,R as te,T as ae}from"./iframe-CuZqedhN.js";import{T as re,a as ne,b as se}from"./keyboard-test.constants-CP7S1LVY.js";import{M as oe,u as ce,L as de,R as ie,a as m}from"./chunk-Z7SQORRT-po3i6qV3.js";import{f as ue}from"./testing.utils-CqDjBm7P.js";import{N as V}from"./NavigationProvider-BbdP9d-4.js";import{B as o}from"./Breadcrumbs-COLxtUY4.js";import"./preload-helper-Dp1pzeXC.js";import"./Tooltip-BSeA9WsM.js";const J=ee.forwardRef(({href:e,children:r,onClick:a,...n},w)=>t.jsx("a",{ref:w,href:e,onClick:B=>{B.preventDefault(),a==null||a(B),console.log(`Navigating to ${e}`)},...n,children:r}));J.__docgenInfo={description:"",methods:[],displayName:"FakeRouterLink"};const{expect:s,userEvent:c,waitFor:i,within:u}=__STORYBOOK_MODULE_TEST__,me=Object.keys(te),le=Object.keys(ae),Ie={title:"Composants/Breadcrumbs/Breadcrumbs",component:o,tags:["autodocs"],argTypes:{items:{control:"object"},ariaLabel:{control:"text"},breadcrumbItemMaxWidth:{control:"number"},badgeContent:{control:"select",options:["number","icon","empty"]},badgeType:{control:"select",options:["brand","neutral","indicator"]},badgeIcon:{control:"select",options:["",...me,...le].sort((e,r)=>e.localeCompare(r))},showBadge:{control:"boolean"},badgeCount:{control:"number"},badgeSize:{control:"select",options:["xs","s","m","l"]}}},Q=[{label:"Home",link:"/"},{label:"Products",link:"/products"},{label:"Electronics",link:"/products/electronics"},{label:"Smartphones",link:"/products/electronics/smartphones"}],X=[{label:"Home",link:"/home"},{label:"Products",link:"/products"},{label:"Electronics",link:"/products/electronics"},{label:"Smartphones",link:"/products/electronics/smartphones"}],Z="breadcrumbs-truncated-listFil d'Ariane";function pe(){const e=document.getElementById("overlay-root"),r=e==null?void 0:e.querySelector(`[data-dropdown-id="${CSS.escape(Z)}"]`),a=r==null?void 0:r.querySelector('ul[role="menu"]');if(!a)throw new Error("Overflow menu not found");return u(a)}const be=()=>{const e=ce();return t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16,maxWidth:640},children:[t.jsxs("p",{style:{margin:0,lineHeight:1.6,color:"#555"},children:["Click breadcrumb items with ",t.jsx("code",{children:"link"})," to navigate in-app (URL updates, no reload). Wrap the component in"," ",t.jsx("code",{children:"NavigationProvider"})," with your router link component. With four items, ",t.jsx("code",{children:"Products"})," is collapsed into the overflow menu (",t.jsx("code",{children:"..."}),")."]}),t.jsx(V,{linkComponent:de,children:t.jsx(o,{items:X,"data-testid":"breadcrumbs-spa"})}),t.jsxs("p",{"data-testid":"current-route",style:{margin:0,fontFamily:"monospace",fontSize:12},children:["Current route: ",t.jsx("span",{"data-testid":"current-pathname",children:e.pathname})]}),t.jsxs(ie,{children:[t.jsx(m,{path:"/home",element:t.jsx("div",{"data-testid":"page-home",children:"Home page"})}),t.jsx(m,{path:"/products",element:t.jsx("div",{"data-testid":"page-products",children:"Products page"})}),t.jsx(m,{path:"/products/electronics",element:t.jsx("div",{"data-testid":"page-electronics",children:"Electronics page"})}),t.jsx(m,{path:"/products/electronics/smartphones",element:t.jsx("div",{"data-testid":"page-smartphones",children:"Smartphones page"})})]})]})},d={args:{items:Q},render:e=>t.jsx(o,{...e,"data-testid":"breadcrumbs"})},l={args:{items:Q},render:e=>t.jsx(V,{linkComponent:J,children:t.jsx(o,{...e,"data-testid":"breadcrumbs"})})},p={tags:["!autodocs"],args:{items:X},render:()=>t.jsx(oe,{initialEntries:["/products/electronics/smartphones"],children:t.jsx(be,{})}),play:async({canvasElement:e})=>{const r=u(e),a=r.getByTestId("current-pathname");await i(()=>{s(a).toHaveTextContent("/products/electronics/smartphones"),s(r.getByTestId("page-smartphones")).toBeInTheDocument()}),s(r.getByTestId("show-more")).toBeInTheDocument(),await c.click(r.getByRole("link",{name:"Electronics"})),await i(()=>{s(a).toHaveTextContent("/products/electronics"),s(r.getByTestId("page-electronics")).toBeInTheDocument()}),await c.click(r.getByTestId("show-more")),await i(()=>{var n;s((n=document.getElementById("overlay-root"))==null?void 0:n.querySelector(`[data-dropdown-id="${CSS.escape(Z)}"] ul[role="menu"]`)).toBeInTheDocument()}),await c.click(pe().getByRole("menuitem",{name:"Products"})),await i(()=>{s(a).toHaveTextContent("/products"),s(r.getByTestId("page-products")).toBeInTheDocument()}),s(r.getByTestId("breadcrumbs-spa")).toBeInTheDocument()}},b={args:{...d.args},render:e=>t.jsx(o,{...e,"data-testid":"breadcrumbs"}),play:async({canvasElement:e})=>{const a=u(e).getByTestId("breadcrumbs").querySelectorAll("div"),n=a[0].querySelector("a");n==null||n.focus();const w=a[a.length-1].querySelector("a");await c.tab(),await c.tab(),await c.tab(),s(w).toHaveFocus(),await c.tab({shift:!0}),s(a[a.length-2].querySelector("a")).toHaveFocus()}},g={args:{...d.args,items:[...d.args.items.slice(0,2)]},render:e=>t.jsxs(t.Fragment,{children:[t.jsx(o,{...e,"data-testid":"breadcrumbs"}),t.jsx(o,{...d.args,"data-testid":"breadcrumbs-truncated"})]}),play:async({canvasElement:e})=>{const r=u(e),a=r.getByTestId("breadcrumbs"),n=r.getByTestId("breadcrumbs-truncated");s(u(a).queryByTestId("show-more")).not.toBeInTheDocument(),s(u(n).queryByTestId("show-more")).toBeInTheDocument()}},h={args:{...d.args,breadcrumbItemMaxWidth:50},render:e=>t.jsx(o,{...e,"data-testid":"breadcrumbs"})},y={args:{...d.args},render:e=>t.jsxs(t.Fragment,{children:[t.jsx(o,{...e,items:e.items.slice(0,1)}),t.jsx(o,{...e,items:e.items.slice(0,2)}),t.jsx(o,{...e,items:e.items.slice(0,3)}),t.jsx(o,{...e,items:e.items})]})},v={args:{items:[{label:"Home",link:"/"},{label:"Products",link:"/products",badgeContent:"number",badgeCount:5,badgeType:"indicator",showBadge:!0},{label:"Electronics",link:"/products/electronics"},{label:"Smartphones",link:"/products/electronics/smartphones"}],badgeContent:"empty",badgeCount:5,badgeType:"indicator",showBadge:!0,badgeSize:"xs"},render:e=>t.jsx(o,{...e,"data-testid":"breadcrumbs"})},T={args:{...d.args,items:[...d.args.items,{label:"FancyBrand Phone",link:"/products/electronics/smartphones/fancybrand-phone"}]},render:e=>t.jsx(o,{...e,"data-testid":"breadcrumbs"}),play:async()=>{ue(),await c.tab(),await c.tab(),await c.keyboard(re);const r=CSS.escape("breadcrumbs-truncated-listFil d'Ariane"),a=document.querySelector(`[data-dropdown-id="${r}"]`);s(a).toBeInTheDocument(),await c.tab(),await i(()=>{var n;return s((n=a==null?void 0:a.querySelector("ul"))==null?void 0:n.children[0]).toHaveFocus()}),await c.keyboard(ne),await i(()=>{var n;return s((n=a==null?void 0:a.querySelector("ul"))==null?void 0:n.children[1]).toHaveFocus()}),await c.keyboard(se),await i(()=>{var n;return s((n=a==null?void 0:a.querySelector("ul"))==null?void 0:n.children[0]).toHaveFocus()})}};var x,I,E;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    items: mockItems
  },
  render: args => <Breadcrumbs {...args} data-testid="breadcrumbs" />
}`,...(E=(I=d.parameters)==null?void 0:I.docs)==null?void 0:E.source}}};var S,f,k;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    items: mockItems
  },
  render: args => <NavigationProvider linkComponent={FakeRouterLink}>
      <Breadcrumbs {...args} data-testid="breadcrumbs" />
    </NavigationProvider>
}`,...(k=(f=l.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};var D,j,C;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    items: spaNavigationItems
  },
  render: () => <MemoryRouter initialEntries={["/products/electronics/smartphones"]}>
      <BreadcrumbsSpaNavigationDemo />
    </MemoryRouter>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const currentPathname = canvas.getByTestId("current-pathname");
    await waitFor(() => {
      expect(currentPathname).toHaveTextContent("/products/electronics/smartphones");
      expect(canvas.getByTestId("page-smartphones")).toBeInTheDocument();
    });
    expect(canvas.getByTestId("show-more")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("link", {
      name: "Electronics"
    }));
    await waitFor(() => {
      expect(currentPathname).toHaveTextContent("/products/electronics");
      expect(canvas.getByTestId("page-electronics")).toBeInTheDocument();
    });
    await userEvent.click(canvas.getByTestId("show-more"));
    await waitFor(() => {
      expect(document.getElementById("overlay-root")?.querySelector(\`[data-dropdown-id="\${CSS.escape(TRUNCATED_DROPDOWN_ID)}"] ul[role="menu"]\`)).toBeInTheDocument();
    });
    await userEvent.click(getOverflowMenu().getByRole("menuitem", {
      name: "Products"
    }));
    await waitFor(() => {
      expect(currentPathname).toHaveTextContent("/products");
      expect(canvas.getByTestId("page-products")).toBeInTheDocument();
    });
    expect(canvas.getByTestId("breadcrumbs-spa")).toBeInTheDocument();
  }
}`,...(C=(j=p.parameters)==null?void 0:j.docs)==null?void 0:C.source}}};var N,F,R;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <Breadcrumbs {...args} data-testid="breadcrumbs" />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const breadcrumbs = canvas.getByTestId("breadcrumbs").querySelectorAll("div");
    const first = breadcrumbs[0].querySelector("a");
    first?.focus();
    const breadCrumbsHead = breadcrumbs[breadcrumbs.length - 1].querySelector("a");
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    expect(breadCrumbsHead).toHaveFocus();
    await userEvent.tab({
      shift: true
    });
    expect(breadcrumbs[breadcrumbs.length - 2].querySelector("a")).toHaveFocus();
  }
}`,...(R=(F=b.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var _,H,q;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    items: [...Default.args.items.slice(0, 2)]
  },
  render: args => {
    return <>
        <Breadcrumbs {...args} data-testid="breadcrumbs" />
        <Breadcrumbs {...Default.args} data-testid="breadcrumbs-truncated" />
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const breadcrumbs = canvas.getByTestId("breadcrumbs");
    const breadcrumbsTruncated = canvas.getByTestId("breadcrumbs-truncated");
    expect(within(breadcrumbs).queryByTestId("show-more")).not.toBeInTheDocument();
    expect(within(breadcrumbsTruncated).queryByTestId("show-more")).toBeInTheDocument();
  }
}`,...(q=(H=g.parameters)==null?void 0:H.docs)==null?void 0:q.source}}};var P,W,O;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    breadcrumbItemMaxWidth: 50
  },
  render: args => {
    return <Breadcrumbs {...args} data-testid="breadcrumbs" />;
  }
}`,...(O=(W=h.parameters)==null?void 0:W.docs)==null?void 0:O.source}}};var M,K,L;y.parameters={...y.parameters,docs:{...(M=y.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <>
        <Breadcrumbs {...args} items={args.items.slice(0, 1)} />
        <Breadcrumbs {...args} items={args.items.slice(0, 2)} />
        <Breadcrumbs {...args} items={args.items.slice(0, 3)} />
        <Breadcrumbs {...args} items={args.items} />
      </>;
  }
}`,...(L=(K=y.parameters)==null?void 0:K.docs)==null?void 0:L.source}}};var A,Y,G;v.parameters={...v.parameters,docs:{...(A=v.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      link: "/"
    }, {
      label: "Products",
      link: "/products",
      badgeContent: "number",
      badgeCount: 5,
      badgeType: "indicator",
      showBadge: true
    }, {
      label: "Electronics",
      link: "/products/electronics"
    }, {
      label: "Smartphones",
      link: "/products/electronics/smartphones"
    }],
    badgeContent: "empty",
    badgeCount: 5,
    badgeType: "indicator",
    showBadge: true,
    badgeSize: "xs"
  },
  render: args => <Breadcrumbs {...args} data-testid="breadcrumbs" />
}`,...(G=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var U,$,z;T.parameters={...T.parameters,docs:{...(U=T.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    items: [...Default.args.items, {
      label: "FancyBrand Phone",
      link: "/products/electronics/smartphones/fancybrand-phone"
    }]
  },
  render: args => {
    return <Breadcrumbs {...args} data-testid="breadcrumbs" />;
  },
  play: async () => {
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    const value = "breadcrumbs-truncated-listFil d'Ariane";
    const safeValue = CSS.escape(value);
    const dropdown = document.querySelector(\`[data-dropdown-id="\${safeValue}"]\`);
    expect(dropdown).toBeInTheDocument();
    await userEvent.tab();
    await waitFor(() => expect(dropdown?.querySelector("ul")?.children[0]).toHaveFocus());
    await userEvent.keyboard(TESTING_DOWN_KEY);
    await waitFor(() => expect(dropdown?.querySelector("ul")?.children[1]).toHaveFocus());
    await userEvent.keyboard(TESTING_UP_KEY);
    await waitFor(() => expect(dropdown?.querySelector("ul")?.children[0]).toHaveFocus());
  }
}`,...(z=($=T.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};const Ee=["Default","WithCustomRouter","SpaNavigation","KeyboardNavigation","Truncated","MaxWidthBreadcrumbItem","MultipleElements","WithBadge","KeyboardNavigationWithDropdown"];export{d as Default,b as KeyboardNavigation,T as KeyboardNavigationWithDropdown,h as MaxWidthBreadcrumbItem,y as MultipleElements,p as SpaNavigation,g as Truncated,v as WithBadge,l as WithCustomRouter,Ee as __namedExportsOrder,Ie as default};
