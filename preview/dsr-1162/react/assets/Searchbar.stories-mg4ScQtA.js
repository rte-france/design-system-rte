import{j as c,r as e,f as I,g as W}from"./iframe-DMhjPgHI.js";import{S as v,D as V}from"./Searchbar-BropRdkh.js";import{T as te,a as oe}from"./keyboard-test.constants-XtgfM6MF.js";import"./preload-helper-Dp1pzeXC.js";import"./BaseTextInput-SDuKcXIK.js";const{expect:g,userEvent:w,waitFor:O,within:ae}=__STORYBOOK_MODULE_TEST__,pe={title:"Composants/Searchbar/Searchbar",component:v,tags:["autodocs"],argTypes:{id:{control:"text"},appearance:{control:"select",options:["primary","secondary"]},compactSpacing:{control:"boolean"},showResetButton:{control:"boolean",defaultValue:!0},assistiveText:{control:"text",defaultValue:""},value:{control:"text"},disabled:{control:"boolean"},label:{control:"text",defaultValue:"Rechercher"},autoComplete:{control:"text"}},args:{autoComplete:"off"}},y={args:{id:"searchbar-default",appearance:"primary",showResetButton:!0,assistiveText:"Texte assistif",label:"Rechercher",value:"",disabled:!1,autoComplete:"off"}},b={render:n=>c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px",width:"fit-content"},children:[c.jsx(v,{...n,id:"searchbar-primary",appearance:"primary"}),c.jsx(v,{...n,id:"searchbar-secondary",appearance:"secondary"})]}),args:{...y.args,value:""}},C={render:n=>c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px",width:"fit-content"},children:[c.jsx(v,{...n,id:"searchbar-primary-compact",appearance:"primary"}),c.jsx(v,{...n,id:"searchbar-secondary-compact",appearance:"secondary"})]}),args:{...y.args,compactSpacing:!0,value:""}},x={args:{...y.args,value:"Texte recherché",showResetButton:!0}},E={render:n=>{const d=["option1","option2","option3"],[t,s]=e.useState(!1),[f,o]=e.useState(""),r=e.useRef(null),[l,h]=e.useState(void 0);e.useEffect(()=>{if(r.current){const a=r.current.offsetWidth;h(a)}},[]),e.useEffect(()=>{var u;function a(){d.length>0&&!t&&s(!0)}const i=(u=r.current)==null?void 0:u.querySelector("input");return i==null||i.addEventListener("focus",a),()=>{i==null||i.removeEventListener("focus",a)}},[d.length,t]);function p(a){o(a??""),d.length>0&&s(!0)}function m(a){o(a),s(!1)}function S(){s(!1)}return c.jsx("div",{ref:r,style:{width:"fit-content"},children:c.jsx(I,{dropdownId:`${n.id??"searchbar"}-dropdown`,trigger:c.jsx(v,{...n,value:f,onChange:p,assistiveText:n.assistiveText}),isOpen:t,onClose:S,position:"bottom",alignment:"start",offset:V,autofocus:!1,style:l?{width:l}:void 0,children:d.map(a=>c.jsx(W,{label:a,onClick:()=>m(a)},a))})})},args:{id:"searchbar-with-dropdown",appearance:"primary",showResetButton:!0,assistiveText:"Select a filter option before typing",value:"",disabled:!1,autoComplete:"off"}},D={render:n=>{const d=e.useMemo(()=>["Apple","Apple2","Banana","Banana2","Cherry","Date","Elderberry","Fig","Grape","Honeydew","Kiwi","Lemon"],[]),[t,s]=e.useState(""),[f,o]=e.useState(!1),r=e.useRef(null),[l,h]=e.useState(void 0),p=e.useMemo(()=>!t||t.length<3?[]:d.filter(a=>a.toLowerCase().includes(t.toLowerCase())),[t,d]);e.useEffect(()=>{if(r.current){const a=r.current.offsetWidth;h(a)}},[]),e.useEffect(()=>{o(p.length>0)},[p.length]);function m(a){s(a??"")}function S(){o(!1)}return c.jsx("div",{ref:r,style:{width:"fit-content"},children:c.jsx(I,{dropdownId:`${n.id??"searchbar"}-dropdown`,trigger:c.jsx(v,{id:"searchbar-filtered",appearance:n.appearance,value:t,compactSpacing:n.compactSpacing,onChange:m,assistiveText:n.assistiveText,autoComplete:n.autoComplete}),isOpen:f,onClose:S,position:"bottom",alignment:"start",offset:V,autofocus:!1,style:l?{width:l}:void 0,children:p.map(a=>c.jsx(W,{label:a,onClick:()=>{s(a),o(!1)}},a))})})},args:{...y.args,compactSpacing:!1,appearance:"primary"}},R={render:n=>{const d=e.useMemo(()=>["Apple","Apple2"],[]),[t,s]=e.useState(""),[f,o]=e.useState(!1),r=e.useRef(null),[l,h]=e.useState(void 0),p=e.useMemo(()=>!t||t.length<3?[]:d.filter(i=>i.toLowerCase().includes(t.toLowerCase())),[t,d]);e.useEffect(()=>{if(r.current){const i=r.current.offsetWidth;h(i)}},[]),e.useEffect(()=>{o(p.length>0)},[p.length]);function m(i){console.log(i),s(i??"")}function S(i){console.log("Selected option:",i),s(i),o(!1)}function a(){o(!1)}return c.jsx("div",{ref:r,style:{width:"fit-content"},children:c.jsx(I,{dropdownId:`${n.id??"searchbar"}-dropdown`,trigger:c.jsx(v,{id:"searchbar-keyboard-navigation",appearance:n.appearance,value:t,compactSpacing:n.compactSpacing,onChange:m,assistiveText:"Type at least 3 characters to filter options",showResetButton:!0,autoComplete:n.autoComplete}),isOpen:f,onClose:a,position:"bottom",alignment:"start",offset:V,autofocus:!1,style:l?{width:l}:void 0,children:p.map(i=>c.jsx(W,{label:i,onClick:()=>S(i)},i))})})},args:{compactSpacing:!1,appearance:"primary"},play:async({canvasElement:n})=>{var r;const t=ae(n).getByRole("textbox");await w.click(t),g(t).toHaveFocus(),await w.type(t,"app"),await O(()=>{const l=document.getElementById("overlay-root"),h=l==null?void 0:l.querySelector("[data-dropdown-id]");g(h).toBeInTheDocument()}),await w.tab();const s=document.getElementById("overlay-root"),f=s==null?void 0:s.querySelector("[data-dropdown-id]"),o=(r=f==null?void 0:f.querySelector("ul"))==null?void 0:r.querySelectorAll("li");await O(()=>{g(o==null?void 0:o[0]).toHaveFocus()}),await w.keyboard(oe),g(o==null?void 0:o[1]).toHaveFocus(),await w.keyboard(te),await O(()=>{g(t.value).toBe("Apple2")})}},T={render:n=>{const d=e.useMemo(()=>["Apple","Apple2"],[]),[t,s]=e.useState(""),[f,o]=e.useState(!1),r=e.useRef(null),[l,h]=e.useState(void 0),p=e.useMemo(()=>!t||t.length<3?[]:d.filter(u=>u.toLowerCase().includes(t.toLowerCase())),[t,d]);e.useEffect(()=>{if(r.current){const u=r.current.offsetWidth;h(u)}},[]),e.useEffect(()=>{o(p.length>0)},[p.length]);function m(u){s(u??"")}function S(u){s(u),o(!1)}function a(u){console.log("Searched content:",u)}function i(){o(!1)}return c.jsx("div",{ref:r,style:{width:"fit-content"},children:c.jsx(I,{dropdownId:`${n.id??"searchbar"}-dropdown`,trigger:c.jsx(v,{id:"searchbar-keyboard-search",appearance:n.appearance,value:t,compactSpacing:n.compactSpacing,onChange:m,onSearch:a,assistiveText:"Type at least 3 characters to filter options",showResetButton:!0,autoComplete:n.autoComplete}),isOpen:f,onClose:i,position:"bottom",alignment:"start",offset:V,autofocus:!1,style:l?{width:l}:void 0,children:p.map(u=>c.jsx(W,{label:u,onClick:()=>S(u)},u))})})},args:{...y.args,compactSpacing:!1,appearance:"primary",autoComplete:"off"},play:async({canvasElement:n,args:d})=>{var h;const t=ae(n),s=t.getByRole("textbox");await w.click(s),g(s).toHaveFocus(),await w.type(s,"app"),await O(()=>{const p=document.getElementById("overlay-root"),m=p==null?void 0:p.querySelector("[data-dropdown-id]");g(m).toBeInTheDocument()}),await w.tab();const f=document.getElementById("overlay-root"),o=f==null?void 0:f.querySelector("[data-dropdown-id]"),r=(h=o==null?void 0:o.querySelector("ul"))==null?void 0:h.querySelectorAll("li");await O(()=>{g(r==null?void 0:r[0]).toHaveFocus()}),await w.keyboard(te),await O(()=>{g(s.value).toBe("Apple")});const l=t.getByRole("button",{name:d.label});await w.click(l)}};var B,F,k;y.parameters={...y.parameters,docs:{...(B=y.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    id: "searchbar-default",
    appearance: "primary",
    showResetButton: true,
    assistiveText: "Texte assistif",
    label: "Rechercher",
    value: "",
    disabled: false,
    autoComplete: "off"
  }
}`,...(k=(F=y.parameters)==null?void 0:F.docs)==null?void 0:k.source}}};var L,j,A;b.parameters={...b.parameters,docs:{...(L=b.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    width: "fit-content"
  }}>
      <Searchbar {...args} id="searchbar-primary" appearance="primary" />
      <Searchbar {...args} id="searchbar-secondary" appearance="secondary" />
    </div>,
  args: {
    ...Default.args,
    value: ""
  }
}`,...(A=(j=b.parameters)==null?void 0:j.docs)==null?void 0:A.source}}};var _,M,N;C.parameters={...C.parameters,docs:{...(_=C.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    width: "fit-content"
  }}>
      <Searchbar {...args} id="searchbar-primary-compact" appearance="primary" />
      <Searchbar {...args} id="searchbar-secondary-compact" appearance="secondary" />
    </div>,
  args: {
    ...Default.args,
    compactSpacing: true,
    value: ""
  }
}`,...(N=(M=C.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};var q,H,K;x.parameters={...x.parameters,docs:{...(q=x.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: "Texte recherché",
    showResetButton: true
  }
}`,...(K=(H=x.parameters)==null?void 0:H.docs)==null?void 0:K.source}}};var $,G,Y;E.parameters={...E.parameters,docs:{...($=E.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: args => {
    const options = ["option1", "option2", "option3"];
    const [isOpen, setIsOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [dropdownWidth, setDropdownWidth] = useState<number | undefined>(undefined);
    useEffect(() => {
      if (wrapperRef.current) {
        const width = wrapperRef.current.offsetWidth;
        setDropdownWidth(width);
      }
    }, []);
    useEffect(() => {
      function handleFocus() {
        if (options.length > 0 && !isOpen) {
          setIsOpen(true);
        }
      }
      const input = wrapperRef.current?.querySelector("input");
      input?.addEventListener("focus", handleFocus);
      return () => {
        input?.removeEventListener("focus", handleFocus);
      };
    }, [options.length, isOpen]);
    function handleChange(value: string | undefined) {
      setSearchValue(value ?? "");
      if (options.length > 0) {
        setIsOpen(true);
      }
    }
    function handleOptionSelect(option: string) {
      setSearchValue(option);
      setIsOpen(false);
    }
    function handleDropdownClose() {
      setIsOpen(false);
    }
    return <div ref={wrapperRef} style={{
      width: "fit-content"
    }}>
        <Dropdown dropdownId={\`\${args.id ?? "searchbar"}-dropdown\`} trigger={<Searchbar {...args} value={searchValue} onChange={handleChange} assistiveText={args.assistiveText} />} isOpen={isOpen} onClose={handleDropdownClose} position="bottom" alignment="start" offset={DROPDOWN_OFFSET} autofocus={false} style={dropdownWidth ? {
        width: dropdownWidth
      } : undefined}>
          {options.map(option => <DropdownItem key={option} label={option} onClick={() => handleOptionSelect(option)} />)}
        </Dropdown>
      </div>;
  },
  args: {
    id: "searchbar-with-dropdown",
    appearance: "primary",
    showResetButton: true,
    assistiveText: "Select a filter option before typing",
    value: "",
    disabled: false,
    autoComplete: "off"
  }
}`,...(Y=(G=E.parameters)==null?void 0:G.docs)==null?void 0:Y.source}}};var P,U,z;D.parameters={...D.parameters,docs:{...(P=D.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: args => {
    const allOptions = useMemo(() => ["Apple", "Apple2", "Banana", "Banana2", "Cherry", "Date", "Elderberry", "Fig", "Grape", "Honeydew", "Kiwi", "Lemon"], []);
    const [searchValue, setSearchValue] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [dropdownWidth, setDropdownWidth] = useState<number | undefined>(undefined);
    const filteredOptions = useMemo(() => {
      if (!searchValue || searchValue.length < 3) {
        return [];
      }
      return allOptions.filter(option => option.toLowerCase().includes(searchValue.toLowerCase()));
    }, [searchValue, allOptions]);
    useEffect(() => {
      if (wrapperRef.current) {
        const width = wrapperRef.current.offsetWidth;
        setDropdownWidth(width);
      }
    }, []);
    useEffect(() => {
      setIsOpen(filteredOptions.length > 0);
    }, [filteredOptions.length]);
    function handleChange(value: string | undefined) {
      setSearchValue(value ?? "");
    }
    function handleDropdownClose() {
      setIsOpen(false);
    }
    return <div ref={wrapperRef} style={{
      width: "fit-content"
    }}>
        <Dropdown dropdownId={\`\${args.id ?? "searchbar"}-dropdown\`} trigger={<Searchbar id="searchbar-filtered" appearance={args.appearance} value={searchValue} compactSpacing={args.compactSpacing} onChange={handleChange} assistiveText={args.assistiveText} autoComplete={args.autoComplete} />} isOpen={isOpen} onClose={handleDropdownClose} position="bottom" alignment="start" offset={DROPDOWN_OFFSET} autofocus={false} style={dropdownWidth ? {
        width: dropdownWidth
      } : undefined}>
          {filteredOptions.map(option => <DropdownItem key={option} label={option} onClick={() => {
          setSearchValue(option);
          setIsOpen(false);
        }} />)}
        </Dropdown>
      </div>;
  },
  args: {
    ...Default.args,
    compactSpacing: false,
    appearance: "primary"
  }
}`,...(z=(U=D.parameters)==null?void 0:U.docs)==null?void 0:z.source}}};var J,Q,X;R.parameters={...R.parameters,docs:{...(J=R.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: args => {
    const allOptions = useMemo(() => ["Apple", "Apple2"], []);
    const [searchValue, setSearchValue] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [dropdownWidth, setDropdownWidth] = useState<number | undefined>(undefined);
    const filteredOptions = useMemo(() => {
      if (!searchValue || searchValue.length < 3) {
        return [];
      }
      return allOptions.filter(option => option.toLowerCase().includes(searchValue.toLowerCase()));
    }, [searchValue, allOptions]);
    useEffect(() => {
      if (wrapperRef.current) {
        const width = wrapperRef.current.offsetWidth;
        setDropdownWidth(width);
      }
    }, []);
    useEffect(() => {
      setIsOpen(filteredOptions.length > 0);
    }, [filteredOptions.length]);
    function handleChange(value: string | undefined) {
      console.log(value);
      setSearchValue(value ?? "");
    }
    function handleOptionSelect(option: string) {
      console.log("Selected option:", option);
      setSearchValue(option);
      setIsOpen(false);
    }
    function handleDropdownClose() {
      setIsOpen(false);
    }
    return <div ref={wrapperRef} style={{
      width: "fit-content"
    }}>
        <Dropdown dropdownId={\`\${args.id ?? "searchbar"}-dropdown\`} trigger={<Searchbar id="searchbar-keyboard-navigation" appearance={args.appearance} value={searchValue} compactSpacing={args.compactSpacing} onChange={handleChange} assistiveText="Type at least 3 characters to filter options" showResetButton={true} autoComplete={args.autoComplete} />} isOpen={isOpen} onClose={handleDropdownClose} position="bottom" alignment="start" offset={DROPDOWN_OFFSET} autofocus={false} style={dropdownWidth ? {
        width: dropdownWidth
      } : undefined}>
          {filteredOptions.map(option => <DropdownItem key={option} label={option} onClick={() => handleOptionSelect(option)} />)}
        </Dropdown>
      </div>;
  },
  args: {
    compactSpacing: false,
    appearance: "primary"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox") as HTMLInputElement;
    await userEvent.click(input);
    expect(input).toHaveFocus();
    await userEvent.type(input, "app");
    await waitFor(() => {
      const overlay = document.getElementById("overlay-root");
      const dropdown = overlay?.querySelector("[data-dropdown-id]");
      expect(dropdown).toBeInTheDocument();
    });
    await userEvent.tab();
    const overlay = document.getElementById("overlay-root");
    const dropdown = overlay?.querySelector("[data-dropdown-id]");
    const menuItems = dropdown?.querySelector("ul")?.querySelectorAll("li");
    await waitFor(() => {
      expect(menuItems?.[0]).toHaveFocus();
    });
    await userEvent.keyboard(TESTING_DOWN_KEY);
    expect(menuItems?.[1]).toHaveFocus();
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => {
      expect(input.value).toBe("Apple2");
    });
  }
}`,...(X=(Q=R.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ne;T.parameters={...T.parameters,docs:{...(Z=T.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: args => {
    const allOptions = useMemo(() => ["Apple", "Apple2"], []);
    const [searchValue, setSearchValue] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [dropdownWidth, setDropdownWidth] = useState<number | undefined>(undefined);
    const filteredOptions = useMemo(() => {
      if (!searchValue || searchValue.length < 3) {
        return [];
      }
      return allOptions.filter(option => option.toLowerCase().includes(searchValue.toLowerCase()));
    }, [searchValue, allOptions]);
    useEffect(() => {
      if (wrapperRef.current) {
        const width = wrapperRef.current.offsetWidth;
        setDropdownWidth(width);
      }
    }, []);
    useEffect(() => {
      setIsOpen(filteredOptions.length > 0);
    }, [filteredOptions.length]);
    function handleChange(value: string | undefined) {
      setSearchValue(value ?? "");
    }
    function handleOptionSelect(option: string) {
      setSearchValue(option);
      setIsOpen(false);
    }
    function handleSearch(value: string | undefined) {
      console.log("Searched content:", value);
    }
    function handleDropdownClose() {
      setIsOpen(false);
    }
    return <div ref={wrapperRef} style={{
      width: "fit-content"
    }}>
        <Dropdown dropdownId={\`\${args.id ?? "searchbar"}-dropdown\`} trigger={<Searchbar id="searchbar-keyboard-search" appearance={args.appearance} value={searchValue} compactSpacing={args.compactSpacing} onChange={handleChange} onSearch={handleSearch} assistiveText="Type at least 3 characters to filter options" showResetButton={true} autoComplete={args.autoComplete} />} isOpen={isOpen} onClose={handleDropdownClose} position="bottom" alignment="start" offset={DROPDOWN_OFFSET} autofocus={false} style={dropdownWidth ? {
        width: dropdownWidth
      } : undefined}>
          {filteredOptions.map(option => <DropdownItem key={option} label={option} onClick={() => handleOptionSelect(option)} />)}
        </Dropdown>
      </div>;
  },
  args: {
    ...Default.args,
    compactSpacing: false,
    appearance: "primary",
    autoComplete: "off"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox") as HTMLInputElement;
    await userEvent.click(input);
    expect(input).toHaveFocus();
    await userEvent.type(input, "app");
    await waitFor(() => {
      const overlay = document.getElementById("overlay-root");
      const dropdown = overlay?.querySelector("[data-dropdown-id]");
      expect(dropdown).toBeInTheDocument();
    });
    await userEvent.tab();
    const overlay = document.getElementById("overlay-root");
    const dropdown = overlay?.querySelector("[data-dropdown-id]");
    const menuItems = dropdown?.querySelector("ul")?.querySelectorAll("li");
    await waitFor(() => {
      expect(menuItems?.[0]).toHaveFocus();
    });
    await userEvent.keyboard(TESTING_ENTER_KEY);
    await waitFor(() => {
      expect(input.value).toBe("Apple");
    });
    const searchButton = canvas.getByRole("button", {
      name: args.label
    });
    await userEvent.click(searchButton);
  }
}`,...(ne=(ee=T.parameters)==null?void 0:ee.docs)==null?void 0:ne.source}}};const de=["Default","Appearances","CompactSpacing","WithFilledValue","WithDropdown","WithFilteredOptions","KeyboardNavigationWithFilteredOptions","KeyboardNavigationAndSearch"];export{b as Appearances,C as CompactSpacing,y as Default,T as KeyboardNavigationAndSearch,R as KeyboardNavigationWithFilteredOptions,E as WithDropdown,x as WithFilledValue,D as WithFilteredOptions,de as __namedExportsOrder,pe as default};
