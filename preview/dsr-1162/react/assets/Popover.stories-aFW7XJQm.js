import{j as t,r as G}from"./iframe-BiNNSB5X.js";import{T as H,d as M}from"./keyboard-test.constants-CeXytiB6.js";import{f as Y}from"./testing.utils-CqDjBm7P.js";import{P as e}from"./Popover-udlohxQA.js";import"./preload-helper-Dp1pzeXC.js";import"./log-handlers-BBbCh0Xp.js";import"./useClickAway-DDFUbRNX.js";import"./useFocusTrap-CWMeHn_3.js";import"./keyboard.constants-BbEVZD1I.js";import"./useKeydownEscape-CdDMMT65.js";import"./Button-BK2DwvDe.js";const{expect:r,userEvent:n,waitFor:g,within:h}=__STORYBOOK_MODULE_TEST__,et={title:"Composants/Popover",component:e,tags:["autodocs"],argTypes:{position:{control:"select",options:["auto","top","bottom","left","right"],description:"Position of the popover relative to trigger",defaultValue:"auto"},alignment:{control:"select",options:["start","center","end"],description:"Alignment of the popover",defaultValue:"start"},arrow:{control:"boolean",description:"Whether to show the arrow",defaultValue:!0},title:{control:"text",description:"Title of the popover",defaultValue:"Popover Title"},content:{control:"text",description:"Content of the popover",defaultValue:"Popover content"},primaryButtonLabel:{control:"text",description:"Label for the primary button",defaultValue:"Close"},secondaryButtonLabel:{control:"text",description:"Label for the secondary button",defaultValue:"Cancel"},children:{table:{disable:!0}},triggerStyles:{table:{disable:!0}},className:{table:{disable:!0}}},parameters:{layout:"centered"}},s={args:{position:"auto",arrow:!0,title:"Popover Title",content:"Informations complémentaires.",primaryButtonLabel:"Fermer",children:t.jsx("button",{children:"Afficher les informations"})}},c={args:{position:"bottom",alignment:"start",arrow:!0,title:"Confirm Action",content:"Are you sure you want to proceed with this action? This cannot be undone.",primaryButtonLabel:"Confirm",secondaryButtonLabel:"Cancel",children:t.jsx("button",{children:"Open Confirmation"})}},l={render:o=>t.jsxs("div",{style:{display:"flex",gap:"16px"},children:[t.jsx(e,{...o,position:"top",children:t.jsx("button",{children:"Top"})}),t.jsx(e,{...o,position:"bottom",children:t.jsx("button",{children:"Bottom"})}),t.jsx(e,{...o,position:"right",children:t.jsx("button",{children:"Right"})}),t.jsx(e,{...o,position:"left",children:t.jsx("button",{children:"Left"})})]}),args:{arrow:!0,alignment:"center",title:"Popover position",content:"This popover demonstrates a position.",primaryButtonLabel:"Close",children:t.jsx("button",{children:"Position"})}},u={render:o=>t.jsxs("div",{style:{display:"flex",gap:"16px"},children:[t.jsx(e,{...o,alignment:"start",children:t.jsx("button",{children:"Start"})}),t.jsx(e,{...o,alignment:"center",children:t.jsx("button",{children:"Center"})}),t.jsx(e,{...o,alignment:"end",children:t.jsx("button",{children:"End"})})]}),args:{position:"bottom",arrow:!0,title:"Popover alignment",content:"This popover demonstrates an alignment.",primaryButtonLabel:"Close",children:t.jsx("button",{children:"Alignment"})}},p={render:o=>{const[a,i]=G.useState("Aucune action sélectionnée.");return t.jsxs("div",{children:[t.jsx(e,{...o,onClickPrimaryButton:()=>i("Action confirmée."),onClickSecondaryButton:()=>i("Action annulée.")}),t.jsx("p",{children:a})]})},args:{position:"bottom",alignment:"start",arrow:!0,title:"Confirm Action",content:"Are you sure you want to proceed with this action? This cannot be undone.",primaryButtonLabel:"Confirm",secondaryButtonLabel:"Cancel",children:t.jsx("button",{children:"Open Confirmation"})}},m={args:{position:"top",alignment:"center",arrow:!0,"aria-label":"Informations complémentaires",content:"This popover has no title, just content and a close button.",primaryButtonLabel:"Got it",children:t.jsx("button",{children:"Show Info"})}},d={args:{position:"right",alignment:"start",arrow:!1,title:"No Arrow",content:"This popover is displayed without an arrow pointer.",primaryButtonLabel:"Close",children:t.jsx("button",{children:"Open Without Arrow"})}},b={tags:["!autodocs"],args:{position:"auto",arrow:!0,title:"Popover Title",content:"Le Popover est un composant de type superposition (overlay), qui apparaît au clic, au focus ou au survol d'un élément déclencheur (trigger). Il est utilisé pour afficher un contenu contextuel enrichi : aide, options, actions complémentaires…",primaryButtonLabel:"Close",secondaryButtonLabel:"Cancel",children:t.jsx("button",{children:"Open Popover"})},play:async()=>{Y(),await n.tab(),await n.keyboard(H);const o=h(document.body).getByRole("dialog");await g(()=>r(o).toBeVisible()),await n.tab();const a=h(o).getByRole("button",{name:/close/i});r(a).toHaveFocus(),await n.tab();const i=h(o).getByRole("button",{name:/cancel/i});r(i).toHaveFocus(),await n.tab(),r(a).toHaveFocus(),await n.keyboard(M),await g(()=>r(o).not.toBeVisible())}};var v,y,f;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    position: "auto",
    arrow: true,
    title: "Popover Title",
    content: "Informations complémentaires.",
    primaryButtonLabel: "Fermer",
    children: <button>Afficher les informations</button>
  }
}`,...(f=(y=s.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var w,x,B;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    position: "bottom",
    alignment: "start",
    arrow: true,
    title: "Confirm Action",
    content: "Are you sure you want to proceed with this action? This cannot be undone.",
    primaryButtonLabel: "Confirm",
    secondaryButtonLabel: "Cancel",
    children: <button>Open Confirmation</button>
  }
}`,...(B=(x=c.parameters)==null?void 0:x.docs)==null?void 0:B.source}}};var P,C,T;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    gap: "16px"
  }}>
      <Popover {...args} position="top">
        <button>Top</button>
      </Popover>
      <Popover {...args} position="bottom">
        <button>Bottom</button>
      </Popover>
      <Popover {...args} position="right">
        <button>Right</button>
      </Popover>
      <Popover {...args} position="left">
        <button>Left</button>
      </Popover>
    </div>,
  args: {
    arrow: true,
    alignment: "center",
    title: "Popover position",
    content: "This popover demonstrates a position.",
    primaryButtonLabel: "Close",
    children: <button>Position</button>
  }
}`,...(T=(C=l.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var E,j,A;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    gap: "16px"
  }}>
      <Popover {...args} alignment="start">
        <button>Start</button>
      </Popover>
      <Popover {...args} alignment="center">
        <button>Center</button>
      </Popover>
      <Popover {...args} alignment="end">
        <button>End</button>
      </Popover>
    </div>,
  args: {
    position: "bottom",
    arrow: true,
    title: "Popover alignment",
    content: "This popover demonstrates an alignment.",
    primaryButtonLabel: "Close",
    children: <button>Alignment</button>
  }
}`,...(A=(j=u.parameters)==null?void 0:j.docs)==null?void 0:A.source}}};var L,S,_;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: args => {
    const [message, setMessage] = useState("Aucune action sélectionnée.");
    return <div>
        <Popover {...args} onClickPrimaryButton={() => setMessage("Action confirmée.")} onClickSecondaryButton={() => setMessage("Action annulée.")} />
        <p>{message}</p>
      </div>;
  },
  args: {
    position: "bottom",
    alignment: "start",
    arrow: true,
    title: "Confirm Action",
    content: "Are you sure you want to proceed with this action? This cannot be undone.",
    primaryButtonLabel: "Confirm",
    secondaryButtonLabel: "Cancel",
    children: <button>Open Confirmation</button>
  }
}`,...(_=(S=p.parameters)==null?void 0:S.docs)==null?void 0:_.source}}};var I,O,R;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    position: "top",
    alignment: "center",
    arrow: true,
    "aria-label": "Informations complémentaires",
    content: "This popover has no title, just content and a close button.",
    primaryButtonLabel: "Got it",
    children: <button>Show Info</button>
  }
}`,...(R=(O=m.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};var F,V,N;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    position: "right",
    alignment: "start",
    arrow: false,
    title: "No Arrow",
    content: "This popover is displayed without an arrow pointer.",
    primaryButtonLabel: "Close",
    children: <button>Open Without Arrow</button>
  }
}`,...(N=(V=d.parameters)==null?void 0:V.docs)==null?void 0:N.source}}};var W,k,K;b.parameters={...b.parameters,docs:{...(W=b.parameters)==null?void 0:W.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    position: "auto",
    arrow: true,
    title: "Popover Title",
    content: "Le Popover est un composant de type superposition (overlay), qui apparaît au clic, au focus ou au survol d'un élément déclencheur (trigger). Il est utilisé pour afficher un contenu contextuel enrichi : aide, options, actions complémentaires…",
    primaryButtonLabel: "Close",
    secondaryButtonLabel: "Cancel",
    children: <button>Open Popover</button>
  },
  play: async () => {
    focusElementBeforeComponent();
    await userEvent.tab();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    const popover = within(document.body).getByRole("dialog");
    await waitFor(() => expect(popover).toBeVisible());
    await userEvent.tab();
    const closeButton = within(popover).getByRole("button", {
      name: /close/i
    });
    expect(closeButton).toHaveFocus();
    await userEvent.tab();
    const cancelButton = within(popover).getByRole("button", {
      name: /cancel/i
    });
    expect(cancelButton).toHaveFocus();
    await userEvent.tab();
    expect(closeButton).toHaveFocus();
    await userEvent.keyboard(TESTING_ESCAPE_KEY);
    await waitFor(() => expect(popover).not.toBeVisible());
  }
}`,...(K=(k=b.parameters)==null?void 0:k.docs)==null?void 0:K.source}}};const nt=["Default","WithTwoButtons","Positions","Alignments","Actions","WithoutTitle","WithoutArrow","KeyboardInteraction"];export{p as Actions,u as Alignments,s as Default,b as KeyboardInteraction,l as Positions,c as WithTwoButtons,d as WithoutArrow,m as WithoutTitle,nt as __namedExportsOrder,et as default};
