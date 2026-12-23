"use strict";(Array.isArray(self.webpackChunkdayline)?self.webpackChunkdayline:self.webpackChunkdayline=[]).push([[818],{3527(e,t,n){n.d(t,{hL:()=>m,W7:()=>g,c4:()=>l,jM:()=>k,cb:()=>v,uW:()=>d,UD:()=>u,_x:()=>c,EN:()=>h,AW:()=>p,Cw:()=>C,ik:()=>_,lI:()=>z,P$:()=>L,YD:()=>B});const a=[["holidays","holiday"],["transferredHolidays","transferred"],["shortDays","short"],["workingWeekends","working"]];function r(e){const t=new Date(e).getUTCDay();return 6===t?"Рабочая суббота":0===t?"Рабочее воскресенье":"Рабочий день"}function i(e,t){const n=Reflect.get(e,t);if(!Array.isArray(n)||n.length>366||"holidays"===t&&!n.length)throw new Error("Invalid calendar group");return n}function o(e,t){const{date:n,label:a}=function(e,t){const n="object"==typeof e&&null!==e?e:{},a="working"===t&&"string"==typeof e?e:Reflect.get(n,"date");if("string"!=typeof a||!/^\d{4}-\d\d-\d\d(?:T00:00:00(?:\.0+)?Z)?$/.test(a))throw new Error("Invalid calendar date");const r=Reflect.get(n,"name");return{date:a.slice(0,10),label:r}}(e,t);if("working"===t&&null==a)return{date:n,name:r(n),kind:t};if("string"!=typeof a||!a.trim())throw new Error("Invalid calendar label");return{date:n,name:a.trim(),kind:t}}function s(e,t){return e?"short"===e.kind&&"working"===t.kind?{...e,name:r(t.date)+" · "+e.name}:e.name===t.name?e:{...e,name:e.name+" · "+t.name}:t}function l(e,t){if(!t||"object"!=typeof t||!("year"in t)||t.year!==Number(e))throw new Error("Invalid calendar year");const n=new Map;for(const[e,r]of a)for(const a of i(t,e)){const e=o(a,r);n.set(e.date,s(n.get(e.date),e))}return[...n.values()].sort((e,t)=>e.date.localeCompare(t.date))}async function d(){return(await Promise.all([n.e(764),n.e(352),n.e(4),n.e(67),n.e(85),n.e(879),n.e(788),n.e(681),n.e(12),n.e(797),n.e(720),n.e(524),n.e(233),n.e(93),n.e(697)]).then(()=>n(9596))).holidaysData}const c=new Map([["jpg","image/jpeg"],["jpeg","image/jpeg"],["png","image/png"],["webp","image/webp"],["gif","image/gif"],["pdf","application/pdf"],["txt","text/plain"],["doc","application/msword"],["docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document"]]);function p(e){if(e.includes(".")&&!/[\\/\u0000-\u001F]/.test(e))return c.get(e.slice(e.lastIndexOf(".")+1).toLowerCase())}async function u(e,t){const{fileTypeFromBuffer:a}=await n.e(149).then(()=>n(9149)),r=await a(e).catch(()=>{});return r?.mime===t||"application/msword"===t&&"cfb"===r?.ext}function h(e,t){const n=new Map;for(const a of e.calendars)for(const e of[...a.events,...a.ideas]){let a=0;for(const r of e.attachments??[]){const e=n.get(r.id);t&&(a+=r.size,(a>20971520||p(r.name)!==r.type)&&t(),!e||r.type===e[0].type&&r.size===e[0].size||t()),e?e.push(r):n.set(r.id,[r])}}return n}function m({start:e,end:t,time:n}){return!!n&&e===t&&n.start>=n.end}function g({start:e,end:t,repeat:n}){return e<=t&&(!n?.until||e<=n.until)}function x(e){return new Set(e.map(e=>e.id)).size===e.length}const f=new Set(["UTC",...Intl.supportedValuesOf("timeZone")]);function y(e){if(f.has(e))return!0;try{return new Intl.DateTimeFormat("en",{timeZone:e}),!0}catch{return!1}}function v(e,t){return t.every(t=>t.date.startsWith(e+"-"))&&new Set(t.map(e=>e.date)).size===t.length}function b(e){if(!e)return!0;const{timezone:t,birthDate:n,photo:a}=e;return!!y(t)&&(!(n&&n>new Date(Date.now()+504e5).toISOString().slice(0,10))&&(!a||function(e){const t=e.slice(23);try{const e=atob(t);return e.startsWith("ÿØÿ")&&e.endsWith("ÿÙ")&&btoa(e)===t}catch{return!1}}(a)))}function w(e,t){const{categoryId:n,categoryIds:a,attachments:r}=e;return!(void 0!==n&&!t(n))&&(!(a&&(a[0]!==n||!a.every(t)))&&(!r||x(r)))}function j({categories:e,defaultCategoryId:t,events:n,ideas:a,goals:r,holidayYears:i={}}){if(![e,n,a,r].every(x))return!1;const o=new Set(e.map(e=>e.id)),s=e=>o.has(e);if(void 0!==t&&!s(t))return!1;const l=new Set(r.map(e=>e.id));return Object.entries(i).every(([e,{days:t}])=>v(e,t))&&a.every(e=>w(e,s))&&n.every(e=>void 0!==e.categoryId&&w(e,s)&&function(e,t){const{includedGoalIds:n=[],excludedGoalIds:a=[],time:r}=e;return!n.some(e=>!t.has(e)||a.includes(e))&&!a.some(e=>!t.has(e))&&!(r&&!y(r.timezone))&&g(e)&&!m(e)}(e,l))&&r.every(e=>function({categoryIds:e,period:t,start:n,end:a},r){return!!e.every(r)&&("custom"!==t?void 0===n&&void 0===a:void 0!==n&&void 0!==a&&n<=a)}(e,s))}function k({calendars:e,activeId:t,settings:n}){return x(e)&&e.some(e=>e.id===t)&&b(n)&&e.every(j)}const C=134217728,z={type:"integer",minimum:-1,maximum:5};function I(e,t=[]){return{type:"object",required:Object.keys(e).filter(e=>!t.includes(e)),additionalProperties:!1,properties:e}}const M={type:"string",pattern:"\\S"},N={type:"string",format:"date",pattern:"^(?!0000)"},S={type:"integer",minimum:1,maximum:Number.MAX_SAFE_INTEGER},$={type:"string",pattern:"^(?:[01][0-9]|2[0-3]):[0-5][0-9]$"},A={type:"string",pattern:"^[A-Za-z][A-Za-z0-9_+./-]*$"},D=I({language:{enum:["en","ru"]},theme:{enum:["light","dark","system"]},showWeekdays:{type:"boolean"},dateAlignment:{enum:["left","center","right"]},fixedYearDayHeight:{type:"boolean"},collapseEvents:{type:"boolean"},eventFontOffset:z,dateFontOffset:z,defaultView:{enum:["year","timeline"]},phoneView:{enum:["year","month","timeline"]},weekStartsOn:{enum:[0,1]},timezone:A,displayName:{type:"string",maxLength:64},birthDate:N,photo:{type:"string",maxLength:65536,pattern:"^(?:data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2})?$"}},["language","birthDate","dateAlignment","fixedYearDayHeight","collapseEvents","eventFontOffset","dateFontOffset"]),E=I({id:M,name:M,color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"}}),Y={type:"array",items:M,uniqueItems:!0},O=I({id:{type:"string",format:"uuid"},name:{type:"string",minLength:1,maxLength:255},type:M,size:{type:"integer",minimum:1,maximum:10485760}}),T={id:M,title:M,notes:{type:"string"},categoryId:M,categoryIds:{...Y,minItems:1},attachments:{type:"array",items:O,maxItems:8}},H=I(T,["categoryId","categoryIds","attachments"]),R=I({frequency:{enum:["daily","weekly","monthly","yearly"]},interval:S,until:N,exceptions:{type:"array",items:N}},["until","exceptions"]),F=I({provider:{const:"google-calendar"},calendarId:M,eventId:M,etag:{type:"string"}}),q=I({...T,includedGoalIds:Y,excludedGoalIds:Y,hidden:{type:"boolean"},start:N,end:N,time:I({start:$,end:$,timezone:A}),repeat:R,external:F},["time","repeat","external","categoryIds","includedGoalIds","excludedGoalIds","hidden","attachments"]),G=I({id:M,title:M,notes:{type:"string"},color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"},target:S,categoryIds:{type:"array",items:M,uniqueItems:!0},keywords:{type:"array",items:M},unit:{enum:["events","days"]},period:{enum:["day","week","month","quarter","year","custom"]},start:N,end:N,status:{enum:["active","paused","archived"]}},["start","end","notes","color"]),L={type:"array",items:I({date:N,name:{...M,maxLength:160,not:{pattern:"[\\u0000\\ud800-\\udfff]"}},kind:{enum:["holiday","transferred","short","working"]}},["kind"]),minItems:1,maxItems:366},W=I({source:{enum:["kuzyak","consultant","manual"]},days:L}),U=I({id:M,name:M,country:{type:"string",pattern:"^(?:[a-zA-Z]{2})?$"},holidayYears:{type:"object",propertyNames:{pattern:"^[1-9][0-9]{3}$"},additionalProperties:W},defaultCategoryId:M,events:{type:"array",items:q},categories:{type:"array",items:E,minItems:1},ideas:{type:"array",items:H},goals:{type:"array",items:G}},["defaultCategoryId","holidayYears"]),_=I({activeId:M,calendars:{type:"array",items:U,minItems:1},settings:D},["settings"]),B={type:"object",propertyNames:{format:"uuid"},additionalProperties:{type:"string",minLength:4,maxLength:13981016}}},5407(e,t,n){n.d(t,{Vv:()=>se,tL:()=>Ie,H0:()=>Je,fL:()=>Ye,XU:()=>ye,dy:()=>nt,Cw:()=>bt,aF:()=>It,oL:()=>Ot,A4:()=>r,dt:()=>o,P6:()=>s,bO:()=>d,pb:()=>f,it:()=>y,ek:()=>v,__:()=>i,bj:()=>Ft});const a=new WeakMap;function r(e){return a.get(e)}function i(e,t){t?a.set(e,t):a.delete(e)}function o({categoryId:e,categoryIds:t}){return t??(e?[e]:[])}function s(e){return{categoryId:e[0],categoryIds:e.length>1?e:void 0}}var l=n(4293);function d(e){return(0,l.GP)(e,"yyyy-MM-dd")}var c=n(4405),p=n(1394),u=n(6172);function h(e,t){return e.start.localeCompare(t.start)||(e.time?.start??"").localeCompare(t.time?.start??"")||e.title.localeCompare(t.title)}var m=n(1211),g=n(3527);const x={daily:m.p3.DAILY,weekly:m.p3.WEEKLY,monthly:m.p3.MONTHLY,yearly:m.p3.YEARLY};function f(e,t,n,a=!1){return e.flatMap(e=>{if(e.start>n)return[];const r=e.repeat;if(!r)return e.end<t?[]:[e];const i=Date.parse(e.end)-Date.parse(e.start),o=new Date(Date.parse(t)-i),s=new m.p3({freq:x[r.frequency],interval:r.interval,dtstart:new Date(e.start),until:r.until?new Date(r.until):null}),l=new Set(r.exceptions),d=[];return s.between(o,new Date(n),!0,t=>{const n=function(e){return e.toISOString().slice(0,10)}(t);return!!l.has(n)||(d.push({...e,id:e.id+"@"+n,repeat:void 0,external:void 0,start:n,end:new Date(t.getTime()+i).toISOString().slice(0,10),occurrence:{seriesId:e.id,date:n}}),!a)}),d})}function y(e,t){const n=`${String(Math.max(1e3,t-1))}-01-01`,a=`${String(Math.min(9999,t+1))}-12-31`,r=f(e,n,a),i=r.filter(e=>!e.hidden),o=[...i].sort((e,t)=>e.start.localeCompare(t.start)),s=new Set;let l="";return o.forEach((t,r)=>{const i=o.at(r+1);if(t.start>l&&(!i||t.end<i.start)){!(t.start>=n&&t.end<=a)&&function(e,t){return t.some(t=>{if(t.hidden||t.id===e.id)return!1;const n=t.id===e.occurrence?.seriesId;return f([t],e.start,e.end,!n).some(t=>t.id!==e.id)})}(t,e)||s.add(t.id)}t.end>l&&(l=t.end)}),{occurrences:r,visible:i,isolated:s}}function v(e,t,n=!1){if(!n&&(0,g.hL)(t))return e;const{occurrence:a,...r}=t;if(!a)return function(e,t,n){return n?e.filter(e=>e.id!==t.id):e.some(e=>e.id===t.id)?e.map(e=>e.id===t.id?t:e):[...e,t]}(e,r,n);const i=e.map(e=>{if(e.id!==a.seriesId||!e.repeat)return e;const t=[...e.repeat.exceptions??[],a.date];return{...e,repeat:{...e.repeat,exceptions:t}}});return n||i.push({...r,id:crypto.randomUUID()}),i}var b=n(4769),w=n(7685),j=n(1580),k=n(2718),C=n(7763),z=n(4352),I=n(9175),M=n(9114),N=n(1501);var S=n(6540),$=n(4848),A=n(8267),D=n(800),E=n(1879),Y=n(1925),O=n(1868),T=n(6155);const H=A.AH`
  background: repeating-linear-gradient(
    -45deg,
    light-dark(#f5f5f9, #292a36) 0 1px,
    light-dark(#fafafc, #1c1d26) 1px 5px
  );
`,R=A.AH`
  ${T.Tn}
  background: var(--surface);
  color: light-dark(#656679, #d2d2e1);

  &.weekend {
    background: light-dark(#f6f6fa, #242531);
  }
  &.outside {
    color: light-dark(#b2b2bf, #9192a6);
    background: light-dark(#fafafd, #14151c);
  }
  &.today {
    background: light-dark(#f1efff, #342e54);
  }
  &.holiday {
    color: var(--holiday-ink);
    background: var(--holiday-bg);
  }
  &.selected {
    background: light-dark(#dedaff, #4d437c);
    box-shadow: inset 0 -2px var(--accent);
  }

  &.today .day-number {
    background: var(--accent);
    color: var(--on-accent);
    border-radius: 50%;
    width: 18px;
    line-height: 18px;
    font-weight: 650;
  }
  &.anchor:not(.today) .day-number {
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`,F=A.I4.button.attrs(({$color:e,$slot:t,$span:n,$lane:a})=>({style:{"--color":e,"--slot":t,"--span":n,"--lane":a}}))`
  grid-column: var(--slot) / span var(--span);
  grid-row: 2;
  align-self: start;
  inset-inline: 0;
  top: calc(var(--lane) * var(--bar));
  z-index: 1;
  background: color-mix(in srgb, var(--color) 23%, var(--surface));
  color: light-dark(color-mix(in srgb, var(--color) 65%, #111125), color-mix(in srgb, var(--color) 26%, white));
  border-radius: 4px;
  box-shadow: inset 3px 0 0 var(--color);
  text-align: left;
  position: absolute;
  min-width: 0;
  min-height: calc(var(--bar) - 2px);
  margin: 1px 2px;
  font-size: calc(8px + var(--event-font-offset));
  font-weight: 500;
  line-height: 1.1;
  cursor: pointer;
  touch-action: none;

  &:hover {
    background: light-dark(
      color-mix(in srgb, var(--color) 36%, white),
      color-mix(in srgb, var(--color) 30%, var(--surface))
    );
  }
  &.open-start {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
    box-shadow: none;
    margin-inline-start: 0;
  }
  &.open-end {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
    margin-inline-end: 0;
  }
  .bar-label {
    display: block;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    padding: 0 6px 0 8px;
  }
  &.isolated {
    position: relative;
  }
  &.isolated .bar-label {
    white-space: normal;
    overflow-wrap: anywhere;
    text-overflow: clip;
  }
  [data-limited] &.isolated {
    position: absolute;
  }
  [data-limited] &.isolated .bar-label {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: var(--event-lines);
  }
  .edge {
    position: absolute;
    width: 6px;
    inset: 0 auto 0 0;
    cursor: ew-resize;
  }
  .edge[data-edge='end'] {
    right: 0;
    left: auto;
  }
  .edge:hover {
    background: var(--color);
    border-radius: 4px;
  }

  .year &[data-width='1'] .bar-label {
    padding-inline: 5px 2px;
    text-overflow: clip;
  }
  .month & {
    margin: 1px 4px;
    font-size: calc(11px + var(--event-font-offset));
    font-weight: 600;
    line-height: calc(14px + var(--event-font-offset));
  }

  @media (min-height: 1006px) {
    .year & {
      font-size: calc(9px + var(--event-font-offset));
    }
  }
  @media (max-width: 767px) {
    .year & {
      font-size: calc(10px + var(--event-font-offset));
    }
    .month & {
      font-size: calc(9px + var(--event-font-offset));
      line-height: calc(12px + var(--event-font-offset));
    }
  }
  @media (max-width: 760px) {
    .month & {
      margin: 1px;
    }
  }
  @media (hover: hover) and (min-width: 761px) {
    .calendar:not(.selecting) &:is(:hover, :focus-visible) {
      z-index: 4;
    }
    .calendar:not(.selecting) &:is(:hover, :focus-visible) .bar-hint {
      display: block;
    }
  }
`,q=A.I4.span`
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0;
  display: none;
  padding: 9px 12px;
  width: max-content;
  max-width: min(230px, 45vw);
  border-radius: 8px;
  box-shadow: 0 3px 10px #20203425;
  color: #e4e3f1;
  font-size: 11px;
  line-height: 1.5;
  pointer-events: none;
  background: var(--hint);

  &.align-end {
    right: 0;
    left: auto;
  }
  &.below {
    bottom: auto;
    top: calc(100% + 6px);
  }
  strong {
    display: block;
    color: #fff;
    font-size: 13px;
    font-weight: 570;
    overflow-wrap: anywhere;
  }
`;function G({segment:e,color:t,isolated:n,alignEnd:a,below:r,readOnly:i,onEdit:o}){const{formatDate:s,language:l}=(0,E.Ym)(),{event:d,start:c,end:u,lane:h,hasStart:m,hasEnd:g}=e;function x(e){return"ru"===l?s((0,p.H)(e),"MMM d, yyyy"):e}const f=d.start===d.end?x(d.start):x(d.start)+" – "+x(d.end),y=d.time&&`${d.time.start}–${d.time.end} ${d.time.timezone}`,v=[d.title,f,y,d.notes].filter(Boolean).join(" · ");return(0,$.jsxs)(F,{className:`calendar-bar${n?" isolated":""}${m?"":" open-start"}${g?"":" open-end"}`,"data-event-id":d.id,"data-width":u-c+1,"aria-label":d.title,$color:t,$slot:c+1,$span:u-c+1,$lane:h,onClick:()=>{o(d)},"aria-description":v,children:[!i&&m&&(0,$.jsx)("span",{className:"edge","data-edge":"start"}),(0,$.jsxs)("span",{className:"bar-label",children:[d.time&&m&&`${d.time.start} · `,d.title]}),(0,$.jsxs)(q,{"aria-hidden":"true",className:`bar-hint${a?" align-end":""}${r?" below":""}`,children:[(0,$.jsx)("strong",{children:d.title}),f,y&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("br",{}),y.replaceAll("_"," ")]})]}),!i&&g&&(0,$.jsx)("span",{className:"edge","data-edge":"end"})]})}var L=n(5107);const W=A.I4.button`
  display: grid;
  place-items: center;
  width: 26px;
  height: 24px;
  border-radius: 6px;
  background: var(--soft);
  color: var(--muted);
  touch-action: manipulation;

  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
  &:is(:hover, :focus-visible),
  &[aria-expanded='true'] {
    color: var(--accent);
  }

  @media (hover: hover) and (pointer: fine) and (not (any-pointer: coarse)) {
    .calendar.month:not(:hover) &:not(:focus-visible) {
      opacity: 0;
      pointer-events: none;
    }
  }
`;function U({month:e,expanded:t,onToggle:n}){const{t:a,formatDate:r}=(0,E.Ym)(),i=a(t?"Collapse events for {{month}}":"Expand events for {{month}}",{month:r(e,"MMMM yyyy")});return(0,$.jsx)(W,{className:"month-toggle","aria-label":i,title:i,"aria-expanded":t,onClick:n,children:(0,$.jsx)(L.A,{size:16,"aria-hidden":!0})})}const _=A.I4.div`
  position: sticky;
  left: 0;
  z-index: 2;
  flex: 0 0 var(--month-width);
  min-width: 0;
  display: grid;
  grid-template: 100% / 100%;
  container-type: size;

  .month-name {
    grid-area: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: var(--surface);
    border-right: 1px solid var(--line);
    color: light-dark(#37352f, #dddcda);
    font-size: 12px;
    line-height: 16px;
    font-weight: 600;
    letter-spacing: -0.096px;
  }
  .month-name:hover {
    background: var(--soft);
    color: var(--accent);
  }
  .month-toggle {
    grid-area: 1 / 1;
    align-self: end;
    justify-self: center;
    position: sticky;
    bottom: 1px;
  }
  @media (min-width: 768px) {
    .month-toggle {
      height: clamp(16px, 50cqh - 18px, 24px);
    }
    .month-toggle[aria-expanded='false'] {
      position: relative;
    }
    .month-name {
      padding-bottom: clamp(0px, 68px - 100cqh, 16px);
    }
    .month-name:has(.full-year) {
      padding-bottom: clamp(0px, 60px - 100cqh, 6px);
    }
    @container (height < 60px) {
      .month-name {
        font-size: 10px;
      }
      .month-name:has(.full-year) {
        font-size: 9px;
      }
      .month-name .full-year {
        top: 0;
        font-size: 8px;
        line-height: 10px;
      }
    }
  }
  span {
    transform: rotate(-90deg);
  }
  .full-year {
    position: absolute;
    top: 2px;
    font-size: 9px;
    line-height: 12px;
    color: light-dark(#787673, #9b9a97);
  }
  .short-year {
    display: none;
  }

  @media (max-width: 767px) {
    display: flex;
    align-items: flex-end;
    .month-name {
      flex: none;
      position: relative;
      left: 4px;
      bottom: 4px;
      width: max-content;
      height: auto;
      padding: 1px 4px;
      gap: 2px;
      border: 0;
      border-radius: 4px;
      background: color-mix(in srgb, var(--surface) 85%, transparent);
      box-shadow: 0 1px 2px #0000000d;
      color: light-dark(#787673, #9b9a97);
      font-size: 9px;
      line-height: 1.5;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .month-toggle {
      flex: none;
      height: 24px;
      width: 30px;
      bottom: 0;
      margin-left: 8px;
    }
    span {
      transform: none;
    }
    .full-year {
      display: none;
    }
    .short-year {
      display: inline;
      font-size: inherit;
      font-weight: 400;
      opacity: 0.7;
    }
  }
`;function B({month:e,expanded:t,onOpen:n,onToggle:a}){const{formatDate:r}=(0,E.Ym)();return(0,$.jsxs)(_,{children:[(0,$.jsxs)("button",{className:"month-name",onClick:()=>{n(e)},"aria-label":r(e,"MMMM yyyy"),children:[0===e.getMonth()&&(0,$.jsx)("small",{className:"full-year",children:e.getFullYear()}),(0,$.jsx)("span",{children:r(e,"MMM")}),(0,$.jsxs)("small",{className:"short-year",children:["’",r(e,"yy")]})]}),a&&(0,$.jsx)(U,{month:e,expanded:t,onToggle:a})]})}const P=A.I4.div.attrs(({$lanes:e})=>({style:{"--lanes":e||1}}))`
  display: flex;
  --row-footer: 2px;
  flex: none;
  min-height: max(var(--row-height), calc(var(--heading) + var(--lanes) * var(--bar) + var(--row-footer) + 2px));

  .month &:not(:last-child) {
    border-bottom: 1px solid var(--line);
  }
  .year & {
    min-width: calc(var(--month-width) + 31 * (30px + 3.2 * max(0px, var(--date-font-offset))));
  }

  @media (max-width: 767px) {
    .year & {
      min-width: calc(31 * max(44px, 30px + 4 * var(--date-font-offset)));
      --row-footer: 24px;
    }
  }
`,V=A.I4.div.attrs(({$lines:e})=>({style:{"--event-lines":e}}))`
  flex: 1;
  min-width: 0;
  ${H}
  display: grid;
  grid-template-columns: repeat(var(--slots), minmax(0, 1fr));
  grid-template-rows: var(--heading) auto var(--row-footer);
  position: relative;

  &[data-month] {
    border-bottom: 1px solid var(--line);
  }
  &[data-month='12'] {
    border-bottom-color: var(--year-divider);
  }
  &[data-month='1'] {
    border-top: 1px solid var(--year-divider);
  }
`,X=A.I4.button.attrs(({$slot:e})=>({style:{"--slot":e}}))`
  position: relative;
  grid-column: var(--slot);
  grid-row: 1 / -1;
  ${R}
  display: flex;
  justify-content: var(--date-align);
  border-left: 1px solid var(--line);
  cursor: crosshair;
  min-width: 0;
  touch-action: pan-x pan-y pinch-zoom;

  .year[data-fixed-height] & {
    margin-bottom: -1px;
    border-bottom: inherit;
  }
  .year[data-fixed-height] [data-month='1'] & {
    margin-top: -1px;
    border-top: inherit;
  }
  .month &:first-child {
    border-left: 0;
  }
  &:hover:not(.holiday, .selected) {
    background: light-dark(#efedfe, #393356);
  }
  &.holiday:hover {
    background-color: color-mix(in srgb, var(--holiday-ink) 8%, var(--holiday-bg));
  }
  &[aria-haspopup] {
    cursor: pointer;
  }

  .day-heading {
    display: flex;
    align-items: center;
    padding-inline: 3px;
    max-width: 100%;
    gap: 2px;
    font-size: calc(10px + var(--date-font-offset));
    height: var(--heading);
    font-weight: 600;
    letter-spacing: -0.25px;
  }
  .day-heading small {
    color: light-dark(#9b9baa, #a8a8be);
    font-weight: 500;
    font-size: calc(9px + var(--date-font-offset));
  }
  &.weekend .day-heading small {
    color: light-dark(#88859d, #bbbad5);
  }

  .year &.today .day-number {
    width: calc(17px + var(--date-font-offset));
    line-height: calc(17px + var(--date-font-offset));
  }
  .year &.today .day-heading {
    padding-inline: 1px;
  }
  .month & .day-heading {
    font-size: calc(14px + var(--date-font-offset));
    padding-inline: min(8px, 8%);
  }
  .month & .day-heading .month-label {
    font-size: 11px;
    color: var(--ink);
    font-weight: 600;
  }
  .month &.today .day-heading > span:first-child {
    width: 26px;
    line-height: 26px;
  }
  .month &.holiday .day-heading {
    max-width: 100%;
    padding: 0 5px;
    gap: 5px;
  }
  .month &.holiday .day-heading > span:first-child {
    flex-shrink: 0;
  }
  .year & .holiday-name {
    display: none;
  }
  .month & .holiday-name {
    width: auto;
    background: none;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    color: var(--holiday-ink);
    font-size: 10px;
  }

  @media (max-width: 767px) {
    .year & .day-heading,
    .year & .day-heading small,
    .month & .day-heading {
      font-size: calc(11px + var(--date-font-offset));
    }
  }
  @media (max-width: 760px) {
    .month & .day-heading .month-label {
      font-size: 9px;
    }
    .month &.holiday .month-label {
      display: none;
    }
  }
`,Q=A.I4.button.attrs(({$slot:e,$lane:t})=>({style:{"--slot":e,"--lane":t}}))`
  grid-row: 2;
  grid-column: var(--slot) / span 1;
  position: absolute;
  inset-inline: 1px;
  top: calc(var(--lane) * var(--bar) + 1px);
  height: calc(var(--bar) - 2px);
  z-index: 1;
  max-width: 90px;
  container-type: inline-size;
  overflow: hidden;
  margin: auto;
  border-radius: 5px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 11%, var(--surface));
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  &:hover,
  &:focus-visible {
    color: var(--on-accent);
    background: var(--accent);
  }

  span {
    display: block;
    font-size: min(11px, 25cqi);
    letter-spacing: -0.035em;
  }
  span.double {
    font-size: min(11px, 22cqi);
  }
  span.compact {
    display: none;
  }
  @container (width < 33px) {
    span.double {
      display: none;
    }
    span.double + span.compact {
      display: block;
      font-size: 9px;
    }
  }
  @container (width < 50px) {
    span.large {
      display: none;
    }
    span.large + span.compact {
      display: block;
      font-size: 9px;
    }
  }
`,Z=(0,S.memo)(function({days:e,rowDate:t,current:n,visible:a,year:r,showWeekdays:i,anchor:o,today:s,holidays:l,categories:c,events:u,selection:h,readOnly:m,onOpenMonth:g,onOpenDay:x,onOpenTimeline:f,onCreate:y,onEdit:v,isolated:b,collapseEvents:w=!0,expanded:j,onToggleMonth:k}){const{t:C,formatDate:z}=(0,E.Ym)(),I=(0,S.useMemo)(()=>e.map(d),[e]),M=(0,S.useMemo)(()=>function(e,t){const n=e[0],a=e[e.length-1],r=Date.parse(n),i=e=>(Date.parse(e)-r)/N.w4,o=[],s=new Set;return{segments:t.filter(e=>e.start<=a&&e.end>=n).sort((e,t)=>e.start.localeCompare(t.start)||t.end.localeCompare(e.end)).flatMap(e=>{const t=e.start<n?0:i(e.start),r=i(e.end>a?a:e.end);for(let e=t;e<=r;e++)s.add(e);if(e.hidden)return[];let l=o.findIndex(e=>e<t);return l<0&&(l=o.length),o[l]=r,[{event:e,start:t,end:r,lane:l,hasStart:e.start>=n,hasEnd:e.end<=a}]}),column:i,count:o.length,occupied:s}}(I,u),[I,u]),{column:A,count:D,occupied:T}=M,H=w&&!j,{track:R,capacity:F,lines:q,clipped:L}=function(e,t){const n=(0,S.useRef)(null),[a,r]=(0,S.useState)({capacity:1,lines:1,clipped:!1});return(0,S.useLayoutEffect)(()=>{const a=n.current;if(!a||!t||!e.count)return;const i=Array.from(a.querySelectorAll(".isolated .bar-label")),o=()=>{const e=getComputedStyle(a),t=parseFloat(e.gridTemplateRows.split(" ")[1]),n=parseFloat(e.getPropertyValue("--bar"));if(!(n>0&&t>=0))return;const o=Math.max(1,Math.floor(t/n)),s=i.length?parseFloat(getComputedStyle(i[0]).lineHeight):n,l=Math.max(1,Math.floor((t-2)/s)),d=i.some(e=>e.scrollHeight>Math.round(l*s));r(e=>e.capacity===o&&e.lines===l&&e.clipped===d?e:{capacity:o,lines:l,clipped:d})};o();const s=new ResizeObserver(o);s.observe(a);for(const e of i)s.observe(e);return()=>{s.disconnect()}},[t,e]),{track:n,capacity:t?a.capacity:1/0,lines:a.lines,clipped:t&&a.clipped}}(M,a&&H),{segments:W,more:U}=(0,S.useMemo)(()=>function(e,t){const n=new Map;if(e.count<=t)return{segments:e.segments,more:n};const a=[];for(const t of e.segments)for(let e=t.start;e<=t.end;e++)(a[e]??=[]).push(t);const r=[],i=new Map;return a.forEach((e,a)=>{const o=e.length>t?t-1:t;e.length>o&&n.set(a,e.length-o);const s=new Set;for(const t of e.sort((e,t)=>e.lane-t.lane).slice(0,o)){let e=t.lane<o?t.lane:0;for(;s.has(e);)e++;s.add(e);const n=i.get(t.event.id),l=t.hasEnd&&a===t.end;if(n&&n.end===a-1&&n.lane===e)n.end=a,n.hasEnd=l;else{const n={...t,start:a,end:a,lane:e,hasStart:t.hasStart&&a===t.start,hasEnd:l};i.set(t.event.id,n),r.push(n)}}}),{segments:r,more:n}}(M,F),[M,F]),_=r?31:7,Z=r?e[0].getMonth()+1:void 0,K=H?Math.min(D,1):D,J=w&&D>0&&(j||U.size>0||L),ee=f??(m?g:void 0),te=f?"Open timeline for {{date}}":m?"Open month for {{date}}":"Add event on {{date}}";return a?(0,$.jsxs)(P,{className:"calendar-row","data-calendar-row":t,"data-current-period":n||void 0,"data-overflow":J||void 0,$lanes:K,children:[r&&(0,$.jsx)(B,{month:e[0],expanded:j,onOpen:g,onToggle:J?()=>{k(t)}:void 0}),(0,$.jsxs)(V,{ref:R,className:"date-track","data-track":_,"data-month":Z,"data-limited":H||void 0,$lines:q,children:[e.map((e,t)=>{if(e.getFullYear()<1e3||e.getFullYear()>9999)return null;const n=I[t],a=A(n),c=T.has(a),p=l.get(n),u=h&&h.start<=n&&n<=h.end;return(0,$.jsx)(X,{"data-date":n,title:p?.name,"data-column":a,"data-holiday-kind":p?.kind,"aria-description":p?.name,className:["day-cell",(0,Y.c)(e)&&"weekend",p&&"holiday",!r&&!(0,O.t)(o,e)&&"outside",s===n&&"today",n===d(o)&&"anchor",u&&"selected"].filter(Boolean).join(" "),$slot:a+1,onClick:()=>{c?x(n):ee?ee(e):y(n)},"aria-haspopup":c?"dialog":void 0,"aria-label":C(c?"Events on {{date}}":te,{date:z(e,"MMMM d, yyyy")}),"aria-current":s===n?"date":void 0,children:(0,$.jsxs)("span",{className:"day-heading",children:[(0,$.jsx)("span",{className:"day-number",children:e.getDate()}),!r&&1===e.getDate()&&(0,$.jsx)("small",{className:"month-label",children:z(e,"MMM")}),r&&i&&(0,$.jsx)("small",{children:z(e,"EEEEEE")}),p&&(0,$.jsx)("span",{className:"holiday-name",children:p.name})]})},n)}),W.map(e=>(0,$.jsx)(G,{segment:e,readOnly:m,color:c.find(t=>t.id===e.event.categoryId)?.color??"#6255d9",isolated:b.has(e.event.id),alignEnd:e.start>_/2,below:1===Z||!r,onEdit:v},`${e.event.id}:${String(e.start)}`)),U.size>0&&I.map(e=>{const t=A(e),n=U.get(t);if(!n)return null;const a=C("+{{count}} more",{count:n});return(0,$.jsxs)(Q,{"data-more":e,$slot:t+1,$lane:F-1,"aria-label":a,"aria-haspopup":"dialog","aria-description":z((0,p.H)(e),"MMMM d, yyyy"),onClick:()=>{x(e)},children:[(0,$.jsx)("span",{className:n>=100?"large":n>=10?"double":void 0,children:a}),n>=10&&(0,$.jsxs)("span",{className:"compact",children:["+",n]})]},e)})]})]}):(0,$.jsx)(P,{className:"calendar-row","data-calendar-row":t,$lanes:K,"aria-hidden":!0})});var K=n(8217),J=n(6304),ee=n(9543);function te(e){return e.getBoundingClientRect().top+(e.querySelector(".weekdays")?.offsetHeight??0)}function ne(e,t){const n=te(e),a=e.getBoundingClientRect().top+e.clientHeight,r="timeline"===t?n+1:(n+a)/2,i=new Set;let o;for(const t of e.querySelectorAll("[data-calendar-row]")){const e=t.getBoundingClientRect();if(e.top>=a)break;if(e.bottom<=n)continue;const s=t.dataset.calendarRow;s&&(e.bottom>n+1&&e.top<a-1&&i.add(s),e.top<=r&&e.bottom>r&&(o={key:s,date:(0,p.H)(s),offset:e.top-n}))}return{visible:i,center:o}}function ae(e,t,n,a,r=!1){const i=(0,S.useRef)(null),o=(0,S.useRef)(null),s=(0,S.useRef)(0),[l,c]=(0,S.useState)(new Set),p=(0,S.useCallback)(e=>{const n=i.current,a=n?.querySelector("month"===t?"[data-current-period]":`[data-calendar-row="${e}"]`);if(!n||!a)return;const r=a.getBoundingClientRect().top-te(n);r<-1&&(n.scrollTop+=r,s.current=n.scrollTop)},[t]);function u(e){c(t=>t.size===e.size&&[...e].every(e=>t.has(e))?t:e)}return(0,S.useLayoutEffect)(()=>{const n=i.current;if(!n)return;const a=o.current;o.current=null;const r=n.querySelector("[data-current-period]");if(!r)return;const l=()=>n.scrollTop+r.getBoundingClientRect().top-te(n);if(a?.day===e){const e=n.querySelector(`[data-calendar-row="${a.key}"]`);e&&(n.scrollTop+=e.getBoundingClientRect().top-te(n)-a.offset)}else{n.scrollTop=l();const a=d(e),r=n.querySelector(`[data-date="${a}"],[data-timeline-date="${a}"]`);if(r){const e=r.getBoundingClientRect(),a=n.getBoundingClientRect(),i=e.bottom-a.top-n.clientHeight;n.scrollTop+=Math.max(0,Math.min(i,e.top-te(n))),"year"===t?n.scrollLeft+=e.left+e.width/2-a.left-n.clientWidth/2:n.scrollLeft=0}}if(s.current=n.scrollTop,"timeline"===t)return;let c=l(),p=n.clientHeight;const h=()=>{const e=l();p&&(p!==n.clientHeight||Math.abs(e-c)>.5)&&(n.scrollTop=e+(n.scrollTop-c)*n.clientHeight/p,s.current=n.scrollTop),p=n.clientHeight,c=e,u(ne(n,t).visible)};h();const m=new ResizeObserver(h);m.observe(n);for(const e of n.querySelectorAll("[data-calendar-row]"))m.observe(e);return()=>{m.disconnect()}},[e,t,a,r]),{board:i,onScroll:function(){const a=i.current;if(!a||a.scrollTop===s.current||o.current)return;s.current=a.scrollTop;const r=ne(a,t);"timeline"!==t&&u(r.visible);const l=r.center;if(!l||l.date.getFullYear()<1e3||l.date.getFullYear()>9999)return;if("year"===t?(0,K.s)(l.date,e):(0,O.t)(l.date,e))return;const d="month"===t?(0,J.P)(e,(0,ee.U)(l.date,e)):l.date;o.current={day:d,key:l.key,offset:l.offset},n(d)},visible:l,revealMonthStart:p}}const re=A.I4.main.attrs(({$rows:e})=>({style:{"--rows":e}}))`
  --slots: 31;
  --weekdays: 0px;
  --row-height: calc((100% - var(--weekdays)) / var(--rows));
  --bar: 19px;
  --heading: 22px;
  --hint: light-dark(#292838, #46475b);
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  overflow: auto;
  overflow-anchor: none;
  user-select: none;
  font-variant-numeric: tabular-nums;
  overscroll-behavior: contain;
  scrollbar-width: thin;

  &.year {
    --month-width: 30px;
    --year-divider: light-dark(#c7c6c5, #50504f);
    scroll-padding-left: var(--month-width);
  }
  &.year[data-fixed-height] {
    --row-height: 72px;
  }
  &.month {
    --slots: 7;
    --bar: 24px;
    --heading: 36px;
    --weekdays: 36px;
  }
  &.month [data-track] button {
    scroll-margin-top: var(--weekdays);
  }
  &[data-read-only] :is(.day-cell, .calendar-bar) {
    cursor: pointer;
    touch-action: manipulation;
  }
  &.selecting,
  &.selecting * {
    cursor: grabbing;
  }

  @media (min-width: 1450px) {
    &.year {
      --heading: 24px;
      --bar: 21px;
    }
  }
  @media (max-width: 767px) {
    &.year {
      --heading: 20px;
      --bar: 18px;
      --month-width: 0px;
    }
  }
  @media (max-width: 760px) {
    &.month {
      --heading: 30px;
      --bar: 20px;
    }
  }
`,ie=A.I4.div`
  position: sticky;
  top: 0;
  z-index: 3;
  display: grid;
  flex: 0 0 var(--weekdays);
  align-items: center;
  grid-template-columns: repeat(7, 1fr);
  border-bottom: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);

  span {
    text-align: var(--date-align);
    padding-inline: min(8px, 8%);
    font-size: calc(11px + var(--date-font-offset));
    font-weight: 600;
  }
  .month-toggle {
    position: absolute;
    right: 4px;
  }
  .month:not(:has([data-current-period][data-overflow])) & .month-toggle {
    display: none;
  }
  .month:has([data-current-period][data-overflow]) & span:last-of-type {
    padding-right: 32px;
  }
  @media (max-width: 767px) {
    span {
      font-weight: 500;
    }
  }
  @media (max-width: 540px) {
    .month-toggle {
      width: 24px;
      right: 1px;
    }
    .month:has([data-current-period][data-overflow]) & span:last-of-type {
      padding-inline: 0 25px;
      font-size: min(3vw, 11px + var(--date-font-offset));
    }
  }
`,oe=A.I4.output`
  position: fixed;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 8px;
  background: var(--hint);
  color: white;
  font-size: 12px;
  padding: 9px 13px;
  pointer-events: none;
  z-index: 5;
  white-space: nowrap;

  @media (max-width: 680px) {
    bottom: calc(68px + env(safe-area-inset-bottom));
  }
`;function se({anchor:e,view:t,selection:n,weekStartsOn:a,fixedYearDayHeight:r=!0,onDate:i,onOpenTimeline:o,...s}){const{t:l,formatDate:h}=(0,E.Ym)(),m="year"===t&&r,{board:g,visible:x,onScroll:f,revealMonthStart:y}=ae(e,t,i,a,m),v=(0,D.Ub)("(max-width: 680px)"),[N,A]=(0,S.useState)(new Set),Y=d(e).slice(0,7),O=(0,S.useCallback)(e=>{y(e),A(t=>{const n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[y]);(0,S.useEffect)(()=>{!1===s.collapseEvents&&A(new Set)},[s.collapseEvents]);const T=(0,S.useMemo)(()=>function(e,t,n){if("year"===t){const t=e.getFullYear(),n=new Date(Math.max(1e3,t-1),0,1),a=new Date(Math.min(9999,t+1),11,1);return(0,b.i)({start:n,end:a}).map(e=>({days:(0,w.k)({start:e,end:(0,j.p)(e)}),current:e.getFullYear()===t}))}const a=(0,k.k)((0,C.w)(e),{weekStartsOn:n}),r=(0,z.$)((0,j.p)(e),{weekStartsOn:n});return(0,I.Y)({start:(0,M.J)(a,-6),end:(0,M.J)(r,6)},{weekStartsOn:n}).filter(e=>(0,u.f)(e,6).getFullYear()>=1e3&&e.getFullYear()<=9999).map(e=>({days:(0,w.k)({start:e,end:(0,u.f)(e,6)}).filter(e=>e.getFullYear()<=9999),current:e>=a&&e<=r}))}(e,t,a),[e,t,a]),H=d(new Date),R=T.filter(e=>e.current).length,F=s.readOnly?null:n;return(0,$.jsxs)(re,{className:`calendar ${t}${F?" selecting":""}`,ref:g,onScroll:f,"data-fixed-height":m||void 0,$rows:R,"data-read-only":s.readOnly||void 0,"aria-label":l("year"===t?"year calendar":"month calendar"),tabIndex:0,children:["month"===t&&(0,$.jsxs)(ie,{className:"weekdays",children:[T[0].days.map(e=>(0,$.jsx)("span",{children:h(e,"EEE")},e.getDay())),(0,$.jsx)(U,{month:e,expanded:N.has(Y),onToggle:()=>{O(Y)}})]}),T.map(({days:n,current:a})=>{const r=d(n["year"===t?0:3]);return(0,S.createElement)(Z,{...s,key:r,today:H,days:n,anchor:e,expanded:"year"===t?N.has(r):a&&N.has(Y),onToggleMonth:O,onOpenTimeline:(v||s.readOnly)&&"month"===t?o:void 0,rowDate:r,current:a,visible:a||x.has(r),year:"year"===t,selection:F&&F.start<=d(n[n.length-1])&&F.end>=d(n[0])?F:null})}),F&&(0,$.jsxs)(oe,{className:"calendar-selection",children:[h((0,p.H)(F.start),"MMM d"),F.start!==F.end&&(0,$.jsxs)($.Fragment,{children:[" – ",h((0,p.H)(F.end),"MMM d")," · ",l("{{count}} days",{count:(0,c.m)((0,p.H)(F.end),(0,p.H)(F.start))+1})]})]})]})}var le=n(697),de=n(8489),ce=n(3160),pe=n(3540),ue=n(5892),he=n(2708);function me({action:e,title:t,wholeSeries:n,onClose:a,onCancel:r,onConfirm:i}){const{t:o}=(0,E.Ym)(),s="delete"===e,l=o(s?n?"Delete entire series?":"Delete event?":"Move back to Ideas?"),d=s?o(n?"All occurrences of “{{title}}” will be removed.":"Remove “{{title}}” from this calendar?",{title:t}):o(n?"The entire series will leave the calendar.":"This event will leave the calendar.");return(0,$.jsx)(D.lG,{title:l,onClose:a,children:(0,$.jsxs)(D.hp,{as:"div",children:[(0,$.jsxs)("p",{children:[d,!s&&" "+o("Its name, notes, categories and files will stay in one idea. Dates, repeats and goal links will be removed.")]}),(0,$.jsxs)(D.Qz,{children:[(0,$.jsx)(D.iY,{onClick:r,children:o("Cancel")}),(0,$.jsx)(D.iY,{className:s?"btn-danger":"btn-primary",onClick:i,children:o(s?"Delete":"Move to Ideas")})]})]})})}function ge(){const{formatDate:e,t}=(0,E.Ym)();return({start:n,end:a,time:r})=>{if(n===a)return r?`${r.start} – ${r.end} · ${r.timezone}`:t("All day");const i=n.slice(0,4)===a.slice(0,4)?"MMM d":"MMM d, yyyy",o=e((0,p.H)(n),i),s=e((0,p.H)(a),i);return r?`${o} ${r.start} – ${s} ${r.end} · ${r.timezone}`:`${o} – ${s}`}}const xe=(0,A.I4)(D.lG)`
  width: min(560px, calc(100vw - 28px));
  padding: 0 12px 16px;
  overscroll-behavior: contain;

  > header {
    position: sticky;
    top: 0;
    z-index: 1;
    margin: 0;
    padding: 20px 8px 12px 12px;
    background: var(--raised);
  }
  h2 {
    flex: 1;
    font-size: 20px;
    font-weight: 700;
  }
  h2 small {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: var(--muted);
    letter-spacing: 0;
  }
  h2 small::first-letter {
    text-transform: uppercase;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  > p {
    text-align: center;
    padding: 40px 8px;
    color: var(--muted);
  }

  @media (max-width: 600px) {
    padding: 0 6px 12px;
    h2 {
      font-size: 18px;
    }
    .icon-btn {
      width: 38px;
      height: 40px;
    }
  }
  @media (max-width: 460px) {
    header .btn {
      width: 36px;
      height: 36px;
      padding: 0;
    }
    header .btn span {
      display: none;
    }
  }
`,fe=A.I4.li`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 4px 8px 4px 12px;
  border-radius: 8px;

  &:hover,
  &:focus-within {
    background: var(--soft);
  }
  &[data-hidden] .summary {
    opacity: 0.62;
  }
  .summary {
    min-width: 0;
    flex: 1;
    padding: 6px 0;
    text-align: left;
    display: flex;
    gap: 12px;
    align-items: stretch;
  }
  .marker {
    width: 4px;
    flex: none;
    border-radius: 4px;
  }
  .details {
    min-width: 0;
  }
  .name,
  .description {
    display: block;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }
  .name {
    color: var(--ink);
    font-size: 14px;
    font-weight: 500;
  }
  .name svg {
    vertical-align: middle;
    margin-right: 5px;
  }
  .description,
  small {
    font-size: 12px;
    color: var(--muted);
  }
  .description {
    margin-top: 3px;
  }
  .actions {
    display: flex;
    align-items: center;
    gap: 2px;
  }
  .actions button {
    margin: 0;
  }
  .actions button:hover {
    background: var(--raised);
  }

  @media (hover: hover) and (pointer: fine) {
    &:not(:hover, :focus-within) .actions {
      opacity: 0;
    }
  }
  @media (max-width: 460px) {
    padding-inline: 8px 0;
    .summary {
      gap: 7px;
    }
    .name,
    .description {
      white-space: normal;
      overflow-wrap: anywhere;
    }
  }
`;function ye({date:e,events:t,categories:n,readOnly:a,onClose:r,onCreate:i,onView:o,onEdit:s,onVisibility:l,onDelete:d}){const{t:c,formatDate:u,categoryName:m}=(0,E.Ym)(),g=ge(),[x,f]=(0,S.useState)(),y=(0,p.H)(e),v=t.filter(t=>t.start<=e&&t.end>=e).sort((e,t)=>Number(!!e.hidden)-Number(!!t.hidden)||h(e,t)),b=(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("small",{children:u(y,"EEEE")}),u(y,"MMMM d, yyyy")]}),w=!a&&(0,$.jsxs)(D.iY,{className:"btn-primary","aria-label":c("Add event"),onClick:i,children:[(0,$.jsx)(le.A,{size:16}),(0,$.jsx)("span",{children:c("Add event")})]});if(x&&!a){const e=()=>{f(void 0)};return(0,$.jsx)(me,{action:"delete",title:x.title,wholeSeries:!!x.occurrence,onClose:e,onCancel:e,onConfirm:()=>{d(x.occurrence?.seriesId??x.id),e()}})}return(0,$.jsxs)(xe,{title:b,action:w,onClose:r,children:[!v.length&&(0,$.jsx)("p",{children:c("Nothing planned for this day.")}),(0,$.jsx)("ul",{children:v.map(e=>{const t=e.title,r=n.find(t=>t.id===e.categoryId),i=[g(e),r&&m(r),e.notes].filter(Boolean).join(" · "),d=c(e.hidden?"Unhide {{name}}":"Hide {{name}}",{name:t});return(0,$.jsxs)(fe,{"data-hidden":e.hidden||void 0,children:[(0,$.jsxs)("button",{className:"summary","aria-label":c("View {{name}}",{name:t}),"aria-description":e.hidden?c("Hidden")+" · "+i:i,onClick:()=>{o(e)},children:[(0,$.jsx)("span",{className:"marker",style:{backgroundColor:r?.color}}),(0,$.jsxs)("span",{className:"details",children:[(0,$.jsxs)("span",{className:"name",children:[e.occurrence&&(0,$.jsx)(de.A,{size:14}),t]}),e.hidden&&(0,$.jsx)("small",{children:c("Hidden")}),(0,$.jsx)("span",{className:"description",children:i})]})]}),!a&&(0,$.jsxs)("div",{className:"actions",children:[(0,$.jsx)(D.ep,{title:d,"aria-label":d,onClick:()=>{l(e.occurrence?.seriesId??e.id,!e.hidden)},children:e.hidden?(0,$.jsx)(ce.A,{size:16}):(0,$.jsx)(pe.A,{size:16})}),(0,$.jsx)(D.ep,{title:c("Edit event"),"aria-label":c("Edit {{name}}",{name:t}),onClick:()=>{s(e)},children:(0,$.jsx)(ue.A,{size:16})}),(0,$.jsx)(D.ep,{className:"delete",title:c("Delete"),"aria-label":c("Delete {{name}}",{name:t}),onClick:()=>{f(e)},children:(0,$.jsx)(he.A,{size:16})})]})]},e.id)})})]})}var ve=n(9612),be=n(827),we=n(8309),je=n(8697),ke=n(8117);const Ce=A.I4.div`
  display: grid;
  gap: 6px;
  min-width: 0;

  small {
    color: var(--muted);
    line-height: 1.5;
  }
  & > button.inline {
    color: var(--accent);
    font-weight: 530;
  }
  img {
    max-height: 260px;
    max-width: 100%;
    object-fit: contain;
    border-radius: 6px;
  }
`,ze=(0,A.I4)(D.MR)`
  min-width: 0;
  padding: 3px 5px 3px 8px;
  background: var(--soft);
  color: var(--ink);
  font-weight: 530;
  border-radius: 8px;

  button:first-child {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 1;
    min-width: 0;
  }
  button span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;function Ie({files:e,load:t,onChange:n}){const{t:a}=(0,E.Ym)(),o=(0,S.useRef)(null),[s,l]=(0,S.useState)(""),[d,c]=(0,S.useState)(!1),[p,u]=(0,S.useState)(),h=(0,S.useRef)(!0);async function m(e,n){l(""),c(!0);try{const a=r(e)??await t(e.id);if(!h.current)return;const i=URL.createObjectURL(new Blob([a],{type:n?e.type:"application/octet-stream"}));if(n)u({file:e,url:i});else{const t=document.createElement("a");t.href=i,t.download=e.name,t.click(),window.setTimeout(()=>{URL.revokeObjectURL(i)},3e3)}}catch{l("Could not load this attachment. Try again.")}finally{c(!1)}}return(0,S.useEffect)(()=>(h.current=!0,()=>{h.current=!1}),[]),(0,S.useEffect)(()=>()=>{p&&URL.revokeObjectURL(p.url)},[p]),(0,$.jsxs)(Ce,{className:"event-files",children:[n&&(0,$.jsx)("input",{type:"file","aria-label":a("Event attachments"),multiple:!0,hidden:!0,ref:o,accept:Array.from(g._x.keys(),e=>"."+e).join(","),onChange:function(t){if(!n)return;const a=Array.from(t.target.files??[]);if(t.target.value="",l(""),a.length+e.length>8)return void l("Choose up to 8 files per event.");if([...e,...a].reduce((e,t)=>e+t.size,0)>20971520)return void l("Choose up to 20 MB in total.");const r=[...e];for(const e of a){const t=(0,g.AW)(e.name);if(!t)return void l("Choose an image, PDF, DOC, DOCX or TXT file.");if(0===e.size||e.size>10485760)return void l("Each file must be nonempty and at most 10 MB.");if(e.name.length>255)return void l("File names must be 255 characters or less.");const n={id:crypto.randomUUID(),name:e.name,type:t,size:e.size};i(n,e),r.push(n)}n(r)}}),e.map(t=>{const r=t.type.startsWith("image/");return(0,$.jsxs)(ze,{className:"event-file",children:[(0,$.jsxs)("button",{type:"button",disabled:d,onClick:()=>{m(t,r)},"aria-label":a(r?"Preview {{name}}":"Open {{name}}",{name:t.name}),children:[r?(0,$.jsx)(ve.A,{size:15}):(0,$.jsx)(be.A,{size:15}),(0,$.jsx)("span",{children:t.name})]}),(0,$.jsx)("small",{children:a("{{size}} KB",{size:Math.ceil(t.size/1024)})}),(0,$.jsx)(D.ep,{type:"button",disabled:d,"aria-label":a("Download {{name}}",{name:t.name}),onClick:()=>{m(t,!1)},children:(0,$.jsx)(we.A,{size:15})}),n&&(0,$.jsx)(D.ep,{type:"button","aria-label":a("Remove {{name}}",{name:t.name}),disabled:d,onClick:()=>{p?.file===t&&u(void 0),l(""),n(e.filter(e=>e!==t))},children:(0,$.jsx)(je.A,{size:14})})]},t.id)}),p&&(0,$.jsx)("button",{type:"button","aria-label":a("Close preview"),onClick:()=>{u(void 0)},children:(0,$.jsx)("img",{alt:p.file.name,src:p.url})}),n&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(D.MR,{as:"button",type:"button",onClick:()=>o.current?.click(),disabled:e.length>=8,children:[(0,$.jsx)(ke.A,{size:15}),a("Add photos or files")]}),(0,$.jsx)("small",{children:a("JPG, PNG, GIF, WebP, PDF, DOC, DOCX or TXT · 10 MB each · 20 MB total")})]}),s&&(0,$.jsx)("p",{role:"alert",children:a(s)})]})}var Me=n(5773),Ne=n(1181);const Se=A.AH`
  @media (max-width: 380px) {
    .form-actions {
      flex-wrap: wrap;
    }
    .form-actions .btn {
      padding-inline: 7px;
    }
  }
`,$e=A.AH`
  cursor: pointer;
  color: var(--accent);
  font-weight: 530;
  font-size: 12px;
  padding: 7px 0;
`,Ae=A.AH`
  display: grid;
  place-items: center;
  color: white;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 4%);

  svg {
    filter: drop-shadow(0 1px 1px rgb(0 0 0 / 22%));
  }
