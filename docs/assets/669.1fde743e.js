"use strict";(Array.isArray(self.webpackChunkdayline)?self.webpackChunkdayline:self.webpackChunkdayline=[]).push([[669],{2687(e,t,a){a.d(t,{X1:()=>d,l3:()=>r,au:()=>o});var n=a(2489),i=a(3438);class r extends Error{reason;constructor(e){super("conflict"===e?"Another tab saved changes. Your edits have not been saved.":"Your session expired. Please sign in again."),this.reason=e}}var s=a(2447);function o(e){const t=(0,n.EH)(async t=>{t&&e.discardDraft?.();const a=await e.load(),n=e.restoreDraft?.();return{data:n??a??(0,s.$L)(),recovered:!!n}}),a=(0,n.EH)(t=>e.save(t)),o=(0,n.EH)(t=>e.saveDraft?.(t)),l=(0,n.lh)(),d=(0,n.lh)(),c=(0,n.lh)(),p=(0,n.y$)(null).on(t.doneData,(e,t)=>t.data).on([l,d],(e,t)=>t).reset(t),h=(0,n.y$)(null).on([t.failData,a.failData],(e,t)=>t).reset(t,a),x=(0,n.y$)(!1).on(o.fail,()=>!0).reset(o),u=(0,n.y$)(null).on(l,(e,t)=>t).reset(t).on(a.done,(e,{params:t})=>e===t?null:e);(0,n.XM)({clock:t.doneData,filter:e=>e.recovered,fn:e=>e.data,target:l}),(0,n.XM)({source:u,clock:a.failData,filter:(e,t)=>null!==e&&t instanceof r&&"expired"===t.reason,target:o}),(0,n.XM)({source:(0,n.kg)(u,a.pending,(e,t)=>t?null:e),clock:[l,c,a.done],filter:e=>null!==e,target:a});const g=(0,n.EH)(async({incoming:t,replace:a})=>{const n=p.getState();if(!n||u.getState()||h.getState()||g.inFlight.getState()>1)throw new Error("Wait for your changes to be saved.");const i=(0,s.i0)(n,t,a);return await e.save(i,"import"),i});p.on(g.doneData,(e,t)=>t);const m=function(e,t){let a=0;const i=(0,n.lh)(),r=(0,n.lh)(),s=(0,n.y$)(null).on(i,(e,t)=>t),o=(0,n.EH)(async({entry:t,calendar:n})=>{if(!e||"editor"!==t.role)throw new Error("You no longer have permission to edit this calendar.");a++;const i={...n,id:t.calendarId},r=await e.save(t.id,t.revision,i);return{...t,calendar:i,revision:r}});s.on(o.doneData,(e,t)=>e&&{...e,shared:e.shared.map(e=>e.id===t.id?t:e)});const l=(0,n.y$)(null).on(o.fail,(e,{params:{entry:t,calendar:a},error:n})=>({message:n.message,id:t.id,draft:{activeId:t.calendarId,calendars:[{...a,id:t.calendarId}]}})).on(i,(e,t)=>!e?.draft||t.shared.some(t=>t.id===e.id&&"editor"===t.role)?e:{...e,draft:void 0}).reset(r,o),d=(0,n.EH)(async n=>{if(!e||o.pending.getState())return;const r=++a,l=await e.load();if(a!==r)return;const d=s.getState(),c=()=>a===r&&!n();if(d!==l)if(d&&!c()){const e=l.shared.map(e=>{const t=d.shared.find(t=>t.id===e.id);return t&&t.role===e.role?t:e});i({...l,shared:e})}else i(l);c()&&await t(l.revision,c)}),c=(0,n.y$)(!1).on(d.fail,()=>!0).reset(d.done);return{repository:e,$sharing:s,$loadError:c,$saveError:l,dismissError:r,save:o,refresh:d}}(e.sharing,async(t,a)=>{const n=()=>a()&&!g.pending.getState()&&!u.getState()&&!h.getState()&&!!p.getState();n()&&await(e.refresh?.(t,e=>!!n()&&(d(e),!0)))});return{$data:p,$error:h,$pending:u,$draftFailed:x,$draftSaving:o.pending,sharing:m,ensureSaved:function(){const t=p.getState();!t||0!==e.revision?.()||u.getState()||h.getState()||l(t)},restore:g,readBackup:e.readBackup,exportBackup:t=>e.exportBackup(t,e.loadAttachment),change:l,changeSettings:function(e){const t=p.getState();t&&l({...t,settings:{...t.settings??(0,i.L6)(),...e}})},open:t,retry:c,session:e.session,loadAttachment:e.loadAttachment,prepareCopy:e.prepareCopy}}const l={size:"Choose a backup up to 128 MB.",format:"Unsupported backup format or version.",storage:"The imported plan exceeds the account storage limit."};class d extends Error{constructor(e){super(l[e])}}},2447(e,t,a){function n(e,t=""){return{id:crypto.randomUUID(),name:e,country:t,goals:[],events:[],ideas:[],categories:[{id:"personal",name:"Personal",color:"#7464de"},{id:"work",name:"Work",color:"#2689cf"},{id:"family",name:"Family",color:"#e88a36"},{id:"travel",name:"Travel",color:"#18a180"},{id:"health",name:"Health",color:"#e4628b"},{id:"other",name:"Other",color:"#65738a"}]}}function i(e,t,a){if(!a)return{...e,categories:t};const n=e=>e===a.from?a.to:e,i=e=>e&&[...new Set(e.map(n))];return{...e,categories:t,defaultCategoryId:e.defaultCategoryId&&n(e.defaultCategoryId),events:e.events.map(e=>({...e,categoryId:n(e.categoryId),categoryIds:i(e.categoryIds)})),ideas:e.ideas.map(e=>({...e,categoryId:e.categoryId&&n(e.categoryId),categoryIds:i(e.categoryIds)})),goals:e.goals.map(e=>({...e,categoryIds:[...new Set(e.categoryIds.map(n))]}))}}function r(e,t){const a=new Set(t.map(e=>e.id)),n=e=>a.has(e);return{...e,goals:t,events:e.events.map(e=>({...e,includedGoalIds:e.includedGoalIds?.filter(n),excludedGoalIds:e.excludedGoalIds?.filter(n)}))}}function s(e,t,a,n){const{title:i="",notes:r="",categoryIds:s,attachments:o}=n??{};return{id:"",start:e,end:t,title:i,notes:r,categoryId:n?.categoryId??a,categoryIds:s,attachments:o}}function o({title:e,notes:t,categoryId:a,categoryIds:n,attachments:i}){return{id:crypto.randomUUID(),title:e,categoryId:a,categoryIds:n,notes:t,attachments:i}}function l(){const e=n("My calendar");return{activeId:e.id,calendars:[e]}}function d(e,t){return{...e,calendars:e.calendars.map(e=>e.id===t.id?t:e)}}function c(e,t,a){const n=a?[]:[...e.calendars],i=new Set(n.map(e=>e.name));let r=e.activeId;for(const e of t.calendars){const s=crypto.randomUUID();e.id===t.activeId&&(r=s);let o=e.name;if(!a){for(let t=2;i.has(o);t++)o=`${e.name} (${String(t)})`;i.add(o)}n.push({...e,id:s,name:o})}return{activeId:r,calendars:n,settings:a?t.settings:e.settings}}a.d(t,{dZ:()=>n,Mb:()=>s,A_:()=>o,i0:()=>c,$L:()=>l,Le:()=>i,Zo:()=>r,C2:()=>x,n8:()=>u,md:()=>d});var p=a(5407);function h(e,t,a,n){const i=new Map(e.categories.map(e=>[e.id,{name:n(e),color:e.color}]));return e.events.flatMap(n=>{const r=(0,p.dt)(n);if(!function(e,t,a,{images:n,categories:i}){return!(n&&!e.attachments?.some(e=>e.type.startsWith("image/")))&&(!i.length||t.some(e=>i.includes(`${a}:${e}`)))}(n,r,e.id,t))return[];const s=r.map(e=>i.get(e)?.name??"");if(a&&![n.title,n.notes,...s].some(e=>e.toLowerCase().includes(a)))return[];const o=function(e,{from:t,to:a}){return t||a?(0,p.pb)([e],t||"1000-01-01",a||"9999-12-31",!0)[0]:e}(n,t);return o?[{event:o,calendar:e,names:s,color:i.get(n.categoryId)?.color}]:[]})}function x(e,t,a,n){const{calendarId:i,from:r,to:s}=t,o=!!(r&&s&&r>s);return{results:o?[]:e.calendars.filter(e=>!i||e.id===i).flatMap(e=>h(e,t,a,n)).sort((e,t)=>e.event.start.localeCompare(t.event.start)||e.event.title.localeCompare(t.event.title)),invalid:o}}function u(e){return"shared:"+e.id}},2669(e,t,a){a.d(t,{Planner:()=>Jt,openPlanner:()=>sa});var n=a(4848),i=a(6540),r=a(3721),s=a(8267),o=a(800),l=a(1879),d=a(2687),c=a(6256),p=a(8309),h=a(3527);function x({data:e,prepareCopy:t,backup:a,disabled:r}){const{t:s}=(0,l.Ym)(),[d,c]=(0,i.useState)(!1),[x,u]=(0,i.useState)("");return(0,n.jsxs)(n.Fragment,{children:[x&&(0,n.jsx)("p",{role:"alert",children:s(x)}),(0,n.jsxs)(o.iY,{disabled:r||d,onClick:()=>{!async function(){c(!0),u("");try{const n=await t(e),i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=a?"dayline-"+(new Date).toISOString().slice(0,10)+".json":"dayline-unsaved.json",i.click(),window.setTimeout(()=>{URL.revokeObjectURL(i.href)},3e3),a&&n.size>h.Cw&&u("This export exceeds the 128 MB import limit.")}catch{u(a?"Export failed. Check that all attachments are available and try again.":"Could not prepare the copy. Try again before leaving this page.")}finally{c(!1)}}()},"aria-busy":d,children:[a&&(0,n.jsx)(p.A,{size:15}),s(a?d?"Exporting…":"Export data":"Download copy")]})]})}function u({error:e,pending:t,draftFailed:a,prepareCopy:r,onReload:s}){const{t:d}=(0,l.Ym)(),[p,h]=(0,i.useState)(!1),{busy:u,error:g,run:m}=(0,c.If)("Could not open sign-in.");return(0,n.jsxs)("div",{className:"loading",children:[(0,n.jsxs)(o.hp,{as:"div",children:[(0,n.jsx)("p",{role:"alert",children:d(e.message)}),g&&(0,n.jsx)("p",{role:"alert",children:d(g)}),t&&(a||"conflict"===e.reason)&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("p",{children:d("The JSON copy includes your changes and newly attached files.")}),(0,n.jsx)(x,{data:t,prepareCopy:r})]}),"expired"===e.reason?(0,n.jsxs)(n.Fragment,{children:[t&&(a?(0,n.jsx)("p",{role:"alert",children:d("This tab could not save a draft. Leaving will discard your edits.")}):(0,n.jsx)("p",{children:d("Sign in to the same account in this tab to restore your edits.")})),(0,n.jsx)(o.iY,{className:"btn-primary",disabled:u,onClick:()=>{m(c.Rf)},children:d("Sign in again")})]}):(0,n.jsx)(o.iY,{className:"btn-primary",disabled:u,onClick:()=>{h(!0)},children:d("Reload calendar")})]}),p&&(0,n.jsx)(o.lG,{title:d("Discard unsaved edits?"),onClose:()=>{h(!1)},children:(0,n.jsxs)(o.hp,{as:"div",children:[(0,n.jsx)("p",{children:d("Reloading the calendar will permanently discard your unsaved edits in this tab.")}),(0,n.jsxs)(o.Qz,{children:[(0,n.jsx)(o.iY,{onClick:()=>{h(!1)},children:d("Cancel")}),(0,n.jsx)(o.iY,{className:"btn-danger",onClick:s,children:d("Discard and reload")})]})]})})]})}var g=a(1394),m=a(468),f=a(964),v=a(5407),b=a(7818),w=a(826),y=a(3438),j=a(2447),k=a(1104),C=a(8281),I=a(5042);const S=s.I4.footer`
  padding: 12px 16px;
  border-top: 1px solid var(--line);

  [role='alert'] {
    font-size: 12px;
    margin-bottom: 12px;
  }
  .pair {
    gap: 8px;
  }
  &:lang(ru) .pair {
    grid-template-columns: 2fr 3fr;
  }
  .inline > svg {
    color: var(--muted);
  }
  .inline {
    gap: 7px;
  }
  .inline > button:first-of-type {
    margin-left: auto;
  }
  .guest-label .storage {
    font-size: 11.5px;
    color: var(--muted);
    white-space: normal;
    text-wrap: balance;
  }
  .guest-label + .pair {
    margin-top: 12px;
  }

  .sign-up {
    color: var(--accent);
    background: light-dark(#f0eefe, #363053);
    border-color: light-dark(#e5e2ff, #564e82);
  }

  @media (max-height: 780px) {
    padding-block: 10px 12px;
  }
`,N=s.I4.span`
  flex: none;
  width: 32px;
  height: 32px;
  line-height: 32px;
  text-align: center;
  background: light-dark(#eae7ff, #413762);
  color: var(--accent);
  border-radius: 50%;
  font-weight: 640;
`,z=s.I4.span`
  min-width: 0;
  font-weight: 550;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;function A({pending:e,settings:t,children:a}){const{t:i}=(0,l.Ym)(),s=(0,r.e3)(c.mB),{busy:d,error:p,run:h}=(0,c.If)("Sign-in failed. Please try again."),x=t.displayName||s?.name,u=i("Guest · Saved on this device"),g=t.photo.startsWith("data:image/jpeg;base64,")?(0,n.jsx)(N,{as:"img",className:"avatar",src:t.photo,alt:""}):(0,n.jsx)(N,{className:"avatar",children:x?.charAt(0).toUpperCase()??i("Guest").charAt(0)});return(0,n.jsxs)(S,{className:"account",children:[p&&(0,n.jsx)("p",{role:"alert",children:i(p)}),s?(0,n.jsxs)(o.MR,{children:[g,(0,n.jsx)(z,{className:"account-name",title:x,children:x}),e?(0,n.jsx)(k.A,{size:15,"aria-label":i("Not saved")}):(0,n.jsx)(C.A,{size:15,"aria-label":i("Saved")}),a,(0,n.jsx)(o.ep,{disabled:d||e,title:i("Log out"),"aria-label":i("Log out"),onClick:()=>{h(c.ri)},children:(0,n.jsx)(I.A,{size:16})})]}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(o.MR,{className:"guest-label",children:[g,(0,n.jsx)(z,{className:"account-name",title:x||u,children:x||i("Guest")}),a]}),!1]})]})}var E=a(3893),D=a(3347),Y=a(5107),O=a(5773),M=a(697),T=a(6195),L=a(8835),R=a(2708),P=a(846),F=a(6155);const $=s.I4.div`
  display: flex;
  gap: 5px;
  align-items: center;
  margin: 0 -4px 21px;
  padding: 4px;
  border: 1px solid light-dark(#e2e2ec, var(--control-line));
  border-radius: 9px;
  background: var(--raised);
  box-shadow: 0 1px 1px #20204004;

  > .icon-btn {
    position: relative;
  }

  @media (max-height: 780px) {
    margin-bottom: 12px;
  }
`,U=(0,s.I4)(P.l9)`
  display: flex;
  gap: 6px;
  align-items: center;
  min-height: 30px;
  font-size: 12.5px;
  font-weight: 550;
  letter-spacing: -0.2px;
  padding: 0 4px;
  flex: 1;
  min-width: 0;
  border-radius: 6px;

  &:hover {
    background: var(--soft);
  }
  svg:first-child {
    color: var(--accent);
  }
  small {
    display: block;
    color: var(--muted);
    margin-top: 2px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  span {
    flex: 1;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,B=s.I4.div`
  display: grid;
  gap: 8px;
  margin-top: -5px;
  .btn {
    justify-content: flex-start;
    white-space: normal;
    text-align: left;
    padding-block: 7px;
  }
  .btn b {
    position: static;
    margin-left: auto;
  }
  svg {
    color: var(--accent);
  }
  small {
    color: var(--muted);
    line-height: 1.45;
    overflow-wrap: anywhere;
  }
`,H=(0,s.I4)(o.Qz)`
  @media (max-width: 390px) {
    gap: 5px;
    .btn {
      font-size: 12px;
      padding-inline: 7px;
    }
  }
`;function G({data:e,current:t,year:a,shared:r,sharing:s,onSelect:d,onChange:c}){const{t:p,calendarName:h}=(0,l.Ym)(),[x,u]=(0,i.useState)(null),[g,m]=(0,i.useState)(null),[f,v]=(0,i.useState)(""),b=h(t),w=r.find(e=>(0,j.n8)(e)===t.id),y="edit"===x&&w,k=g??b,C=Object.keys(t.holidayYears??{});function I(e){m("edit"===e?null:""),v("edit"===e?t.country:""),u(e)}const S=s&&(0,n.jsxs)(o.iY,{type:"button","aria-haspopup":"dialog","aria-label":p("Share calendar"),onClick:s.open,children:[(0,n.jsx)(E.A,{size:16}),p("Share calendar"),s.badge]});return(0,n.jsxs)($,{className:"calendar-switch",children:[(0,n.jsxs)(P.bL,{children:[(0,n.jsxs)(U,{className:"calendar-choice",title:b,children:[w?(0,n.jsx)(E.A,{size:17}):(0,n.jsx)(D.A,{size:17}),(0,n.jsxs)("span",{children:[b,w&&(0,n.jsxs)("small",{children:[w.owner," · ",p("viewer"===w.role?"Viewer":"Editor")]})]}),(0,n.jsx)(Y.A,{size:14})]}),(0,n.jsx)(P.ZL,{children:(0,n.jsxs)(o.mp,{className:"menu",sideOffset:6,align:"start",children:[e.calendars.map(e=>(0,n.jsxs)(P.q7,{onSelect:()=>{d(e.id)},children:[(0,n.jsx)("span",{children:h(e)}),e.id===t.id&&(0,n.jsx)(O.A,{size:15})]},e.id)),!!r.length&&(0,n.jsx)(P.wv,{}),r.map(e=>(0,n.jsxs)(P.q7,{onSelect:()=>{d((0,j.n8)(e))},children:[(0,n.jsx)(E.A,{size:15}),(0,n.jsxs)("span",{children:[h({name:e.calendarName})," · ",e.owner]}),e.id===w?.id&&(0,n.jsx)(O.A,{size:15})]},(0,j.n8)(e))),(0,n.jsx)(P.wv,{}),(0,n.jsxs)(P.q7,{onSelect:()=>{I("new")},children:[(0,n.jsx)(M.A,{size:16}),p("New calendar")]})]})})]}),(0,n.jsxs)(o.ep,{"aria-label":p("Calendar settings"),title:p("Calendar settings"),"aria-haspopup":"dialog",onClick:()=>{I("edit")},children:[(0,n.jsx)(T.A,{size:17}),s?.badge]}),!w&&"holidays"===x&&(0,n.jsx)(F.Jb,{year:a,name:b,years:t.holidayYears,onClose:()=>{u("edit")},onSave:(a,n)=>{const i={...t.holidayYears};n?i[a]=n:Reflect.deleteProperty(i,a),c((0,j.md)(e,{...t,holidayYears:Object.keys(i).length?i:void 0})),u("edit")}}),"remove"===x&&(0,n.jsx)(o.lG,{title:p("Delete calendar?"),onClose:()=>{u(null)},children:(0,n.jsxs)(o.hp,{as:"div",children:[(0,n.jsx)("p",{children:p("Delete “{{name}}” and all its events, ideas and goals? This cannot be undone.",{name:b})}),(0,n.jsxs)(o.Qz,{children:[(0,n.jsx)(o.iY,{onClick:()=>{u("edit")},children:p("Cancel")}),(0,n.jsx)(o.iY,{className:"btn-danger",onClick:function(){const a=e.calendars.filter(e=>e.id!==t.id);a.length&&(c({...e,activeId:a[0].id,calendars:a}),u(null))},children:p("Delete calendar")})]})]})}),("edit"===x||"new"===x)&&!s?.opened&&(0,n.jsx)(o.lG,{title:p("new"===x?"New calendar":"Calendar settings"),onClose:()=>{u(null)},children:y?(0,n.jsxs)(B,{children:[(0,n.jsx)("p",{children:b}),(0,n.jsx)("small",{children:p("Owner {{name}}",{name:y.owner})}),S]}):(0,n.jsxs)(o.hp,{onSubmit:function(a){if(a.preventDefault(),k.trim()){if("new"===x){const t=(0,j.dZ)(k.trim(),f);c({...e,activeId:t.id,calendars:[...e.calendars,t]})}else{const a=null===g||k.trim()===b?t.name:k.trim();c((0,j.md)(e,{...t,name:a,country:f}))}u(null)}},children:[(0,n.jsxs)(o.tf,{children:[p("Calendar name"),(0,n.jsx)("input",{"data-focus":!0,required:!0,value:k,onChange:e=>{m(e.target.value)},placeholder:p("Personal",{context:"calendar"})})]}),(0,n.jsx)(F._7,{value:f,onChange:v}),"edit"===x&&(0,n.jsxs)(B,{children:[(0,n.jsxs)(o.iY,{type:"button",onClick:()=>{u("holidays")},children:[(0,n.jsx)(L.A,{size:16}),p("Sync holidays")]}),!!C.length&&(0,n.jsx)("small",{children:p("Custom holidays override country settings for {{years}}.",{years:C.join(", ")})}),S]}),(0,n.jsxs)(H,{children:["edit"===x&&e.calendars.length>1&&(0,n.jsx)(o.ep,{className:"delete",type:"button","aria-label":p("Delete calendar"),onClick:()=>{u("remove")},children:(0,n.jsx)(R.A,{size:16})}),(0,n.jsx)(o.iY,{type:"button",onClick:()=>{u(null)},children:p("Cancel")}),(0,n.jsx)(o.iY,{className:"btn-primary",disabled:!k.trim(),children:p("Save calendar")})]})]})})]})}var V=a(4796),W=a(9804),q=a(9874);const J=s.I4.div`
  display: grid;
  gap: 14px;
  padding: 16px;
  border-radius: 12px;
  background: var(--sidebar);
  border: 1px solid var(--line);

  > strong {
    display: flex;
    align-items: center;
    gap: 7px;
    overflow-wrap: anywhere;
    font-weight: 560;
  }
  > strong svg {
    color: var(--accent);
  }
  dl {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 24px;
    margin: 0;
    border-bottom: 1px solid var(--line);
    padding: 0 0 14px;
  }
  dt {
    font-size: 12px;
    color: var(--muted);
  }
  dd {
    margin: 3px 0 0;
    font-weight: 600;
    font-size: 16px;
  }
  label {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    cursor: pointer;
    line-height: 1.4;
  }
  input {
    margin: 2px 0 0;
    flex: none;
    accent-color: var(--accent);
  }
  label strong {
    font-size: 13px;
    font-weight: 560;
  }
  small {
    display: block;
    margin-top: 2px;
    color: var(--muted);
    font-size: 12px;
  }
  .confirm {
    color: var(--danger);
  }
  @media (max-width: 420px) {
    padding: 12px;
    dl {
      gap: 8px;
      justify-content: space-between;
    }
    dt {
      font-size: 11px;
    }
    .form-actions > button {
      flex: auto;
    }
  }
`;function Q({preview:e,account:t,blocked:a,importing:r,onCancel:s,onApply:d}){const{t:c}=(0,l.Ym)(),p=(0,i.useRef)(null),[h,x]=(0,i.useState)("add"),u="add"!==h;(0,i.useEffect)(()=>{p.current?.scrollIntoView({block:"nearest"})},[e,u]);const g=e.data.calendars,m=[["Calendars",g.length],["Events",g.reduce((e,t)=>e+t.events.length,0)],["Ideas",g.reduce((e,t)=>e+t.ideas.length,0)],["Goals",g.reduce((e,t)=>e+t.goals.length,0)],["Files",e.files]];return(0,n.jsxs)(J,{ref:p,children:[(0,n.jsxs)("strong",{children:[(0,n.jsx)(q.A,{size:17}),e.name]}),(0,n.jsx)("dl",{children:m.map(([e,t])=>(0,n.jsxs)("div",{children:[(0,n.jsx)("dt",{children:c(e)}),(0,n.jsx)("dd",{children:t})]},e))}),(0,n.jsxs)("label",{children:[(0,n.jsx)("input",{type:"radio",name:"import-mode","aria-label":c("Add calendars"),disabled:a,checked:!u,onChange:()=>{x("add")}}),(0,n.jsxs)("span",{children:[(0,n.jsx)("strong",{children:c("Add calendars")}),(0,n.jsx)("small",{children:c("Add separate copies and keep your current calendars and preferences.")})]})]}),(0,n.jsxs)("label",{children:[(0,n.jsx)("input",{type:"radio",name:"import-mode","aria-label":c("Replace data"),disabled:a,checked:u,onChange:()=>{x("replace")}}),(0,n.jsxs)("span",{children:[(0,n.jsx)("strong",{children:c("Replace data")}),(0,n.jsx)("small",{children:c("Replace your calendars, files, profile and preferences with this backup.")})]})]}),u&&(0,n.jsxs)("label",{className:"confirm",children:[(0,n.jsx)("input",{type:"checkbox","aria-label":c("Confirm replacement"),"aria-describedby":"replace-warning",disabled:a,checked:"confirmed"===h,onChange:e=>{x(e.target.checked?"confirmed":"replace")}}),(0,n.jsxs)("span",{id:"replace-warning",children:[c("I understand that my current data will be permanently replaced."),t&&" "+c("People I invited will lose access to my calendars.")]})]}),(0,n.jsxs)(o.Qz,{children:[(0,n.jsx)(o.iY,{disabled:r,onClick:s,children:c("Cancel")}),(0,n.jsx)(o.iY,{className:u?"btn-danger":"btn-primary",disabled:a||"replace"===h,onClick:()=>{d(u)},children:c(r?"Importing…":"Import data")})]})]})}function X(e){return e instanceof d.l3||e instanceof d.X1?e.message:e instanceof DOMException&&"QuotaExceededError"===e.name?"Not enough storage in this browser.":"Could not import the backup. Check your storage and connection, then try again."}function K({disabled:e,importing:t,readBackup:a,onRestore:n}){const[r,s]=(0,i.useState)({status:"idle"}),o="reading"===r.status,l=e||t||o,c="error"in r?r.error:void 0;return{state:r,reading:o,blocked:l,error:c,choose:async function(e){const t=e.currentTarget.files?.[0];e.currentTarget.value="",t&&(s({status:"reading"}),s(await async function(e,t){try{const a=await t(e);return{status:"preview",preview:{name:e.name,data:a,files:(0,h.EN)(a).size}}}catch(e){return{status:"failed",error:e instanceof d.X1?e.message:"This file is not a valid Dayline backup. Check the data and attachments."}}}(t,a)))},apply:async function(e){if("preview"===r.status&&!l){s({status:"preview",preview:r.preview});try{await n(r.preview.data,e),s({status:"imported"})}catch(e){s({...r,error:X(e)})}}},reset:()=>{s({status:"idle"})}}}const _=s.I4.section`
  p {
    margin-top: 10px;
    line-height: 1.5;
  }
  [role='status'] {
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--accent);
    font-weight: 550;
  }
  .settings-row > div:last-child {
    flex-shrink: 0;
    max-width: 180px;
  }
  .settings-row > div:last-child p {
    margin: 0 0 8px;
  }
`;function Z({data:e,account:t,disabled:a,importing:r,exportBackup:s,readBackup:d,onRestore:c}){const{t:p}=(0,l.Ym)(),h=(0,i.useRef)(null),{state:u,reading:g,blocked:m,error:f,choose:v,apply:b,reset:w}=K({disabled:a,importing:r,readBackup:d,onRestore:c});return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(_,{className:"settings-section",children:[(0,n.jsx)("h3",{children:p("Export")}),(0,n.jsxs)("div",{className:"settings-row",children:[(0,n.jsxs)("div",{className:"settings-label",children:[(0,n.jsx)("strong",{children:p("Dayline backup")}),(0,n.jsx)("span",{children:p("Your calendars, categories, events, ideas, goals, attachments, profile and preferences in one JSON file.")}),(0,n.jsx)("span",{children:p("The file is unencrypted. Keep it private.")})]}),(0,n.jsx)("div",{children:(0,n.jsx)(x,{data:e,prepareCopy:s,backup:!0,disabled:m})})]})]}),(0,n.jsxs)(_,{className:"settings-section",children:[(0,n.jsx)("h3",{children:p("Import")}),(0,n.jsxs)("div",{className:"settings-row",children:[(0,n.jsxs)("div",{className:"settings-label",children:[(0,n.jsx)("strong",{children:p("Restore from a file")}),(0,n.jsx)("span",{children:p("Select a Dayline JSON file up to 128 MB. You can review it before importing.")}),t&&(0,n.jsx)("span",{children:p("Sign-in details, sharing permissions and calendars owned by others are excluded from transfers.")})]}),(0,n.jsx)("input",{ref:h,hidden:!0,"aria-label":p("Import file"),type:"file",accept:".json,application/json",disabled:m,onChange:e=>{v(e)}}),(0,n.jsxs)(o.iY,{disabled:m,onClick:()=>h.current?.click(),children:[(0,n.jsx)(V.A,{size:15}),p(g?"Checking…":"Choose file")]})]}),"preview"===u.status&&(0,n.jsx)(Q,{preview:u.preview,account:t,blocked:m,importing:r,onCancel:w,onApply:e=>{b(e)}}),f&&(0,n.jsx)("p",{role:"alert",children:p(f)}),"imported"===u.status&&(0,n.jsxs)("p",{role:"status",children:[(0,n.jsx)(W.A,{size:16}),p("Data imported.")]})]})]})}function ee({access:e,actions:t,timezone:a,onDate:i}){const{calendar:r,readOnly:s,loadAttachment:o}=e,{categories:l,events:d,goals:c,ideas:p}=r,{schedule:h,day:x,setDay:u,editor:m,setEditor:f,create:w,edit:y,save:k,update:C}=t;return(0,n.jsxs)(n.Fragment,{children:[x&&!m&&(0,n.jsx)(v.XU,{date:x,events:h.occurrences,categories:l,readOnly:s,onClose:()=>{u(void 0)},onCreate:()=>{u(void 0),w(x)},onView:e=>{f({calendarId:r.id,event:e,details:!0})},onEdit:e=>{u(void 0),y(e)},onVisibility:(e,t)=>{C({events:d.map(a=>a.id===e?{...a,hidden:t}:a)})},onDelete:e=>{C({events:d.filter(t=>t.id!==e)})}}),m?.calendarId===r.id&&(0,n.jsx)(v.Cw,{readOnly:s||m.details,initial:m.event,categories:l,timezone:a,loadAttachment:o,goals:c.map(e=>({id:e.id,title:e.title,matches:t=>(0,b.p)(e,t)})),onUnplan:e=>{C({events:(0,v.ek)(d,e,!0),ideas:[...p,(0,j.A_)(e)]}),f(null)},series:d.find(e=>e.id===m.event.occurrence?.seriesId),onClose:()=>{f(null)},onSave:e=>{k(e,m.ideaId),m.event.start!==e.start&&i((0,g.H)(e.start))},onDelete:e=>{C({events:(0,v.ek)(d,e,!0)}),f(null)}},e.role)]})}var te=a(990),ae=a(8697),ne=a(7378),ie=a(2688),re=a(5413),se=a(4405),oe=a(9114),le=a(6172);const de=52;const ce=10,pe=520,he=Array.from({length:90},(e,t)=>t),xe=e=>e*ce+6*Math.floor(e/10),ue=xe(89)+ce,ge=s.I4.div`
  min-width: 0;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
`,me=s.I4.div`
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--surface);
  padding: 10px 0;
  display: flex;
  justify-content: space-between;
  gap: 4px 12px;
  align-items: center;
  flex-wrap: wrap;
  strong {
    font-weight: 600;
    color: var(--ink);
  }
`,fe=s.I4.div`
  margin: 0 4px 0 24px;
  position: relative;
  outline-offset: 3px;
  &:focus-visible {
    outline: 2px solid var(--accent);
  }
  svg {
    display: block;
    width: 100%;
    overflow: visible;
  }
  &[role='slider'] {
    cursor: crosshair;
  }
  span {
    position: absolute;
    right: calc(100% + 8px);
    transform: translateY(-50%);
    font-size: 11px;
  }
`,ve=s.I4.div`
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  button {
    color: var(--accent);
    font-weight: 600;
    flex-shrink: 0;
    padding: 6px 0;
  }
`;function be({span:e}){const{language:t,t:a}=(0,l.Ym)(),r=e?.elapsed??0,[s,o]=(0,i.useState)(Math.min(r,4679)),d=(0,i.useMemo)(()=>new Intl.DateTimeFormat(t,{day:"numeric",month:"short",year:"numeric"}),[t]),c=e&&function(e,t){const a=Math.floor(t/de),n=t%de,i=(0,oe.J)((0,re.e)(e,a),n);return{start:i,end:51===n?(0,le.f)((0,re.e)(e,a+1),-1):(0,le.f)(i,6)}}(e.birth,s),p=c&&d.formatRange(c.start,c.end),h=a("Year {{year}} · Week {{week}}",{year:Math.floor(s/52)+1,week:s%52+1}),x=(0,i.useId)(),u=(0,i.useId)();function g(t){if(!e)return;const a=t.currentTarget.getBoundingClientRect(),n=(t.clientX-a.left)/a.width*pe,i=(t.clientY-a.top)/a.height*ue,r=10*Math.floor(i/106)+Math.floor(i%106/ce);n<0||n>=pe||i<0||i>=ue||i%106>=100||o(52*r+Math.floor(n/ce))}return(0,n.jsxs)(ge,{children:[(0,n.jsxs)(me,{children:[(0,n.jsx)("strong",{children:e?h:a("90 years × 52 weeks")}),p??a("{{total}} weeks",{total:4680..toLocaleString(t)})]}),(0,n.jsxs)(fe,{role:e?"slider":"img",tabIndex:e?0:void 0,"aria-label":a(e?"Explore weeks":"90 years × 52 weeks"),"aria-valuemin":e?1:void 0,"aria-valuemax":e?4680:void 0,"aria-valuenow":e?s+1:void 0,"aria-valuetext":p?`${h}, ${p}`:void 0,"aria-describedby":e?u:void 0,onMouseMove:g,onClick:g,onKeyDown:function(t){if(!e)return;const a={ArrowLeft:s-1,ArrowRight:s+1,ArrowUp:s-52,ArrowDown:s+52,Home:0,End:4679}[t.key];void 0!==a&&(t.preventDefault(),o(Math.max(0,Math.min(a,4679))))},children:[he.filter(e=>0===e||(e+1)%10==0).map(e=>(0,n.jsx)("span",{"aria-hidden":!0,style:{top:`${String((xe(e)+5)/ue*100)}%`},children:e+1},e)),(0,n.jsxs)("svg",{"aria-hidden":!0,viewBox:[0,0,pe,ue].join(" "),children:[(0,n.jsx)("defs",{children:["past","future"].map(e=>(0,n.jsx)("pattern",{id:`${x}-${e}`,patternUnits:"userSpaceOnUse",width:ce,height:ce,children:(0,n.jsx)("rect",{x:"1",y:"1",width:"8",height:"8",rx:"1.8",fill:`var(--life-${e})`})},e))}),he.map(t=>{const a=r-52*t,i=Math.min(52,Math.max(0,a))*ce,s=e&&a>=0&&a<52,o=i+(s?ce:0);return(0,n.jsxs)("g",{transform:`translate(0 ${String(xe(t))})`,children:[(0,n.jsx)("rect",{width:i,height:ce,fill:`url(#${x}-past)`}),s&&(0,n.jsx)("rect",{x:i+1,y:"1",width:"8",height:"8",rx:"1.8",fill:"var(--life-current)"}),(0,n.jsx)("rect",{x:o,width:pe-o,height:ce,fill:`url(#${x}-future)`})]},t)}),e&&(0,n.jsx)("rect",{x:s%52*ce,y:xe(Math.floor(s/52)),width:ce,height:ce,rx:"2.5",stroke:"var(--ink)",strokeWidth:"1.8",fill:"none"})]})]}),e&&(0,n.jsxs)(ve,{children:[(0,n.jsx)("span",{id:u,children:a("Tap a square or use the arrow keys.")}),r<4680&&(0,n.jsx)("button",{type:"button",onClick:()=>{o(r)},children:a("Current week")})]})]})}const we=s.I4.dl`
  margin: 24px 0 14px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 12px 0;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 8px;

  dt {
    display: flex;
    align-items: center;
    gap: 9px;
    font-weight: 500;
  }
  dt::before {
    content: '';
    width: 11px;
    height: 11px;
    border-radius: 3px;
    background: var(--life-past);
  }
  dt:nth-of-type(2)::before {
    background: var(--life-current);
  }
  dt:last-of-type::before {
    background: var(--life-future);
  }
  dd {
    margin: 0;
    text-align: right;
    font-size: 17px;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 760px) {
    margin-top: 14px;
  }
`;function ye({span:e}){const{language:t,t:a}=(0,l.Ym)(),i=e&&e.elapsed<4680?e.elapsed+1:null;return(0,n.jsxs)(we,{"aria-live":"polite","aria-atomic":"true",children:[(0,n.jsx)("dt",{children:a("Weeks lived")}),(0,n.jsx)("dd",{children:e?e.elapsed.toLocaleString(t):"—"}),(0,n.jsx)("dt",{children:a("Current week")}),(0,n.jsx)("dd",{children:i?.toLocaleString(t)??"—"}),(0,n.jsx)("dt",{children:a("Weeks ahead in the grid")}),(0,n.jsx)("dd",{children:e?Math.max(0,4680-e.elapsed-1).toLocaleString(t):"—"})]})}const je=(0,s.I4)(te.UC)`
  --life-past: var(--accent);
  --life-current: light-dark(#d95518, #ff9b5a);
  --life-future: light-dark(#dedfea, #464654);
  position: fixed;
  inset: 0;
  height: 100dvh;
  z-index: 11;
  background: var(--surface);
  display: flex;
  flex-direction: column;
  outline: none;
`,ke=s.I4.header`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px clamp(16px, 3vw, 44px);
  border-bottom: 1px solid var(--line);

  > svg {
    color: var(--accent);
  }
  h2 {
    font-size: 16px;
    font-weight: 650;
    letter-spacing: -0.4px;
  }
  button {
    margin-left: auto;
    width: 36px;
    height: 36px;
  }
`,Ce=s.I4.div`
  flex: 1;
  overflow: auto;
  overscroll-behavior: contain;
  display: grid;
  align-items: center;
  justify-content: center;
  grid-template-columns: minmax(270px, 340px) minmax(320px, clamp(320px, 54dvh - 70px, 540px));
  gap: clamp(32px, 6vw, 104px);
  padding: 20px 24px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 420px);
    padding: 20px 16px;
    gap: 14px;
  }
`,Ie=s.I4.div`
  h3 {
    margin: 0;
    font-size: clamp(27px, 3vw, 38px);
    line-height: 1.1;
    letter-spacing: -0.045em;
    font-weight: 680;
  }
  p {
    color: var(--muted);
    line-height: 1.55;
    margin-top: 9px;
  }
  [role='alert'] {
    color: var(--danger);
  }
  label {
    margin-top: 24px;
  }
  small {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin-top: 9px;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.45;
  }
  small svg {
    margin-top: 1px;
    flex-shrink: 0;
  }

  @media (max-width: 760px) {
    label {
      margin-top: 14px;
    }
  }
`;function Se({birthDate:e,onBirthDateChange:t,account:a,onClose:i}){const{t:r}=(0,l.Ym)(),{birth:s,today:d,input:c,errorId:p}=(0,y.eT)(e,t),h=s&&function(e,t){const a=(0,ie.n)(t,e),n=(0,re.e)(e,a)>t?a-1:a,i=(0,se.m)(t,(0,re.e)(e,n)),r=Math.min(51,Math.floor(i/7));return{birth:e,elapsed:Math.min(4680,n*de+r)}}(s,d);return(0,n.jsx)(te.bL,{open:!0,onOpenChange:e=>{e||i()},children:(0,n.jsxs)(te.ZL,{children:[(0,n.jsx)(o.Rg,{}),(0,n.jsxs)(je,{children:[(0,n.jsxs)(ke,{children:[(0,n.jsx)(m.A,{size:20}),(0,n.jsx)(te.hE,{children:r("Life Calendar")}),(0,n.jsx)(o.ep,{as:te.bm,"aria-label":r("Close"),children:(0,n.jsx)(ae.A,{size:20})})]}),(0,n.jsxs)(Ce,{children:[(0,n.jsxs)(Ie,{children:[(0,n.jsx)("h3",{children:r("Your life in weeks")}),(0,n.jsx)(te.VY,{children:r("Each square is a week. Each row is a year, starting on your birthday.")}),(0,n.jsxs)(o.tf,{children:[r("Date of birth"),(0,n.jsx)("input",{...c})]}),p&&(0,n.jsx)("p",{id:p,role:"alert",children:r("Enter a valid date of birth up to today.")}),(0,n.jsxs)("small",{children:[(0,n.jsx)(ne.A,{size:14}),r(a?"Your birth date is saved in your account.":"Your birth date is saved in this browser.")]}),(0,n.jsx)(ye,{span:h}),4680===h?.elapsed&&(0,n.jsx)("p",{role:"status",children:r("You’ve reached the end of this 90-year grid.")}),(0,n.jsx)("small",{children:r("Week 52 includes any extra days before your next birthday.")})]}),(0,n.jsx)(be,{span:h},c.value)]})]})]})})}function Ne({navigation:e,account:t,readOnly:a,settings:i,calendar:s,pending:o,importing:l,dataPanel:d,onChange:p,onCategory:h}){const x=(0,r.e3)(c.PX),{dialog:u,closeDialog:g}=e;return(0,n.jsxs)(n.Fragment,{children:["life"===u&&(0,n.jsx)(Se,{account:t,birthDate:i.birthDate,onBirthDateChange:e=>{p({birthDate:e})},onClose:g}),("settings"===u||x)&&(0,n.jsx)(y.wB,{accountUpdate:x,readOnly:a,settings:i,pending:o,categories:s.categories,categoryId:s.defaultCategoryId??"",importing:l,dataPanel:d,onChange:p,onCategory:e=>{h(e||void 0)},onClose:()=>{g(),c.PX.reinit()}})]})}const ze=s.I4.div.attrs(({$settings:e})=>({style:{"--event-font-offset":`${String(e.eventFontOffset??0)}px`,"--date-font-offset":`${String(e.dateFontOffset??0)}px`,"--date-align":"right"===e.dateAlignment?"end":"center"===e.dateAlignment?"center":"start"}}))`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;

  & > [role='alert'] {
    padding: 8px 16px;
    background: light-dark(#fff2f4, #412432);
    font-size: 12px;
  }

  @media (max-width: 680px) {
    padding-bottom: calc(66px + env(safe-area-inset-bottom));
    &:has(> .month) {
      padding-bottom: calc(84px + env(safe-area-inset-bottom));
    }
  }
`,Ae=s.I4.div`
  position: fixed;
  bottom: 15px;
  right: 20px;
  border-radius: 8px;
  background: light-dark(#282735, #47485c);
  color: white;
  padding: 8px 14px;
  z-index: 3;
`;function Ee({access:e,actions:t,navigation:a,settings:r}){const{t:s}=(0,l.Ym)(),{calendar:o,readOnly:d}=e,{year:c,anchor:p,view:h,setAnchor:x,openMonth:u,openTimeline:g}=a,{schedule:m,selection:f,create:b,edit:w,setDay:y}=t,{holidays:j,loading:k,error:C}=(0,F.rB)(o.country,c,o.holidayYears),I={readOnly:d,categories:o.categories,holidays:j,anchor:p,showWeekdays:r.showWeekdays,onDate:x,onOpenDay:y,onOpenMonth:u,onCreate:b,onEdit:w};return(0,n.jsxs)(ze,{className:"planner-main",$settings:r,children:[e.current&&e.failed&&(0,n.jsx)("p",{role:"alert",children:s("Could not refresh sharing. Please try again.")}),C&&(0,n.jsx)("p",{role:"alert",children:s("Could not load holidays. Check your calendar settings.")}),k&&(0,n.jsx)(Ae,{className:"loading-dates",role:"status",children:s("Loading holidays…")}),"timeline"===h?(0,n.jsx)(v.oL,{...I,events:m.visible}):(0,i.createElement)(v.Vv,{...I,key:o.id,view:h,events:m.occurrences,isolated:m.isolated,selection:f,weekStartsOn:r.weekStartsOn,fixedYearDayHeight:r.fixedYearDayHeight,collapseEvents:r.collapseEvents,onOpenTimeline:g})]})}var De=a(9790),Ye=a(7763),Oe=a(1580),Me=a(228),Te=a(4169),Le=a(4664),Re=a(9612);const Pe=s.I4.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Fe=s.I4.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;

  button,
  select {
    font-size: 12px;
    min-height: 32px;
    padding: 6px 10px;
    border-radius: 7px;
    border: 1px solid var(--control-line);
    background: var(--raised);
    max-width: 100%;
    overflow-wrap: anywhere;
  }

  select {
    flex: 1;
    min-width: 126px;
    text-overflow: ellipsis;
  }
  button {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
  }
  button:hover {
    background: var(--soft);
  }
  button:is([aria-expanded='true'], [data-active='true'], [aria-pressed='true']) {
    color: var(--accent);
    border-color: currentColor;
    background: color-mix(in srgb, var(--accent) 8%, var(--surface));
  }

  @media (max-width: 520px) {
    select {
      flex-basis: 100%;
    }
    button {
      padding-inline: 7px;
      gap: 5px;
    }
  }
`,$e=(0,s.I4)(Pe)`
  padding: 12px;
  background: var(--sidebar);
  border: 1px solid var(--line);
  border-radius: 10px;
`,Ue=(0,s.I4)($e)`
  max-height: 26dvh;
  overflow-y: auto;

  strong {
    display: block;
    margin-bottom: 7px;
    overflow-wrap: anywhere;
    font-size: 12px;
    font-weight: 580;
  }
`,Be=s.I4.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--muted);
  gap: 6px 13px;

  button {
    color: var(--accent);
  }
  button:hover {
    text-decoration: underline;
  }
  &.search-filter-summary button {
    margin-left: auto;
  }
`;function He({calendars:e,value:t,onChange:a,onQuickSearch:r,onClear:s,active:d}){const{t:c,language:p,formatDate:h,categoryName:x,calendarName:u}=(0,l.Ym)(),[m,f]=(0,i.useState)(null),{calendarId:b,categories:w,from:y,to:j,images:k}=t,C=new Date;function I(e){if(!e)return c("Any date");const t=(0,g.H)(e);return"ru"===p&&(0,De.f)(t)?h(t,"dd.MM.yyyy"):e}function S(e,t){a({from:(0,v.bO)(e),to:(0,v.bO)(t)}),f(null)}return(0,n.jsxs)(Pe,{className:"search-filters",children:[(0,n.jsxs)(Fe,{className:"search-filters-row",children:[(0,n.jsxs)("select",{"aria-label":c("Calendar"),value:b,onChange:e=>{a({calendarId:e.target.value,categories:[]})},children:[(0,n.jsx)("option",{value:"",children:c("All calendars")}),e.map(e=>(0,n.jsx)("option",{value:e.id,children:u(e)},e.id))]}),(0,n.jsxs)("button",{"aria-label":c("Categories"),"aria-expanded":"categories"===m,"data-active":w.length>0,onClick:()=>{f("categories"===m?null:"categories")},children:[(0,n.jsx)(Le.A,{size:14}),c("Categories"),w.length>0&&` · ${String(w.length)}`]}),(0,n.jsxs)("button",{"aria-label":c("Dates"),"aria-expanded":"dates"===m,"data-active":!(!y&&!j),onClick:()=>{f("dates"===m?null:"dates")},children:[(0,n.jsx)(D.A,{size:14}),c("Dates")]}),(0,n.jsxs)("button",{"aria-pressed":k,onClick:()=>{a({images:!k})},children:[(0,n.jsx)(Re.A,{size:14}),c("Images")]})]}),"categories"===m&&(0,n.jsx)(Ue,{className:"search-categories",children:e.filter(e=>!b||e.id===b).map(e=>(0,n.jsxs)("div",{role:"group","aria-label":u(e),children:[(0,n.jsx)("strong",{children:u(e)}),(0,n.jsx)(Fe,{className:"search-filters-row",children:e.categories.map(t=>{const i=`${e.id}:${t.id}`,r=w.includes(i);return(0,n.jsxs)("button",{"aria-pressed":r,onClick:()=>{!function(e){a({categories:w.includes(e)?w.filter(t=>t!==e):[...w,e]})}(i)},children:[(0,n.jsx)(o.Xi,{$color:t.color}),x(t),r&&(0,n.jsx)(O.A,{size:13})]},i)})})]},e.id))}),"dates"===m&&(0,n.jsxs)($e,{className:"search-dates",children:[(0,n.jsxs)(o.pm,{children:[(0,n.jsxs)(o.tf,{children:[c("From"),(0,n.jsx)("input",{type:"date",value:y,min:"1000-01-01",max:j||"9999-12-31",onChange:e=>{a({from:e.target.value})}})]}),(0,n.jsxs)(o.tf,{children:[c("To"),(0,n.jsx)("input",{type:"date",value:j,min:y||"1000-01-01",max:"9999-12-31",onChange:e=>{a({to:e.target.value})}})]})]}),(0,n.jsxs)(Fe,{className:"search-filters-row",children:[(0,n.jsx)("button",{onClick:()=>{S((0,Ye.w)(C),(0,Oe.p)(C))},children:c("This month")}),(0,n.jsx)("button",{onClick:()=>{S((0,Me.D)(C),(0,Te.Q)(C))},children:c("This year")}),(0,n.jsx)("button",{onClick:()=>{a({from:"",to:""})},children:c("Clear dates")})]})]}),d?(0,n.jsxs)(Be,{className:"search-filter-summary",children:[(y||j)&&(0,n.jsxs)("span",{children:[I(y)," – ",I(j)]}),(0,n.jsx)("button",{onClick:()=>{s(),f(null)},children:c("Clear filters")})]}):!m&&(0,n.jsxs)(Be,{className:"search-shortcuts",children:[(0,n.jsx)("span",{children:c("Quick searches")}),(0,n.jsx)("button",{onClick:()=>{r(c("birthday"))},children:c("Birthdays")}),(0,n.jsx)("button",{onClick:()=>{S((0,Me.D)(C),(0,Te.Q)(C))},children:c("Events in {{year}}",{year:C.getFullYear()})}),(0,n.jsx)("button",{onClick:()=>{a({images:!0})},children:c("Events with images")})]})]})}var Ge=a(3540),Ve=a(8117),We=a(8489);const qe=s.I4.div`
  overflow: auto;
  border-block: 1px solid var(--line);
  padding-block: 6px;
  max-height: min(40dvh, 370px);
  scrollbar-width: thin;

  p {
    padding: 14px 4px;
    color: var(--muted);
  }
  [role='alert'] {
    color: var(--danger);
  }
  small {
    color: var(--muted);
    font-size: 12px;
  }
  svg {
    color: var(--muted);
  }
`,Je=s.I4.button`
  display: flex;
  gap: 9px;
  align-items: center;
  width: 100%;
  padding: 10px;
  border-radius: 7px;

  &:hover,
  &:focus-visible {
    background: var(--soft);
  }
  &:focus-visible {
    outline-offset: -2px;
  }
  i {
    width: 9px;
    height: 9px;
  }
  span {
    flex: 1;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  span small {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 4px;
  }
  @media (max-width: 520px) {
    padding-inline: 5px;
    gap: 5px;
  }
`;function Qe(e,t){return t?"Choose an end date on or after the start date.":e?"No events found.":"No events yet."}function Xe({list:e,results:t,invalid:a,active:i,onSelect:r}){const{t:s,calendarName:d,formatDate:c}=(0,l.Ym)();return(0,n.jsxs)(qe,{ref:e,className:"search-results",children:[t.map(({event:e,calendar:t,names:a,color:i})=>(0,n.jsxs)(Je,{onClick:()=>{r(e,t.id)},children:[(0,n.jsx)(o.Xi,{$color:i}),(0,n.jsxs)("span",{children:[e.title,(0,n.jsxs)("small",{children:[d(t)," · ",a.join(", ")]})]}),e.hidden&&(0,n.jsx)(Ge.A,{size:14,"aria-label":s("Hidden from calendar")}),!!e.attachments?.length&&(0,n.jsx)(Ve.A,{size:14,"aria-label":s("Has attachments")}),(e.repeat||e.occurrence)&&(0,n.jsx)(We.A,{size:14,"aria-label":s("Repeating event")}),(0,n.jsx)("small",{children:c((0,g.H)(e.start),"MMM d, yyyy")})]},`${t.id}:${e.id}`)),!t.length&&(0,n.jsx)("p",{role:a?"alert":"status",children:s(Qe(i,a))})]})}const Ke=(0,s.I4)(o.lG)`
  width: min(600px, calc(100vw - 28px));
`,_e=s.I4.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ze=s.I4.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  font-size: 12px;
  color: var(--muted);
  gap: 6px 13px;

  @media (max-width: 520px) {
    span:last-child {
      display: none;
    }
  }
`,et={calendarId:"",categories:[],from:"",to:"",images:!1};function tt({data:e,onClose:t,onSelect:a}){const{t:r,categoryName:s}=(0,l.Ym)(),[d,c]=(0,i.useState)(""),[p,h]=(0,i.useState)(et),x=(0,i.useRef)(null),u=(0,i.useRef)(null),g=d.trim().toLowerCase(),m=function({calendarId:e,categories:t,from:a,to:n,images:i},r){return!!(r||e||a||n||t.length||i)}(p,g),{results:f,invalid:v}=(0,i.useMemo)(()=>(0,j.C2)(e,p,g,s),[e,p,g,s]);return(0,n.jsx)(Ke,{title:r("Search events"),onClose:t,children:(0,n.jsxs)(_e,{className:"planner-search",onKeyDown:function(e){if(!e.nativeEvent.isComposing&&f.length)return e.target===x.current&&"Enter"===e.key?(e.preventDefault(),void a(f[0].event,f[0].calendar.id)):void function(e,t,a){if("ArrowDown"!==e.key&&"ArrowUp"!==e.key)return;if(!t||!a)return;const n=[t,...a.querySelectorAll("button")],i=n.findIndex(t=>t===e.target);if(i<0)return;e.preventDefault(),n[(i+("ArrowDown"===e.key?1:-1)+n.length)%n.length].focus()}(e,x.current,u.current)},children:[(0,n.jsx)(o.tf,{children:(0,n.jsx)("input",{ref:x,"data-focus":!0,type:"search",placeholder:r("Search titles, notes and categories"),value:d,onChange:e=>{c(e.target.value)},"aria-label":r("Search events")})}),(0,n.jsx)(He,{calendars:e.calendars,value:p,active:m,onChange:e=>{h({...p,...e})},onQuickSearch:e=>{c(e),x.current?.focus()},onClear:()=>{c(""),h(et),x.current?.focus()}}),(0,n.jsx)(Xe,{list:u,results:f,invalid:v,active:m,onSelect:a}),(0,n.jsxs)(Ze,{className:"search-help",children:[(0,n.jsx)("span",{role:"status",children:r("{{count}} results",{count:f.length,defaultValue_one:"{{count}} result"})}),(0,n.jsx)("span",{children:r("↑↓ Navigate · Enter Open · Esc Close")})]})]})})}function at(e){return e instanceof Error?e.message:"Could not refresh sharing. Please try again."}function nt({invitation:e,disabled:t,error:a,run:i}){const{t:r}=(0,l.Ym)();return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"summary",children:[(0,n.jsx)(E.A,{size:22}),(0,n.jsxs)("div",{children:[(0,n.jsx)("h3",{children:r(e?"Calendar invitation":"Plan together")}),(0,n.jsx)("p",{children:r(e?"Sign in to review this invitation.":"Sign in to share an account calendar. Guest calendars stay on this device.")})]})]}),(0,n.jsxs)(o.Qz,{children:[(0,n.jsx)(o.iY,{disabled:t,onClick:()=>{i(c.kz)},children:r("Sign up")}),(0,n.jsx)(o.iY,{className:"btn-primary",disabled:t,onClick:()=>{i(c.Rf)},children:r("Sign in")})]}),a&&(0,n.jsx)("p",{role:"alert",children:r(a)})]})}function it({access:e,actions:t,repository:a,disabled:i}){const{t:r,calendarName:s}=(0,l.Ym)(),{close:d,invitation:c}=e,{busy:p,error:h,run:x,preview:u,retry:g}=t,m=function({invitation:e,sharing:t},a){return e?a?[a]:[]:t?.incoming??[]}(e,u),{message:f,canRetry:v,loading:b}=function({invitation:e,failed:t,sharing:a},n,i){const r=!!e&&!n;return{message:i||(t?"Could not refresh sharing. Please try again.":""),canRetry:t||r,loading:!a||r}}(e,u,h);return(0,n.jsxs)(n.Fragment,{children:[f?(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{role:"alert",children:r(f)}),v&&(0,n.jsx)(o.iY,{disabled:p,onClick:g,children:r("Retry")})]}):b&&(0,n.jsx)("p",{role:"status",children:r("Loading invitations…")}),m.map(e=>(0,n.jsxs)("div",{className:"invitation",children:[(0,n.jsx)("h3",{children:s({name:e.calendarName})}),(0,n.jsxs)("p",{children:[r("Invited by {{name}}",{name:e.owner})," · ",r("editor"===e.role?"Editor":"Viewer")]}),(0,n.jsxs)(o.Qz,{children:[(0,n.jsx)(o.iY,{disabled:i,onClick:()=>{c?d():x(()=>a.remove(e.id))},children:r("Decline")}),(0,n.jsx)(o.iY,{className:"btn-primary",disabled:i,onClick:()=>{x(async()=>{await a.accept(e.id,c??void 0),d((0,j.n8)(e))})},children:r("Accept invitation")})]})]},e.id))]})}var rt=a(1999),st=a(4854),ot=a(5404);function lt({url:e}){const{t}=(0,l.Ym)(),[a,r]=(0,i.useState)(!1),s=(0,i.useRef)(null);return(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{className:"copy",children:[(0,n.jsx)(o.tf,{as:"div",className:"link",children:(0,n.jsx)("input",{ref:s,"aria-label":t("One-time link"),value:e,readOnly:!0,onFocus:e=>{e.target.select()}})}),(0,n.jsxs)(o.iY,{type:"button",onClick:()=>{!async function(){try{await navigator.clipboard.writeText(e),r(!0)}catch{s.current?.focus(),s.current?.select()}}()},children:[a?(0,n.jsx)(O.A,{size:15}):(0,n.jsx)(ot.A,{size:15}),t(a?"Copied":"Copy link")]})]}),(0,n.jsx)("p",{children:t("Copy the link before closing this window.")})]})}function dt({item:e,roles:t,disabled:a,onRole:i,onRemove:r}){const{t:s,formatDate:d}=(0,l.Ym)(),c=e.expiresAt&&new Date(e.expiresAt),p=c&&c.getTime()<=Date.now(),h=e.username??s("One-time link")+" · "+e.id.slice(0,6),x=s("Remove access for {{name}}",{name:h});return(0,n.jsxs)("div",{className:"person",children:[(0,n.jsxs)("div",{children:[h,(0,n.jsx)("p",{children:p?s("Expired"):c?s("Expires {{date}}",{date:d(c,"d MMM, HH:mm")}):s("pending"===e.status?"Pending invitation":"Member")})]}),(0,n.jsx)("select",{"aria-label":s("Role for {{name}}",{name:h}),disabled:a||!!p,value:e.role,onChange:e=>{const t=e.target.value;i(t)},children:t}),(0,n.jsx)(o.ep,{disabled:a,title:x,"aria-label":x,onClick:()=>{window.confirm(s("Remove access for {{name}}?",{name:h}))&&r()},children:(0,n.jsx)(ae.A,{size:16})})]})}const ct=(0,s.I4)(o.hp)`
  gap: 12px;
  .fields {
    display: grid;
    grid-template-columns: 1fr minmax(118px, 34%);
    gap: 10px;
  }
  .buttons {
    display: flex;
    gap: 9px;
    flex-wrap: wrap;
  }
  .buttons button {
    flex: 1;
    padding-inline: 9px;
  }
  .copy {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .copy .link {
    flex: 1;
  }
  .copy input {
    font-size: 12px;
  }
  .copy button {
    color: var(--accent);
  }
  @media (max-width: 410px) {
    .fields {
      grid-template-columns: 1fr;
    }
  }
`,pt=s.I4.div`
  border-top: 1px solid var(--line);
  padding-top: 16px;
  display: grid;
  gap: 12px;
  .person {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .person div {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .person select {
    background: var(--surface);
    padding: 6px;
    border: 1px solid var(--control-line);
    border-radius: 7px;
  }
  .person button:hover {
    color: var(--danger);
  }
`;function ht({calendarId:e,repository:t,outgoing:a,disabled:r,run:s}){const{t:d}=(0,l.Ym)(),[c,p]=(0,i.useState)("viewer"),[h,x]=(0,i.useState)(""),[u,g]=(0,i.useState)(),m=(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("option",{value:"viewer",children:d("Viewer")}),(0,n.jsx)("option",{value:"editor",children:d("Editor")})]});async function f(){const a=await t.invite(e,c);if(!a.token)throw new Error("Could not create a link.");g({id:a.id,url:location.origin+"/#invite="+a.token})}return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(ct,{onSubmit:a=>{a.preventDefault(),h.trim()&&s(async()=>{await t.invite(e,c,h.trim()),x("")})},children:[(0,n.jsxs)("div",{className:"fields",children:[(0,n.jsxs)(o.tf,{children:[d("Dayline username"),(0,n.jsx)("input",{autoComplete:"off",maxLength:64,"data-focus":!0,value:h,onChange:e=>{x(e.target.value)}})]}),(0,n.jsxs)(o.tf,{children:[d("Invitation role"),(0,n.jsx)("select",{value:c,onChange:e=>{p(e.target.value)},children:m})]})]}),(0,n.jsx)("p",{children:d("editor"===c?"Editors can change events, ideas, goals, attachments and categories.":"Viewers can read events, ideas and goals and download attachments.")}),(0,n.jsxs)("div",{className:"buttons",children:[(0,n.jsxs)(o.iY,{className:"btn-primary",disabled:r||!h.trim(),children:[(0,n.jsx)(rt.A,{size:16}),d("Invite")]}),(0,n.jsxs)(o.iY,{type:"button",disabled:r,onClick:()=>{s(f)},children:[(0,n.jsx)(st.A,{size:16}),d("Create one-time link")]})]}),(0,n.jsx)("p",{children:d("The link works for 7 days. The first signed-in person to accept gets access.")}),u&&a.some(e=>e.id===u.id&&!e.username)&&(0,n.jsx)(lt,{url:u.url},u.id)]}),!!a.length&&(0,n.jsxs)(pt,{children:[(0,n.jsx)("h3",{children:d("People and invitations")}),a.map(e=>(0,n.jsx)(dt,{item:e,roles:m,disabled:r,onRole:a=>{s(()=>t.changeRole(e.id,a))},onRemove:()=>{s(()=>t.remove(e.id))}},e.id))]})]})}const xt=(0,s.I4)(o.lG)`
  width: min(510px, calc(100vw - 24px));

  .summary,
  .invitation {
    padding: 14px;
    border-radius: 12px;
    background: var(--soft);
    overflow-wrap: anywhere;
  }
  .summary {
    display: flex;
    gap: 12px;
    align-items: center;
  }
  .summary svg {
    color: var(--accent);
  }
  h3 {
    margin: 0;
    font-weight: 620;
    font-size: 14px;
  }
  p {
    color: var(--muted);
    font-size: 12px;
  }
  p[role='alert'] {
    color: var(--danger);
  }
  .invitation .form-actions {
    margin-top: 8px;
  }
  .leave {
    color: var(--danger);
  }
`,ut={editor:"Editor",viewer:"Viewer"};function gt({access:e,pending:t}){const{t:a,calendarName:r}=(0,l.Ym)(),{repository:s,sharing:d,current:c,invitation:p,close:h,calendar:x}=e,u=function({invitation:e,repository:t,reload:a}){const[n,r]=(0,i.useState)(!1),[s,o]=(0,i.useState)(""),[l,d]=(0,i.useState)(),[c,p]=(0,i.useState)(0);return(0,i.useEffect)(()=>{if(!t||!e)return;let a=!0;return d(void 0),o(""),t.preview(e).then(e=>{a&&d(e)},e=>{a&&o(at(e))}),()=>{a=!1}},[e,t,c]),{run:async function(e){if(!n){r(!0),o("");try{await e()}catch(e){o(at(e))}finally{t&&await a(),r(!1)}}},busy:n,error:s,preview:l,retry:function(){e&&p(e=>e+1),a()}}}(e),{run:g,busy:m,error:f}=u,v=t||m;return(0,n.jsx)(xt,{title:a("Share calendar"),className:"sharing",onClose:()=>{m||h()},children:(0,n.jsx)(o.hp,{as:"div",children:s?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(it,{access:e,repository:s,actions:u,disabled:v}),!p&&d&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"summary",children:[(0,n.jsx)(E.A,{size:22}),(0,n.jsxs)("div",{children:[(0,n.jsx)("h3",{children:r(x)}),(0,n.jsx)("p",{children:c?a("Owner {{name}}",{name:c.owner})+" · "+a(ut[c.role]):a("You own this calendar")})]})]}),c?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("p",{children:a("Only the owner can invite people or change roles.")}),(0,n.jsx)(o.Qz,{children:(0,n.jsxs)(o.iY,{className:"leave",disabled:v,onClick:()=>{window.confirm(a("Leave this calendar? You will need a new invitation to return."))&&g(async()=>{await s.remove(c.id),h()})},children:[(0,n.jsx)(I.A,{size:15}),a("Leave calendar")]})})]}):(0,n.jsx)(ht,{calendarId:x.id,repository:s,outgoing:d.outgoing.filter(e=>e.calendarId===x.id),run:g,disabled:v},x.id)]})]}):(0,n.jsx)(nt,{invitation:!!p,disabled:v,error:f,run:g})})})}var mt=a(6108),ft=a(737),vt=a(9910),bt=a(8445),wt=a(9644),yt=a(250),jt=a(6550),kt=a(7677),Ct=a(6304);const It=s.I4.h1`
  font-size: 26px;
  line-height: 32px;
  font-weight: 660;
  letter-spacing: -0.85px;
  white-space: nowrap;

  &[data-month] {
    font-size: 17px;
    letter-spacing: -0.55px;
  }
  &[data-rail] {
    font-size: 13px;
    letter-spacing: -0.25px;
    line-height: 17px;
    button {
      flex-direction: column;
      gap: 1px;
    }
    small {
      font-size: 11px;
      color: var(--muted);
    }
  }
`,St=s.I4.button`
  display: flex;
  align-items: center;
  gap: 4px;
  letter-spacing: inherit;

  svg {
    color: var(--muted);
  }
  &:hover {
    color: var(--accent);
  }
`;function Nt({anchor:e,view:t,rail:a,onDate:r}){const{t:s,formatDate:d}=(0,l.Ym)(),[c,p]=(0,i.useState)(null),h=d(e,"month"===t?"MMMM yyyy":"yyyy");return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(It,{"data-month":"month"===t||void 0,"data-rail":a||void 0,children:(0,n.jsxs)(St,{className:"jump-date","aria-label":h,title:s("Go to date"),onClick:()=>{p((0,v.bO)(e))},children:[a&&"month"===t?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("small",{children:d(e,"MMM")}),e.getFullYear()]}):h,!a&&(0,n.jsx)(Y.A,{size:14})]})}),null!==c&&(0,n.jsx)(o.lG,{title:s("Go to date"),onClose:()=>{p(null)},children:(0,n.jsxs)(o.hp,{onSubmit:e=>{e.preventDefault(),r((0,g.H)(c)),p(null)},children:[(0,n.jsxs)(o.tf,{children:[s("Date"),(0,n.jsx)("input",{type:"date",min:"1000-01-01",max:"9999-12-31",required:!0,"data-focus":!0,value:c,onChange:e=>{p(e.target.value)}})]}),"year"===t&&(0,n.jsx)(o.iY,{type:"button",onClick:()=>{r(new Date(e)),p(null)},children:s("Show entire year")}),(0,n.jsxs)(o.Qz,{children:[(0,n.jsx)(o.iY,{type:"button",onClick:()=>{p(null)},children:s("Cancel")}),(0,n.jsx)(o.iY,{className:"btn-primary",children:s("Go to date")})]})]})})]})}const zt=s.I4.header`
  display: flex;
  flex: none;
  flex-direction: column;
  padding: 14px 16px 8px;
  gap: 10px;

  .tools,
  .period {
    display: flex;
    align-items: center;
  }
  .tools {
    gap: 4px;
    margin: 0 -4px 6px 0;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-right: auto;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.7px;
  }
  .period h1 {
    margin-right: auto;
  }
  .today {
    width: auto;
    padding: 0 6px;
    font-size: 12px;
    font-weight: 550;
    color: var(--ink);
  }
  .today:hover {
    color: var(--accent);
  }
  .segmented button {
    min-width: 0;
    flex: 1 0 auto;
    padding-inline: 6px;
  }
  .new-event {
    width: 30px;
    min-height: 30px;
    padding: 0;
  }
  .icon-btn:disabled {
    opacity: 0.35;
    cursor: default;
  }
  .open-sidebar {
    position: relative;
  }

  @media (max-height: 780px) {
    &[data-layout='expanded'] {
      padding-block: 10px 4px;
      gap: 6px;
      .tools {
        margin-bottom: 2px;
      }
    }
  }

  &[data-layout='rail'] {
    padding: 10px 0;
    align-items: center;
    gap: 12px;
    .tools,
    .period,
    .segmented {
      flex-direction: column;
      margin: 0;
      gap: 4px;
    }
    .icon-btn,
    .new-event {
      width: 34px;
      height: 34px;
    }
    .period {
      border-block: 1px solid var(--line);
      padding-block: 12px;
    }
    .period h1 {
      margin: 0 0 4px;
    }
    .segmented button {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
    }
  }

  &[data-layout='dock'] {
    flex-direction: row;
    align-items: center;
    gap: 7px;
    padding: 5px;
    border-radius: 24px;
    box-shadow: 0 2px 15px #1e26321c;
    border: 1px solid var(--line);
    background: var(--raised);

    h1 {
      position: absolute;
      bottom: calc(100% + 5px);
      inset-inline: 0;
      text-align: center;
      font-size: 12px;
      font-weight: 550;
      color: var(--muted);
    }
    .segmented {
      flex: 1;
      min-width: 0;
      border-radius: 20px;
    }
    .segmented button {
      border-radius: 18px;
    }
    .open-sidebar,
    .new-event {
      width: 36px;
      height: 36px;
      border-radius: 50%;
    }
  }
`,At=[{id:"year",label:"Year",icon:mt.A},{id:"month",label:"Month",icon:D.A},{id:"timeline",label:"Timeline",icon:ft.A}];function Et({anchor:e,view:t,layout:a,onToggle:i,onAction:r,onSearch:s,onNew:d,onDate:c,onView:p,readOnly:h,invitationBadge:x}){const{t:u,formatDate:g}=(0,l.Ym)(),m="rail"===a,f="month"===t?Ct.P:re.e,v=f(e,-1),b=f(e,1),w=u("month"===t?"Previous month":"Previous year"),y=u("month"===t?"Next month":"Next year");function j(e){return()=>{e(),r()}}const k=(0,n.jsxs)(o.ep,{className:"open-sidebar","aria-label":u("Open sidebar"),title:u("Open sidebar"),onClick:i,children:[(0,n.jsx)(vt.A,{size:18}),x]}),C=!h&&(0,n.jsx)(o.iY,{className:"btn-primary new-event","aria-label":u("New event"),title:u("New event (N)"),onClick:j(d),children:(0,n.jsx)(M.A,{size:18})}),I=(0,n.jsx)(o.no,{role:"group","aria-label":u("Calendar view"),children:At.map(({id:a,label:i,icon:r})=>(0,n.jsx)("button",{"aria-pressed":t===a,"aria-label":u(i),title:m?u(i):void 0,onClick:j(()=>{t===a?c(new Date(e)):p(a)}),children:m?(0,n.jsx)(r,{size:16}):u(i)},a))});return"dock"===a?(0,n.jsxs)(zt,{className:"toolbar","data-layout":a,children:["month"===t&&(0,n.jsx)("h1",{children:g(e,"MMMM yyyy")}),k,I,C]}):(0,n.jsxs)(zt,{className:"toolbar","data-layout":a,children:[(0,n.jsxs)("div",{className:"tools",children:[m?k:(0,n.jsxs)("div",{className:"brand",children:[(0,n.jsx)("img",{src:"./dayline.svg",width:"27",height:"27",alt:""}),"Dayline"]}),(0,n.jsx)(o.ep,{"aria-label":u("Search events"),title:u("Search events (Ctrl / ⌘ K)"),onClick:j(s),children:(0,n.jsx)(bt.A,{size:17})}),C,!m&&(0,n.jsx)(o.ep,{"aria-label":u("Collapse sidebar"),title:u("Collapse sidebar"),onClick:i,children:(0,n.jsx)(wt.A,{size:17})})]}),(0,n.jsxs)("div",{className:"period",children:[(0,n.jsx)(Nt,{anchor:e,view:t,rail:m,onDate:e=>{c(e),r()}}),(0,n.jsx)(o.ep,{"aria-label":w,title:w,onClick:j(()=>{c(v)}),disabled:v.getFullYear()<1e3,children:(0,n.jsx)(yt.A,{size:18})}),(0,n.jsx)(o.ep,{className:"today","aria-label":u("Today"),title:u("Today"),onClick:j(()=>{c(new Date)}),children:m||"month"===t?(0,n.jsx)(jt.A,{size:17}):u("Today")}),(0,n.jsx)(o.ep,{"aria-label":y,title:y,onClick:j(()=>{c(b)}),disabled:b.getFullYear()>9999,children:(0,n.jsx)(kt.A,{size:18})})]}),I]})}function Dt(){return!!document.querySelector("[role=dialog]:not(.sharing), [role=menu], [data-track]:active, [data-idea-id]:active")}const Yt=[];function Ot(e,t,a,n){return{select:function(i){a.some(e=>(0,j.n8)(e)===i)?n(i):t.calendars.some(e=>e.id===i)&&(n(null),t.activeId!==i&&e.change({...t,activeId:i}))},changePersonal:function(t){n(null),e.change(t)}}}function Mt(e,t,a,n){const{calendar:i,current:r,readOnly:s}=a,{save:o,reload:l}=n;return a=>{s||a.id!==i.id||(r?o.pending.getState()||o({entry:r,calendar:a}).then(l,l):e.change((0,j.md)(t,a)))}}function Tt(e,t){const{session:a}=e,n=function(e){const{session:t}=e,{repository:a,refresh:n,save:s}=e.sharing,{sharing:o,saving:l,failed:d}=(0,r.e3)({sharing:e.sharing.$sharing,saving:s.pending,failed:e.sharing.$loadError}),[c,p]=(0,i.useState)(null),[h,x]=(0,i.useState)(!1),u=(0,i.useCallback)(()=>n(Dt).catch(()=>{}),[n]);return(0,i.useEffect)(()=>{},[t]),(0,i.useEffect)(()=>{if(!a)return;function e(){document.hidden||n.pending.getState()||u()}e();const t=window.setInterval(e,8e3);return window.addEventListener("focus",e),document.addEventListener("visibilitychange",e),()=>{window.clearInterval(t),window.removeEventListener("focus",e),document.removeEventListener("visibilitychange",e)}},[a,n,u]),{invitation:c,opened:h,reload:u,open:function(t){t||e.ensureSaved(),x(!0),a&&u()},close:function(){x(!1),p(null),t.dismiss()},repository:a,save:s,sharing:o,saving:l,failed:d}}(e),{repository:s,invitation:o,opened:l,sharing:d,saving:c,failed:p,reload:h}=n,[x,u]=(0,i.useState)(a.selected),g=function({sharing:e,saving:t,failed:a},n){const i=!!n&&!e&&!a;return{shared:e?.shared??Yt,restoring:i,shortcutsDisabled:t||i,invitations:e?.incoming.length??0}}(n,x),{shared:m}=g,f=(0,i.useMemo)(()=>function(e,t,a){const n=t.find(e=>(0,j.n8)(e)===a),i=n?{...n.calendar,id:(0,j.n8)(n)}:e.calendars.find(t=>t.id===e.activeId)??e.calendars[0],r=n?.role??"owner";return{calendar:i,current:n,role:r,readOnly:"viewer"===r}}(t,m,x),[t,m,x]),{calendar:v,current:b}=f;(0,i.useEffect)(()=>{d&&a.select(b?(0,j.n8)(b):null)},[a,b,d]);const w=(0,i.useMemo)(()=>({...t,activeId:v.id,calendars:[...t.calendars,...m.map(e=>({...e.calendar,id:(0,j.n8)(e),name:e.calendarName+" · "+e.owner}))]}),[t,m,v.id]);const y=(0,i.useCallback)(t=>b&&s?s.loadAttachment(b.id,t):e.loadAttachment(t),[b,e,s]);return{...f,...g,...Ot(e,t,m,u),sharing:d,saving:c,searchData:w,loadAttachment:y,changeCalendar:Mt(e,t,f,n),opened:l,open:()=>{n.open(!!b)},close:function(e){e&&u(e),n.close()},repository:s,invitation:o,reload:h,failed:p,restore:async(t,n)=>{await e.restore({incoming:t,replace:n}),u(null),a.select(null),s&&n&&h()}}}function Lt(e,t,a){const{calendar:n,readOnly:r,saving:s}=e,{events:o,ideas:l}=n,{hidden:d,setHidden:c,newCategory:p,schedule:h,reveal:x}=function(e,t){const{categories:a,events:n,defaultCategoryId:r}=e,[s,o]=(0,i.useState)({}),l=(0,i.useMemo)(()=>s[e.id]??[],[e.id,s]),d=t=>{o(a=>({...a,[e.id]:t}))},c=(0,i.useMemo)(()=>(0,v.it)(n.filter(e=>(0,v.dt)(e).some(e=>!l.includes(e))),t),[t,n,l]),p=r??(a.find(e=>!l.includes(e.id))??a[0]).id;return{hidden:l,setHidden:d,newCategory:p,schedule:c,reveal:function(e){(0,v.dt)(e).every(e=>l.includes(e))&&d(l.filter(t=>t!==e.categoryId))}}}(n,t),u=function(e,t){const[a,n]=(0,i.useState)(),[r,s]=(0,i.useState)(null);(0,i.useEffect)(()=>{n(void 0)},[e]),(0,i.useEffect)(()=>{r&&(r.calendarId!==e||t&&!r.event.id)&&s(null)},[e,r,t]);const o=(0,i.useCallback)(t=>{s({event:t,calendarId:e})},[e]);return{day:a,setDay:n,editor:r,setEditor:s,edit:o}}(n.id,r),{setEditor:g}=u,m=r||s;function f(t){e.changeCalendar({...n,...t})}const b=(0,i.useCallback)((e,t=e,a)=>{m||g({calendarId:n.id,ideaId:a?.id,event:(0,j.Mb)(e,t,p,a)})},[p,m,n.id,g]);function w(e,t){m||(f({events:(0,v.ek)(o,e),ideas:t?l.filter(e=>e.id!==t):l}),x(e),a(),g(null))}const{gestureProps:y,selection:k}=(0,v.bj)({events:h.visible,create:e=>{b(e.start,e.end)},change:e=>{w(e)},schedule:(e,t)=>{const a=l.find(t=>t.id===e);a&&w({...(0,j.Mb)(t,t,p,a),id:crypto.randomUUID()},e)}});return{...u,hidden:d,setHidden:c,schedule:h,update:f,create:b,save:w,gestureProps:y,selection:k}}function Rt(e,t){return e.key.toLowerCase()===t||e.code==="Key"+t.toUpperCase()}function Pt(e,t,a){const{today:n,setDialog:r,closeOverlay:s}=e;(0,i.useEffect)(()=>{if(!a)return window.addEventListener("keydown",e),()=>{window.removeEventListener("keydown",e)};function e(e){if(document.querySelector("[role=dialog],[role=menu]")||e.target instanceof HTMLInputElement)return;const a=function(e){return"Escape"!==e.key||e.defaultPrevented?e.ctrlKey||e.metaKey?Rt(e,"k")?"search":void 0:!e.altKey&&Rt(e,"n")?"create":void 0:"close"}(e);"search"===a&&(e.preventDefault(),r("search")),"create"===a&&t(n),"close"===a&&s()}},[t,n,a,r,s])}const Ft=s.I4.div`
  display: flex;
  flex: 1;
  min-height: 0;
`,$t=s.I4.aside`
  width: var(--sidebar-width);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--line);
  background: var(--sidebar);
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;

  &[data-layout='rail'] {
    width: 52px;
  }
  &[data-layout='dock'] {
    position: fixed;
    z-index: 4;
    bottom: calc(10px + env(safe-area-inset-bottom));
    left: 50%;
    transform: translateX(-50%);
    width: min(370px, calc(100% - 20px));
    background: transparent;
    border: 0;
    overflow: visible;
  }

  @media (max-width: 900px) {
    &[data-layout='expanded'] {
      position: fixed;
      inset: 0 auto 0 0;
      z-index: 7;
      width: min(288px, 86vw);
      padding-bottom: env(safe-area-inset-bottom);
    }
  }
`,Ut=s.I4.button`
  display: none;

  @media (max-width: 900px) {
    display: block;
    background: light-dark(#16133542, #080812a8);
    position: fixed;
    inset: 0;
    z-index: 6;
  }
`,Bt=s.I4.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-block: 10px;

  .icon-btn {
    width: 34px;
    height: 34px;
  }
`,Ht=(0,s.I4)(o.ep)`
  position: relative;
  width: 30px;
  height: 30px;
  color: var(--accent);
  background: light-dark(#eeebff, #332e50);

  &:hover {
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 20%, var(--sidebar));
  }
`,Gt=s.I4.b`
  position: absolute;
  top: -2px;
  right: -2px;
  padding-inline: 3px;
  min-width: 15px;
  border: 1px solid var(--raised);
  border-radius: 10px;
  line-height: 13px;
  color: var(--on-accent);
  background: var(--accent);
  font-size: 9px;
`,Vt=s.I4.div`
  flex: 1;
  overflow: auto;
  scrollbar-width: thin;
  padding: 2px 20px 18px;

  section {
    margin-top: 16px;
  }
  section + section {
    border-top: 1px solid var(--line);
    padding-top: 16px;
  }

  @media (max-height: 780px) {
    section {
      margin-top: 9px;
    }
    section + section {
      padding-top: 9px;
    }
  }

  @media (max-height: 540px) {
    flex: none;
    overflow: visible;
  }
`;function Wt({data:e,model:t,pending:a,importing:r}){const{t:s,language:d}=(0,l.Ym)(),c=Tt(t,e),{calendar:p,loadAttachment:h,readOnly:x,saving:u}=c,{ideas:k,categories:C,goals:I}=p,S=(0,i.useMemo)(()=>({...(0,y.L6)(),...e.settings}),[e.settings]);(0,y.kq)(S.theme);const N=function(e){const t=(0,o.Ub)("(max-width: 900px)"),a=(0,o.Ub)("(max-width: 680px)"),[n,r]=(0,i.useState)(t),s=n?a?"dock":"rail":"expanded";(0,i.useEffect)(()=>{r(t)},[t]);const[l,d]=(0,i.useState)(),[c,p]=(0,i.useState)(()=>a?e.phoneView:e.defaultView),[h,x]=(0,i.useState)(()=>new Date),u=(0,i.useCallback)(()=>{t&&r(!0)},[t]),g=(0,i.useCallback)(e=>{x(e),p("month")},[]),m=(0,i.useCallback)(e=>{x(e),p("timeline")},[]);return{anchor:h,setAnchor:x,today:(0,v.bO)(h),year:h.getFullYear(),view:c,setView:p,openMonth:g,openTimeline:m,layout:s,collapsed:n,showScrim:t&&!n,toggle:()=>{r(e=>!e)},closeOverlay:u,dialog:l,setDialog:d,closeDialog:()=>{d(void 0)}}}(S),{today:z,year:E,dialog:D,setDialog:Y,closeDialog:O}=N,M=Lt(c,E,N.closeOverlay),{create:T,hidden:L,setHidden:R,update:P,gestureProps:F}=M;if(Pt(N,T,c.shortcutsDisabled),c.restoring)return(0,n.jsx)("div",{className:"loading",role:"status",children:s("Opening calendar…")});const{invitations:$,shared:U,role:B}=c,H=$>0&&(0,n.jsx)(Gt,{children:$}),V=(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(Ht,{"aria-label":s("Life Calendar"),title:s("Life Calendar"),"aria-haspopup":"dialog",onClick:()=>{N.closeOverlay(),Y("life")},children:(0,n.jsx)(m.A,{size:16})}),(0,n.jsx)(o.ep,{"aria-label":s("Settings"),title:s("Settings"),"aria-haspopup":"dialog",onClick:()=>{N.closeOverlay(),Y("settings")},children:(0,n.jsx)(f.A,{size:17})})]});return(0,n.jsxs)(Ft,{className:"workspace",inert:u,...x?{}:F,children:[N.showScrim&&(0,n.jsx)(Ut,{className:"sidebar-scrim","aria-label":s("Close sidebar"),onClick:N.closeOverlay}),(0,n.jsxs)($t,{"data-layout":N.layout,children:[(0,n.jsx)(Et,{layout:N.layout,onToggle:N.toggle,anchor:N.anchor,view:N.view,onAction:N.closeOverlay,readOnly:x,invitationBadge:H,onView:N.setView,onDate:N.setAnchor,onNew:()=>{T(z)},onSearch:()=>{Y("search")}}),"rail"===N.layout&&(0,n.jsx)(Bt,{children:V}),!N.collapsed&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(Vt,{className:"sidebar-body",children:[(0,n.jsx)(G,{current:p,year:E,data:e,onChange:c.changePersonal,onSelect:c.select,shared:U,sharing:void 0}),(0,n.jsx)(v.H0,{readOnly:x,categories:C,hidden:L,events:p.events,onFilter:R,onChange:(e,t)=>{t&&R(L.filter(e=>e!==t.from)),P((0,j.Le)(p,e,t))}}),(0,n.jsx)(b.n,{readOnly:x,goals:I,events:p.events,categories:C,anchor:z,onChange:e=>{P((0,j.Zo)(p,e))}}),(0,n.jsx)(w.v,{readOnly:x,loadAttachment:h,ideas:k,categories:C,onChange:e=>{P({ideas:e})},onSchedule:e=>{T(z,z,e)}})]},p.id+":"+B),(0,n.jsx)(A,{pending:a,settings:S,children:V})]})]}),(0,n.jsx)(Ee,{access:c,actions:M,navigation:N,settings:S}),(0,n.jsx)(Ne,{navigation:N,account:!!c.repository,readOnly:!!c.current,pending:a,settings:S,importing:r,calendar:p,onChange:t.changeSettings,onCategory:e=>{P({defaultCategoryId:e})},dataPanel:(0,n.jsx)(Z,{disabled:a,importing:r,data:{...e,settings:{...S,language:d}},exportBackup:t.exportBackup,readBackup:t.readBackup,onRestore:c.restore,account:!!c.repository})}),c.opened&&(0,n.jsx)(gt,{access:c,pending:a}),(0,n.jsx)(ee,{access:c,actions:M,timezone:S.timezone,onDate:N.setAnchor}),"search"===D&&(0,n.jsx)(tt,{data:c.searchData,onClose:O,onSelect:(e,t)=>{t!==p.id&&c.select(t),N.closeOverlay(),N.setAnchor((0,g.H)(e.start)),O(),M.setEditor({event:e,calendarId:t})}})]})}const qt=s.I4.div`
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  background: light-dark(#fff2f4, #412432);
  font-size: 12px;

  .btn {
    font-size: 12px;
    min-height: 26px;
  }
`;function Jt({model:e}){const{t}=(0,l.Ym)(),{data:a,error:s,pending:c,importing:p,draftFailed:h,draftSaving:g,open:m,retry:f,sharedSaving:v,sharedError:b,dismiss:w}=(0,r.e3)({data:e.$data,error:e.$error,pending:e.$pending,draftFailed:e.$draftFailed,draftSaving:e.$draftSaving,importing:e.restore.pending,open:e.open,retry:e.retry,sharedSaving:e.sharing.save.pending,sharedError:e.sharing.$saveError,dismiss:e.sharing.dismissError}),y=s instanceof d.l3&&"expired"===s.reason&&!h&&!g;if((0,i.useEffect)(()=>{if(p||v||b?.draft||c&&!y)return window.addEventListener("beforeunload",e),()=>{window.removeEventListener("beforeunload",e)};function e(e){e.preventDefault()}},[c,y,v,b,p]),s instanceof d.l3)return g?(0,n.jsx)("div",{className:"loading",role:"status",children:t("Saving a draft before sign-in…")}):(0,n.jsx)(u,{error:s,pending:c,draftFailed:h,prepareCopy:e.prepareCopy,onReload:()=>{m(!0).catch(()=>{})}});if(!a)return(0,n.jsx)("div",{className:"loading",children:s?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("p",{role:"alert",children:t(s.message)}),(0,n.jsx)(o.iY,{onClick:()=>{m(!1).catch(()=>{})},children:t("Retry")})]}):t("Opening calendar…")});if(!a.calendars.length)throw new Error("No calendar found in the saved data.");return(0,n.jsxs)(n.Fragment,{children:[s&&(0,n.jsxs)(qt,{className:"save-error",role:"alert",children:[t(s.message),(0,n.jsx)(o.iY,{onClick:()=>{f()},children:t("Retry save")})]}),b&&(0,n.jsxs)(qt,{role:"alert",children:[t(b.message),b.draft&&(0,n.jsx)(x,{data:b.draft,prepareCopy:e.prepareCopy}),(0,n.jsx)(o.iY,{onClick:()=>{w()},children:t("Close")})]}),(0,n.jsx)(Wt,{data:a,model:e,pending:!!c||v,importing:p})]})}var Qt=a(939),Xt=a(3459);const Kt="Could not refresh sharing. Please try again.",_t="Your session expired. Please sign in again.";function Zt(e){return(0,Qt.kY)(e)&&"string"==typeof e.id&&"string"==typeof e.calendarId&&("viewer"===e.role||"editor"===e.role)}function ea(e){let t;async function a(t,a="GET",n,i){const r=await(0,c.iD)(e);if(!r)throw new Error(_t);const s=await fetch("/api/sharing"+t,{method:a,signal:AbortSignal.timeout(3e4),cache:"no-store",headers:{Authorization:"Bearer "+r,...n&&{"Content-Type":"application/json"},...i&&{"If-None-Match":i}},body:n&&JSON.stringify(n)}).catch(()=>{throw new Error(Kt)});if(304===s.status&&i)return s;if(401===s.status)throw new Error(_t);if(409===s.status)throw new Error("PUT"===a?"Someone else changed the calendar. Your edit was not saved. Check the latest version before trying again.":"This person already has access or a pending invitation.");if(404===s.status||410===s.status)throw new Error(t||"POST"!==a?"This invitation or access is no longer available.":"Dayline username not found.");if(400===s.status&&"POST"===a)throw new Error("Check the username. You cannot invite yourself.");if(403===s.status)throw new Error("You no longer have permission to edit this calendar.");if(413===s.status)throw new Error("The changes are too large. Remove some attachments and try again.");if(!s.ok)throw new Error("PUT"===a?"Could not save the shared calendar.":Kt);return s}return{async load(){const e=t,n=await a("","GET",void 0,e?.etag);if(304===n.status&&e)return e.data;const i=await n.json();if(r=i,!((0,Qt.kY)(r)&&(0,Qt.wq)(r.revision)&&Array.isArray(r.outgoing)&&r.outgoing.every(Zt)&&Array.isArray(r.incoming)&&r.incoming.every(Zt)&&Array.isArray(r.shared)&&r.shared.every(e=>(0,Qt.kY)(e)&&(0,Qt.wq)(e.revision)&&(0,Qt.kY)(e.calendar)&&Zt(e))))throw new Error(Kt);var r;const s=n.headers.get("etag");return s&&t===e&&(t={data:i,etag:s}),i},async invite(e,t,n){const i=await(await a("","POST",{calendarId:e,role:t,username:n})).json();if(!(0,Qt.kY)(i)||"string"!=typeof i.id)throw new Error(Kt);if(void 0===i.token)return{id:i.id};if("string"!=typeof i.token)throw new Error(Kt);return{id:i.id,token:i.token}},async preview(e){const t=await(await a("/preview","POST",{token:e})).json();if(!Zt(t))throw new Error(Kt);return t},async accept(e,t){await a("/"+e+"/accept","POST",{token:t})},async changeRole(e,t){await a("/"+e,"PATCH",{role:t})},async remove(e){await a("/"+e,"DELETE")},async save(e,t,n){const i={activeId:n.id,calendars:[n]},r=await(0,Xt.lR)(i),s=await(await a("/"+e,"PUT",{revision:t,calendar:n,uploads:r})).json();if(!(0,Qt.kY)(s)||!(0,Qt.wq)(s.revision))throw new Error(Kt);return(0,Xt.am)(i),s.revision},loadAttachment:async(e,t)=>(await a("/"+e+"/attachments/"+encodeURIComponent(t))).blob()}}function ta(e,t){try{if(void 0===t)return sessionStorage.getItem(e);t?sessionStorage.setItem(e,t):sessionStorage.removeItem(e)}catch{return null}return t}function aa(e){const t="dayline.shared."+(e??""),a="dayline.invitation";return{selected:()=>e?ta(t):null,select(a){e&&ta(t,a)},invitation(){const e=new URLSearchParams(location.hash.slice(1)).get("invite");return e?(history.replaceState(history.state,"",location.pathname+location.search),ta(a,e),e):ta(a)},dismiss(){ta(a,null)}}}const na="dayline.guest.v1",ia={async exportBackup(e,t){const{exportPlannerBackup:n}=await a.e(991).then(()=>a(7991));return n(e,t)},async readBackup(e){const{readPlannerBackup:t}=await a.e(991).then(()=>a(7991));return t(e)}};async function ra(e){const t=await(0,Xt.lR)(e),a=Object.keys(t).length?{...e,uploads:t}:e;return new Blob([JSON.stringify(a,null,2)],{type:"application/json"})}async function sa(e){const t=(0,d.au)(e?function(e){const t=`dayline.draft.v1.${e}`;let a=!1,n=0;function i(){a&&sessionStorage.removeItem(t),a=!1}async function r(t,a){const n=await(0,c.iD)(e);if(!n)throw new d.l3("expired");const i=await fetch("import"===a?"/api/planner/import":"/api/planner",{method:t?"PUT":"GET",headers:{Authorization:`Bearer ${n}`,...t&&{"Content-Type":"application/json"}},body:t,signal:AbortSignal.timeout("import"===a?12e4:3e4)});if(409===i.status)throw new d.l3("conflict");if(401===i.status)throw new d.l3("expired");if(400===i.status)throw new Error("Invalid calendar data or attachment. Check file formats and try again.");if("import"===a&&413===i.status)throw new d.X1("storage");if(413===i.status)throw new Error("The changes are too large. Remove some attachments and try again.");if(!i.ok)throw new Error("Cannot reach your calendar. Please try again.");const r=await i.json();if(!(0,Qt.kY)(r)||!(0,Qt.wq)(r.revision))throw new Error("Invalid calendar revision.");const s=t||null===r.data?null:(0,Qt.fk)(r.data);return{revision:r.revision,data:s}}return{...ia,sharing:ea(e),session:aa(e),revision:()=>n,async load(){const e=await r();return n=e.revision,e.data},async refresh(e,t){if(e<=n)return;const a=await r();a.revision>n&&a.data&&t(a.data)&&(n=a.revision)},prepareCopy:ra,async loadAttachment(t){const a=await(0,c.iD)(e);if(!a)throw new d.l3("expired");const n=await fetch("/api/planner/attachments/"+encodeURIComponent(t),{headers:{Authorization:"Bearer "+a},signal:AbortSignal.timeout(3e4)});if(!n.ok)throw new Error("Cannot load this file.");return n.blob()},async save(e,t){const a=await(0,Xt.lR)(e);n=(await r(JSON.stringify({revision:n,data:e,uploads:a}),t)).revision,(0,Xt.am)(e),i()},async saveDraft(a){sessionStorage.setItem(t,JSON.stringify({owner:e,revision:n,data:a,uploads:await(0,Xt.lR)(a)}))},restoreDraft(){try{const i=sessionStorage.getItem(t);if(!i)return null;const r=JSON.parse(i);if(!(0,Qt.kY)(r)||r.owner!==e||!(0,Qt.wq)(r.revision))return null;const s=(0,Qt.fk)(r.data);if(!s.calendars.some(e=>e.id===s.activeId))return null;if(void 0!==r.uploads){if(!(0,Qt.kY)(r.uploads))return null;(0,Xt.XG)(s,r.uploads)}return n=r.revision,a=!0,s}catch{return null}},discardDraft:i}}(e):function(){let e=null;return{...ia,session:aa(),load:()=>(e=localStorage.getItem(na),Promise.resolve(e?(0,Qt.fk)(JSON.parse(e)):null)),save:t=>(0,Xt.KS)(t,e,t=>{if(localStorage.getItem(na)!==e)throw new d.l3("conflict");localStorage.setItem(na,t),e=t}),prepareCopy:ra,loadAttachment:Xt.Ag}}());return await t.open(!1).catch(()=>{}),t}},3459(e,t,a){a.d(t,{Ag:()=>f,KS:()=>v,ST:()=>x,XG:()=>u,am:()=>g,lR:()=>h});var n=a(7783),i=a(3527),r=a(5407),s=a(939);function o(){throw new Error("Invalid attachment")}async function l(e,t){e.byteLength!==t.size&&o(),"text/plain"===t.type?new TextDecoder("utf-8",{fatal:!0}).decode(e):await(0,i.UD)(e,t.type)||o()}function d(e){const t=atob(e);btoa(t)!==e&&o();const a=new Uint8Array(t.length);for(let e=0;e<a.length;e++)a[e]=t.charCodeAt(e);return a}function c(e){for(const t of e){const e=(0,r.A4)(t);if(e)return e}}function p(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>{"string"==typeof n.result?t(n.result.split(",")[1]):a(new Error("Invalid attachment"))},n.onerror=()=>{a(n.error??new Error("Cannot read attachment."))},n.readAsDataURL(e)})}async function h(e,t){const a={};for(const[n,r]of(0,i.EN)(e,t&&o)){let e=c(r);t&&(e??=await t(n),await l(new Uint8Array(await e.arrayBuffer()),r[0])),e&&(a[n]=await p(e))}return a}async function x(e,t){const a=(0,i.EN)(e,o);a.size!==Object.keys(t).length&&o();for(const[e,n]of a){Object.hasOwn(t,e)||o();const a=d(t[e]);await l(a,n[0]);const i=new Blob([a],{type:n[0].type}),s=crypto.randomUUID();for(const e of n)e.id=s,(0,r.__)(e,i)}}function u(e,t){for(const[a,n]of(0,i.EN)(e)){const e=t[a];if(!e)continue;"string"!=typeof e&&o();const i=new Blob([d(e)],{type:n[0].type});for(const e of n)(0,r.__)(e,i)}}function g(e){for(const t of(0,i.EN)(e).values())for(const e of t)(0,r.__)(e)}function m(e){return"dayline.guest.attachment."+e}async function f(e){const t=await(0,n.Jt)(m(e));if(!t)throw new Error("Attachment missing from this browser.");return t}async function v(e,t,a){const r=(0,i.EN)(e),o=[];for(const[e,t]of r){const a=c(t);a&&o.push([m(e),a])}const l=t?[...(0,i.EN)((0,s.fk)(JSON.parse(t))).keys()].filter(e=>!r.has(e)):[];o.length&&await(0,n._y)(o);try{a(JSON.stringify(e))}catch(e){throw o.length&&await(0,n.LJ)(o.map(([e])=>e)),e}g(e),l.length&&await(0,n.LJ)(l.map(m)).catch(()=>{})}},939(e,t,a){function n(e){return"object"==typeof e&&null!==e&&!Array.isArray(e)}function i(e){return"number"==typeof e&&Number.isSafeInteger(e)&&e>=0}function r(e){if(!function(e){return n(e)&&"string"==typeof e.activeId&&Array.isArray(e.calendars)}(e))throw new Error("Invalid calendar data.");return e}a.d(t,{fk:()=>r,kY:()=>n,wq:()=>i})},3438(e,t,a){function n(){return{theme:"system",showWeekdays:!0,defaultView:"year",phoneView:"month",weekStartsOn:1,dateAlignment:"left",fixedYearDayHeight:!0,collapseEvents:!0,eventFontOffset:0,dateFontOffset:0,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC",displayName:"",photo:""}}a.d(t,{wB:()=>ge,L6:()=>n,eT:()=>T,kq:()=>me});var i=a(4848),r=a(6540),s=a(990),o=a(2015),l=a(8904),d=a(3347),c=a(1004),p=a(8697),h=a(8267),x=a(800),u=a(1879),g=a(3721),m=a(1104),f=a(7282),v=a(5892),b=a(6256),w=a(2708);const y=(0,h.I4)(x.iY)`
  &.btn {
    flex: none;
    color: var(--danger);
    border-color: color-mix(in srgb, var(--danger) 54%, var(--raised));
    background: transparent;
  }

  &.btn:hover:not(:disabled) {
    background: color-mix(in srgb, var(--danger) 8%, var(--raised));
  }
`,j=(0,h.I4)(x.Rg)`
  z-index: 30;
`,k=(0,h.I4)(x.Iz)`
  z-index: 31;

  .settings-account-username {
    overflow-wrap: anywhere;
  }
`;function C({owner:e,username:t,pending:a}){const{t:n}=(0,u.Ym)(),[o,l]=(0,r.useState)(!1),[d,c]=(0,r.useState)(""),[p,h]=(0,r.useState)(!1),[g,m]=(0,r.useState)(""),f=!a&&!p&&!!t&&d===t;return(0,i.jsxs)("section",{className:"settings-section",children:[(0,i.jsx)("h3",{children:n("Danger zone")}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:n("Delete account")}),(0,i.jsx)("span",{children:n("Permanently removes your profile and all your calendars.")})]}),(0,i.jsxs)(s.bL,{open:o,onOpenChange:function(e){p||(l(e),c(""),m(""))},children:[(0,i.jsxs)(y,{as:s.l9,className:"settings-account-delete",disabled:a,children:[(0,i.jsx)(w.A,{size:15}),n("Delete account")]}),(0,i.jsxs)(s.ZL,{children:[(0,i.jsx)(j,{className:"dialog-overlay settings-account-deletion-overlay"}),(0,i.jsx)(k,{className:"dialog settings-account-deletion-dialog",children:(0,i.jsxs)(x.hp,{onSubmit:t=>{!async function(t){if(t.preventDefault(),f){h(!0),m("");try{await(0,b.lw)(e)}catch(e){m(e instanceof Error?e.message:"Could not confirm account deletion. Please try again."),h(!1)}}}(t)},children:[(0,i.jsx)(s.hE,{children:n("Delete account?")}),(0,i.jsx)(s.VY,{children:n("Your sign-in account, profile, calendars, events, ideas and goals will be permanently deleted. This cannot be undone. Guest calendars on this device will stay.")}),(0,i.jsxs)(x.tf,{children:[(0,i.jsxs)("span",{children:[n("Type your username to confirm.")," ",(0,i.jsx)("strong",{className:"settings-account-username",children:t})]}),(0,i.jsx)("input",{"aria-label":n("Confirm username"),autoComplete:"off",autoCapitalize:"none",spellCheck:!1,value:d,onChange:e=>{c(e.target.value)},disabled:p})]}),g&&(0,i.jsx)("p",{role:"alert",children:n(g)}),(0,i.jsxs)(x.Qz,{children:[(0,i.jsx)(x.iY,{as:s.bm,type:"button",disabled:p,children:n("Cancel")}),(0,i.jsx)(x.iY,{className:"btn-danger",type:"submit",disabled:!f,"aria-busy":p,children:n(p?"Deleting account…":"Permanently delete account")})]})]})})]})]})]})]})}var I=a(8656),S=a(8147);const N=h.I4.section`
  .settings-account-username {
    overflow-wrap: anywhere;
  }
  .btn {
    flex-shrink: 0;
  }
  p {
    font-size: 13px;
    line-height: 1.5;
    color: var(--accent);
  }
  p[role='alert'] {
    color: var(--danger);
  }

  @media (max-width: 590px) {
    .settings-label {
      flex-basis: 100%;
    }
    .btn {
      min-height: 40px;
    }
  }
`,z={username:"Username updated.",password:"Password updated.",cancelled:"Change cancelled.",error:"Could not update your sign-in details. Please try again."};function A({username:e,pending:t,result:a}){const{t:n}=(0,u.Ym)(),{busy:r,error:s,run:o}=(0,b.If)(z.error),l=s||!r&&a&&z[a];return(0,i.jsxs)(N,{className:"settings-section",children:[(0,i.jsx)("h3",{children:n("Sign-in")}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:n(e?"Signed in as":"Guest mode")}),(0,i.jsx)("span",{className:"settings-account-username",children:e??n("Your profile and calendars are saved in this browser.")})]}),e&&(0,i.jsxs)(x.iY,{type:"button",disabled:t||r,onClick:()=>{o(()=>(0,b.dU)("username"))},children:[(0,i.jsx)(I.A,{size:15}),n("Change username")]})]}),e&&(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:n("Password")}),(0,i.jsx)("span",{children:n("Confirm your identity in Keycloak to change your sign-in details.")})]}),(0,i.jsxs)(x.iY,{type:"button",disabled:t||r,onClick:()=>{o(()=>(0,b.dU)("password"))},children:[(0,i.jsx)(S.A,{size:15}),n("Change password")]})]}),l&&(0,i.jsx)("p",{role:s||"error"===a?"alert":"status",children:n(l)})]})}var E=a(696),D=a(1394),Y=a(9790),O=a(4293),M=a(1591);function T(e,t){const[a,n]=(0,r.useState)(e??""),[i,s]=(0,r.useState)(!1),o=(0,M.YQ)(t,500,{flushOnExit:!0}),l=(0,E.R)(),d=a?(0,D.H)(a):null,c=i||null!==d&&(!(0,Y.f)(d)||d>l||d.getFullYear()<1),p=(0,r.useId)();return{today:l,pending:o.isPending(),birth:c?null:d,errorId:c?p:void 0,input:{type:"date",min:"0001-01-01",max:(0,O.GP)(l,"yyyy-MM-dd"),autoComplete:"off",value:a,onChange:function(t){const{value:a,validity:i}=t.currentTarget;n(a),s(i.badInput),i.valid&&a!==(e??"")?o(a||void 0):o.cancel()},"aria-invalid":c,"aria-describedby":c?p:void 0}}}const L=h.I4.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;

  .settings-account-details {
    flex: 1;
    min-width: 0;
  }
  .settings-account-details > label {
    font-size: 13px;
    color: var(--muted);
  }
`,R=h.I4.button`
  position: relative;
  flex: none;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--soft);
  color: var(--muted);
  font-size: 21px;
  font-weight: 620;

  img {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: inherit;
  }

  span {
    position: absolute;
    bottom: -2px;
    right: -2px;
    display: grid;
    place-items: center;
    width: 25px;
    height: 25px;
    background: var(--raised);
    border: 1px solid var(--line);
    border-radius: 50%;
  }

  &:hover span {
    color: var(--accent);
  }
`,P=h.I4.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 4px;

  input {
    field-sizing: content;
    max-width: calc(100% - 44px);
    min-width: 7ch;
    background: transparent;
    border: 0;
    padding: 6px 0;
    border-radius: 4px;
    font-size: 18px;
    font-weight: 600;
    text-overflow: ellipsis;
  }
  input::placeholder {
    color: var(--muted);
  }
  input:focus {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  button {
    color: var(--accent);
    background: var(--soft);
    width: 34px;
    height: 34px;
  }
`,F=h.I4.button`
  padding: 5px 0;
  font-size: 12px;
  color: var(--muted);

  &:hover {
    color: var(--danger);
  }
`,$=h.I4.p`
  margin: -16px 0 24px;
  color: var(--danger);
`;function U({settings:e,onChange:t,pending:a,accountUpdate:n}){const{t:s}=(0,u.Ym)(),o=(0,g.e3)(b.mB),l=(0,r.useRef)(null),d=(0,r.useRef)(null),[c,p]=(0,r.useState)(null),h=c??e.displayName,w=T(e.birthDate,e=>{t({birthDate:e})}),[y,j]=(0,r.useState)(!1),[k,I]=(0,r.useState)(""),S=Array.from(h.trim()||o?.name||s("Guest"))[0].toUpperCase(),N=a||y||w.pending;async function z(e){const a=e.currentTarget.files?.[0];if(e.currentTarget.value="",a)if(!["image/jpeg","image/png","image/webp"].includes(a.type)||a.size>10485760)I("Choose a JPEG, PNG or WebP image up to 10 MB.");else{j(!0),I("");try{const e=await async function(e){const t=await createImageBitmap(e);try{const e=document.createElement("canvas");e.width=e.height=144;const a=e.getContext("2d");if(!a)throw new Error("Canvas unavailable");const n=Math.min(t.width,t.height);a.fillStyle="#fff",a.fillRect(0,0,144,144),a.imageSmoothingQuality="high",a.drawImage(t,(t.width-n)/2,(t.height-n)/2,n,n,0,0,144,144);const i=e.toDataURL("image/jpeg",.86);if(!i.startsWith("data:image/jpeg;base64,")||i.length>65536)throw new Error("Invalid photo");return i}finally{t.close()}}(a);l.current&&t({photo:e})}catch{I("Could not read this photo. Try another image.")}finally{j(!1)}}}return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(L,{className:"settings-account-profile",children:[(0,i.jsx)("input",{ref:l,type:"file",hidden:!0,"aria-label":s("Profile photo"),accept:"image/jpeg,image/png,image/webp",onChange:e=>{z(e)},disabled:y}),(0,i.jsxs)(R,{className:"settings-account-photo",type:"button","aria-label":s("Change photo"),title:s("Change photo"),onClick:()=>l.current?.click(),disabled:y,"aria-busy":y,children:[e.photo.startsWith("data:image/jpeg;base64,")?(0,i.jsx)("img",{src:e.photo,alt:""}):S,(0,i.jsx)("span",{children:y?(0,i.jsx)(m.A,{size:14}):(0,i.jsx)(f.A,{size:14})})]}),(0,i.jsxs)("div",{className:"settings-account-details",children:[(0,i.jsx)("label",{htmlFor:"settings-account-name",children:s("Display name")}),(0,i.jsxs)(P,{children:[(0,i.jsx)("input",{ref:d,id:"settings-account-name",className:"settings-account-name",placeholder:o?.name||s("Your name"),autoComplete:"nickname",maxLength:64,value:h,onChange:e=>{p(e.target.value)},disabled:y,"data-editing-name":null!==c||void 0,onBlur:function(){const a=h.trim();p(null),a!==e.displayName&&t({displayName:a})},onKeyDown:e=>{e.nativeEvent.isComposing||("Escape"===e.key&&p(null),"Enter"===e.key&&(e.preventDefault(),e.currentTarget.blur()))}}),(0,i.jsx)(x.ep,{type:"button","aria-label":s("Edit display name"),title:s("Edit display name"),disabled:y,onClick:()=>{d.current?.focus(),d.current?.select()},children:(0,i.jsx)(v.A,{size:16})})]}),e.photo&&(0,i.jsx)(F,{className:"settings-account-remove",type:"button",disabled:y,onClick:()=>{I(""),t({photo:""})},children:s("Remove photo")})]})]}),k&&(0,i.jsx)($,{className:"settings-account-error",role:"alert",children:s(k)}),(0,i.jsxs)("section",{className:"settings-section",children:[(0,i.jsxs)("label",{className:"settings-row",children:[(0,i.jsxs)("span",{className:"settings-label",children:[(0,i.jsx)("strong",{children:s("Date of birth")}),(0,i.jsx)("span",{children:s("Used in Life Calendar.")})]}),(0,i.jsx)("input",{...w.input,"aria-label":s("Date of birth")})]}),w.errorId&&(0,i.jsx)("p",{id:w.errorId,role:"alert",children:s("Enter a valid date of birth up to today.")})]}),(0,i.jsx)(A,{username:o?.name,pending:N,result:n}),o&&(0,i.jsx)(C,{owner:o.id,username:o.name,pending:N})]})}var B=a(1207),H=a(3526),G=a(3082),V=a(5407),W=a(6241),q=a(697),J=a(3527);const Q=h.I4.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--control-line);
  border-radius: 8px;
  padding: 2px;
  font-size: 12px;
  font-weight: 550;
  font-variant-numeric: tabular-nums;

  output {
    width: 80px;
    text-align: center;
  }
  button:disabled {
    opacity: 0.35;
  }
  @media (max-width: 590px) {
    justify-content: space-between;
    button {
      width: 44px;
      height: 38px;
    }
  }
`;function X({label:e,value:t=0,onChange:a}){const{t:n}=(0,u.Ym)();return(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsx)("div",{className:"settings-label",children:(0,i.jsx)("strong",{children:e})}),(0,i.jsxs)(Q,{role:"group","aria-label":e,children:[(0,i.jsx)(x.ep,{"aria-label":n("Decrease text size"),disabled:t<=J.lI.minimum,onClick:()=>{a(t-1)},children:(0,i.jsx)(W.A,{size:16})}),(0,i.jsx)("output",{children:0===t?n("Default size"):`${t>0?"+":""}${String(t)} px`}),(0,i.jsx)(x.ep,{"aria-label":n("Increase text size"),disabled:t>=J.lI.maximum,onClick:()=>{a(t+1)},children:(0,i.jsx)(q.A,{size:16})})]})]})}const K=(0,h.I4)(x.no)`
  &.segmented {
    height: 32px;
    flex: none;
    padding: 2px;
    font-size: 13px;
  }

  &.segmented button {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    flex: auto;
  }

  svg {
    width: 15px;
    height: 15px;
  }
  &:lang(ru) {
    max-width: 100%;
  }
  &:lang(ru) button {
    padding-inline: 8px;
  }

  @media (max-width: 590px) {
    &.segmented {
      height: 38px;
    }
  }

  @media (max-width: 420px) {
    &:lang(ru) button {
      padding-inline: 6px;
      gap: 4px;
    }
    &:lang(ru) svg {
      display: none;
    }
  }
`,_=h.I4.section`
  > :not(.settings-row) + .settings-row {
    border-top: 0;
  }

  label,
  input {
    cursor: pointer;
  }
  input[type='checkbox'] {
    flex: none;
    width: 18px;
    height: 18px;
    margin: 0 13px;
    accent-color: var(--accent);
  }

  @media (max-width: 590px) {
    .settings-row:has(input, [role='switch']) {
      flex-wrap: nowrap;
    }
    .settings-row:has([role='group']) {
      flex-direction: column;
      align-items: stretch;
    }
  }
`,Z=h.I4.button`
  width: 44px;
  flex: none;
  padding: 3px;
  background: var(--control-line);
  border-radius: 16px;

  &::after {
    content: '';
    display: block;
    width: 18px;
    height: 18px;
    background: white;
    border-radius: 50%;
    box-shadow: 0 1px 4px #0002;
  }

  &[aria-checked='true'] {
    background: light-dark(#302e2c, var(--accent));
  }
  &[aria-checked='true']::after {
    margin-left: auto;
  }
`;function ee({settings:e,onChange:t}){const{t:a}=(0,u.Ym)();return(0,i.jsxs)(_,{className:"settings-section",children:[(0,i.jsx)(V.aF,{}),(0,i.jsxs)("label",{className:"settings-row",children:[(0,i.jsxs)("span",{className:"settings-label",children:[(0,i.jsx)("strong",{children:a("Fixed day height in year view")}),(0,i.jsx)("span",{children:a("72 px per day. Turn off to fit the year to the window.")})]}),(0,i.jsx)("input",{type:"checkbox","aria-label":a("Fixed day height in year view"),checked:e.fixedYearDayHeight??!0,onChange:e=>{t({fixedYearDayHeight:e.target.checked})}})]}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:a("Show weekdays")}),(0,i.jsx)("span",{children:a("Show Mo, Tu, We… beside each date.")})]}),(0,i.jsx)(Z,{role:"switch","aria-label":a("Show weekdays"),"aria-checked":e.showWeekdays,onClick:()=>{t({showWeekdays:!e.showWeekdays})}})]}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsx)("div",{className:"settings-label",children:(0,i.jsx)("strong",{children:a("Date and weekday alignment")})}),(0,i.jsxs)(K,{role:"group","aria-label":a("Date and weekday alignment"),children:[(0,i.jsxs)("button",{"aria-pressed":"left"===(e.dateAlignment??"left"),onClick:()=>{t({dateAlignment:"left"})},children:[(0,i.jsx)(B.A,{}),a("Left")]}),(0,i.jsxs)("button",{"aria-pressed":"center"===e.dateAlignment,onClick:()=>{t({dateAlignment:"center"})},children:[(0,i.jsx)(H.A,{}),a("Center")]}),(0,i.jsxs)("button",{"aria-pressed":"right"===e.dateAlignment,onClick:()=>{t({dateAlignment:"right"})},children:[(0,i.jsx)(G.A,{}),a("Right")]})]})]}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:a("Collapse extra events")}),(0,i.jsx)("span",{children:a("Keep rows the same height. Expand a month to see all events and long titles.")})]}),(0,i.jsx)(Z,{role:"switch","aria-label":a("Collapse extra events"),"aria-checked":e.collapseEvents??!0,onClick:()=>{t({collapseEvents:!1===e.collapseEvents})}})]}),(0,i.jsx)(X,{label:a("Event text size"),value:e.eventFontOffset,onChange:e=>{t({eventFontOffset:e})}}),(0,i.jsx)(X,{label:a("Date and weekday text size"),value:e.dateFontOffset,onChange:e=>{t({dateFontOffset:e})}})]})}var te=a(4539),ae=a(8676),ne=a(4179),ie=a(724),re=a(737);h.I4.button`
  padding: 7px 3px;
  color: var(--muted);

  &:hover,
  &[aria-expanded='true'] {
    color: var(--accent);
    text-decoration: underline;
  }
`,h.I4.p`
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
  border-radius: 8px;
  padding: 12px;
  background: var(--soft);
`;function se(){const{t:e}=(0,u.Ym)(),[t,a]=(0,r.useState)("");return(0,i.jsxs)("section",{className:"settings-section",children:[(0,i.jsx)("h3",{children:e("About")}),(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:"Dayline"}),(0,i.jsx)("span",{children:e("Your profile and calendars are saved in this browser.")}),(0,i.jsxs)("span",{children:[e("Public holidays")," · ",(0,i.jsx)("a",{href:"https://github.com/commenthol/date-holidays",children:"date-holidays"})," · ",(0,i.jsx)("a",{href:"./date-holidays-license.txt",children:"CC BY-SA 4.0"})]})]})]})}function oe({settings:e,onChange:t,categories:a,categoryId:n,onCategory:s,readOnly:o}){const{t:l,language:d,categoryName:c}=(0,u.Ym)(),p=(0,r.useMemo)(()=>Array.from(new Set([...Intl.supportedValuesOf("timeZone"),"UTC",e.timezone])).sort(),[e.timezone]);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("section",{className:"settings-section",children:[(0,i.jsx)("h3",{children:l("Appearance")}),(0,i.jsxs)("label",{className:"settings-row",children:[(0,i.jsxs)("span",{className:"settings-label",children:[(0,i.jsx)("strong",{children:l("Language")}),(0,i.jsx)("span",{children:l("Interface language")})]}),(0,i.jsxs)("select",{"aria-label":l("Language"),value:d,onChange:e=>{t({language:"ru"===e.target.value?"ru":"en"})},children:[(0,i.jsx)("option",{value:"en",lang:"en",children:"English"}),(0,i.jsx)("option",{value:"ru",lang:"ru",children:"Русский"})]})]}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:l("Theme")}),(0,i.jsx)("span",{children:l("Match your device or choose a theme.")})]}),(0,i.jsxs)(K,{role:"group","aria-label":l("Theme"),children:[(0,i.jsxs)("button",{"aria-pressed":"light"===e.theme,onClick:()=>{t({theme:"light"})},children:[(0,i.jsx)(te.A,{}),l("Light")]}),(0,i.jsxs)("button",{"aria-pressed":"dark"===e.theme,onClick:()=>{t({theme:"dark"})},children:[(0,i.jsx)(ae.A,{}),l("Dark")]}),(0,i.jsxs)("button",{"aria-pressed":"system"===e.theme,onClick:()=>{t({theme:"system"})},children:[(0,i.jsx)(ne.A,{}),l("System")]})]})]})]}),(0,i.jsxs)("section",{className:"settings-section",children:[(0,i.jsx)("h3",{children:l("Calendar")}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:l("Default view")}),(0,i.jsx)("span",{children:l("Open this view on your computer.")})]}),(0,i.jsxs)(K,{role:"group","aria-label":l("Default view"),children:[(0,i.jsxs)("button",{"aria-pressed":"year"===e.defaultView,onClick:()=>{t({defaultView:"year"})},children:[(0,i.jsx)(ie.A,{}),l("Year")]}),(0,i.jsxs)("button",{"aria-pressed":"timeline"===e.defaultView,onClick:()=>{t({defaultView:"timeline"})},children:[(0,i.jsx)(re.A,{}),l("Timeline")]})]})]}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:l("Phone view")}),(0,i.jsx)("span",{children:l("Open this view on your phone.")})]}),(0,i.jsx)(K,{role:"group","aria-label":l("Phone view"),children:["year","month","timeline"].map(a=>(0,i.jsx)("button",{"aria-pressed":e.phoneView===a,onClick:()=>{t({phoneView:a})},children:l(a[0].toUpperCase()+a.slice(1))},a))})]}),!o&&(0,i.jsxs)("label",{className:"settings-row",children:[(0,i.jsxs)("span",{className:"settings-label",children:[(0,i.jsx)("strong",{children:l("Default category")}),(0,i.jsx)("span",{children:l("Preselect a category for new events in this calendar.")})]}),(0,i.jsxs)("select",{"aria-label":l("Default category"),value:n,onChange:e=>{s(e.target.value)},children:[(0,i.jsx)("option",{value:"",children:l("First category")}),a.map(e=>(0,i.jsx)("option",{value:e.id,children:c(e)},e.id))]})]}),(0,i.jsxs)("div",{className:"settings-row",children:[(0,i.jsxs)("div",{className:"settings-label",children:[(0,i.jsx)("strong",{children:l("Week starts on")}),(0,i.jsx)("span",{children:l("First column of the month view.")})]}),(0,i.jsxs)(K,{role:"group","aria-label":l("Week starts on"),children:[(0,i.jsx)("button",{"aria-pressed":1===e.weekStartsOn,onClick:()=>{t({weekStartsOn:1})},children:l("Monday")}),(0,i.jsx)("button",{"aria-pressed":0===e.weekStartsOn,onClick:()=>{t({weekStartsOn:0})},children:l("Sunday")})]})]})]}),(0,i.jsxs)("section",{className:"settings-section",children:[(0,i.jsx)("h3",{children:l("Time & region")}),(0,i.jsxs)("label",{className:"settings-row",children:[(0,i.jsxs)("span",{className:"settings-label",children:[(0,i.jsx)("strong",{children:l("Timezone")}),(0,i.jsx)("span",{children:l("Applies to new timed events. Existing events keep their timezone.")})]}),(0,i.jsx)("select",{"aria-label":l("Timezone"),value:e.timezone,onChange:e=>{t({timezone:e.target.value})},children:p.map(e=>(0,i.jsx)("option",{value:e,children:e.replaceAll("_"," ")},e))})]})]}),(0,i.jsx)(se,{})]})}const le=h.AH`
  .settings-row {
    border-top: 1px solid var(--line);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 13px 0;
  }

  .settings-label {
    display: grid;
    min-width: 0;
    gap: 5px;
  }
  .settings-label strong {
    font-weight: 550;
    font-size: 14px;
  }
  .settings-label span {
    color: var(--muted);
    font-size: 12px;
    line-height: 1.5;
  }

  @media (max-width: 590px) {
    .settings-row {
      gap: 10px;
    }
  }
`,de=(0,h.I4)(x.Rg)`
  backdrop-filter: blur(3px);
  background: #16162046;
`,ce=(0,h.I4)(s.UC)`
  position: fixed;
  z-index: 12;
  inset: 0;
  margin: auto;
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  width: min(960px, calc(100vw - 48px));
  height: min(720px, calc(100dvh - 64px));
  border-radius: 16px;
  overflow: hidden;
  box-shadow:
    0 18px 68px #13122522,
    0 1px 8px #1010210b;
  background: var(--raised);
  outline: none;

  @media (max-width: 840px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }

  @media (max-width: 590px) {
    width: 100%;
    height: 100dvh;
    border-radius: 0;
  }
`,pe=h.I4.nav`
  padding: 30px 9px;
  background: var(--sidebar);
  border-right: 1px solid var(--line);

  h2 {
    color: var(--muted);
    font-size: 12px;
    font-weight: 500;
    margin: 0 8px 11px;
  }
  svg {
    width: 15px;
    height: 15px;
  }

  button {
    display: flex;
    width: 100%;
    align-items: center;
    gap: 9px;
    text-align: left;
    padding: 9px;
    border-radius: 7px;
    color: var(--muted);
  }

  button:hover,
  button[aria-pressed='true'] {
    color: var(--ink);
    background: var(--soft);
  }
  button[aria-pressed='true'] {
    font-weight: 560;
  }

  @media (max-width: 840px) {
    display: flex;
    gap: 4px;
    padding: 9px 54px 9px 12px;
    border: 0;
    border-bottom: 1px solid var(--line);

    h2 {
      position: absolute;
      clip-path: inset(100%);
    }
    button {
      width: auto;
    }
  }

  @media (max-width: 640px) {
    svg {
      display: none;
    }
  }

  @media (max-width: 590px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-inline: 8px 46px;
    gap: 2px;
    button {
      min-height: 38px;
      padding: 6px;
      justify-content: center;
      text-align: center;
    }
  }
`,he=h.I4.section`
  display: flex;
  min-width: 0;
  flex-direction: column;

  > header {
    position: relative;
    border-bottom: 1px solid var(--line);
    padding: 26px 52px 18px 32px;
  }
  header h2 {
    font-size: 18px;
    font-weight: 630;
    letter-spacing: -0.4px;
  }
  header p {
    margin-top: 6px;
    color: var(--muted);
    font-size: 14px;
  }
  header button {
    position: absolute;
    right: 30px;
    top: 26px;
  }

  @media (max-width: 840px) {
    > header {
      position: static;
      padding: 17px 20px;
    }
    header button {
      top: 11px;
      right: 10px;
    }
  }
`,xe=h.I4.div`
  flex: 1;
  padding: 24px 32px 32px;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;

  .settings-section + .settings-section {
    margin-top: 28px;
  }
  .settings-section h3 {
    color: var(--muted);
    font-size: 12px;
    font-weight: 510;
    margin: 0 0 5px;
  }
  ${le}
  .settings-row {
    min-height: 71px;
  }
  .settings-row > .inline {
    flex-wrap: wrap;
  }

  .settings-row :is(select, input[type='date']) {
    border: 1px solid var(--control-line);
    border-radius: 6px;
    background: var(--raised);
    height: 32px;
    min-width: 190px;
    max-width: 224px;
    padding: 0 9px;
  }

  @media (max-width: 840px) {
    padding: 18px 20px;
  }

  @media (max-width: 590px) {
    .settings-row {
      flex-wrap: wrap;
      padding: 15px 0;
    }
    .settings-row :is(select, input[type='date']) {
      width: 100%;
      max-width: none;
      height: 40px;
      font-size: 16px;
    }
  }
`,ue=[{name:"Account",icon:o.A,description:"Your profile and sign-in details"},{name:"Preferences",icon:l.A,description:"Appearance and calendar defaults"},{name:"Calendar display",icon:d.A,description:"Day height, date labels and event text"},{name:"Data",icon:c.A,description:"Import and export your Dayline data"}];function ge({onClose:e,pending:t,importing:a,dataPanel:n,accountUpdate:o,...l}){const{t:d}=(0,u.Ym)(),[c,h]=(0,r.useState)(o?ue[0]:ue[1]);return(0,i.jsx)(s.bL,{open:!0,onOpenChange:t=>{t||a||e()},children:(0,i.jsxs)(s.ZL,{children:[(0,i.jsx)(de,{className:"dialog-overlay settings-overlay"}),(0,i.jsxs)(ce,{className:"settings",onEscapeKeyDown:e=>{e.target instanceof HTMLInputElement&&e.target.hasAttribute("data-editing-name")&&e.preventDefault()},children:[(0,i.jsxs)(pe,{"aria-label":d("Settings sections"),children:[(0,i.jsx)(s.hE,{children:d("Settings")}),ue.map(e=>(0,i.jsxs)("button",{disabled:a,"aria-pressed":c===e,onClick:()=>{h(e)},children:[(0,i.jsx)(e.icon,{}),d(e.name)]},e.name))]}),(0,i.jsxs)(he,{className:"settings-pane","aria-label":d(c.name),children:[(0,i.jsxs)("header",{children:[(0,i.jsx)("h2",{children:d(c.name)}),(0,i.jsx)(s.VY,{children:d(c.description)}),(0,i.jsx)(x.ep,{as:s.bm,disabled:a,"aria-label":d("Close settings"),children:(0,i.jsx)(p.A,{size:17})})]}),(0,i.jsxs)(xe,{className:"settings-scroll",children:["Account"===c.name&&(0,i.jsx)(U,{settings:l.settings,onChange:l.onChange,pending:t,accountUpdate:o}),"Preferences"===c.name&&(0,i.jsx)(oe,{...l}),"Calendar display"===c.name&&(0,i.jsx)(ee,{settings:l.settings,onChange:l.onChange}),"Data"===c.name&&n]},c.name)]})]})]})})}function me(e){(0,r.useLayoutEffect)(()=>{const t=window.matchMedia("(prefers-color-scheme: dark)");function a(){const a="system"===e?t.matches:"dark"===e;document.documentElement.dataset.theme=a?"dark":"light",document.querySelector('meta[name="theme-color"]')?.setAttribute("content",a?"#181920":"#ffffff")}return a(),t.addEventListener("change",a),()=>{t.removeEventListener("change",a)}},[e])}},800(e,t,a){a.d(t,{Tl:()=>L,lG:()=>g,iY:()=>s,ep:()=>r,xW:()=>i,Xi:()=>o,Iz:()=>x,Rg:()=>h,mp:()=>f,Qz:()=>y,tf:()=>b,pm:()=>w,no:()=>j,hp:()=>v,MR:()=>k,iF:()=>C,Ub:()=>E});var n=a(8267);const i=n.I4.button`
  height: 26px;
  padding: 0 2px;
  font-size: 11px;
  font-weight: 580;
  color: var(--accent);
  white-space: nowrap;

  &:disabled {
    visibility: hidden;
  }
`,r=n.I4.button.attrs({className:"icon-btn"})`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  flex-shrink: 0;
  width: 29px;
  height: 29px;
  border-radius: 7px;
  color: var(--muted);

  &:hover {
    background: var(--soft);
    color: var(--ink);
  }
  &.delete {
    margin-right: auto;
  }
  &.delete:hover,
  &[class*='-delete']:hover {
    background: light-dark(#fff1f3, #492637);
    color: var(--danger);
  }
`,s=n.I4.button.attrs({className:"btn"})`
  display: flex;
  align-items: center;
  gap: 7px;
  justify-content: center;
  border: 1px solid var(--control-line);
  background: var(--surface);
  border-radius: 8px;
  font-size: 13px;
  padding: 0 14px;
  min-height: 34px;
  font-weight: 550;
  transition: background 0.14s;
  white-space: nowrap;
  box-shadow: 0 1px 2px #2e2d4210;

  &:hover:not(:disabled) {
    background: light-dark(#f7f7fb, var(--soft));
  }

  &.btn-primary {
    color: var(--on-accent);
    background: var(--accent);
    border-color: light-dark(#594cd0, var(--accent));
    box-shadow:
      inset 0 1px #ffffff24,
      0 2px 3px #3c2aaf1c;

    &:hover:not(:disabled) {
      background: light-dark(#5547ce, #c5baff);
    }
  }

  &.btn-danger {
    color: var(--on-accent);
    background: var(--danger);
    border-color: var(--danger);

    &:hover:not(:disabled) {
      background: light-dark(#ad2c4a, #ffadc0);
    }
  }
`,o=n.I4.i.attrs(({$color:e})=>({style:{backgroundColor:e}}))`
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
`;var l=a(4848),d=a(990),c=a(8697),p=a(9375);const h=(0,n.I4)(d.hJ)`
  position: fixed;
  inset: 0;
  z-index: 10;
  background: light-dark(#1b19394d, #080812a8);
`,x=(0,n.I4)(d.UC)`
  position: fixed;
  z-index: 11;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 16px;
  background: var(--raised);
  width: min(420px, calc(100vw - 28px));
  max-height: calc(100dvh - 32px);
  overflow: auto;
  padding: 22px 24px 24px;
  outline: none;
  box-shadow:
    0 18px 64px #22223f26,
    0 2px 6px #35354718;

  h2 {
    font-weight: 650;
    font-size: 18px;
    letter-spacing: -0.55px;
  }
  p {
    line-height: 1.6;
    overflow-wrap: anywhere;
  }

  @media (max-width: 600px) {
    padding: 18px;
  }
`,u=n.I4.header`
  display: flex;
  align-items: center;
  gap: 7px;
  justify-content: space-between;
  margin: 0 -6px 18px 0;
`;function g({title:e,action:t,className:a,onClose:n,children:i}){const{t:s}=(0,p.B)();return(0,l.jsx)(d.bL,{open:!0,onOpenChange:e=>{e||n()},children:(0,l.jsxs)(d.ZL,{children:[(0,l.jsx)(h,{className:"dialog-overlay"}),(0,l.jsxs)(x,{className:a?`dialog ${a}`:"dialog","aria-describedby":void 0,onOpenAutoFocus:e=>{const t=e.currentTarget.querySelector("[data-focus]");t&&(e.preventDefault(),t.focus())},children:[(0,l.jsxs)(u,{children:[(0,l.jsx)(d.hE,{children:e}),t,(0,l.jsx)(r,{as:d.bm,"aria-label":s("Close"),children:(0,l.jsx)(c.A,{size:19})})]}),i]})]})})}var m=a(846);const f=(0,n.I4)(m.UC)`
  z-index: 9;
  width: 222px;
  border: 1px solid var(--line);
  background: var(--raised);
  padding: 5px;
  border-radius: 10px;
  box-shadow: 0 7px 22px #20203917;
  max-height: var(--radix-dropdown-menu-content-available-height);
  overflow: auto;

  [role='menuitem'] {
    display: flex;
    align-items: center;
    gap: 9px;
    border-radius: 6px;
    padding: 9px 10px;
    outline: 0;
    cursor: pointer;
  }

  [role='menuitem'] svg {
    color: var(--accent);
  }
  [role='menuitem'] span {
    flex: 1;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  [role='separator'] {
    border-top: 1px solid var(--line);
    margin: 5px 0;
  }
  [data-highlighted] {
    background: var(--soft);
  }
`,v=n.I4.form.attrs({className:"form-stack"})`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,b=n.I4.label.attrs({className:"field"})`
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-weight: 530;
  min-width: 0;

  input,
  select,
  textarea {
    width: 100%;
    min-width: 0;
    font-size: 14px;
    font-weight: 420;
    background-color: var(--surface);
    border-radius: 8px;
    border: 1px solid light-dark(#dedee7, var(--control-line));
    min-height: 38px;
    padding: 8px 10px;

    &:focus {
      outline: 3px solid light-dark(#6255d91c, #b3a6ff38);
      border-color: var(--accent);
    }
    &::placeholder {
      color: light-dark(#9b9cad, #a6a7ba);
    }
  }

  textarea {
    resize: vertical;
    line-height: 1.5;
  }
  small {
    color: var(--muted);
    font-weight: 400;
  }

  @media (max-width: 600px) {
    input,
    select,
    textarea {
      font-size: 16px;
    }
    input[type='date'] {
      padding: 6px;
      font-size: 13px;
    }
  }
`,w=n.I4.div.attrs({className:"pair"})`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
`,y=n.I4.div.attrs({className:"form-actions"})`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  justify-content: flex-end;
  padding-top: 4px;
`,j=n.I4.div.attrs({className:"segmented"})`
  display: inline-flex;
  background: var(--soft);
  padding: 3px;
  border-radius: 9px;

  button {
    flex: 1;
    min-width: 60px;
    line-height: 28px;
    padding: 0 10px;
    font-weight: 510;
    color: light-dark(#737488, var(--muted));

    &:hover {
      color: var(--ink);
    }
    &[aria-pressed='true'] {
      background: light-dark(white, #4a4b60);
      color: var(--ink);
      border-radius: 6px;
      box-shadow:
        0 1px 4px #2422391c,
        0 0 0 1px #22224408;
    }
  }
`,k=n.I4.div.attrs({className:"inline"})`
  display: flex;
  align-items: center;
  gap: 7px;
`,C=n.I4.div.attrs({className:"section-heading"})`
  display: flex;
  align-items: center;
  gap: 2px;
  justify-content: space-between;
  margin: 0 -6px 7px 0;

  h2 {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 13px;
    font-weight: 630;
    letter-spacing: -0.15px;
  }

  h2 .inline {
    gap: 4px;
  }
  h2 button:hover {
    color: var(--accent);
  }
  h2 svg {
    color: var(--muted);
  }
  > .inline {
    gap: 0;
  }
  .icon-btn {
    width: 26px;
    height: 26px;
  }
  .icon-btn[aria-expanded='true'] {
    color: var(--accent);
  }
`;var I=a(6540),S=a(961),N=a(5197),z=a(3079),A=a(3286);function E(e){const t=(0,I.useMemo)(()=>window.matchMedia(e),[e]),a=(0,I.useCallback)(e=>(t.addEventListener("change",e),()=>{t.removeEventListener("change",e)}),[t]);return(0,I.useSyncExternalStore)(a,()=>t.matches)}const D=(0,n.I4)(r)`
  &[aria-expanded='true'] {
    background: light-dark(#efedff, #34304e);
  }
`,Y=n.I4.div.attrs(({$width:e})=>({style:{"--panel-width":`${String(e)}px`}}))`
  display: flex;
  flex-direction: column;
  position: fixed;
  inset: 0 0 0 auto;
  max-width: 100vw;
  z-index: 8;
  background: var(--raised);
  border-left: 1px solid var(--line);
  box-shadow: -14px 0 36px #18173012;
  width: var(--panel-width);

  &[data-side='left'] {
    inset: 0 auto 0 var(--sidebar-width);
    max-width: calc(100vw - var(--sidebar-width));
    border-left: 0;
    border-right: 1px solid var(--line);
    box-shadow: 14px 0 36px #18173012;
  }

  @media (max-width: 600px) {
    width: 100vw;
  }
`,O=n.I4.div`
  position: absolute;
  inset: 0 auto 0 -5px;
  width: 10px;
  cursor: ew-resize;
  touch-action: none;

  [data-side='left'] > & {
    inset: 0 -5px 0 auto;
  }

  &:is(:hover, :focus-visible) {
    background: color-mix(in srgb, var(--accent) 20%, transparent);
  }
  @media (max-width: 600px) {
    display: none;
  }
`,M=n.I4.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 68px;
  padding: 0 18px 0 22px;
  border-bottom: 1px solid var(--line);

  h2 {
    font-size: 18px;
    letter-spacing: -0.5px;
  }
`,T=n.I4.div`
  flex: 1;
  min-height: 0;
  padding: 20px;
  overflow: auto;
  overscroll-behavior: contain;
`;function L({title:e,triggerLabel:t,children:a}){const{t:n}=(0,p.B)(),i=(0,I.useId)(),s=(0,I.useRef)(null),o=(0,I.useRef)(null),[d,h]=(0,I.useState)(!1),x=d?z.A:A.A,u=n("Close {{title}}",{title:e}),[g,m]=(0,I.useState)(370),f=E("(max-width: 900px)"),v=(0,N.i3)(({offset:[e]})=>{m(Math.abs(e))},{from:()=>[f?-g:g,0],axis:"x",bounds:f?{left:-620,right:-290}:{left:290,right:620}});return(0,I.useEffect)(()=>{if(d)return document.addEventListener("pointerdown",e),document.addEventListener("click",e,!0),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("click",e,!0),document.removeEventListener("keydown",e)};function e(e){if(!document.querySelector("[role=dialog],[role=menu]")){if(e instanceof KeyboardEvent){if("Escape"!==e.key||e.defaultPrevented||e.isComposing)return;e.preventDefault()}else if(e.target instanceof Node&&(s.current?.contains(e.target)||o.current?.contains(e.target)))return;h(!1)}}},[d]),(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(D,{ref:s,className:"companion-panel-trigger","aria-label":t,title:d?u:t,"aria-expanded":d,"aria-controls":d?i:void 0,onClick:()=>{h(e=>!e)},children:(0,l.jsx)(x,{size:15})}),d&&(0,S.createPortal)((0,l.jsxs)(Y,{id:i,className:"companion-panel","data-side":f?"right":"left",role:"complementary","aria-label":e,$width:g,ref:o,children:[(0,l.jsx)(O,{...v(),role:"separator",tabIndex:0,"aria-label":n("Resize {{title}}",{title:e}),"aria-orientation":"vertical","aria-valuemin":290,"aria-valuemax":620,"aria-valuenow":g}),(0,l.jsxs)(M,{children:[(0,l.jsx)("h2",{children:e}),(0,l.jsx)(r,{"aria-label":u,onClick:()=>{h(!1)},children:(0,l.jsx)(c.A,{size:18})})]}),(0,l.jsx)(T,{className:"companion-content",children:a})]}),document.body)]})}}}]);