"use strict";(Array.isArray(self.webpackChunkdayline)?self.webpackChunkdayline:self.webpackChunkdayline=[]).push([[960],{6155(e,a,t){t.d(a,{_7:()=>c,Jb:()=>R,_k:()=>m,Tn:()=>g,rB:()=>p});var n=t(4848),i=t(6540),s=t(800),r=t(1879);function l(e){const[a,t]=(0,i.useState)();return(0,i.useEffect)(()=>{if(t(void 0),!e)return;const a=new AbortController;return e(a.signal).catch(()=>null).then(n=>{a.signal.aborted||t({request:e,data:n})}),()=>{a.abort()}},[e]),a?.request===e?a.data:void 0}var o=t(3527);async function d(e){const{holidaysCountries:a}=await(0,o.uW)();return a}function c({value:e,onChange:a}){const{language:t,t:o}=(0,r.Ym)(),c=l(d),h=(0,i.useMemo)(()=>{if(!c||"en"===t)return c??[];const e=new Intl.DisplayNames(t,{type:"region",fallback:"none"});return c.map(([a,t])=>[a,e.of(a)??t]).sort((e,a)=>e[1].localeCompare(a[1],t))},[t,c]),u=e&&!h.some(([a])=>a===e);return(0,n.jsxs)(s.tf,{children:[o("Public holidays"),(0,n.jsxs)("select",{value:e,onChange:e=>{a(e.target.value)},disabled:void 0===c||null===c&&!e,children:[(0,n.jsx)("option",{value:"",children:o("Off")}),u&&(0,n.jsx)("option",{value:e,children:e}),h.map(([e,a])=>(0,n.jsx)("option",{value:e,children:a},e))]}),void 0===c&&(0,n.jsx)("small",{role:"status",children:o("Loading countries…")}),null===c&&(0,n.jsx)("small",{role:"alert",children:o("Could not load holidays. Reopen settings to retry.")})]})}const h=[];function u(e,a,t){const{language:n}=(0,r.Ym)(),s=!t&&!!e&&a>=1e3&&a<=9999,d=(0,i.useCallback)(t=>async function(e,a,t,n){const i=e.toUpperCase();{const{holidaysCountries:e,holidaysForYear:s}=await(0,o.uW)();return n.throwIfAborted(),e.some(([e])=>e===i)?s(i,a,t):null}}(e,a,n,t),[e,a,n]),c=l(s?d:null);return{days:(0,i.useMemo)(()=>t?.days??c?.filter(e=>e.date.startsWith(String(a)+"-"))??h,[t,c,a]),loading:s&&void 0===c,error:null===c}}function p(e,a,t){const{t:n}=(0,r.Ym)(),s=u(e,a,t?.[a]),l=u(e,a-1,t?.[a-1]),o=u(e,a+1,t?.[a+1]);return{holidays:(0,i.useMemo)(()=>{const e=new Map;for(const a of[...l.days,...s.days,...o.days]){const t=a.kind??"holiday",i="short"===t?n("Short day")+" · "+a.name:a.name;e.set(a.date,{...a,name:i,kind:t})}return e},[s.days,l.days,o.days,n]),loading:s.loading||l.loading||o.loading,error:s.error||l.error||o.error}}var x=t(8267);const m={holiday:"Holiday",transferred:"Transferred day off",short:"Short day",working:"Working weekend"},g=x.AH`
  &[data-holiday-kind='holiday'] {
    --holiday-ink: light-dark(#b53657, #ffa6bc);
    --holiday-bg: light-dark(#fff4f6, #38222f);
  }
  &[data-holiday-kind='transferred'] {
    --holiday-ink: light-dark(#7742bf, #caa9ff);
    --holiday-bg: light-dark(#f6f0ff, #312641);
  }
  &[data-holiday-kind='short'] {
    --holiday-ink: light-dark(#945308, #ffca78);
    --holiday-bg: light-dark(#fff7e7, #392e1c);
  }
  &[data-holiday-kind='working'] {
    --holiday-ink: light-dark(#087060, #76dec6);
    --holiday-bg: light-dark(#ebfaf5, #153531);
  }
`;var f=t(9492);function y({year:e,message:a,total:t,example:i,loading:l,validYear:o,canReset:d,needsLoad:c,onReset:h,onClose:u,onLoad:p,onSave:x}){const{t:m}=(0,r.Ym)();return(0,n.jsxs)(n.Fragment,{children:[a&&(0,n.jsx)("p",{role:"alert",children:m(a)}),void 0!==t&&(0,n.jsx)("span",{role:"status",children:m(i?"Example · {{total}} dates":"Selected dates · {{total}}",{total:t})}),o&&(0,n.jsx)("p",{children:m("Saving replaces holidays for {{year}} in this calendar only.",{year:e})}),(0,n.jsxs)(s.Qz,{children:[d&&(0,n.jsxs)("button",{className:"reset",disabled:l,onClick:h,children:[(0,n.jsx)(f.A,{size:14}),m("Use country setting")]}),(0,n.jsx)(s.iY,{onClick:u,children:m("Cancel")}),c?(0,n.jsx)(s.iY,{className:"btn-primary",disabled:!o||l,onClick:p,children:m(l?"Loading holidays…":"Load holidays")}):(0,n.jsx)(s.iY,{className:"btn-primary",disabled:!x,onClick:x,children:m("Save holidays")})]})]})}var v=t(3282),j=t(4018),b=t(3511),w=t(4293),k=t(6172);let C;function S(e,a){if(!Array.isArray(a))try{a=(0,o.c4)(e,a)}catch{return{error:"Paste an array of days or the Russian API response for the selected year."}}return C??=new v.Ajv({formats:{date:j.U9.date},ownProperties:!0}).compile(o.P$),C(a)?(0,o.cb)(e,a)?{days:a.map(e=>({...e,name:e.name.trim()})).sort((e,a)=>e.date.localeCompare(a.date))}:{error:"Use unique dates within the selected year."}:{error:"Use 1–366 days with valid dates, names of 1–160 characters and supported types."}}var N=t(1394);const Y=x.I4.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  overflow: auto;
  max-height: min(245px, 34dvh);
  border-block: 1px solid var(--line);
  scrollbar-width: thin;
  font-size: 13px;
  @media (max-width: 520px) {
    max-height: min(215px, 26dvh);
  }

  li {
    ${g}
    display: grid;
    grid-template-columns: 68px minmax(0, 1fr);
    align-items: center;
    gap: 10px;
    padding: 9px 6px;
    overflow-wrap: anywhere;
  }
  li + li {
    border-top: 1px solid var(--line);
  }
  time {
    font-weight: 600;
    color: var(--holiday-ink);
  }
  small {
    display: block;
    margin-top: 3px;
    color: var(--muted);
  }
`;function z({days:e}){const{t:a,formatDate:t}=(0,r.Ym)();return(0,n.jsx)(Y,{"aria-label":a("Holiday preview"),tabIndex:0,children:e.map(({date:e,name:i,kind:s="holiday"})=>(0,n.jsxs)("li",{"data-holiday-kind":s,children:[(0,n.jsx)("time",{dateTime:e,children:t((0,N.H)(e),"MMM d")}),(0,n.jsxs)("span",{children:[i,(0,n.jsx)("small",{children:a(m[s])})]})]},e))})}function A({source:e,year:a,validYear:t,onSelect:n}){const{t:i}=(0,r.Ym)();return null}function I(e,a){const[t,n]=(0,i.useState)(String(e)),[s,r]=(0,i.useState)(a),[l,o]=(0,i.useState)({status:"idle"}),d=(0,i.useRef)(null);return(0,i.useEffect)(()=>()=>d.current?.abort(),[]),{year:t,source:s,changeYear:function(e){d.current?.abort(),n(e),o({status:"idle"})},chooseSource:function(e){s!==e&&(d.current?.abort(),o(function(e,a){return"ready"!==e.status||"manual"!==a&&a!==e.value.source?{status:"idle"}:e}(l,e)),r(e))},load:async function(){if("manual"===s)return;const e=new AbortController;d.current=e,o({status:"loading"});const a=await async function(e,a,t){const n="consultant"===e?"consultant":"ru-sync";try{const i=await fetch(`/api/holidays/${n}/${a}`,{signal:AbortSignal.any([t,AbortSignal.timeout(12e3)])});if(404===i.status)return{error:"consultant"===e?"No calendar for this year on ConsultantPlus. Try another year or source.":"No Russian calendar for this year. Try another year or use manual JSON."};if(i.ok){const e=S(a,await i.json());if(e.days)return e}}catch{if(t.aborted)return}return{error:"consultant"===e?"Could not load holidays from ConsultantPlus. Try again or choose another source.":"Could not load holidays from the API. Try again or use manual JSON."}}(s,t,e.signal);!e.signal.aborted&&a&&o("days"in a?{status:"ready",value:{source:s,days:a.days}}:{status:"failed",message:a.error})},state:l}}const M=(0,x.I4)(s.lG)`
  width: min(550px, calc(100vw - 28px));
  .form-stack {
    gap: 14px;
  }
  .segmented button {
    display: flex;
    flex: 1 1 auto;
    min-width: min-content;
    min-height: 34px;
    line-height: 1.3;
    gap: 7px;
    justify-content: center;
    align-items: center;
    padding: 3px 5px;
  }
  .field textarea {
    min-height: 165px;
    height: min(235px, 30dvh);
    font:
      12px/1.6 ui-monospace,
      SFMono-Regular,
      Consolas,
      monospace;
    tab-size: 2;
    overflow-wrap: anywhere;
    background: var(--sidebar);
  }
  p {
    color: var(--muted);
    font-size: 13px;
  }
  p a {
    display: flex;
    align-items: center;
    gap: 4px;
    width: fit-content;
    color: var(--accent);
    text-underline-offset: 2px;
  }
  [role='alert'] {
    color: var(--danger);
  }
  [role='status'] {
    font-size: 12px;
    color: var(--muted);
  }
  .reset {
    margin-right: auto;
    color: var(--muted);
    font-size: 12px;
    display: flex;
    gap: 5px;
    align-items: center;
  }
  .reset:hover {
    color: var(--danger);
  }
  @media (max-width: 520px) {
    .form-stack {
      gap: 10px;
    }
    .field textarea {
      height: clamp(126px, 24dvh, 200px);
      min-height: 120px;
    }
    p {
      font-size: 12px;
      line-height: 1.4;
    }
    .segmented button {
      font-size: 12px;
      padding-inline: 3px;
    }
    .segmented svg {
      display: none;
    }
    .form-actions {
      gap: 5px;
    }
    .form-actions .btn {
      padding-inline: 7px;
      font-size: 12px;
    }
    .reset {
      width: 100%;
      padding-block: 6px;
    }
  }
`,E=x.I4.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  strong {
    overflow-wrap: anywhere;
  }
  .field {
    flex-direction: row;
    align-items: center;
    color: var(--muted);
    font-size: 12px;
    flex-shrink: 0;
  }
  .field input {
    width: 94px;
    color: var(--ink);
    font-variant-numeric: tabular-nums;
  }
`,O=x.I4.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  label {
    font-weight: 550;
  }
  button {
    font-size: 12px;
    color: var(--accent);
  }
  button:disabled {
    color: var(--muted);
  }
`;function D(e,a,t,n){const i=e?function(e,a){const t=(0,b.R)(new Date(Number(e),3,1)),n=e=>(0,w.GP)((0,k.f)(t,e),"yyyy-MM-dd");return[{date:e+"-01-01",name:a("New Year’s Day"),kind:"holiday"},{date:n(-1),name:a("Office closes at 4 pm"),kind:"short"},{date:n(0),name:a("Working Saturday"),kind:"working"},{date:n(2),name:a("Transferred day off"),kind:"transferred"}]}(e,n):[],s=t??JSON.stringify(a?.days??i,null,2),r=!a&&void 0===t,l=e?function(e,a){if(a.length>524288)return{error:"The JSON is too large. Paste one year at a time."};try{return S(e,JSON.parse(a))}catch{return{error:"Invalid JSON. Check the brackets, commas and double quotes."}}}(e,s):void 0;return{json:s,example:i,showExample:r,days:l?.days,message:l?.error}}function R({name:e,year:a,years:t={},onSave:l,onClose:o}){const{t:d}=(0,r.Ym)(),c=I(a,(t[a],"manual")),{year:h,source:u,state:p,changeYear:x,chooseSource:m,load:g}=c,[f,v]=(0,i.useState)(),[j,b]=(0,i.useState)(!1),w="loading"===p.status,k=t[h],{input:C,days:S,validYear:N,message:Y,needsLoad:R}=(0,i.useMemo)(()=>function({year:e,source:a,state:t},n,i,s){const r=/^[1-9]\d{3}$/.test(e),l=function(e){const a="ready"===e.status?e.value:void 0;return{loaded:a,message:"failed"===e.status?e.message:void 0,days:a?.days}}(t),o="manual"===a,d=o?D(r?e:"",l.loaded??n,i,s):null,{days:c,message:h}=d??l;return{input:d,days:c,validYear:r,message:r?h:"Enter a year between 1000 and 9999.",needsLoad:!o&&!c}}({year:h,source:u,state:p},k,f,d),[h,u,p,k,f,d]);return(0,n.jsx)(M,{title:d("Sync holidays"),onClose:o,children:(0,n.jsxs)(s.hp,{as:"div",children:[(0,n.jsxs)(E,{children:[(0,n.jsx)("strong",{children:e}),(0,n.jsxs)(s.tf,{children:[d("Year"),(0,n.jsx)("input",{type:"number",min:"1000",max:"9999",value:h,"aria-label":d("Holiday year"),disabled:w||j,onChange:e=>{x(e.currentTarget.value)}})]})]}),j?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("p",{children:d("Remove the saved days for {{year}} and use the country setting again?",{year:h})}),(0,n.jsxs)(s.Qz,{children:[(0,n.jsx)(s.iY,{onClick:()=>{b(!1)},children:d("Cancel")}),(0,n.jsx)(s.iY,{className:"btn-danger",onClick:()=>{l(h)},children:d("Remove saved days")})]})]}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(A,{source:u,year:h,validYear:N,onSelect:m}),C?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(O,{children:[(0,n.jsx)("label",{htmlFor:"holiday-json",children:d("Holiday JSON")}),(0,n.jsx)("button",{disabled:!N,onClick:()=>{v(JSON.stringify(C.example,null,2))},children:d("Example")}),(0,n.jsx)("button",{disabled:!S,onClick:()=>{v(JSON.stringify(S,null,2))},children:d("Format JSON")})]}),(0,n.jsx)(s.tf,{as:"div",children:(0,n.jsx)("textarea",{id:"holiday-json",spellCheck:!1,value:C.json,"aria-invalid":!!Y,onChange:e=>{v(e.currentTarget.value)}})}),(0,n.jsx)("p",{children:d("Use date (YYYY-MM-DD) and name. The optional kind can be holiday, transferred, short or working.")})]}):S&&(0,n.jsx)(z,{days:S}),(0,n.jsx)(y,{loading:w,year:h,validYear:N,canReset:!!k,needsLoad:R,message:Y,total:S?.length,example:C?.showExample,onReset:()=>{b(!0)},onClose:o,onLoad:()=>{g()},onSave:S&&(()=>{l(h,{source:u,days:S})})})]})]})})}},826(e,a,t){t.d(a,{v:()=>M});var n=t(4848),i=t(6540),s=t(3598),r=t(5107),l=t(7677),o=t(697),d=t(8267),c=t(800),h=t(5407),u=t(1879),p=t(2708),x=t(4852);const m=d.I4.div`
  display: flex;
  align-items: center;
  margin-right: auto;
  gap: 4px;
`,g=d.I4.p`
  color: var(--muted);
  font-size: 12px;
  line-height: 1.55;
`;function f({idea:e,categories:a,loadAttachment:t,onSave:s,onSchedule:r,onDelete:l,onClose:o}){const{t:d}=(0,u.Ym)(),[f,y]=(0,i.useState)(e.title),[v,j]=(0,i.useState)((0,h.dt)(e)),[b,w]=(0,i.useState)(e.notes),[k,C]=(0,i.useState)(!1),S={...e,title:f.trim(),notes:b.trim(),...(0,h.P6)(v)};return k&&e.id?(0,n.jsx)(c.lG,{title:d("Delete idea?"),onClose:o,children:(0,n.jsxs)(c.hp,{as:"div",children:[(0,n.jsx)("p",{className:"ideas-delete-text",children:d("Remove “{{name}}” from your ideas?",{name:e.title})}),(0,n.jsxs)(c.Qz,{children:[(0,n.jsx)(c.iY,{onClick:()=>{C(!1)},children:d("Cancel")}),(0,n.jsx)(c.iY,{className:"btn-danger",onClick:()=>{l(e.id)},children:d("Delete idea")})]})]})}):(0,n.jsx)(c.lG,{title:e.id?d("Edit idea"):d("New idea"),onClose:o,children:(0,n.jsxs)(c.hp,{onSubmit:function(a){a.preventDefault(),S.title&&s({...S,id:e.id||crypto.randomUUID()})},onKeyDown:e=>{"Enter"!==e.key||!e.metaKey&&!e.ctrlKey||e.nativeEvent.isComposing||(e.preventDefault(),e.currentTarget.requestSubmit())},children:[(0,n.jsxs)(c.tf,{children:[d("Idea name"),(0,n.jsx)("input",{"data-focus":!0,required:!0,value:f,onChange:e=>{y(e.target.value)},placeholder:d("Plan a weekend trip")})]}),(0,n.jsx)(h.fL,{categories:a,value:v,onChange:j,optional:!0}),(0,n.jsxs)(c.tf,{children:[d("Notes"),(0,n.jsx)("textarea",{rows:3,value:b,onChange:e=>{w(e.target.value)},placeholder:d("Add details")}),(0,n.jsx)("small",{children:d("Ctrl or ⌘ + Enter to save")})]}),!!e.attachments?.length&&(0,n.jsxs)("div",{children:[(0,n.jsx)(g,{className:"ideas-attachments",children:d("Attached files · {{count}}",{count:e.attachments.length})}),t&&(0,n.jsx)(h.tL,{files:e.attachments,load:t})]}),(0,n.jsxs)(c.Qz,{children:[e.id&&(0,n.jsxs)(m,{className:"ideas-actions",children:[(0,n.jsx)(c.ep,{type:"button","aria-label":d("Delete idea"),title:d("Delete idea"),onClick:()=>{C(!0)},children:(0,n.jsx)(p.A,{size:16})}),(0,n.jsx)(c.ep,{type:"button","aria-label":d("Schedule idea"),title:d("Schedule idea"),disabled:!S.title,onClick:()=>{r(S)},children:(0,n.jsx)(x.A,{size:16})})]}),(0,n.jsx)(c.iY,{type:"button",onClick:o,children:d("Cancel")}),(0,n.jsx)(c.iY,{className:"btn-primary",type:"submit","aria-keyshortcuts":"Control+Enter Meta+Enter",disabled:!S.title,children:d("Save idea")})]})]})})}var y=t(1436),v=t(8117),j=t(5892);const b=d.I4.button`
  display: flex;
  align-items: center;
  color: var(--muted);
  padding: 0 2px;
  min-height: 32px;
  opacity: 0.6;
  touch-action: none;
  cursor: grab;
  user-select: none;

  &:active {
    cursor: grabbing;
  }
  svg {
    pointer-events: none;
  }
`,w=d.I4.div`
  display: flex;
  align-items: center;
  border-radius: 7px;
  width: calc(100% + 16px);
  margin: 0 -8px;
  padding-right: 2px;

  .ideas-title:first-child {
    padding-left: 8px;
  }

  &:hover,
  &:focus-within {
    background: var(--soft);
  }

  @media (hover: hover) {
    .ideas-schedule {
      opacity: 0;
    }
    &:is(:hover, :focus-within) :is(.ideas-schedule, .ideas-handle) {
      opacity: 1;
    }
  }
`,k=d.I4.button`
  display: flex;
  align-items: center;
  flex: 1;
  gap: 8px;
  padding: 7px 5px 7px 3px;
  min-width: 0;
  color: var(--ink);
  font-size: 13px;
  text-align: left;
  line-height: 18px;
`,C=d.I4.span`
  overflow: hidden;
  white-space: ${({$expanded:e})=>e?"normal":"nowrap"};
  overflow-wrap: anywhere;
  text-overflow: ellipsis;

  small {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`,S=d.I4.small`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--muted);
  font-size: 12px;
`;function N({idea:e,color:a,expanded:t,onEdit:s,onSchedule:r,readOnly:l}){const{t:o}=(0,u.Ym)(),d=(0,i.useRef)({x:0,y:0}),h=o(l?"Open {{name}}":"Edit {{name}}",{name:e.title}),p=o("Schedule {{name}}",{name:e.title});return(0,n.jsxs)(w,{className:"ideas-item",children:[!l&&(0,n.jsx)(b,{className:"ideas-handle","data-idea-id":e.id,"aria-label":o("Drag {{name}} to a date",{name:e.title}),title:o("Drag to the calendar or click to choose a date"),onPointerDown:e=>{d.current={x:e.clientX,y:e.clientY}},onClick:function(e){const a=Math.hypot(e.clientX-d.current.x,e.clientY-d.current.y);(0===e.detail||a<5)&&r()},children:(0,n.jsx)(y.A,{size:15})}),(0,n.jsxs)(k,{className:"ideas-title","aria-label":t&&!l?p:h,onClick:t&&!l?r:s,title:e.title,children:[!t&&(0,n.jsx)(c.Xi,{as:"span",className:"ideas-dot",$color:a??"var(--muted)"}),(0,n.jsxs)(C,{className:"ideas-title-text",$expanded:t,children:[e.title,t&&e.notes&&(0,n.jsx)("small",{children:e.notes})]}),!!e.attachments?.length&&(0,n.jsxs)(S,{className:"ideas-files",children:[(0,n.jsx)(v.A,{size:11}),e.attachments.length]})]}),!l&&(0,n.jsx)(c.ep,{className:t?void 0:"ideas-schedule","aria-label":t?h:p,title:o(t?"Edit idea":"Schedule idea"),onClick:t?s:r,children:t?(0,n.jsx)(j.A,{size:14}):(0,n.jsx)(x.A,{size:15})})]})}const Y=d.I4.div`
  padding: 0 8px;

  .field {
    flex: 1;
  }
  &:lang(ru) > .inline {
    flex-wrap: wrap;
  }
  &:lang(ru) .field {
    flex-basis: 142px;
  }

  p {
    color: var(--muted);
    font-size: 12px;
    line-height: 1.55;
    margin: 14px 0;
  }
  p button {
    color: var(--accent);
  }
`,z=d.I4.div`
  padding: 7px 0;
  border-top: 1px solid var(--line);

  h3 {
    margin: 0;
    font-size: 13px;
    font-weight: 590;
    overflow-wrap: anywhere;
  }

  .inline .icon-btn {
    margin-left: auto;
  }
  small {
    color: var(--muted);
    font-size: 12px;
  }
`;function A({ideas:e,categories:a,onCreate:t,onEdit:s,onSchedule:r,readOnly:l}){const{t:d,categoryName:h,language:p}=(0,u.Ym)(),[x,m]=(0,i.useState)(""),g=e=>"ru"===p?e.toLowerCase().replaceAll("ё","е"):e.toLowerCase(),f=g(x.trim()),y=[{id:"",name:d("No category"),color:"var(--muted)"},...a.map(e=>({...e,name:h(e)}))],v=new Map(y.map(e=>[e.id,e.name])),j=new Map;for(const a of e){const e=a.categoryId??"";if(f){if(![a.title,a.notes,...(a.categoryIds??[e]).map(e=>v.get(e)??"")].some(e=>g(e).includes(f)))continue}const t=j.get(e)??[];t.push(a),j.set(e,t)}return(0,n.jsxs)(Y,{className:"ideas-panel",children:[(0,n.jsxs)(c.MR,{children:[(0,n.jsx)(c.tf,{children:(0,n.jsx)("input",{type:"search",placeholder:d("Search ideas"),"aria-label":d("Search ideas"),value:x,onChange:e=>{m(e.target.value)}})}),!l&&(0,n.jsxs)(c.iY,{onClick:()=>{t()},children:[(0,n.jsx)(o.A,{size:14}),d("New idea")]})]}),!l&&(0,n.jsx)("p",{children:d("Click an idea to schedule it, or drag the handle onto a date.")}),l&&!e.length&&!f&&(0,n.jsx)("p",{children:d("No ideas yet")}),f&&!j.size&&(0,n.jsxs)("p",{role:"status",children:[d("No matching ideas.")," ",(0,n.jsx)("button",{onClick:()=>{m("")},children:d("Clear search")})]}),y.map(e=>{const a=j.get(e.id)??[];return!f&&!l||a.length?(0,n.jsxs)(z,{role:"region","aria-label":e.name,className:"ideas-group",children:[(0,n.jsxs)(c.MR,{children:[(0,n.jsx)(c.Xi,{className:"ideas-dot",$color:e.color}),(0,n.jsx)("h3",{children:e.name}),(0,n.jsx)("small",{children:a.length}),!l&&(0,n.jsx)(c.ep,{title:d("New idea here"),"aria-label":d("New idea in {{name}}",{name:e.name}),onClick:()=>{t(e.id||void 0)},children:(0,n.jsx)(o.A,{size:15})})]}),a.map(e=>(0,n.jsx)(N,{idea:e,expanded:!0,readOnly:l,onEdit:()=>{s(e)},onSchedule:()=>{r(e)}},e.id))]},e.id):null})]})}const I=d.I4.button`
  width: calc(100% + 16px);
  margin: 0 -8px;
  padding: 8px;
  border-radius: 7px;
  color: var(--muted);
  font-size: 13px;
  text-align: left;

  &:is(button):hover {
    background: var(--soft);
    color: var(--accent);
  }
`;function M({ideas:e,categories:a,onChange:t,onSchedule:d,readOnly:p,loadAttachment:x}){const{t:m}=(0,u.Ym)(),[g,y]=(0,i.useState)(null),[v,j]=(0,i.useState)(!0),b=p&&g?e.find(e=>e.id===g.id):void 0;function w(e){y({id:"",title:"",notes:"",categoryId:e})}function k(e){y(null),d(e)}return(0,n.jsxs)("section",{className:"ideas","aria-label":m("Ideas"),children:[(0,n.jsxs)(c.iF,{children:[(0,n.jsx)("h2",{children:(0,n.jsxs)(c.MR,{as:"button","aria-expanded":v,onClick:()=>{j(!v)},children:[(0,n.jsx)(s.A,{size:16}),m("Ideas"),v?(0,n.jsx)(r.A,{size:13}):(0,n.jsx)(l.A,{size:13})]})}),(0,n.jsxs)(c.MR,{children:[!p&&(0,n.jsx)(c.ep,{"aria-label":m("Add idea"),title:m("Add idea"),onClick:()=>{w()},children:(0,n.jsx)(o.A,{size:16})}),(0,n.jsx)(c.Tl,{title:m("Ideas"),triggerLabel:m("Open Ideas"),children:(0,n.jsx)(A,{ideas:e,categories:a,readOnly:p,onCreate:w,onEdit:y,onSchedule:k})})]})]}),v&&e.map(e=>(0,n.jsx)(N,{idea:e,readOnly:p,color:a.find(a=>a.id===e.categoryId)?.color,onEdit:()=>{y(e)},onSchedule:()=>{k(e)}},e.id)),v&&!e.length&&(p?(0,n.jsx)(I,{as:"p",children:m("No ideas yet")}):(0,n.jsx)(I,{className:"ideas-empty",onClick:()=>{w()},children:m("Save an idea for later")})),b&&(0,n.jsx)(h.dy,{title:m("Idea details"),entry:b,categories:a,loadAttachment:x,onClose:()=>{y(null)}}),!p&&g&&(0,n.jsx)(f,{idea:g,categories:a,loadAttachment:x,onSave:function(a){t(g?.id?e.map(e=>e.id===a.id?a:e):[...e,a]),y(null)},onSchedule:k,onDelete:function(a){t(e.filter(e=>e.id!==a)),y(null)},onClose:()=>{y(null)}})]})}}}]);