`,De=A.I4.summary`
  ${$e}
`,Ee=A.I4.div`
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;

  &:hover {
    background: var(--soft);
    border-radius: 6px;
  }
  & > button:first-child {
    display: flex;
    align-items: center;
    flex: 1;
    gap: 9px;
    padding: 7px;
    min-width: 0;
    overflow-wrap: anywhere;
    text-align: left;
  }
  i {
    display: grid;
    place-items: center;
    color: white;
    border-radius: 4px;
    flex: 0 0 15px;
    height: 15px;
  }
  .icon-btn[aria-pressed='true'] {
    color: var(--accent);
  }
`;function Ye({categories:e,value:t,onChange:n,optional:a}){const{t:r,categoryName:i}=(0,E.Ym)();function o(e){e?t.includes(e)?n([e,...t.filter(t=>t!==e)]):n([e,...t.slice(1)]):n([])}return(0,$.jsxs)("div",{className:"category-picker",children:[(0,$.jsxs)(D.tf,{children:[r("Category"),(0,$.jsxs)("select",{value:t[0]??"",onChange:e=>{o(e.target.value)},children:[a&&(0,$.jsx)("option",{value:"",children:r("No category")}),e.map(e=>(0,$.jsx)("option",{value:e.id,children:i(e)},e.id))]})]}),(0,$.jsxs)("details",{open:t.length>1||void 0,children:[(0,$.jsx)(De,{children:t.length>1?r("{{count}} selected · star sets the color",{count:t.length}):r("Select multiple categories")}),e.map(e=>{const s=t.includes(e.id),l=t[0]===e.id,d=i(e);return(0,$.jsxs)(Ee,{className:"category-picker-row",children:[(0,$.jsxs)("button",{type:"button","aria-pressed":s,disabled:!a&&s&&1===t.length,onClick:()=>{n(s?t.filter(t=>t!==e.id):[...t,e.id])},children:[(0,$.jsx)(D.Xi,{$color:e.color,children:s&&(0,$.jsx)(Me.A,{size:13})}),d]}),s&&(0,$.jsx)(D.ep,{type:"button","aria-label":r("Make {{name}} primary",{name:d}),"aria-pressed":l,onClick:()=>{o(e.id)},children:(0,$.jsx)(Ne.A,{size:15,fill:l?"currentColor":"none"})})]},e.id)})]})]})}var Oe=n(99),Te=n(7677),He=n(5826);const Re=(0,A.I4)(D.hp)`
  ${Se}
  .category-delete-text {
    margin: 0;
    overflow-wrap: anywhere;
  }
