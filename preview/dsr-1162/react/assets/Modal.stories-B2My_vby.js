import{r as p,j as e,o as N,R as H,T as Y}from"./iframe-BiNNSB5X.js";import{c as G,T as q,d as W}from"./keyboard-test.constants-CeXytiB6.js";import{f as V}from"./testing.utils-CqDjBm7P.js";import{B as t}from"./Button-BK2DwvDe.js";import{P as U}from"./Popover-udlohxQA.js";import{S as B}from"./SplitButton-CxWm9N20.js";import{T as J}from"./Textarea-RgXmXM3J.js";import{M as r}from"./Modal-joskCEzP.js";import"./preload-helper-Dp1pzeXC.js";import"./log-handlers-BBbCh0Xp.js";import"./useClickAway-DDFUbRNX.js";import"./useFocusTrap-CWMeHn_3.js";import"./keyboard.constants-BbEVZD1I.js";import"./useKeydownEscape-CdDMMT65.js";import"./useFreezeNavigation-D2b6cDGS.js";const{userEvent:i,within:y,expect:u,fn:Q,waitFor:X}=__STORYBOOK_MODULE_TEST__,Z=Object.keys(H),$=Object.keys(Y),Oe={title:"Composants/Modal",component:r,tags:["autodocs"],argTypes:{id:{control:"text"},title:{control:"text"},icon:{control:"select",options:["",...Z,...$].sort((n,o)=>n.localeCompare(o)),description:"Nom de l’icône à afficher",defaultValue:""},iconAppearance:{control:"select",options:["outlined","filled"]},description:{control:"text"},size:{control:"select",options:["xs","s","m","l","xl"]},closeOnOverlayClick:{control:"boolean"}}},f=Q(),c={args:{id:"modal-1",onClose:()=>{},isOpen:!1,title:"Connect to Wi-Fi",icon:"wifi",iconAppearance:"outlined",description:"Please connect to wifi to synchronise your projects or go to Settings to change your preferences.",primaryButton:e.jsx(t,{hierarchy:"primary",label:"Continue"}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Cancel"}),size:"xs",closeOnOverlayClick:!0},render:n=>{const[o,a]=p.useState(n.isOpen);return e.jsxs(e.Fragment,{children:[e.jsx(t,{hierarchy:"primary",label:"Open Modal",onClick:()=>a(!0)}),e.jsx(r,{...n,isOpen:n.isOpen||o,onClose:()=>a(!1)})]})}},O={args:{...c.args,id:"modal-1",onClose:()=>{},isOpen:!1,title:"Modal Title",icon:"settings",description:"La Modal (ou fenêtre modale) est un composant de superposition (overlay) qui interrompt le flux principal pour afficher un contenu ou solliciter une action de l’utilisateur. Elle nécessite une interaction explicite pour être fermée. Elle se superpose au contenu existant avec un fond atténué (overlay) et capte le focus tant qu’elle est ouverte.",primaryButton:e.jsx(t,{hierarchy:"primary",label:"Continue"}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Cancel"}),size:"xs",closeOnOverlayClick:!0},render:n=>{const[o,a]=p.useState({}),s=d=>{a(m=>({...m,[d]:!0}))},l=d=>{a(m=>({...m,[d]:!1}))};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:"12px",marginBottom:"16px"},children:[e.jsx(t,{hierarchy:"primary",label:"Open modal xs",onClick:()=>s("modal-1")}),e.jsx(t,{hierarchy:"primary",label:"Open modal s",onClick:()=>s("modal-2")}),e.jsx(t,{hierarchy:"primary",label:"Open modal m",onClick:()=>s("modal-3")}),e.jsx(t,{hierarchy:"primary",label:"Open modal l",onClick:()=>s("modal-4")}),e.jsx(t,{hierarchy:"primary",label:"Open modal xl",onClick:()=>s("modal-5")})]}),e.jsx(r,{...n,id:"modal-1",size:"xs",isOpen:o["modal-1"],onClose:()=>l("modal-1")}),e.jsx(r,{...n,id:"modal-2",size:"s",isOpen:o["modal-2"],onClose:()=>l("modal-2")}),e.jsx(r,{...n,id:"modal-3",size:"m",isOpen:o["modal-3"],onClose:()=>l("modal-3")}),e.jsx(r,{...n,id:"modal-4",size:"l",isOpen:o["modal-4"],onClose:()=>l("modal-4")}),e.jsx(r,{...n,id:"modal-5",size:"xl",isOpen:o["modal-5"],onClose:()=>l("modal-5")})]})}},h={args:{...c.args,id:"modal-2",onClose:()=>{},isOpen:!1,title:"Préciser le motif du refus",description:"En motivant votre refus, vous aidez votre collaborateur à mieux identifier comment corriger sa demande.",primaryButton:e.jsx(t,{hierarchy:"primary",label:"Envoyer"}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Annuler"}),size:"m",closeOnOverlayClick:!0},render:n=>{const[o,a]=p.useState(n.isOpen),[s,l]=p.useState(),d=[{value:"label-1",label:"Label 1"},{value:"label-2",label:"Label 2"},{value:"label-3",label:"Label 3"}];return e.jsxs(e.Fragment,{children:[e.jsx(t,{hierarchy:"primary",label:"Open Modal",onClick:()=>a(!0)}),e.jsxs(r,{...n,isOpen:n.isOpen||o,onClose:()=>a(!1),children:[e.jsx(J,{resizeable:!0}),e.jsx(N,{id:"select-1",label:"Select an option",options:d,value:s,onChange:m=>l(m)}),e.jsx(U,{content:"Contenu du popover",title:"Titre du popover",primaryButtonLabel:"Accepter",children:e.jsx(t,{hierarchy:"primary",label:"Custom Action"})})]})]})}},x=[{id:"save-draft",label:"Save as draft",onClick:()=>console.log("Save as draft")},{id:"save-template",label:"Save as template",onClick:()=>console.log("Save as template")}],C={args:{id:"modal-danger",onClose:()=>{},isOpen:!1,title:"Delete 3 documents",description:"The selected documents will be deleted.",size:"s",icon:"delete",iconAppearance:"filled",closeOnOverlayClick:!0,primaryButton:e.jsx(t,{hierarchy:"primary",isCritical:!0,label:"Delete",onClick:()=>{}}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Cancel",onClick:()=>{}})},render:n=>{const[o,a]=p.useState(n.isOpen);return e.jsxs(e.Fragment,{children:[e.jsx(t,{hierarchy:"primary",label:"Open Modal",onClick:()=>a(!0)}),e.jsx(r,{...n,isOpen:n.isOpen||o,onClose:()=>a(!1),primaryButton:e.jsx(t,{hierarchy:"primary",isCritical:!0,label:"Delete",onClick:()=>{console.log("Delete confirmed"),a(!1)}}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Cancel",onClick:()=>a(!1)})})]})}},b={args:{id:"modal-split",onClose:()=>{},isOpen:!1,title:"Save document",description:"Choose how to save your changes.",size:"m",closeOnOverlayClick:!0,primaryButton:e.jsx(B,{label:"Save",ariaLabelRight:"More save options",options:x,onClick:()=>{}}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Cancel",onClick:()=>{}})},render:n=>{const[o,a]=p.useState(n.isOpen);return e.jsxs(e.Fragment,{children:[e.jsx(t,{hierarchy:"primary",label:"Open Modal",onClick:()=>a(!0)}),e.jsx(r,{...n,isOpen:n.isOpen||o,onClose:()=>a(!1),primaryButton:e.jsx(B,{label:"Save",ariaLabelRight:"More save options",options:x,onClick:()=>{console.log("Save"),a(!1)}}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Cancel",onClick:()=>a(!1)})})]})}},g={tags:["!autodocs"],args:{...c.args,id:"modal-3",onClose:()=>{},isOpen:!1,title:"Delete 3 documents",description:"The selected documents will be deleted.",size:"s",icon:"delete",closeOnOverlayClick:!0,primaryButton:e.jsx(e.Fragment,{})},render:n=>{const[o,a]=p.useState(n.isOpen);return e.jsxs(e.Fragment,{children:[e.jsx(t,{hierarchy:"primary",label:"Open Modal",onClick:()=>a(!0)}),e.jsx(r,{...n,isOpen:n.isOpen||o,onClose:()=>a(!1),primaryButton:e.jsx(t,{hierarchy:"primary",isCritical:!0,label:"Continue",onClick:f}),secondaryButton:e.jsx(t,{appearance:"neutral",hierarchy:"transparent",label:"Cancel",onClick:()=>a(!1)})})]})},play:async()=>{V(),await i.tab(),await i.keyboard(G);const n=y(document.body).getByRole("dialog");u(n).toBeInTheDocument(),await i.tab();const o=y(n).getByRole("button",{name:/cancel/i});u(o).toHaveFocus(),await i.tab();const a=y(n).getByRole("button",{name:/continue/i});u(a).toHaveFocus(),await i.keyboard(q),u(f).toHaveBeenCalled(),await i.tab();const s=y(n).getByTestId("modal-close-button");u(s).toHaveFocus(),await i.keyboard(W),await X(()=>u(n).not.toBeVisible())}};var v,S,k;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    id: "modal-1",
    onClose: () => {},
    isOpen: false,
    title: "Connect to Wi-Fi",
    icon: "wifi",
    iconAppearance: "outlined",
    description: "Please connect to wifi to synchronise your projects or go to Settings to change your preferences.",
    primaryButton: <Button hierarchy="primary" label="Continue" />,
    secondaryButton: <Button appearance="neutral" hierarchy="transparent" label="Cancel" />,
    size: "xs",
    closeOnOverlayClick: true
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(args.isOpen);
    return <>
        <Button hierarchy="primary" label="Open Modal" onClick={() => setIsOpen(true)} />
        <Modal {...args} isOpen={args.isOpen || isOpen} onClose={() => setIsOpen(false)} />
      </>;
  }
}`,...(k=(S=c.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var j,E,I;O.parameters={...O.parameters,docs:{...(j=O.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "modal-1",
    onClose: () => {},
    isOpen: false,
    title: "Modal Title",
    icon: "settings",
    description: "La Modal (ou fenêtre modale) est un composant de superposition (overlay) qui interrompt le flux principal pour afficher un contenu ou solliciter une action de l’utilisateur. Elle nécessite une interaction explicite pour être fermée. Elle se superpose au contenu existant avec un fond atténué (overlay) et capte le focus tant qu’elle est ouverte.",
    primaryButton: <Button hierarchy="primary" label="Continue" />,
    secondaryButton: <Button appearance="neutral" hierarchy="transparent" label="Cancel" />,
    size: "xs",
    closeOnOverlayClick: true
  },
  render: args => {
    const [openState, setOpenState] = useState<{
      [key: string]: boolean;
    }>({});
    const handleOpen = (id: string) => {
      setOpenState(prevState => ({
        ...prevState,
        [id]: true
      }));
    };
    const handleClose = (id: string) => {
      setOpenState(prevState => ({
        ...prevState,
        [id]: false
      }));
    };
    return <>
        <div style={{
        display: "flex",
        gap: "12px",
        marginBottom: "16px"
      }}>
          <Button hierarchy="primary" label="Open modal xs" onClick={() => handleOpen("modal-1")} />
          <Button hierarchy="primary" label="Open modal s" onClick={() => handleOpen("modal-2")} />
          <Button hierarchy="primary" label="Open modal m" onClick={() => handleOpen("modal-3")} />
          <Button hierarchy="primary" label="Open modal l" onClick={() => handleOpen("modal-4")} />
          <Button hierarchy="primary" label="Open modal xl" onClick={() => handleOpen("modal-5")} />
        </div>
        <Modal {...args} id={"modal-1"} size="xs" isOpen={openState["modal-1"]} onClose={() => handleClose("modal-1")} />
        <Modal {...args} id={"modal-2"} size="s" isOpen={openState["modal-2"]} onClose={() => handleClose("modal-2")} />
        <Modal {...args} id={"modal-3"} size="m" isOpen={openState["modal-3"]} onClose={() => handleClose("modal-3")} />
        <Modal {...args} id={"modal-4"} size="l" isOpen={openState["modal-4"]} onClose={() => handleClose("modal-4")} />
        <Modal {...args} id={"modal-5"} size="xl" isOpen={openState["modal-5"]} onClose={() => handleClose("modal-5")} />
      </>;
  }
}`,...(I=(E=O.parameters)==null?void 0:E.docs)==null?void 0:I.source}}};var T,M,w;h.parameters={...h.parameters,docs:{...(T=h.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    id: "modal-2",
    onClose: () => {},
    isOpen: false,
    title: "Préciser le motif du refus",
    description: "En motivant votre refus, vous aidez votre collaborateur à mieux identifier comment corriger sa demande.",
    primaryButton: <Button hierarchy="primary" label="Envoyer" />,
    secondaryButton: <Button appearance="neutral" hierarchy="transparent" label="Annuler" />,
    size: "m",
    closeOnOverlayClick: true
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(args.isOpen);
    const [selectedOption, setSelectedOption] = useState<string>();
    const selectOptions = [{
      value: "label-1",
      label: "Label 1"
    }, {
      value: "label-2",
      label: "Label 2"
    }, {
      value: "label-3",
      label: "Label 3"
    }];
    return <>
        <Button hierarchy="primary" label="Open Modal" onClick={() => setIsOpen(true)} />
        <Modal {...args} isOpen={args.isOpen || isOpen} onClose={() => setIsOpen(false)}>
          <Textarea resizeable={true} />
          <Select id="select-1" label="Select an option" options={selectOptions} value={selectedOption} onChange={option => setSelectedOption(option)} />
          <Popover content="Contenu du popover" title="Titre du popover" primaryButtonLabel={"Accepter"}>
            <Button hierarchy="primary" label="Custom Action" />
          </Popover>
        </Modal>
      </>;
  }
}`,...(w=(M=h.parameters)==null?void 0:M.docs)==null?void 0:w.source}}};var z,D,F;C.parameters={...C.parameters,docs:{...(z=C.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    id: "modal-danger",
    onClose: () => {},
    isOpen: false,
    title: "Delete 3 documents",
    description: "The selected documents will be deleted.",
    size: "s",
    icon: "delete",
    iconAppearance: "filled",
    closeOnOverlayClick: true,
    primaryButton: <Button hierarchy="primary" isCritical label="Delete" onClick={() => {}} />,
    secondaryButton: <Button appearance="neutral" hierarchy="transparent" label="Cancel" onClick={() => {}} />
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(args.isOpen);
    return <>
        <Button hierarchy="primary" label="Open Modal" onClick={() => setIsOpen(true)} />
        <Modal {...args} isOpen={args.isOpen || isOpen} onClose={() => setIsOpen(false)} primaryButton={<Button hierarchy="primary" isCritical label="Delete" onClick={() => {
        console.log("Delete confirmed");
        setIsOpen(false);
      }} />} secondaryButton={<Button appearance="neutral" hierarchy="transparent" label="Cancel" onClick={() => setIsOpen(false)} />} />
      </>;
  }
}`,...(F=(D=C.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var _,R,P;b.parameters={...b.parameters,docs:{...(_=b.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    id: "modal-split",
    onClose: () => {},
    isOpen: false,
    title: "Save document",
    description: "Choose how to save your changes.",
    size: "m",
    closeOnOverlayClick: true,
    primaryButton: <SplitButton label="Save" ariaLabelRight="More save options" options={splitMenuOptions} onClick={() => {}} />,
    secondaryButton: <Button appearance="neutral" hierarchy="transparent" label="Cancel" onClick={() => {}} />
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(args.isOpen);
    return <>
        <Button hierarchy="primary" label="Open Modal" onClick={() => setIsOpen(true)} />
        <Modal {...args} isOpen={args.isOpen || isOpen} onClose={() => setIsOpen(false)} primaryButton={<SplitButton label="Save" ariaLabelRight="More save options" options={splitMenuOptions} onClick={() => {
        console.log("Save");
        setIsOpen(false);
      }} />} secondaryButton={<Button appearance="neutral" hierarchy="transparent" label="Cancel" onClick={() => setIsOpen(false)} />} />
      </>;
  }
}`,...(P=(R=b.parameters)==null?void 0:R.docs)==null?void 0:P.source}}};var A,L,K;g.parameters={...g.parameters,docs:{...(A=g.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    ...Default.args,
    id: "modal-3",
    onClose: () => {},
    isOpen: false,
    title: "Delete 3 documents",
    description: "The selected documents will be deleted.",
    size: "s",
    icon: "delete",
    closeOnOverlayClick: true,
    primaryButton: <></>
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(args.isOpen);
    return <>
        <Button hierarchy="primary" label="Open Modal" onClick={() => setIsOpen(true)} />
        <Modal {...args} isOpen={args.isOpen || isOpen} onClose={() => setIsOpen(false)} primaryButton={<Button hierarchy="primary" isCritical label="Continue" onClick={mockFn} />} secondaryButton={<Button appearance="neutral" hierarchy="transparent" label="Cancel" onClick={() => setIsOpen(false)} />} />
      </>;
  },
  play: async () => {
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_SPACE_KEY);
    const modal = within(document.body).getByRole("dialog");
    expect(modal).toBeInTheDocument();
    await userEvent.tab();
    const cancelButton = within(modal).getByRole("button", {
      name: /cancel/i
    });
    expect(cancelButton).toHaveFocus();
    await userEvent.tab();
    const continueButton = within(modal).getByRole("button", {
      name: /continue/i
    });
    expect(continueButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    expect(mockFn).toHaveBeenCalled();
    await userEvent.tab();
    const closeButton = within(modal).getByTestId("modal-close-button");
    expect(closeButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(modal).not.toBeVisible());
  }
}`,...(K=(L=g.parameters)==null?void 0:L.docs)==null?void 0:K.source}}};const he=["Default","Sizes","WithCustomContent","PrimaryDanger","PrimarySplitButton","KeyboardInteraction"];export{c as Default,g as KeyboardInteraction,C as PrimaryDanger,b as PrimarySplitButton,O as Sizes,h as WithCustomContent,he as __namedExportsOrder,Oe as default};
