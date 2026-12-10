import{j as e,e as n,R as X,T as aa}from"./iframe-DMhjPgHI.js";import{T as ea,c as na}from"./keyboard-test.constants-XtgfM6MF.js";import{f as ta}from"./testing.utils-CqDjBm7P.js";import{B as x,a as ra,b as sa,d as oa,e as ia}from"./button-figma-variant-grid-mfwo6oTp.js";import"./preload-helper-Dp1pzeXC.js";const J="settings";function I(a){return a.charAt(0).toUpperCase()+a.slice(1)}function ca({row:a}){return e.jsxs("tr",{children:[e.jsx("th",{className:"button-figma-variant-grid__row-label",scope:"row",children:a.rowLabel}),e.jsx("td",{className:"button-figma-variant-grid__cell",children:e.jsx(n,{name:J,size:a.size,appearance:a.appearance,hierarchy:a.hierarchy,isCritical:a.isCritical,isReversed:!0,iconAppearance:"outlined","aria-label":a.rowLabel})})]})}function Q(){return e.jsxs("div",{className:"button-figma-variant-grid",children:[e.jsx("section",{className:"button-figma-variant-grid__size-block",children:e.jsxs("table",{className:"button-figma-variant-grid__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col"}),x.map(a=>e.jsx("th",{className:"button-figma-variant-grid__section-title",scope:"col",children:a.title},a.key))]})}),e.jsx("tbody",{children:ra.map(a=>e.jsxs("tr",{children:[e.jsx("th",{className:"button-figma-variant-grid__row-label",scope:"row",children:I(a)}),x.map(t=>e.jsx("td",{className:"button-figma-variant-grid__cell",children:sa(t,a)?e.jsx(n,{name:J,size:oa,appearance:t.appearance,hierarchy:a,isCritical:t.isCritical,iconAppearance:"outlined","aria-label":`${t.title} ${I(a)}`}):null},`${t.key}-${a}`))]},a))})]})}),e.jsxs("section",{className:"button-figma-variant-grid__size-block button-figma-variant-grid__reversed",children:[e.jsx("h2",{className:"button-figma-variant-grid__size-title",children:"Reverse"}),e.jsx("table",{className:"button-figma-variant-grid__table",children:e.jsx("tbody",{children:ia.map(a=>e.jsx(ca,{row:a},a.rowLabel))})})]})]})}Q.__docgenInfo={description:"",methods:[],displayName:"IconButtonVariantGrid"};const{fn:la,userEvent:y,within:B,expect:o}=__STORYBOOK_MODULE_TEST__,f=Object.keys(X),j=Object.keys(aa),ga={title:"Composants/IconButton",component:n,tags:["autodocs"],argTypes:{name:{control:"select",options:[...f,...j].sort((a,t)=>a.localeCompare(t)),description:"Nom de l’icône à afficher",defaultValue:"check"},appearance:{control:"select",options:["brand","neutral","outlined","filled"],description:"Apparence du bouton (brand/neutral) ou alias déprécié icône (outlined/filled)"},hierarchy:{control:"select",options:["primary","secondary","text","transparent"]},isCritical:{control:"boolean"},isReversed:{control:"boolean"},iconAppearance:{control:"select",options:["outlined","filled"],description:"Apparence de l’icône (togglable)"},size:{control:"select",options:["s","m","l"]},compactSpacing:{control:"boolean",description:"Utiliser un espacement compact"},disabled:{control:"boolean"},badgeContent:{control:"select",options:["number","icon","empty"],description:"Type de contenu du badge"},badgeIcon:{control:"select",options:[...f,...j].sort((a,t)=>a.localeCompare(t)),description:"Nom de l’icône à afficher sur le badge",defaultValue:"check"},badgeCount:{control:"number",description:"Nombre à afficher dans le badge"},badgeType:{control:"select",options:["brand","neutral","indicator"],description:"Type de badge"}}},h=la(),s={args:{name:"settings",size:"m",iconAppearance:"outlined",disabled:!1,compactSpacing:!1,"aria-label":"Ouvrir les paramètres",onClick:h},render:a=>e.jsx(n,{...a}),play:async({canvasElement:a})=>{const r=B(a).getByLabelText("Ouvrir les paramètres"),i=r.querySelector("svg");o(i).toHaveAttribute("aria-hidden","true"),await y.click(r),o(h).toHaveBeenCalled(),r.blur()}},c={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(n,{...a,hierarchy:"primary","data-testid":"primary-icon-button"}),e.jsx(n,{...a,hierarchy:"secondary","data-testid":"secondary-icon-button"}),e.jsx(n,{...a,hierarchy:"text","data-testid":"text-icon-button"}),e.jsx(n,{...a,hierarchy:"transparent","data-testid":"transparent-icon-button"}),e.jsx(n,{...a,hierarchy:"primary",isCritical:!0,"data-testid":"danger-icon-button"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"transparent","data-testid":"neutral-icon-button"}),e.jsx("div",{style:{backgroundColor:"var(--background-inverse)"},children:e.jsx(n,{...a,hierarchy:"transparent",isReversed:!0,"data-testid":"reverse-icon-button"})})]})},l={args:{name:"settings"},tags:["!autodocs"],parameters:{layout:"fullscreen"},render:()=>e.jsx(Q,{})},d={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(n,{...a,appearance:"brand",hierarchy:"primary","aria-label":"Brand primary"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"secondary","aria-label":"Brand secondary"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"text","aria-label":"Brand text"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent","aria-label":"Brand transparent"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"primary",isCritical:!0,"aria-label":"Critical"})]}),e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(n,{...a,appearance:"neutral",hierarchy:"primary","aria-label":"Neutral primary"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"secondary","aria-label":"Neutral secondary"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"text","aria-label":"Neutral text"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"transparent","aria-label":"Neutral transparent"})]}),e.jsx("div",{style:{background:"var(--background-inverse)",display:"inline-flex",padding:8},children:e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent",isReversed:!0,"aria-label":"Reversed"})})]})},u={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(n,{...a,iconAppearance:"outlined","data-testid":"outlined-icon-button"}),e.jsx(n,{...a,iconAppearance:"filled","data-testid":"filled-icon-button"})]})},p={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(n,{...a,size:"s","data-testid":"small-icon-button","aria-label":"Petit bouton"}),e.jsx(n,{...a,size:"m","data-testid":"medium-icon-button","aria-label":"Bouton moyen"}),e.jsx(n,{...a,size:"l","data-testid":"large-icon-button","aria-label":"Grand bouton"})]}),play:async({canvasElement:a})=>{const t=B(a),r=t.getByTestId("small-icon-button"),i=t.getByTestId("medium-icon-button"),v=t.getByTestId("large-icon-button");o(r.clientHeight).toBe(24),o(i.clientHeight).toBe(32),o(v.clientHeight).toBe(40)}},m={args:{...s.args,compactSpacing:!0},render:a=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(n,{...a,size:"s","data-testid":"small-icon-button","aria-label":"Petit bouton"}),e.jsx(n,{...a,size:"m","data-testid":"medium-icon-button","aria-label":"Bouton moyen"}),e.jsx(n,{...a,size:"l","data-testid":"large-icon-button","aria-label":"Grand bouton"})]}),play:async({canvasElement:a})=>{const t=B(a),r=t.getByTestId("small-icon-button"),i=t.getByTestId("medium-icon-button"),v=t.getByTestId("large-icon-button");o(r.clientHeight).toBe(16),o(i.clientHeight).toBe(20),o(v.clientHeight).toBe(24)}},b={args:{name:"settings",size:"m",iconAppearance:"outlined",disabled:!1,compactSpacing:!1,"aria-label":"icon button aria label",onClick:h,badgeContent:"number",badgeCount:1,badgeType:"brand"},render:a=>e.jsx(n,{...a})},g={args:{...s.args},play:async({canvasElement:a})=>{const r=B(a).getByRole("button",{name:"Ouvrir les paramètres"});ta(),await y.tab(),o(r).toHaveFocus(),await y.keyboard(ea),await y.keyboard(na),o(h).toHaveBeenCalledTimes(2),r.blur()}};var _,T,E;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    name: "settings",
    size: "m",
    iconAppearance: "outlined",
    disabled: false,
    compactSpacing: false,
    ["aria-label"]: "Ouvrir les paramètres",
    onClick: mockFn
  },
  render: args => <IconButton {...args} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const iconButton = canvas.getByLabelText("Ouvrir les paramètres");
    const iconSvg = iconButton.querySelector("svg");
    expect(iconSvg).toHaveAttribute("aria-hidden", "true");
    await userEvent.click(iconButton);
    expect(mockFn).toHaveBeenCalled();
    iconButton.blur();
  }
}`,...(E=(T=s.parameters)==null?void 0:T.docs)==null?void 0:E.source}}};var S,C,N;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <IconButton {...args} hierarchy="primary" data-testid="primary-icon-button" />
        <IconButton {...args} hierarchy="secondary" data-testid="secondary-icon-button" />
        <IconButton {...args} hierarchy="text" data-testid="text-icon-button" />
        <IconButton {...args} hierarchy="transparent" data-testid="transparent-icon-button" />
        <IconButton {...args} hierarchy="primary" isCritical data-testid="danger-icon-button" />
        <IconButton {...args} appearance="neutral" hierarchy="transparent" data-testid="neutral-icon-button" />
        <div style={{
        backgroundColor: "var(--background-inverse)"
      }}>
          <IconButton {...args} hierarchy="transparent" isReversed data-testid="reverse-icon-button" />
        </div>
      </div>;
  }
}`,...(N=(C=c.parameters)==null?void 0:C.docs)==null?void 0:N.source}}};var k,A,R;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    name: "settings"
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen"
  },
  render: () => <IconButtonVariantGrid />
}`,...(R=(A=l.parameters)==null?void 0:A.docs)==null?void 0:R.source}}};var z,H,G;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 12
  }}>
      <div style={{
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }}>
        <IconButton {...args} appearance="brand" hierarchy="primary" aria-label="Brand primary" />
        <IconButton {...args} appearance="brand" hierarchy="secondary" aria-label="Brand secondary" />
        <IconButton {...args} appearance="brand" hierarchy="text" aria-label="Brand text" />
        <IconButton {...args} appearance="brand" hierarchy="transparent" aria-label="Brand transparent" />
        <IconButton {...args} appearance="brand" hierarchy="primary" isCritical aria-label="Critical" />
      </div>
      <div style={{
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }}>
        <IconButton {...args} appearance="neutral" hierarchy="primary" aria-label="Neutral primary" />
        <IconButton {...args} appearance="neutral" hierarchy="secondary" aria-label="Neutral secondary" />
        <IconButton {...args} appearance="neutral" hierarchy="text" aria-label="Neutral text" />
        <IconButton {...args} appearance="neutral" hierarchy="transparent" aria-label="Neutral transparent" />
      </div>
      <div style={{
      background: "var(--background-inverse)",
      display: "inline-flex",
      padding: 8
    }}>
        <IconButton {...args} appearance="brand" hierarchy="transparent" isReversed aria-label="Reversed" />
      </div>
    </div>
}`,...(G=(H=d.parameters)==null?void 0:H.docs)==null?void 0:G.source}}};var O,w,D;u.parameters={...u.parameters,docs:{...(O=u.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => <div style={{
    display: "flex",
    gap: 8
  }}>
      <IconButton {...args} iconAppearance="outlined" data-testid="outlined-icon-button" />
      <IconButton {...args} iconAppearance="filled" data-testid="filled-icon-button" />
    </div>
}`,...(D=(w=u.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};var F,V,K;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <IconButton {...args} size="s" data-testid="small-icon-button" aria-label="Petit bouton" />
        <IconButton {...args} size="m" data-testid="medium-icon-button" aria-label="Bouton moyen" />
        <IconButton {...args} size="l" data-testid="large-icon-button" aria-label="Grand bouton" />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const smallIconButton = canvas.getByTestId("small-icon-button");
    const mediumIconButton = canvas.getByTestId("medium-icon-button");
    const largeIconButton = canvas.getByTestId("large-icon-button");
    expect(smallIconButton.clientHeight).toBe(24);
    expect(mediumIconButton.clientHeight).toBe(32);
    expect(largeIconButton.clientHeight).toBe(40);
  }
}`,...(K=(V=p.parameters)==null?void 0:V.docs)==null?void 0:K.source}}};var M,U,W;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compactSpacing: true
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <IconButton {...args} size="s" data-testid="small-icon-button" aria-label="Petit bouton" />
        <IconButton {...args} size="m" data-testid="medium-icon-button" aria-label="Bouton moyen" />
        <IconButton {...args} size="l" data-testid="large-icon-button" aria-label="Grand bouton" />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const smallIconButton = canvas.getByTestId("small-icon-button");
    const mediumIconButton = canvas.getByTestId("medium-icon-button");
    const largeIconButton = canvas.getByTestId("large-icon-button");
    expect(smallIconButton.clientHeight).toBe(16);
    expect(mediumIconButton.clientHeight).toBe(20);
    expect(largeIconButton.clientHeight).toBe(24);
  }
}`,...(W=(U=m.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var L,P,Y;b.parameters={...b.parameters,docs:{...(L=b.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    name: "settings",
    size: "m",
    iconAppearance: "outlined",
    disabled: false,
    compactSpacing: false,
    ["aria-label"]: "icon button aria label",
    onClick: mockFn,
    badgeContent: "number",
    badgeCount: 1,
    badgeType: "brand"
  },
  render: args => <IconButton {...args} />
}`,...(Y=(P=b.parameters)==null?void 0:P.docs)==null?void 0:Y.source}}};var $,q,Z;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: "Ouvrir les paramètres"
    });
    focusElementBeforeComponent();
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(mockFn).toHaveBeenCalledTimes(2);
    button.blur();
  }
}`,...(Z=(q=g.parameters)==null?void 0:q.docs)==null?void 0:Z.source}}};const ya=["Default","Variants","FigmaVariantGrid","ButtonAppearance","IconAppearances","Sizing","CompactSizing","WithBadge","KeyboardInteraction"];export{d as ButtonAppearance,m as CompactSizing,s as Default,l as FigmaVariantGrid,u as IconAppearances,g as KeyboardInteraction,p as Sizing,c as Variants,b as WithBadge,ya as __namedExportsOrder,ga as default};