`;function Fe({category:e,replacements:t,onCancel:n,onDelete:a}){const{t:r,categoryName:i}=(0,E.Ym)(),[o,s]=(0,S.useState)("");return(0,$.jsx)(D.lG,{title:r("Delete category?"),onClose:n,children:(0,$.jsxs)(Re,{onSubmit:function(t){t.preventDefault(),o&&a(e.id,o)},children:[(0,$.jsx)("p",{className:"category-delete-text",children:r("Choose a replacement for “{{name}}” in events, ideas and goals before deleting it.",{name:i(e)})}),(0,$.jsxs)(D.tf,{children:[r("Replacement category"),(0,$.jsxs)("select",{"data-focus":!0,required:!0,value:o,onChange:e=>{s(e.target.value)},children:[(0,$.jsx)("option",{value:"",disabled:!0,children:r("Choose a category")}),t.map(e=>(0,$.jsx)("option",{value:e.id,children:i(e)},e.id))]})]}),(0,$.jsxs)(D.Qz,{children:[(0,$.jsx)(D.iY,{type:"button",onClick:n,children:r("Cancel")}),(0,$.jsx)(D.iY,{className:"btn-danger",disabled:!o,children:r("Delete category")})]})]})})}const qe=(0,A.I4)(D.hp)`
  ${Se}
  .category-delete {
    margin-right: auto;
  }
