import{j as e,R as de,T as pe}from"./iframe-BiNNSB5X.js";import{T as ue,c as be}from"./keyboard-test.constants-CeXytiB6.js";import{f as ge}from"./testing.utils-CqDjBm7P.js";import{B as n}from"./Button-BK2DwvDe.js";import{B as R,a as ye,b as he,c as ie,d as A,e as me}from"./button-figma-variant-grid-mfwo6oTp.js";import"./preload-helper-Dp1pzeXC.js";function xe(a){return a.charAt(0).toUpperCase()+a.slice(1)}function ve({row:a}){return e.jsxs("tr",{children:[e.jsx("th",{className:"button-figma-variant-grid__row-label",scope:"row",children:a.rowLabel}),e.jsx("td",{className:"button-figma-variant-grid__cell",children:e.jsx(n,{size:a.size,appearance:a.appearance,hierarchy:a.hierarchy,isCritical:a.isCritical,isReversed:!0,label:ie[a.size]})})]})}function oe(){const a=ie[A];return e.jsxs("div",{className:"button-figma-variant-grid",children:[e.jsx("section",{className:"button-figma-variant-grid__size-block",children:e.jsxs("table",{className:"button-figma-variant-grid__table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col"}),R.map(r=>e.jsx("th",{className:"button-figma-variant-grid__section-title",scope:"col",children:r.title},r.key))]})}),e.jsx("tbody",{children:ye.map(r=>e.jsxs("tr",{children:[e.jsx("th",{className:"button-figma-variant-grid__row-label",scope:"row",children:xe(r)}),R.map(t=>e.jsx("td",{className:"button-figma-variant-grid__cell",children:he(t,r)?e.jsx(n,{size:A,appearance:t.appearance,hierarchy:r,isCritical:t.isCritical,label:a}):null},`${t.key}-${r}`))]},r))})]})}),e.jsxs("section",{className:"button-figma-variant-grid__size-block button-figma-variant-grid__reversed",children:[e.jsx("h2",{className:"button-figma-variant-grid__size-title",children:"Reverse"}),e.jsx("table",{className:"button-figma-variant-grid__table",children:e.jsx("tbody",{children:me.map(r=>e.jsx(ve,{row:r},r.rowLabel))})})]})]})}oe.__docgenInfo={description:"",methods:[],displayName:"ButtonVariantGrid"};const{fn:ce,userEvent:u,within:C,expect:i}=__STORYBOOK_MODULE_TEST__,T=Object.keys(de),_=Object.keys(pe),Te={title:"Composants/Button/Button",component:n,tags:["autodocs"],argTypes:{appearance:{control:"select",options:["brand","neutral"]},hierarchy:{control:"select",options:["primary","secondary","text","transparent"]},isCritical:{control:"boolean"},isReversed:{control:"boolean"},size:{control:"select",options:["s","m","l"]},iconPosition:{control:"select",options:["left","right"]},disabled:{control:"boolean"},badgeContent:{control:"select",options:["number","icon","empty"],description:"Type de contenu du badge"},badgeIcon:{control:"select",options:[...T,..._].sort((a,r)=>a.localeCompare(r)),description:"Nom de l’icône à afficher sur le badge",defaultValue:"check"},badgeCount:{control:"number",description:"Nombre à afficher dans le badge"},badgeType:{control:"select",options:["brand","neutral","indicator"],description:"Type de badge"},icon:{control:"select",options:[...T,..._].sort((a,r)=>a.localeCompare(r)),description:"Nom de l’icône à afficher sur le bouton"},iconAppearance:{control:"select",options:["filled","outlined"],description:"Apparence de l’icône du bouton"}},args:{onClick:ce()}},p=ce(),s={args:{appearance:"brand",hierarchy:"primary",label:"Button",onClick:p},play:async({canvasElement:a})=>{const t=C(a).getByRole("button",{name:"Button"});await u.click(t),i(p).toHaveBeenCalled(),t.blur()}},b={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(n,{...a,size:"s",label:"Small","data-testid":"small-button"}),e.jsx(n,{...a,label:"Medium","data-testid":"medium-button"}),e.jsx(n,{...a,size:"l",label:"Large","data-testid":"large-button"})]}),play:async({canvasElement:a})=>{const r=C(a),t=r.getByTestId("small-button"),o=r.getByTestId("medium-button"),l=r.getByTestId("large-button");i(t.clientHeight).toBe(24),i(o.clientHeight).toBe(32),i(l.clientHeight).toBe(40)}},g={args:{...s.args,icon:"add-circle",label:"Button with Icon"},render:a=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(n,{...a,iconPosition:"left",iconAppearance:"filled"}),e.jsx(n,{...a,iconPosition:"right",icon:"add-circle",iconAppearance:"outlined"})]})},y={args:{label:"Button"},tags:["!autodocs"],parameters:{layout:"fullscreen"},render:()=>e.jsx(oe,{})},h={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[e.jsx(n,{...a,appearance:"brand",hierarchy:"primary",label:"Primary"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"secondary",label:"Secondary"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"text",label:"Text"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent",label:"Transparent"})]})},m={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[e.jsx(n,{...a,appearance:"neutral",hierarchy:"primary",label:"Neutral primary"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"secondary",label:"Neutral secondary"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"text",label:"Neutral text"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"transparent",label:"Neutral transparent"})]})},x={args:{...s.args,disabled:!0,onClick:p},render:a=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[e.jsx(n,{...a,appearance:"brand",hierarchy:"primary",label:"Primary"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"secondary",label:"Secondary"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"text",label:"Text"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent",label:"Transparent"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"primary",isCritical:!0,label:"Critical"})]}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[e.jsx(n,{...a,appearance:"neutral",hierarchy:"primary",label:"Neutral primary"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"secondary",label:"Neutral secondary"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"text",label:"Neutral text"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"transparent",label:"Neutral transparent"})]}),e.jsxs("div",{style:{background:"var(--background-inverse)",padding:16,borderRadius:8,display:"flex",flexWrap:"wrap",gap:8},children:[e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent",isReversed:!0,label:"Reversed"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"primary",isReversed:!0,label:"Neutral reversed"})]})]}),play:async({canvasElement:a})=>{p.mockClear();const t=C(a).getAllByRole("button");for(const o of t)i(o).toBeDisabled();await u.click(t[0]),i(p).not.toHaveBeenCalled()}},v={args:{...s.args},render:a=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[e.jsx(n,{...a,appearance:"brand",hierarchy:"primary",isCritical:!0,label:"Critical"}),e.jsxs("div",{style:{background:"var(--background-inverse)",padding:16,borderRadius:8,display:"flex",gap:8,alignItems:"center"},children:[e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent",isReversed:!0,label:"Reversed S",size:"s"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent",isReversed:!0,label:"Reversed M"}),e.jsx(n,{...a,appearance:"brand",hierarchy:"transparent",isReversed:!0,label:"Reversed L",size:"l"}),e.jsx(n,{...a,appearance:"neutral",hierarchy:"primary",isReversed:!0,label:"Neutral reversed"})]})]})},f={args:{...s.args,badgeContent:"number",badgeCount:5,badgeType:"indicator"},render:a=>e.jsx(n,{...a,label:"Button with Badge"})},c={display:"flex",flexDirection:"column",alignItems:"flex-start",gap:8},d={color:"var(--content-secondary)",fontSize:12,margin:0},B={tags:["!autodocs"],parameters:{docs:{description:{story:"Manual check (React): row 2 — **filled** with/without badge (should match; bug = ring on the badged button). Row 3 — **outlined** with/without badge (often identical even when broken, because missing `appearance` on `Icon` already renders outlined)."}}},args:{...s.args,icon:"add-circle",iconPosition:"left",iconAppearance:"filled",label:"Filled icon",badgeContent:"number",badgeCount:3,badgeType:"indicator"},render:a=>{const{badgeContent:r,badgeCount:t,badgeType:o,...l}=a;return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24,padding:8},children:[e.jsxs("div",{style:{display:"flex",gap:24,flexWrap:"wrap"},children:[e.jsxs("div",{style:c,children:[e.jsx("p",{style:d,children:"Reference — filled"}),e.jsx(n,{...l,iconAppearance:"filled",label:"Filled icon"})]}),e.jsxs("div",{style:c,children:[e.jsx("p",{style:d,children:"Reference — outlined"}),e.jsx(n,{...l,iconAppearance:"outlined",label:"Outlined icon"})]})]}),e.jsxs("div",{style:{display:"flex",gap:24,flexWrap:"wrap"},children:[e.jsxs("div",{style:c,children:[e.jsx("p",{style:d,children:"Filled, no badge"}),e.jsx(n,{...l,iconAppearance:"filled",label:"Filled icon"})]}),e.jsxs("div",{style:c,children:[e.jsx("p",{style:d,children:"Filled + badge (should match left)"}),e.jsx(n,{...l,iconAppearance:"filled",label:"Filled + badge",badgeContent:r,badgeCount:t,badgeType:o})]})]}),e.jsxs("div",{style:{display:"flex",gap:24,flexWrap:"wrap"},children:[e.jsxs("div",{style:c,children:[e.jsx("p",{style:d,children:"Outlined, no badge"}),e.jsx(n,{...l,iconAppearance:"outlined",label:"Outlined icon"})]}),e.jsxs("div",{style:c,children:[e.jsx("p",{style:d,children:"Outlined + badge"}),e.jsx(n,{...l,iconAppearance:"outlined",label:"Outlined + badge",badgeContent:r,badgeCount:t,badgeType:o})]})]})]})}},j={tags:["!autodocs"],args:{...s.args},play:async({canvasElement:a})=>{const r=C(a);ge();const t=r.getByRole("button",{name:"Button"});await u.tab(),i(t).toHaveFocus(),await u.keyboard(ue),await u.keyboard(be),i(p).toHaveBeenCalledTimes(2),t.blur()}};var S,w,N;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    appearance: "brand",
    hierarchy: "primary",
    label: "Button",
    onClick: mockFn
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: "Button"
    });
    await userEvent.click(button);
    expect(mockFn).toHaveBeenCalled();
    button.blur();
  }
}`,...(N=(w=s.parameters)==null?void 0:w.docs)==null?void 0:N.source}}};var I,E,k;b.parameters={...b.parameters,docs:{...(I=b.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <Button {...args} size="s" label="Small" data-testid="small-button" />
        <Button {...args} label="Medium" data-testid="medium-button" />
        <Button {...args} size="l" label="Large" data-testid="large-button" />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const smallButton = canvas.getByTestId("small-button");
    const mediumButton = canvas.getByTestId("medium-button");
    const largeButton = canvas.getByTestId("large-button");
    expect(smallButton.clientHeight).toBe(24);
    expect(mediumButton.clientHeight).toBe(32);
    expect(largeButton.clientHeight).toBe(40);
  }
}`,...(k=(E=b.parameters)==null?void 0:E.docs)==null?void 0:k.source}}};var W,F,D;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    icon: "add-circle",
    label: "Button with Icon"
  },
  render: args => {
    return <div style={{
      display: "flex",
      gap: 8
    }}>
        <Button {...args} iconPosition="left" iconAppearance="filled" />
        <Button {...args} iconPosition="right" icon="add-circle" iconAppearance="outlined" />
      </div>;
  }
}`,...(D=(F=g.parameters)==null?void 0:F.docs)==null?void 0:D.source}}};var O,H,z;y.parameters={...y.parameters,docs:{...(O=y.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    label: "Button"
  },
  tags: ["!autodocs"],
  parameters: {
    layout: "fullscreen"
  },
  render: () => <ButtonVariantGrid />
}`,...(z=(H=y.parameters)==null?void 0:H.docs)==null?void 0:z.source}}};var G,M,P;h.parameters={...h.parameters,docs:{...(G=h.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }}>
        <Button {...args} appearance="brand" hierarchy="primary" label="Primary" />
        <Button {...args} appearance="brand" hierarchy="secondary" label="Secondary" />
        <Button {...args} appearance="brand" hierarchy="text" label="Text" />
        <Button {...args} appearance="brand" hierarchy="transparent" label="Transparent" />
      </div>;
  }
}`,...(P=(M=h.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var L,K,U;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }}>
        <Button {...args} appearance="neutral" hierarchy="primary" label="Neutral primary" />
        <Button {...args} appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
        <Button {...args} appearance="neutral" hierarchy="text" label="Neutral text" />
        <Button {...args} appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
      </div>;
  }
}`,...(U=(K=m.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var V,Y,Z;x.parameters={...x.parameters,docs:{...(V=x.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true,
    onClick: mockFn
  },
  render: args => {
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 16
    }}>
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8
      }}>
          <Button {...args} appearance="brand" hierarchy="primary" label="Primary" />
          <Button {...args} appearance="brand" hierarchy="secondary" label="Secondary" />
          <Button {...args} appearance="brand" hierarchy="text" label="Text" />
          <Button {...args} appearance="brand" hierarchy="transparent" label="Transparent" />
          <Button {...args} appearance="brand" hierarchy="primary" isCritical label="Critical" />
        </div>
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8
      }}>
          <Button {...args} appearance="neutral" hierarchy="primary" label="Neutral primary" />
          <Button {...args} appearance="neutral" hierarchy="secondary" label="Neutral secondary" />
          <Button {...args} appearance="neutral" hierarchy="text" label="Neutral text" />
          <Button {...args} appearance="neutral" hierarchy="transparent" label="Neutral transparent" />
        </div>
        <div style={{
        background: "var(--background-inverse)",
        padding: 16,
        borderRadius: 8,
        display: "flex",
        flexWrap: "wrap",
        gap: 8
      }}>
          <Button {...args} appearance="brand" hierarchy="transparent" isReversed label="Reversed" />
          <Button {...args} appearance="neutral" hierarchy="primary" isReversed label="Neutral reversed" />
        </div>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    mockFn.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    for (const button of buttons) {
      expect(button).toBeDisabled();
    }
    await userEvent.click(buttons[0]);
    expect(mockFn).not.toHaveBeenCalled();
  }
}`,...(Z=(Y=x.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var $,q,J;v.parameters={...v.parameters,docs:{...($=v.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      alignItems: "center"
    }}>
        <Button {...args} appearance="brand" hierarchy="primary" isCritical label="Critical" />
        <div style={{
        background: "var(--background-inverse)",
        padding: 16,
        borderRadius: 8,
        display: "flex",
        gap: 8,
        alignItems: "center"
      }}>
          <Button {...args} appearance="brand" hierarchy="transparent" isReversed label="Reversed S" size="s" />
          <Button {...args} appearance="brand" hierarchy="transparent" isReversed label="Reversed M" />
          <Button {...args} appearance="brand" hierarchy="transparent" isReversed label="Reversed L" size="l" />
          <Button {...args} appearance="neutral" hierarchy="primary" isReversed label="Neutral reversed" />
        </div>
      </div>;
  }
}`,...(J=(q=v.parameters)==null?void 0:q.docs)==null?void 0:J.source}}};var Q,X,ee;f.parameters={...f.parameters,docs:{...(Q=f.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    badgeContent: "number",
    badgeCount: 5,
    badgeType: "indicator"
  },
  render: args => {
    return <Button {...args} label="Button with Badge" />;
  }
}`,...(ee=(X=f.parameters)==null?void 0:X.docs)==null?void 0:ee.source}}};var ae,ne,re;B.parameters={...B.parameters,docs:{...(ae=B.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  parameters: {
    docs: {
      description: {
        story: "Manual check (React): row 2 — **filled** with/without badge (should match; bug = ring on the badged button). Row 3 — **outlined** with/without badge (often identical even when broken, because missing \`appearance\` on \`Icon\` already renders outlined)."
      }
    }
  },
  args: {
    ...Default.args,
    icon: "add-circle",
    iconPosition: "left",
    iconAppearance: "filled",
    label: "Filled icon",
    badgeContent: "number",
    badgeCount: 3,
    badgeType: "indicator"
  },
  render: args => {
    const {
      badgeContent,
      badgeCount,
      badgeType,
      ...buttonArgs
    } = args;
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 24,
      padding: 8
    }}>
        <div style={{
        display: "flex",
        gap: 24,
        flexWrap: "wrap"
      }}>
          <div style={iconAppearanceWithBadgeColumnStyle}>
            <p style={iconAppearanceWithBadgeCaptionStyle}>Reference — filled</p>
            <Button {...buttonArgs} iconAppearance="filled" label="Filled icon" />
          </div>
          <div style={iconAppearanceWithBadgeColumnStyle}>
            <p style={iconAppearanceWithBadgeCaptionStyle}>Reference — outlined</p>
            <Button {...buttonArgs} iconAppearance="outlined" label="Outlined icon" />
          </div>
        </div>
        <div style={{
        display: "flex",
        gap: 24,
        flexWrap: "wrap"
      }}>
          <div style={iconAppearanceWithBadgeColumnStyle}>
            <p style={iconAppearanceWithBadgeCaptionStyle}>Filled, no badge</p>
            <Button {...buttonArgs} iconAppearance="filled" label="Filled icon" />
          </div>
          <div style={iconAppearanceWithBadgeColumnStyle}>
            <p style={iconAppearanceWithBadgeCaptionStyle}>Filled + badge (should match left)</p>
            <Button {...buttonArgs} iconAppearance="filled" label="Filled + badge" badgeContent={badgeContent} badgeCount={badgeCount} badgeType={badgeType} />
          </div>
        </div>
        <div style={{
        display: "flex",
        gap: 24,
        flexWrap: "wrap"
      }}>
          <div style={iconAppearanceWithBadgeColumnStyle}>
            <p style={iconAppearanceWithBadgeCaptionStyle}>Outlined, no badge</p>
            <Button {...buttonArgs} iconAppearance="outlined" label="Outlined icon" />
          </div>
          <div style={iconAppearanceWithBadgeColumnStyle}>
            <p style={iconAppearanceWithBadgeCaptionStyle}>Outlined + badge</p>
            <Button {...buttonArgs} iconAppearance="outlined" label="Outlined + badge" badgeContent={badgeContent} badgeCount={badgeCount} badgeType={badgeType} />
          </div>
        </div>
      </div>;
  }
}`,...(re=(ne=B.parameters)==null?void 0:ne.docs)==null?void 0:re.source}}};var te,se,le;j.parameters={...j.parameters,docs:{...(te=j.parameters)==null?void 0:te.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    focusElementBeforeComponent();
    const button = canvas.getByRole("button", {
      name: "Button"
    });
    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await userEvent.keyboard(TESTING_SPACE_KEY);
    expect(mockFn).toHaveBeenCalledTimes(2);
    button.blur();
  }
}`,...(le=(se=j.parameters)==null?void 0:se.docs)==null?void 0:le.source}}};const _e=["Default","Sizing","WithIcon","FigmaVariantGrid","BrandHierarchies","NeutralHierarchies","Disabled","CriticalAndReversed","WithBadge","IconAppearanceWithBadge","KeyboardInteraction"];export{h as BrandHierarchies,v as CriticalAndReversed,s as Default,x as Disabled,y as FigmaVariantGrid,B as IconAppearanceWithBadge,j as KeyboardInteraction,m as NeutralHierarchies,b as Sizing,f as WithBadge,g as WithIcon,_e as __namedExportsOrder,Te as default};