`,Ge=A.I4.fieldset`
  margin: 0;
  padding: 0;
  min-width: 0;
  border: 0;

  legend {
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 10px;
    padding: 0;
  }
  .category-palette {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10px;
  }
`,Le=A.I4.button.attrs(({$color:e})=>({style:{backgroundColor:e}}))`
  ${Ae}
  border: 0;
  padding: 0;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 9px;

  &:is(:hover, :focus-within) {
    outline: 2px solid var(--line);
    outline-offset: 2px;
  }
  &:focus-visible,
  &.category-custom-color:focus-within {
    outline-color: var(--accent);
  }
  &.category-custom-color {
    position: relative;
    grid-column: span 2;
    aspect-ratio: auto;
  }
  input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    cursor: pointer;
    opacity: 0;
  }
`,We=[["Violet","#7464de"],["Blue","#2689cf"],["Orange","#e88a36"],["Mint","#18a180"],["Rose","#e4628b"],["Slate","#65738a"],["Ruby","#d95152"],["Turquoise","#229da9"],["Gold","#d2a322"],["Leaf","#75a143"],["Orchid","#af56bd"],["Navy","#405d9f"]];function Ue({category:e,categories:t,onClose:n,onSave:a,onDelete:r}){const{t:i,categoryName:o}=(0,E.Ym)(),s=e?o(e):"",[l,d]=(0,S.useState)(),c=l??s,[p,u]=(0,S.useState)(()=>{const n=We.find(([,e])=>!t.some(t=>t.color===e));return e?.color??n?.[1]??We[0][1]}),[h,m]=(0,S.useState)(!1),g=!We.some(([,e])=>e===p);return e&&h?(0,$.jsx)(Fe,{category:e,replacements:t.filter(t=>t.id!==e.id),onCancel:()=>{m(!1)},onDelete:r}):(0,$.jsx)(D.lG,{title:i(e?"Edit category":"New category"),onClose:n,children:(0,$.jsxs)(qe,{onSubmit:function(t){t.preventDefault();const n=c.trim();n&&a({id:e?.id??crypto.randomUUID(),name:e&&n===s?e.name:n,color:p})},children:[(0,$.jsxs)(D.tf,{children:[i("Category name"),(0,$.jsx)("input",{"data-focus":!0,required:!0,value:c,onChange:e=>{d(e.target.value)},placeholder:i("Travel")})]}),(0,$.jsxs)(Ge,{className:"category-colors",children:[(0,$.jsx)("legend",{children:i("Color")}),(0,$.jsxs)("div",{className:"category-palette",children:[We.map(([e,t])=>(0,$.jsx)(Le,{type:"button","aria-label":i(e),title:i(e),"aria-pressed":p===t,className:"category-swatch",$color:t,onClick:()=>{u(t)},children:p===t&&(0,$.jsx)(Me.A,{size:16,strokeWidth:3})},t)),(0,$.jsxs)(Le,{as:"label",className:"category-swatch category-custom-color",$color:g?p:"var(--soft)",title:i("Custom color"),children:[g?(0,$.jsx)(Me.A,{size:16,strokeWidth:3}):(0,$.jsx)(He.A,{size:15,color:"var(--muted)"}),(0,$.jsx)("input",{"aria-label":i("Custom color"),type:"color",value:p,onChange:e=>{u(e.target.value)}})]})]})]}),(0,$.jsxs)(D.Qz,{children:[e&&(0,$.jsx)(D.ep,{className:"category-delete",type:"button","aria-label":i("Delete category"),title:t.length>1?i("Delete category"):i("Keep at least one category"),disabled:t.length<2,onClick:()=>{m(!0)},children:(0,$.jsx)(he.A,{size:16})}),(0,$.jsx)(D.iY,{type:"button",onClick:n,children:i("Cancel")}),(0,$.jsx)(D.iY,{className:"btn-primary",disabled:!c.trim(),children:i("Save category")})]})]})})}const _e=A.I4.p`
  font-size: 12px;
  color: var(--muted);
  line-height: 1.6;
  margin-bottom: 12px;
`,Be=A.I4.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 15px 6px;
  border-bottom: 1px solid var(--line);

  &:hover {
    background: var(--soft);
  }
  i {
    width: 15px;
    height: 15px;
    border-radius: 5px;
    flex: none;
  }
  span {
    flex: 1;
    text-align: left;
    overflow-wrap: anywhere;
  }
  small,
  svg {
    color: var(--muted);
  }
`,Pe=(0,A.I4)(D.iY)`
  margin-top: 16px;
`;function Ve({categories:e,counts:t,onEdit:n}){const{t:a,categoryName:r}=(0,E.Ym)();return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(_e,{className:"category-help",children:a("Event counts include hidden events. A repeating series counts once.")}),e.map(e=>(0,$.jsxs)(Be,{className:"category-manage",onClick:()=>{n(e)},children:[(0,$.jsx)(D.Xi,{$color:e.color}),(0,$.jsx)("span",{children:r(e)}),(0,$.jsx)("small",{children:a("{{count}} events",{count:t.get(e.id)??0,defaultValue_one:"{{count}} event"})}),(0,$.jsx)(ue.A,{size:14})]},e.id)),(0,$.jsxs)(Pe,{className:"category-new",onClick:()=>{n("new")},children:[(0,$.jsx)(le.A,{size:14}),a("New category")]})]})}const Xe=A.I4.button`
  font-size: 11px;
  font-weight: 580;
  color: var(--accent);
  padding: 4px;
`,Qe=A.I4.div`
  display: flex;
  align-items: center;
  margin: 0 -8px;
  border-radius: 7px;
  padding-right: 2px;

  &:is(:hover, :focus-within) {
    background: var(--soft);
  }
  .category-count {
    margin: 0 4px 0 2px;
    font-size: 11px;
    color: var(--muted);
  }

  @media (hover: hover) {
    .category-edit {
      opacity: 0;
    }
    &:is(:hover, :focus-within) .category-edit {
      opacity: 1;
    }
  }
`,Ze=A.I4.button`
  display: flex;
  align-items: center;
  border: 0;
  background: transparent;
  color: var(--ink);
  gap: 9px;
  padding: 7px 8px;
  min-width: 0;
  flex: 1;
  font-size: 13px;
  line-height: 17px;

  &[aria-pressed='false'] {
    color: var(--muted);
  }
  .category-label {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`,Ke=A.I4.span.attrs(({$color:e,$visible:t})=>({style:{borderColor:e,backgroundColor:t?e:"transparent"}}))`
  ${Ae}
  width: 14px;
  height: 14px;
  flex: none;
  border: 1px solid;
  border-radius: 4px;
`;function Je({categories:e,hidden:t,events:n,onFilter:a,onChange:r,readOnly:i}){const{t:s,categoryName:l}=(0,E.Ym)(),[d,c]=(0,S.useState)(null),[p,u]=(0,S.useState)(!0),h=(0,S.useMemo)(()=>function(e){const t=new Map;for(const n of e)for(const e of o(n))t.set(e,(t.get(e)??0)+1);return t}(n),[n]);return(0,$.jsxs)("section",{className:"calendar-categories","aria-label":s("Categories"),children:[(0,$.jsxs)(D.iF,{children:[(0,$.jsx)("h2",{children:(0,$.jsxs)(D.MR,{as:"button","aria-expanded":p,onClick:()=>{u(!p)},children:[(0,$.jsx)(Oe.A,{size:16}),s("Categories"),p?(0,$.jsx)(L.A,{size:13}):(0,$.jsx)(Te.A,{size:13})]})}),(0,$.jsxs)(D.MR,{children:[(0,$.jsx)(D.xW,{className:"category-all","aria-label":s("Show all categories"),title:s("Show all categories"),disabled:!e.some(e=>t.includes(e.id)),onClick:()=>{a([])},children:s("Show all")}),!i&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(D.ep,{title:s("Add category"),"aria-label":s("Add category"),onClick:()=>{c("new")},children:(0,$.jsx)(le.A,{size:16})}),(0,$.jsx)(D.Tl,{title:s("Categories"),triggerLabel:s("Manage categories"),children:(0,$.jsx)(Ve,{categories:e,counts:h,onEdit:c})})]})]})]}),p&&e.map(n=>{const r=!t.includes(n.id),o=l(n);return(0,$.jsxs)(Qe,{className:"category-row",children:[(0,$.jsxs)(Ze,{className:"category-toggle","aria-pressed":r,title:s(r?"Hide {{name}}":"Show {{name}}",{name:o}),onClick:()=>{a(r?[...t,n.id]:t.filter(e=>e!==n.id))},children:[(0,$.jsx)(Ke,{className:"category-check",$color:n.color,$visible:r,children:r&&(0,$.jsx)(Me.A,{size:12,strokeWidth:3.5})}),(0,$.jsx)("span",{className:"category-label",children:o})]}),(0,$.jsx)("small",{className:"category-count",children:h.get(n.id)||""}),(0,$.jsx)(Xe,{className:"category-edit category-only","aria-label":s("Show only {{name}}",{name:o}),onClick:()=>{a(e.filter(e=>e.id!==n.id).map(e=>e.id))},children:s("Only")}),!i&&(0,$.jsx)(D.ep,{className:"category-edit",title:s("Edit category"),"aria-label":s("Edit {{name}} category",{name:o}),onClick:()=>{c(n)},children:(0,$.jsx)(ue.A,{size:13})})]},n.id)}),!i&&d&&(0,$.jsx)(Ue,{category:"new"===d?null:d,categories:e,onClose:()=>{c(null)},onSave:function(t){r("new"===d?[...e,t]:e.map(e=>e.id===t.id?t:e)),c(null)},onDelete:function(t,n){const a=e.filter(e=>e.id!==t);a.some(e=>e.id===n)&&(r(a,{from:t,to:n}),c(null))}})]})}const et=A.I4.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  line-height: 1.55;
  overflow-wrap: anywhere;
  user-select: text;

  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
  }
  h4 {
    margin: 0 0 4px;
    color: var(--muted);
    font-size: 12px;
    font-weight: 520;
  }
  small {
    display: block;
    color: var(--muted);
    font-size: 12px;
  }
  p {
    white-space: pre-wrap;
  }
`,tt=(0,A.I4)(D.MR)`
  flex-wrap: wrap;
  margin-top: 7px;

  span {
    background: var(--soft);
    padding: 3px 9px;
    border-radius: 8px;
    font-size: 12px;
  }
`;function nt({title:e,entry:t,categories:n,loadAttachment:a,children:r,onClose:i}){const{t:s,categoryName:l}=(0,E.Ym)(),d=o(t).map(e=>n.find(t=>t.id===e)).filter(e=>void 0!==e);return(0,$.jsx)(D.lG,{title:e,onClose:i,children:(0,$.jsxs)(et,{children:[(0,$.jsxs)("div",{children:[(0,$.jsx)("h3",{children:t.title}),!!d.length&&(0,$.jsx)(tt,{role:"group","aria-label":s("Categories"),children:d.map(e=>(0,$.jsxs)(D.MR,{as:"span",children:[(0,$.jsx)(D.Xi,{$color:e.color}),l(e)]},e.id))})]}),r,t.notes&&(0,$.jsxs)("div",{children:[(0,$.jsx)("h4",{children:s("Notes")}),(0,$.jsx)("p",{children:t.notes})]}),!!t.attachments?.length&&(0,$.jsxs)("div",{children:[(0,$.jsx)("h4",{children:s("Attached files · {{count}}",{count:t.attachments.length})}),a&&(0,$.jsx)(Ie,{files:t.attachments,load:a})]})]})})}var at=n(3598);const rt=A.I4.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;

  button {
    color: var(--accent);
  }
`;function it({editing:e,hidden:t,canSave:n,canUnplan:a,onClose:r,onHide:i,onConfirm:o}){const{t:s}=(0,E.Ym)();return(0,$.jsxs)($.Fragment,{children:[e&&(0,$.jsxs)(rt,{className:"event-visibility",children:[(0,$.jsxs)(D.MR,{as:"label",children:[(0,$.jsx)("input",{type:"checkbox",checked:!!t,onChange:e=>{i(e.target.checked)}}),s("Hide from calendar")]}),(0,$.jsxs)(D.MR,{as:"button",type:"button",disabled:!a,onClick:()=>{o("unplan")},children:[(0,$.jsx)(at.A,{size:15}),s("Move back to Ideas")]})]}),t&&(0,$.jsx)("small",{children:s("Find hidden events in Search. They still count toward goals.")}),(0,$.jsxs)(D.Qz,{children:[e&&(0,$.jsx)(D.ep,{type:"button",className:"delete","aria-label":s("Delete event"),onClick:()=>{o("delete")},children:(0,$.jsx)(he.A,{size:17})}),(0,$.jsx)(D.iY,{type:"button",onClick:r,children:s("Cancel")}),(0,$.jsx)(D.iY,{className:"btn-primary",disabled:!n,children:s("Save event")})]})]})}const ot=A.I4.div`
  display: grid;
  gap: 12px;

  .inline {
    width: fit-content;
    min-height: 24px;
    font-weight: 530;
    cursor: pointer;
  }
  input[type='checkbox'] {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--accent);
    cursor: pointer;
  }
  input[aria-invalid='true'] {
    border-color: var(--danger);
  }
  [role='alert'] {
    color: var(--danger);
    font-size: 12px;
  }
`,st=new Set(["UTC",...Intl.supportedValuesOf("timeZone")]),lt=[...st].map(e=>(0,$.jsx)("option",{value:e,children:e.replaceAll("_"," ")},e));function dt({time:e,timezone:t,invalidRange:n,onChange:a}){const{t:r}=(0,E.Ym)(),i=(0,S.useRef)(e);return(0,$.jsxs)(ot,{className:"event-time",children:[(0,$.jsxs)(D.MR,{as:"label",children:[(0,$.jsx)("input",{type:"checkbox",checked:!e,onChange:function(){e?(i.current=e,a(void 0)):a(i.current??{start:"09:00",end:"10:00",timezone:t})}}),r("All day")]}),e&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(D.pm,{children:[(0,$.jsxs)(D.tf,{children:[r("Start time"),(0,$.jsx)("input",{type:"time",required:!0,value:e.start,onChange:t=>{a({...e,start:t.target.value})}})]}),(0,$.jsxs)(D.tf,{children:[r("End time"),(0,$.jsx)("input",{type:"time",required:!0,value:e.end,"aria-invalid":n,onChange:t=>{a({...e,end:t.target.value})}})]})]}),n&&(0,$.jsx)("span",{role:"alert",children:r("End time must be after start time.")}),(0,$.jsxs)(D.tf,{children:[r("Timezone"),(0,$.jsxs)("select",{"aria-label":r("Timezone"),required:!0,value:e.timezone,onChange:t=>{a({...e,timezone:t.target.value})},children:[!st.has(e.timezone)&&(0,$.jsx)("option",{value:e.timezone,children:e.timezone.replaceAll("_"," ")}),lt]})]})]})]})}function ct({draft:e,onChange:t}){const{t:n}=(0,E.Ym)(),{start:a,end:r}=e;return(0,$.jsxs)(D.pm,{children:[(0,$.jsxs)(D.tf,{children:[n("Start date"),(0,$.jsx)("input",{type:"date",required:!0,min:"1000-01-01",max:"9999-12-31",value:a,onChange:n=>{const i=n.target.value;t({...e,start:i,end:r<i||a===r?i:r})}})]}),(0,$.jsxs)(D.tf,{children:[n("End date"),(0,$.jsx)("input",{type:"date",required:!0,min:a,max:"9999-12-31",value:r,onChange:n=>{t({...e,end:n.target.value})}})]})]})}const pt={daily:["Every day","Every {{count}} days"],weekly:["Every week","Every {{count}} weeks"],monthly:["Every month","Every {{count}} months"],yearly:["Every year","Every {{count}} years"]},ut=["on Sunday","on Monday","on Tuesday","on Wednesday","on Thursday","on Friday","on Saturday"];function ht({start:e,repeat:t}){const{t:n,language:a,formatDate:r}=(0,E.Ym)(),{frequency:i,interval:o,until:s}=t,[l,d]=pt[i],c=o>1?n(d,{count:o}):n(l),u="weekly"===i?n(ut[(0,p.H)(e).getDay()]):"",h=s?n("through {{date}}",{date:"ru"===a?r((0,p.H)(s),"MMMM d, yyyy"):s}):"";return(0,$.jsx)("small",{children:[c,u,h].filter(Boolean).join(" ")})}function mt({initial:e,series:t,categories:n,goals:a,onClose:r,loadAttachment:i}){const{t:o,formatDate:s}=(0,E.Ym)(),{start:l,repeat:d=e.repeat}=t??e,c=a.filter(t=>t.matches(e));return(0,$.jsxs)(nt,{title:o("Event details"),entry:e,categories:n,onClose:r,loadAttachment:i,children:[(0,$.jsxs)("div",{children:[(0,$.jsxs)("strong",{children:[s((0,p.H)(e.start),"MMMM d, yyyy"),e.end!==e.start&&" – "+s((0,p.H)(e.end),"MMMM d, yyyy")]}),(0,$.jsx)("p",{children:e.time?`${e.time.start} – ${e.time.end} · ${e.time.timezone.replaceAll("_"," ")}`:o("All day")}),d&&(0,$.jsx)(ht,{start:l,repeat:d}),e.hidden&&(0,$.jsx)("small",{children:o("Hidden from calendar")})]}),!!c.length&&(0,$.jsxs)("div",{children:[(0,$.jsx)("h4",{children:o("Goals")}),c.map(e=>(0,$.jsx)("p",{children:e.title},e.id))]})]})}const gt=A.I4.details`
  summary {
    ${$e}
  }
  .field {
    margin: 6px 0;
  }
  .field span {
    overflow-wrap: anywhere;
  }
`;function xt({draft:e,goals:t,onChange:n}){const{t:a}=(0,E.Ym)();if(!t.length)return null;const r={...e,includedGoalIds:void 0,excludedGoalIds:void 0};return(0,$.jsxs)(gt,{className:"event-options",children:[(0,$.jsx)("summary",{children:a("Goals")}),t.map(t=>{const{id:i}=t,o=function(e,t){return e.includedGoalIds?.includes(t)?"include":e.excludedGoalIds?.includes(t)?"exclude":"auto"}(e,i);return(0,$.jsxs)(D.tf,{children:[(0,$.jsx)("span",{children:t.title}),(0,$.jsxs)("select",{"aria-label":a("Goal: {{name}}",{name:t.title}),value:o,onChange:t=>{n(function(e,t,n){function a(e=[],n){const a=e.filter(e=>e!==t);return n&&a.push(t),a.length?a:void 0}return{...e,includedGoalIds:a(e.includedGoalIds,"include"===n),excludedGoalIds:a(e.excludedGoalIds,"exclude"===n)}}(e,i,t.target.value))},children:[(0,$.jsx)("option",{value:"auto",children:t.matches(r)?a("Automatic · matches"):a("Automatic · no match")}),(0,$.jsx)("option",{value:"include",children:a("Include in goal")}),(0,$.jsx)("option",{value:"exclude",children:a("Exclude from goal")})]})]},i)})]})}function ft({start:e,repeat:t,onChange:n}){const{t:a}=(0,E.Ym)();return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(D.tf,{children:[(0,$.jsxs)(D.MR,{as:"span",children:[(0,$.jsx)(de.A,{size:14})," ",a("Repeat")]}),(0,$.jsxs)("select",{"aria-label":a("Repeat"),value:t?.frequency??"",onChange:e=>{const a=e.target.value;n(function(e,t){if(t)return{...e,interval:e?.interval??1,frequency:t}}(t,a))},children:[(0,$.jsx)("option",{value:"",children:a("Does not repeat")}),(0,$.jsx)("option",{value:"daily",children:a("Daily")}),(0,$.jsx)("option",{value:"weekly",children:a("Weekly")}),(0,$.jsx)("option",{value:"monthly",children:a("Monthly")}),(0,$.jsx)("option",{value:"yearly",children:a("Yearly")})]})]}),t&&(0,$.jsxs)(D.pm,{className:"event-recurrence",children:[(0,$.jsxs)(D.tf,{children:[a("Interval"),(0,$.jsx)("input",{type:"number",min:"1",max:"365",required:!0,value:t.interval||"",onChange:e=>{n({...t,interval:Number(e.target.value)})}})]}),(0,$.jsxs)(D.tf,{children:[a("Repeat until (optional)"),(0,$.jsx)("input",{type:"date",min:e,max:"9999-12-31",value:t.until??"",onChange:e=>{n({...t,until:e.target.value||void 0})}})]})]}),t&&e&&(0,$.jsx)(ht,{start:e,repeat:t})]})}const yt=(0,A.I4)(D.hp)`
  ${Se}
  .event-recurrence {
    align-items: end;
  }
`;function vt(e,t){const{canSave:n,invalidRange:a}=function(e){const{title:t,start:n,end:a,time:r}=e,i=[t.trim(),n,a].every(Boolean)&&(0,g.W7)(e),o=!r||[r.start,r.end,r.timezone].every(Boolean),s=!!r?.start&&!!r.end&&(0,g.hL)(e);return{invalidRange:s,canSave:i&&o&&!s}}(e);return{canSave:n,invalidRange:a,submit:function(a){a.preventDefault(),n&&t({...e,title:e.title.trim(),notes:e.notes.trim(),id:e.id||crypto.randomUUID()})}}}function bt(e){const{initial:t,series:n,categories:a,timezone:r,onClose:i,onSave:l,onDelete:d,onUnplan:c,loadAttachment:p,goals:u}=e,{t:h}=(0,E.Ym)(),[m,g]=(0,S.useState)(t),[x,f]=(0,S.useState)(null),y=n?m.id===n.id:!!t.repeat,{title:v,notes:b,start:w,time:j,repeat:k,attachments:C=[]}=m,z=!!t.id,{invalidRange:I,canSave:M,submit:N}=vt(m,l);return e.readOnly?(0,$.jsx)(mt,{...e}):x?(0,$.jsx)(me,{action:x,title:v,wholeSeries:y,onClose:i,onCancel:()=>{f(null)},onConfirm:()=>{"delete"===x?d(m):c({...m,title:v.trim()})}}):(0,$.jsx)(D.lG,{title:h(z?"Edit event":"New event"),onClose:i,children:(0,$.jsxs)(yt,{onSubmit:N,onKeyDown:e=>{!function(e,t){"Enter"===e.key&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),t&&e.currentTarget.requestSubmit())}(e,M)},children:[n&&(0,$.jsxs)(D.no,{children:[(0,$.jsx)("button",{type:"button","aria-pressed":!y,onClick:()=>{g(t)},children:h("This occurrence")}),(0,$.jsx)("button",{type:"button","aria-pressed":y,onClick:()=>{g(n)},children:h("Entire series")})]}),(0,$.jsxs)(D.tf,{children:[h("Event name"),(0,$.jsx)("input",{"data-focus":!0,required:!0,value:v,placeholder:h("What are you planning?"),onChange:e=>{g({...m,title:e.target.value})}})]}),(0,$.jsx)(ct,{draft:m,onChange:g}),(0,$.jsx)(dt,{time:j,timezone:r,invalidRange:I,onChange:e=>{g({...m,time:e})}},"time-"+m.id),(0,$.jsx)(Ye,{categories:a,value:o(m),onChange:e=>{g({...m,...s(e)})}}),!m.occurrence&&(0,$.jsx)(ft,{repeat:k,start:w,onChange:e=>{g({...m,repeat:e})}}),(0,$.jsx)(xt,{draft:m,goals:u,onChange:g}),(0,$.jsxs)(D.tf,{children:[h("Notes"),(0,$.jsx)("textarea",{rows:3,value:b,placeholder:h("Add details"),onChange:e=>{g({...m,notes:e.target.value})}})]}),(0,$.jsx)(Ie,{files:C,load:p,onChange:e=>{g({...m,attachments:e.length?e:void 0})}},"files-"+m.id),(0,$.jsx)(it,{editing:z,canUnplan:!!v.trim(),hidden:m.hidden,canSave:M,onClose:i,onHide:e=>{g({...m,hidden:e})},onConfirm:f})]})})}var wt=n(1767);const jt=A.I4.div`
  background: var(--sidebar);
  border: 1px solid var(--control-line);
  border-radius: 10px;
  margin-bottom: 8px;

  button {
    display: flex;
    width: 100%;
    align-items: center;
    gap: 9px;
    min-height: 42px;
    padding: 0 14px;
    border-radius: inherit;
    font-size: 14px;
    font-weight: 610;
  }
  button:hover,
  svg:first-child {
    color: var(--accent);
  }
  svg:last-child {
    color: var(--muted);
  }
  [aria-expanded='true'] svg:last-child {
    transform: rotate(180deg);
  }
  .label {
    text-align: left;
    flex: 1;
  }
  .swatches {
    display: flex;
    gap: 5px;
    margin-right: 8px;
  }
  .swatches span {
    ${T.Tn}
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background: var(--holiday-ink);
  }
  [role='region'] {
    margin: 0 14px;
    padding: 12px 0 14px;
    border-top: 1px solid var(--line);
  }
  ul {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px 16px;
    margin: 0;
    padding: 0;
  }
  li {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 12px;
    line-height: 1.4;
  }
  section + section,
  p {
    margin-top: 14px;
  }
  p {
    font-size: 12px;
    color: var(--muted);
    line-height: 1.5;
  }

  @media (max-width: 550px) {
    ul {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`,kt=A.I4.span`
  ${R}
  display: grid;
  place-items: center;
  flex: 0 0 33px;
  height: 24px;
  border: 1px solid var(--line);
  border-radius: 5px;
  font-size: 11px;
  font-weight: 550;
  text-align: center;

  &.holiday {
    border-color: color-mix(in srgb, var(--holiday-ink) 24%, var(--holiday-bg));
  }
  &.missing {
    ${H}
  }
`,Ct=Object.entries(T._k),zt=[["weekend","Weekend"],["today","Today"],["anchor","Selected date"],["selected","Selected date range"],["outside","Day in an adjacent month"],["missing","No such date in this month"]];function It(){const{t:e}=(0,E.Ym)(),t=(0,S.useId)(),[n,a]=(0,S.useState)(!1),r=(new Date).getDate();return(0,$.jsxs)(jt,{children:[(0,$.jsxs)("button",{type:"button","aria-expanded":n,"aria-controls":t,onClick:()=>{a(e=>!e)},children:[(0,$.jsx)(wt.A,{size:18}),(0,$.jsx)("span",{className:"label",children:e("Legend")}),!n&&(0,$.jsx)("span",{className:"swatches","aria-hidden":!0,children:Ct.map(([e])=>(0,$.jsx)("span",{"data-holiday-kind":e},e))}),(0,$.jsx)(L.A,{size:16})]}),(0,$.jsxs)("div",{role:"region",id:t,"aria-label":e("Legend"),hidden:!n,children:[(0,$.jsxs)("section",{children:[(0,$.jsx)("h3",{children:e("Holidays and schedule changes")}),(0,$.jsx)("ul",{children:Ct.map(([t,n])=>(0,$.jsxs)("li",{children:[(0,$.jsx)(kt,{"aria-hidden":!0,className:"holiday","data-holiday-kind":t,children:r}),(0,$.jsx)("span",{children:e(n)})]},t))})]}),(0,$.jsxs)("section",{children:[(0,$.jsx)("h3",{children:e("Calendar markings")}),(0,$.jsx)("ul",{children:zt.map(([t,n])=>(0,$.jsxs)("li",{children:[(0,$.jsx)(kt,{"aria-hidden":!0,className:t,children:"missing"!==t&&(0,$.jsx)("span",{className:"day-number",children:r})}),(0,$.jsx)("span",{children:e(n)})]},t))})]}),(0,$.jsx)("p",{children:e("In Timeline, the label color shows the day type. Event colors come from their primary category.")})]})]})}var Mt=n(4852);const Nt=A.I4.main`
  --date-width: 88px;
  --gap: 16px;
  flex: 1;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  padding-bottom: 60px;

  @media (max-width: 680px) {
    --date-width: 40px;
    --gap: 10px;
  }
`,St=A.I4.header`
  background: var(--surface);
  border-bottom: 1px solid var(--line);
  position: sticky;
  top: 0;
  z-index: 1;

  .timeline-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 56px;
  }

  h2 {
    font-size: 18px;
    font-weight: 620;
    letter-spacing: -0.4px;
  }
  h2.timeline-current {
    color: var(--accent);
  }
  h2 button {
    display: inline-flex;
    gap: 5px;
    align-items: center;
    letter-spacing: inherit;
    font: inherit;
  }
  h2 button:hover {
    color: var(--accent);
  }
  h2 svg {
    color: var(--muted);
  }
  h2 span {
    color: var(--muted);
    font-weight: 400;
  }
`,$t=A.I4.div`
  width: min(700px, calc(100% - 48px));
  margin-inline: auto;

  &.timeline-empty {
    padding: 16px 0 16px calc(var(--date-width) + var(--gap));
    color: var(--muted);
  }

  @media (max-width: 680px) {
    width: calc(100% - 28px);
  }
`,At=(0,A.I4)($t)`
  ${T.Tn}
  display: grid;
  grid-template-columns: var(--date-width) minmax(0, 1fr);
  &:has(.timeline-add) {
    grid-template-columns: var(--date-width) minmax(0, 1fr) auto;
  }
  gap: var(--gap);
  padding: 18px 0;
  scroll-margin-top: 57px;

  & + & {
    border-top: 1px solid var(--line);
  }
  .timeline-date {
    align-self: start;
  }
  button.timeline-date:hover {
    color: var(--accent);
  }
  time {
    display: flex;
    flex-direction: column;
    align-items: var(--date-align);
    gap: 4px;
  }
  time small {
    text-transform: uppercase;
    font-size: calc(11px + var(--date-font-offset));
    letter-spacing: 0.5px;
    color: var(--muted);
    font-weight: 600;
  }
  time strong {
    font-size: calc(18px + var(--date-font-offset));
    font-weight: 600;
    line-height: 40px;
    border-radius: 50%;
    text-align: center;
  }
  time[aria-current] strong {
    width: 40px;
    background: var(--accent);
    color: var(--on-accent);
  }
  &:has(time[aria-current]) .timeline-add {
    background: var(--ink);
    color: var(--surface);
  }
  .timeline-add:hover {
    background: var(--accent);
    color: var(--on-accent);
  }

  @media (max-width: 680px) {
    padding-block: 14px;
  }
`,Dt=A.I4.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 9px;
  color: var(--muted);
  line-height: 1.45;
  overflow-wrap: anywhere;

  .timeline-current {
    color: var(--accent);
    font-size: 12px;
    font-weight: 550;
  }
  .timeline-holiday {
    color: var(--holiday-ink);
  }
`,Et=A.I4.button.attrs(({$color:e})=>({style:{"--color":e}}))`
  text-align: left;
  cursor: pointer;
  padding: 9px 12px;
  border-radius: 7px;
  background: color-mix(in srgb, var(--color) 10%, var(--surface));
  box-shadow: inset 3px 0 var(--color);

  &:hover {
    background: color-mix(in srgb, var(--color) 18%, var(--surface));
  }
  strong {
    display: block;
    color: var(--ink);
    font-size: calc(15px + var(--event-font-offset));
    font-weight: 500;
  }
  span {
    font-size: calc(13px + var(--event-font-offset));
  }

  @media (max-width: 680px) {
    padding: 8px 10px;
  }
`,Yt=A.I4.button`
  display: inline-flex;
  align-self: center;
  align-items: center;
  gap: 4px;
  justify-content: center;
  padding: 0 12px;
  height: 32px;
  border-radius: 20px;
  font-weight: 520;
  background: var(--soft);
  color: var(--ink);

  @media (max-width: 680px) {
    padding: 0;
    width: 34px;
    height: 34px;
    span {
      display: none;
    }
  }
`;function Ot({anchor:e,events:t,categories:n,holidays:a,onDate:r,onOpenMonth:i,onOpenDay:o,onEdit:s,onCreate:l,showWeekdays:c,readOnly:m}){const{t:g,formatDate:x,categoryName:f}=(0,E.Ym)(),[y,v]=(0,S.useState)(),w=y?.month===e?y.focus:d(e),{board:k,onScroll:C}=ae(e,"timeline",e=>{v({month:e,focus:w}),r(e)}),z=e.getFullYear(),I=new Date,M=d(I),N=d((0,u.f)(I,1)),A=(0,S.useMemo)(()=>function(e,t,n,a,r,i){const o=new Date(Math.max(1e3,e-1),0,1),s=new Date(Math.min(9999,e+1),11,1);return(0,b.i)({start:o,end:s}).map(e=>{const o=d(e),s=d((0,j.p)(e)),l=new Map;for(const e of[r,i,t,...a.keys()])e>=o&&e<=s&&l.set(e,[]);for(const e of n){if(e.end<o||e.start>s)continue;const t=l.has(r)&&e.start<=r&&e.end>=r?r:e.start<o?o:e.start,n=l.get(t)??[];n.push(e),l.set(t,n)}for(const e of l.values())e.sort(h);return{month:e,first:o,days:l,dates:[...l.keys()].sort()}})}(z,w,t,a,M,N),[z,w,t,a,M,N]),Y=(0,S.useMemo)(()=>new Map(n.map(e=>[e.id,e])),[n]),T=ge();return(0,$.jsx)(Nt,{ref:k,onScroll:C,className:"calendar-timeline","aria-label":g("timeline calendar"),tabIndex:0,children:A.map(({month:n,first:r,days:d,dates:u})=>{const h=x(n,"MMMM yyyy"),y=g("Add event in {{month}}",{month:h}),v=(0,O.t)(n,e);return(0,$.jsxs)("section",{"aria-label":h,"data-calendar-row":r,"data-current-period":v||void 0,children:[(0,$.jsx)(St,{children:(0,$.jsxs)($t,{className:"timeline-content",children:[(0,$.jsx)("h2",{className:d.has(M)?"timeline-current":void 0,children:(0,$.jsxs)("button",{title:g("Open {{month}} in month view",{month:h}),onClick:()=>{i(v?e:n)},children:[x(n,"MMMM")," ",(0,$.jsx)("span",{children:n.getFullYear()}),(0,$.jsx)(Te.A,{size:15})]})}),!m&&(0,$.jsx)(D.ep,{"aria-label":y,title:y,onClick:()=>{l(r)},children:(0,$.jsx)(Mt.A,{size:16})})]})}),!u.length&&(0,$.jsx)($t,{className:"timeline-content timeline-empty",children:g("Nothing planned")}),u.map(e=>{const n=(0,p.H)(e),r=d.get(e)??[],i=r.length>0||t.some(t=>t.start<=e&&e<=t.end),u=a.get(e),h=(0,$.jsxs)("time",{dateTime:e,"aria-current":e===M?"date":void 0,children:[c&&(0,$.jsx)("small",{children:x(n,"EEE")}),(0,$.jsx)("strong",{children:n.getDate()})]});return(0,$.jsxs)(At,{className:"timeline-content timeline-day","data-timeline-date":e,"data-holiday-kind":u?.kind,children:[i?(0,$.jsx)("button",{className:"timeline-date","aria-haspopup":"dialog",onClick:()=>{o(e)},"aria-label":g("Events on {{date}}",{date:x(n,"MMMM d, yyyy")}),children:h}):h,(0,$.jsxs)(Dt,{className:"timeline-items",children:[e===M&&(0,$.jsx)("span",{className:"timeline-current",children:g("Today")}),e===N&&(0,$.jsx)("span",{className:"timeline-current",children:g("Tomorrow")}),u&&(0,$.jsx)("span",{className:"timeline-holiday",children:u.name}),!i&&!u&&(0,$.jsx)("span",{children:g("Nothing planned")}),r.map(e=>{const t=Y.get(e.categoryId),n=[...new Set([e.categoryId,...e.categoryIds??[]])].map(e=>Y.get(e)).filter(e=>void 0!==e).map(e=>f(e)),a=[T(e),...n].join(" · ");return(0,$.jsxs)(Et,{className:"timeline-event",$color:t?.color,"aria-label":e.title,"aria-description":a,onClick:()=>{s(e)},children:[(0,$.jsx)("strong",{children:e.title}),(0,$.jsx)("span",{children:a})]},e.id)})]}),!m&&(0,$.jsxs)(Yt,{className:"timeline-add","aria-label":g("Add event on {{date}}",{date:x(n,"MMMM d, yyyy")}),onClick:()=>{l(e)},children:[(0,$.jsx)(le.A,{size:14}),(0,$.jsx)("span",{children:g("Add")})]})]},e)})]},r)})})}var Tt=n(5197);function Ht(e,t){const n=document.elementFromPoint(e,t)?.closest("[data-track]");if(!n)return;const a="1"===getComputedStyle(n).getPropertyValue("--rotated").trim(),r=n.getBoundingClientRect(),i=a?(t-r.top)/r.height:(e-r.left)/r.width,o=Math.floor(i*Number(n.dataset.track));return n.querySelector(`[data-column="${String(o)}"]`)?.dataset.date}function Rt({event:e,action:t,origin:n},a){return e?"start"===t?{start:a<e.end?a:e.end,end:e.end}:"end"===t?{start:e.start,end:a>e.start?a:e.start}:function(e,t,n){const a=(0,c.m)((0,p.H)(n),(0,p.H)(t)),r=e=>d((0,u.f)((0,p.H)(e),a));return{...e,start:r(e.start),end:r(e.end)}}(e,n,a):{start:n<a?n:a,end:n>a?n:a}}function Ft({events:e,create:t,change:n,schedule:a}){const[r,i]=(0,S.useState)(null);return{selection:r,gestureProps:(0,Tt.i3)(({event:r,target:o,initial:s,memo:l,intentional:d,xy:c,last:p,canceled:u,tap:h})=>{if("pointerdown"===r.type){if(!("button"in r&&0===r.button&&o instanceof Element))return;const t=o.closest("[data-idea-id]")?.dataset.ideaId;if(t)return{ideaId:t,origin:"",action:"idea"};if(!o.closest("[data-track]")||o.closest("[data-more]"))return;const n=Ht(...s);if(!n)return;const a=o.closest("[data-event-id]")?.dataset.eventId;return{origin:n,action:o.closest("[data-edge]")?.dataset.edge??"move",event:e.find(e=>e.id===a)}}if(!l)return;if(h||u||"pointercancel"===r.type||"lostpointercapture"===r.type)return void i(null);if(!d)return;const m=Ht(...c);if(p){if(i(null),!m)return;if(l.ideaId)return void a(l.ideaId,m);const e=Rt(l,m);return void(l.event?l.event.start===e.start&&l.event.end===e.end||n({...l.event,...e}):t(e))}i(m?l.ideaId?{start:m,end:m}:Rt(l,m):null)},{triggerAllEvents:!0,eventOptions:{capture:!0},filterTaps:!0,pointer:{keys:!1,capture:!1},threshold:4})()}}},7818(e,t,n){function a(e,t){if(t.excludedGoalIds?.includes(e.id))return!1;if(t.includedGoalIds?.includes(e.id))return!0;if(e.categoryIds.some(e=>t.categoryId===e||t.categoryIds?.includes(e)))return!0;const n=t.title.toLowerCase();return e.keywords.some(e=>e.trim()&&n.includes(e.trim().toLowerCase()))}n.d(t,{n:()=>ke,p:()=>a});var r=n(4405),i=n(1394),o=n(5413),s=n(5896),l=n(6172),d=n(6304),c=n(9821),p=n(2718),u=n(4352),h=n(7763),m=n(1580),g=n(4501),x=n(7058),f=n(228),y=n(4169);function v(e,t){return!(10!==e.length||10!==t.length||e<"1000-01-01"||t>"9999-12-31")&&(e<=t&&(0,i.H)(t)<(0,o.e)((0,i.H)(e),100))}function b(e,t){return{start:(0,s.x)(e,{representation:"date"}),end:(0,s.x)(t,{representation:"date"})}}function w(e,t,n){if(!Number.isInteger(t)||t<1||t>36600)return{start:e,end:""};const a=(0,i.H)(e),r="day"===n||"week"===n?(0,l.f)(a,t*("day"===n?1:7)):(0,d.P)(a,t*{month:1,quarter:3,year:12}[n]);return b(a,(0,c.e)(r,1))}function j(e,t){const n=(0,i.H)(t);switch(e.period){case"day":return{start:t,end:t};case"week":return b((0,p.k)(n,{weekStartsOn:1}),(0,u.$)(n,{weekStartsOn:1}));case"month":return b((0,h.w)(n),(0,m.p)(n));case"quarter":return b((0,g.a)(n),(0,x.j)(n));case"year":return b((0,f.D)(n),(0,y.Q)(n));case"custom":return{start:e.start??t,end:e.end??t}}}var k=n(5407);function C(e,t,n){const{start:o,end:s}=j(e,n);if("custom"===e.period&&!v(o,s))return 0;const l=t.filter(t=>a(e,t)),d=(0,k.pb)(l,o,s);if("events"===e.unit)return d.length;let c=0,p="";for(const e of d.sort((e,t)=>e.start.localeCompare(t.start))){const t=e.start<o?o:e.start,n=e.end>s?s:e.end;n<=p||(c+=t<=p?(0,r.m)((0,i.H)(n),(0,i.H)(p)):(0,r.m)((0,i.H)(n),(0,i.H)(t))+1,p=n)}return c}function z(e,t,n,a){if("active"!==e.status)return e.status;if(t>=e.target)return"completed";const{start:r,end:i}=j(e,n);return a<r?"upcoming":a>i?"ended":"active"}function I(e,t,n,a){const r=C(e,t,n);return{goal:e,count:r,status:z(e,r,n,a)}}var M=n(4848),N=n(6540),S=n(7792),$=n(5107),A=n(697),D=n(8267),E=n(800),Y=n(1879),O=n(2708);function T(e,t,n){return"events"===t?e("{{count}} events",{count:n,defaultValue_one:"1 event"}):e("{{count}} days",{count:n,defaultValue_one:"1 day"})}function H(e,t,n,a,o){const{days:s,remaining:l,perWeek:d}=function(e,t,n,a){const{start:o,end:s}=j(e,n),l=a>o?a:o,d=Math.max(0,(0,r.m)((0,i.H)(s),(0,i.H)(l))+1),c=Math.max(0,e.target-t);return{days:d,remaining:c,perWeek:d>0?Math.ceil(7*c/d):0}}(t,n,a,o);if("archived"===t.status)return e("Archived");if("paused"===t.status)return e("Paused");if(!l)return e("Target reached");if(!s)return e("Period ended");const c=e("{{count}} days left",{count:s,defaultValue_one:"1 day left"});if("days"===t.unit&&l>s)return`${c} · ${e("Too few days left to reach the target")}`;if(s<=7)return`${c} · ${e("{{amount}} to go",{amount:l})}`;return`${c} · ${e("Aim for {{amount}} a week",{amount:T(e,t.unit,d)})}`}function R(e,t,n){const{start:a,end:r}=j(e,t);if(a===r)return n((0,i.H)(a),"MMM d, yyyy");if("year"===e.period)return a.slice(0,4);if("month"===e.period)return n((0,i.H)(a),"MMMM yyyy");const o=a.slice(0,4)===r.slice(0,4);return`${n((0,i.H)(a),o?"MMM d":"MMM d, yyyy")} – ${n((0,i.H)(r),"MMM d, yyyy")}`}function F(e,{unit:t,target:n},a){return"events"===t?e("{{completed}} of {{count}} events",{completed:a,count:n,defaultValue_one:"{{completed}} of 1 event"}):e("{{completed}} of {{count}} days",{completed:a,count:n,defaultValue_one:"{{completed}} of 1 day"})}const q=D.I4.div`
  background: var(--soft);
  border-radius: 8px;
  padding: 10px 12px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;

  strong {
    display: block;
    color: var(--ink);
    font-weight: 600;
  }
`;function G({goal:e,events:t,anchor:n,today:a,error:r}){const{t:i,formatDate:o}=(0,Y.Ym)(),s=r?0:C(e,t,n);return(0,M.jsx)(q,{className:"goals-preview","aria-live":"polite",children:r?i(r):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)("strong",{children:[F(i,e,s)," · ",R(e,n,o)]}),H(i,e,s,n,a)]})})}var L=n(5773);const W=D.I4.fieldset`
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;

  legend {
    padding: 0;
    margin-bottom: 7px;
    font-size: 13px;
    font-weight: 500;
  }
`,U=D.I4.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;

  button {
    display: flex;
    align-items: center;
    gap: 6px;
    background: var(--surface);
    color: var(--ink);
    border: 1px solid var(--line);
    border-radius: 7px;
    font-size: 12px;
    padding: 6px 9px;
    overflow-wrap: anywhere;
  }

  button:hover {
    border-color: var(--accent);
  }

  button[aria-pressed='true'] {
    background: color-mix(in srgb, var(--accent) 8%, var(--surface));
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 50%, var(--line));
  }
`;function _({categories:e,selected:t,onChange:n}){const{t:a,categoryName:r}=(0,Y.Ym)();return(0,M.jsxs)(W,{className:"goals-categories",children:[(0,M.jsx)("legend",{children:a("Categories")}),(0,M.jsx)(U,{className:"goals-categories-list",children:e.map(e=>{const{id:a,color:i}=e,o=t.includes(a);return(0,M.jsxs)("button",{type:"button","aria-pressed":o,onClick:()=>{n(o?t.filter(e=>e!==a):[...t,a])},children:[(0,M.jsx)(E.Xi,{as:"span",$color:i}),r(e),o&&(0,M.jsx)(L.A,{size:12,strokeWidth:3})]},a)})})]})}const B=D.I4.div`
  grid-column: 1 / -1;

  small {
    display: block;
    margin-top: 7px;
    color: var(--muted);
    font-size: 12px;
  }
`;function P(e,t){const{mode:n,start:a,end:r,unit:i,length:o}=e;return"custom"===n?{period:"custom",start:a,end:r}:"this"===n?{period:"custom",...j({period:i},t)}:"next"===n?{period:"custom",...w(t,Number(o),i)}:{period:n}}function V({value:e,onChange:t}){const{t:n}=(0,Y.Ym)(),{mode:a,unit:r,length:i,start:o,end:s}=e,l="next"===a?E.pm:"div",d="next"===a?Number(i):1;return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(E.tf,{children:[n("Period"),(0,M.jsxs)("select",{value:a,onChange:n=>{t({...e,mode:n.target.value})},children:[(0,M.jsx)("option",{value:"this",children:n("This")}),(0,M.jsx)("option",{value:"next",children:n("In the next")}),(0,M.jsxs)("optgroup",{label:n("Every"),children:[(0,M.jsx)("option",{value:"year",children:n("Yearly")}),(0,M.jsx)("option",{value:"quarter",children:n("Quarterly")}),(0,M.jsx)("option",{value:"month",children:n("Monthly")}),(0,M.jsx)("option",{value:"week",children:n("Weekly")}),(0,M.jsx)("option",{value:"day",children:n("Daily")})]}),(0,M.jsx)("option",{value:"custom",children:n("Custom dates")})]})]}),"custom"===a&&(0,M.jsxs)(B,{className:"goals-range",as:E.pm,children:[(0,M.jsxs)(E.tf,{children:[n("Start date"),(0,M.jsx)("input",{type:"date",required:!0,value:o,min:"1000-01-01",max:"9999-12-31",onChange:n=>{t({...e,start:n.target.value})}})]}),(0,M.jsxs)(E.tf,{children:[n("End date"),(0,M.jsx)("input",{type:"date",required:!0,value:s,min:o,max:"9999-12-31",onChange:n=>{t({...e,end:n.target.value})}})]})]}),("this"===a||"next"===a)&&(0,M.jsxs)(B,{className:"goals-range",children:[(0,M.jsxs)(l,{children:["next"===a&&(0,M.jsxs)(E.tf,{children:[n("Length"),(0,M.jsx)("input",{required:!0,type:"number",min:1,max:36600,value:i,onChange:n=>{t({...e,length:n.target.value})}})]}),(0,M.jsxs)(E.tf,{children:[n("Time unit"),(0,M.jsxs)("select",{value:r,onChange:n=>{t({...e,unit:n.target.value})},children:[(0,M.jsx)("option",{value:"day",children:n("Days",{count:d,defaultValue_one:"Day"})}),(0,M.jsx)("option",{value:"week",children:n("Weeks",{count:d,defaultValue_one:"Week"})}),(0,M.jsx)("option",{value:"month",children:n("Months",{count:d,defaultValue_one:"Month"})}),(0,M.jsx)("option",{value:"quarter",children:n("Quarters",{count:d,defaultValue_one:"Quarter"})}),(0,M.jsx)("option",{value:"year",children:n("Years",{count:d,defaultValue_one:"Year"})})]})]})]}),(0,M.jsx)("small",{children:n("next"===a?"Saved as fixed dates starting today.":"Saved as fixed dates.")})]})]})}function X(){const{t:e}=(0,Y.Ym)();return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("option",{value:"active",children:e("Active")}),(0,M.jsx)("option",{value:"paused",children:e("Paused")}),(0,M.jsx)("option",{value:"archived",children:e("Archived")})]})}const Q=(0,D.I4)(E.hp)`
  &.form-stack {
    gap: 13px;
  }
  .goals-delete {
    margin-right: auto;
  }
`,Z=D.I4.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  .field,
  input {
    min-width: 0;
  }
  &:lang(ru) {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  }

  @media (max-width: 380px) {
    &:lang(ru) {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`,K=D.I4.p`
  margin-top: -6px;
  color: var(--muted);
  font-size: 12px;
`,J=D.I4.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 530;

  input {
    background: transparent;
    border: 1px solid var(--control-line);
    padding: 2px;
    width: 34px;
    height: 28px;
    cursor: pointer;
    border-radius: 6px;
  }

  button {
    color: var(--accent);
    font-size: 12px;
  }
  button:disabled {
    color: var(--muted);
    opacity: 1;
  }
`;function ee(e,t,n,a){const r=function(e,t,n){const{title:a,target:r,unit:i,period:o,status:s,categoryIds:l,words:d,notes:c,color:p}=t;return{id:e,title:a.trim(),target:Number(r),unit:i,status:s,categoryIds:l,keywords:[...new Set(d.split(",").map(e=>e.trim()).filter(Boolean))],...P(o,n),...c.trim()&&{notes:c.trim()},...p&&{color:p}}}(e,t,n),i=r.categoryIds.length>0||r.keywords.length>0,o=function({period:e,start:t="",end:n="",target:a}){return"custom"!==e||v(t,n)?!Number.isSafeInteger(a)||a<1?"Enter a whole number of at least one.":void 0:"Choose a valid interval shorter than 100 years."}(r),s=!!r.title&&!o;return{draft:r,error:o,hasRules:i,canSave:s,save:function(e){e.preventDefault(),s&&a({...r,id:r.id||crypto.randomUUID()})}}}function te(e,{color:t,categoryIds:n}){return t??e.find(e=>n.includes(e.id))?.color??"#6255d9"}const ne={id:"",title:"",target:12,unit:"events",status:"active",period:"year",categoryIds:[],keywords:[]};function ae({goal:e,categories:t,events:n,anchor:a,onClose:r,onSave:i,onDelete:o}){const{t:s}=(0,Y.Ym)(),l=e??ne,[d,c]=(0,N.useState)(()=>function(e,t,n){const{title:a,target:r,unit:i,status:o,categoryIds:s,keywords:l,notes:d="",color:c}=e,p={mode:e.period,unit:"week",length:"3",...j(e,n)};return{title:a,target:String(r),unit:i,status:o,period:p,notes:d,color:c,words:l.join(", "),categoryIds:s.filter(e=>t.some(t=>t.id===e))}}(l,t,a)),[p,u]=(0,N.useState)(null),{title:h,target:m,unit:g,status:x,categoryIds:f,period:y,words:v,notes:b,color:w}=d,C=(0,k.bO)(new Date),{draft:z,error:I,hasRules:S,canSave:$,save:A}=ee(l.id,d,C,i);function D(e){c(t=>({...t,...e}))}return p?(0,M.jsx)(E.lG,{title:s("Delete goal?"),onClose:r,children:(0,M.jsxs)(E.hp,{as:"div",children:[(0,M.jsx)("p",{className:"goals-delete-text",children:s("Delete “{{name}}”? Your calendar events will stay in place.",{name:p.title})}),(0,M.jsxs)(E.Qz,{children:[(0,M.jsx)(E.iY,{onClick:()=>{u(null)},children:s("Cancel")}),(0,M.jsx)(E.iY,{className:"btn-danger",onClick:()=>{o(p.id)},children:s("Delete goal")})]})]})}):(0,M.jsx)(E.lG,{title:s(e?"Edit goal":"New goal"),onClose:r,children:(0,M.jsxs)(Q,{className:"goals-editor",onSubmit:A,children:[(0,M.jsxs)(E.tf,{children:[s("Goal name"),(0,M.jsx)("input",{"data-focus":!0,required:!0,value:h,onChange:e=>{D({title:e.target.value})},placeholder:s("Date nights")})]}),(0,M.jsx)(G,{goal:z,anchor:a,events:n,today:C,error:I}),(0,M.jsxs)(Z,{className:"goals-fields",children:[(0,M.jsxs)(E.tf,{children:[s("Target"),(0,M.jsx)("input",{required:!0,type:"number",min:1,max:Number.MAX_SAFE_INTEGER,value:m,onChange:e=>{D({target:e.target.value})}})]}),(0,M.jsxs)(E.tf,{children:[s("Count"),(0,M.jsxs)("select",{value:g,onChange:e=>{D({unit:e.target.value})},children:[(0,M.jsx)("option",{value:"events",children:s("Events")}),(0,M.jsx)("option",{value:"days",children:s("Unique days")})]})]}),(0,M.jsxs)(E.tf,{children:[s("Status"),(0,M.jsx)("select",{value:x,onChange:e=>{D({status:e.target.value})},children:(0,M.jsx)(X,{})})]}),(0,M.jsx)(V,{value:y,onChange:e=>{D({period:e})}})]}),t.length>0&&(0,M.jsx)(_,{categories:t,selected:f,onChange:e=>{D({categoryIds:e})}}),(0,M.jsxs)(E.tf,{children:[s("Title keywords"),(0,M.jsx)("input",{value:v,onChange:e=>{D({words:e.target.value})},placeholder:s("Dinner, movie, concert")})]}),(0,M.jsx)(K,{className:"goals-rules",children:s(S?"Matches any selected category or title keyword. Override on individual events.":"Add events by hand, or select categories or keywords to count them automatically.")}),(0,M.jsxs)(J,{className:"goals-color",children:[(0,M.jsxs)(E.MR,{as:"label",children:[s("Color"),(0,M.jsx)("input",{type:"color","aria-label":s("Goal color"),value:te(t,d),onChange:e=>{D({color:e.target.value})}})]}),(0,M.jsx)("button",{type:"button",onClick:()=>{D({color:void 0})},disabled:!w,children:s(w?"Use category color":"From its category")})]}),(0,M.jsxs)(E.tf,{children:[s("Notes"),(0,M.jsx)("textarea",{rows:2,placeholder:s("Add a note…"),value:b,onChange:e=>{D({notes:e.target.value})}})]}),(0,M.jsxs)(E.Qz,{children:[e&&(0,M.jsx)(E.ep,{type:"button",className:"goals-delete",title:s("Delete goal"),"aria-label":s("Delete goal"),onClick:()=>{u(e)},children:(0,M.jsx)(O.A,{size:16})}),(0,M.jsx)(E.iY,{type:"button",onClick:r,children:s("Cancel")}),(0,M.jsx)(E.iY,{className:"btn-primary",disabled:!$,children:s("Save goal")})]})]})})}var re=n(846),ie=n(8504);const oe=[{status:"active",label:"In progress"},{status:"upcoming",label:"Upcoming"},{status:"paused",label:"Paused"},{status:"completed",label:"Completed"},{status:"ended",label:"Ended"},{status:"archived",label:"Archived"}];function se(e){return oe.find(t=>t.status===e)?.label??e}const le=(0,D.I4)(E.mp)`
  small {
    font-size: 11px;
    color: var(--muted);
  }
  svg {
    color: var(--accent);
  }
`,de=(0,D.I4)(re.JU)`
  padding: 7px 9px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
`,ce=(0,D.I4)(re.H_)`
  display: grid;
  grid-template-columns: 16px 1fr auto;
  gap: 6px;
  align-items: center;
  border-radius: 6px;
  padding: 9px;
  cursor: pointer;
  outline: 0;
`;function pe({summaries:e,selected:t,onChange:n}){const{t:a}=(0,Y.Ym)();return(0,M.jsxs)(re.bL,{children:[(0,M.jsx)(E.ep,{as:re.l9,"aria-label":a("Filter goals by status"),title:a("Filter goals by status"),children:(0,M.jsx)(ie.A,{size:15})}),(0,M.jsx)(re.ZL,{children:(0,M.jsxs)(le,{className:"menu goals-filter",sideOffset:6,align:"start",children:[(0,M.jsx)(de,{children:a("Show goals")}),oe.map(({status:r,label:i})=>(0,M.jsxs)(ce,{"aria-label":a(i),checked:t.includes(r),onSelect:e=>{e.preventDefault()},onCheckedChange:e=>{n(e?[...t,r]:t.filter(e=>e!==r))},children:[(0,M.jsx)("span",{children:(0,M.jsx)(re.VF,{children:(0,M.jsx)(L.A,{size:14})})}),a(i),(0,M.jsx)("small",{children:e.filter(e=>e.status===r).length})]},r))]})})]})}const ue=D.I4.button`
  display: block;
  text-align: left;
  font-size: 13px;

  ${({$expanded:e})=>e?D.AH`
          border: 1px solid var(--line);
          background: var(--surface);
          margin: 7px 0 0;
          width: 100%;
          padding: 14px;
          border-radius: 10px;
          color: var(--ink);

          &:hover {
            border-color: var(--accent);
          }
        `:D.AH`
          border-radius: 7px;
          padding: 8px;
          width: calc(100% + 16px);
          margin: 0 -8px;

          &:hover {
            background: var(--soft);
          }
        `}
`,he=D.I4.span`
  display: flex;
  align-items: center;
  gap: 6px;
  line-height: 18px;

  small {
    font-size: 11px;
    color: var(--muted);
  }

  .goals-item-count {
    color: var(--muted);
    flex-shrink: 0;
    font-size: 11px;
    font-variant-numeric: tabular-nums;
  }
`,me=D.I4.span`
  min-width: 0;
  color: var(--ink);
  overflow: hidden;
  text-overflow: ellipsis;
  margin-right: auto;
  white-space: ${({$expanded:e})=>e?"normal":"nowrap"};
  font-weight: ${({$expanded:e})=>e?600:"inherit"};
  overflow-wrap: anywhere;
`,ge=D.I4.span`
  display: block;
  border-radius: 4px;
  height: 4px;
  margin-top: 6px;
  background: var(--line);
`,xe=D.I4.span.attrs(({$color:e,$ratio:t})=>({style:{backgroundColor:e,width:`${String(100*Math.min(t,1))}%`}}))`
  display: block;
  border-radius: inherit;
  height: 100%;
`,fe=D.I4.span`
  display: grid;
  gap: 4px;
  margin-top: 10px;
  font-size: 12px;
  color: var(--muted);

  .goals-item-notes {
    color: var(--ink);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    line-height: 1.5;
  }
`;function ye({summary:e,categories:t,anchor:n,expanded:a,onEdit:r,readOnly:i}){const{t:o,formatDate:s}=(0,Y.Ym)(),{goal:l,count:d,status:c}=e,p=l.color??t.find(e=>l.categoryIds.includes(e.id))?.color??"var(--accent)",u=Math.max(0,l.target-d),h=R(l,n,s),m=`${F(o,l,d)} · ${h}`,g=o(se(c));return(0,M.jsxs)(ue,{className:"goals-item",$expanded:a,title:`${l.title} · ${m} · ${g}`,"aria-label":o(a||i?"Open {{name}}, {{progress}}":"Edit {{name}}, {{progress}}",{name:l.title,progress:m}),onClick:r,children:[(0,M.jsxs)(he,{className:"goals-item-main",children:[(0,M.jsx)(me,{className:"goals-item-title",$expanded:a,children:l.title}),!a&&"active"!==c&&"completed"!==c&&(0,M.jsx)("small",{children:g}),d>=l.target&&(0,M.jsx)(L.A,{size:13,color:p,strokeWidth:3}),(0,M.jsxs)("span",{className:"goals-item-count",children:[d," / ",l.target]})]}),(0,M.jsx)(ge,{className:"goals-item-track",children:(0,M.jsx)(xe,{$color:p,$ratio:d/l.target})}),a&&(0,M.jsxs)(fe,{className:"goals-item-details",children:[(0,M.jsxs)("span",{children:[h," · ",o("{{amount}} to go",{amount:T(o,l.unit,u)})]}),(0,M.jsx)("span",{children:H(o,l,d,n,(0,k.bO)(new Date))}),l.notes&&(0,M.jsx)("span",{className:"goals-item-notes",children:l.notes})]})]})}const ve=D.I4.div`
  display: grid;
  gap: 20px;
  color: var(--muted);

  .btn {
    color: var(--ink);
  }

  h3 {
    display: flex;
    justify-content: space-between;
    margin: 0 0 6px;
    font-size: 12px;
    font-weight: 550;
  }
`;function be({summaries:e,categories:t,anchor:n,onEdit:a,readOnly:r}){const{t:i}=(0,Y.Ym)();return(0,M.jsxs)(ve,{className:"goals-panel",children:[!r&&(0,M.jsxs)(E.iY,{onClick:()=>{a("new")},children:[(0,M.jsx)(A.A,{size:16}),i("New goal")]}),!e.length&&(0,M.jsx)("p",{children:i(r?"No goals yet":"Set a target to track your progress with calendar events.")}),oe.map(({status:r,label:o})=>{const s=e.filter(e=>e.status===r);return s.length?(0,M.jsxs)("section",{"aria-label":i(o),children:[(0,M.jsxs)("h3",{children:[i(o)," ",(0,M.jsx)("span",{children:s.length})]}),s.map(e=>(0,M.jsx)(ye,{summary:e,categories:t,anchor:n,expanded:!0,onEdit:()=>{a(e.goal)}},e.goal.id))]},r):null})]})}const we=(0,D.I4)(E.MR)`
  &[aria-expanded='false'] svg:last-child {
    transform: rotate(-90deg);
  }
`,je=D.I4.button`
  display: block;
  border-radius: 7px;
  text-align: left;
  padding: 8px;
  width: calc(100% + 16px);
  margin: 0 -8px;
  font-size: 13px;
  color: var(--muted);

  &:is(button):hover {
    background: var(--soft);
    color: var(--accent);
  }
`;function ke({goals:e,events:t,categories:n,anchor:a,onChange:r,readOnly:i}){const{t:o,formatDate:s}=(0,Y.Ym)(),[l,d]=(0,N.useState)(!0),[c,p]=(0,N.useState)(["active","upcoming","completed","ended"]),[u,h]=(0,N.useState)(null),m=(0,k.bO)(new Date),g=(0,N.useMemo)(()=>e.map(e=>I(e,t,a,m)),[e,t,a,m]),x=g.filter(e=>c.includes(e.status)),f=i&&u&&"new"!==u?g.find(e=>e.goal.id===u.id):void 0;return(0,M.jsxs)("section",{className:"goals","aria-label":o("Goals"),children:[(0,M.jsxs)(E.iF,{children:[(0,M.jsx)("h2",{children:(0,M.jsxs)(we,{as:"button",className:"goals-toggle","aria-expanded":l,onClick:()=>{d(!l)},children:[(0,M.jsx)(S.A,{size:16}),o("Goals"),(0,M.jsx)($.A,{size:12})]})}),(0,M.jsxs)(E.MR,{className:"goals-tools",children:[(0,M.jsx)(E.xW,{"aria-label":o("Show all goals"),title:o("Show all goals"),disabled:x.length===g.length,onClick:()=>{p(oe.map(e=>e.status))},children:o("Show all")}),e.length>0&&(0,M.jsx)(pe,{summaries:g,selected:c,onChange:p}),!i&&(0,M.jsx)(E.ep,{"aria-label":o("Add goal"),title:o("Add goal"),onClick:()=>{h("new")},children:(0,M.jsx)(A.A,{size:16})}),(0,M.jsx)(E.Tl,{title:`${o("Goals")} · ${a.slice(0,4)}`,triggerLabel:o("Open Goals"),children:(0,M.jsx)(be,{summaries:g,anchor:a,categories:n,readOnly:i,onEdit:h})})]})]}),l&&x.map(e=>(0,M.jsx)(ye,{summary:e,readOnly:i,categories:n,anchor:a,onEdit:()=>{h(e.goal)}},e.goal.id)),l&&!x.length&&(e.length||i?(0,M.jsx)(je,{as:"p",children:e.length?o("No matching goals"):o("No goals yet")}):(0,M.jsx)(je,{className:"goals-empty",onClick:()=>{h("new")},children:o("Set a goal")})),f&&(0,M.jsxs)(k.dy,{title:o("Goal details"),entry:f.goal,categories:n,onClose:()=>{h(null)},children:[(0,M.jsxs)("div",{children:[(0,M.jsxs)("strong",{children:[F(o,f.goal,f.count)," · ",R(f.goal,a,s)]}),(0,M.jsx)("p",{children:o(se(f.status))}),"active"===f.goal.status&&(0,M.jsx)("small",{children:H(o,f.goal,f.count,a,m)})]}),!!f.goal.keywords.length&&(0,M.jsxs)("div",{children:[(0,M.jsx)("h4",{children:o("Title keywords")}),(0,M.jsx)("p",{children:f.goal.keywords.join(", ")})]})]}),!i&&u&&(0,M.jsx)(ae,{goal:"new"===u?null:u,categories:n,events:t,anchor:a,onClose:()=>{h(null)},onSave:function(n){r("new"===u?[...e,n]:e.map(e=>e.id===n.id?n:e));const{status:i}=I(n,t,a,m);c.includes(i)||p([...c,i]),d(!0),h(null)},onDelete:function(t){r(e.filter(e=>e.id!==t)),h(null)}})]})}}}]);