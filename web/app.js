'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state = {model:null, refs:[], all:[], selected:'T-02', filtered:[], filters:{}, rater:localStorage.getItem('ntn-rater') || 'John', page:'dashboard', request:0};
let toastTimer;
async function api(url, options = {}) {
  const response = await fetch(url, {...options, headers:{'Content-Type':'application/json','X-NTN-Local':'1',...options.headers}});
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || `Request failed: ${response.status}`);
  return body;
}
function toast(message) { const node=$('#toast'); node.textContent=message; node.classList.add('visible'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>node.classList.remove('visible'),5000); }
function badge(band, score=null) { return `<span class="badge tag ${esc(band.toLowerCase())}">${score===null?'':esc(score)+' · '}${esc(band)}</span>`; }
function notice(text, warning=false) {return `<div class="notice ${warning?'warning':''}"><span class="notice-icon" aria-hidden="true">${warning?'!':'i'}</span><p>${text}</p></div>`;}
function heading(subtitle,actions='') {
  return `<div class="page-heading"><div><h1>${esc(titles[state.page])}</h1>
    <p>${esc(subtitle)}</p></div><div class="actions">${actions}</div></div>`;
}
function stat(label,value,note) {return `<div class="stat"><div class="label">${esc(label)}</div><strong>${esc(value)}</strong><small>${esc(note)}</small></div>`;}
function options(items,current='',empty='Choose…') {return `<option value="">${esc(empty)}</option>`+items.map(x=>{const value=typeof x==='string'?x:x.id;const text=typeof x==='string'?x:`${x.id} · ${x.name}`;return `<option value="${esc(value)}"${value===current?' selected':''}>${esc(text)}</option>`;}).join('');}
function chips(items) {return `<div class="mapping-group">${items.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`;}
function queryString(){return new URLSearchParams(Object.entries(state.filters).filter(([,v])=>v)).toString();}
async function refreshAll(){state.all=(await api('/api/threats')).items;}

const paths={
 dashboard:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 catalogue:'M4 4h16v16H4z M4 9h16 M4 14h16 M9 9v11',
 architecture:'M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4 M6 16v-4h12v4',
 method:'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
 coverage:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8 11l3 3 5-6',
 consistency:'M16 21v-2a5 5 0 00-5-5H7a5 5 0 00-5 5v2 M13 7a4 4 0 11-8 0 4 4 0 018 0 M17 4q6 3 0 7 M18 14q4 1 4 7',
 sources:'M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1z M12 6v15',
 '6g':'M3 19L10 12l4 4 7-10 M14 6h7v7',
 applications:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
 review:'M15 4h4v17H5V4h4 M9 2h6v5H9z M8 13l3 3 5-6',
 right:'M5 12h14 M13 6l6 6-6 6',
 device:'M7 2h10q1 0 1 1v18q0 1-1 1H7q-1 0-1-1V3q0-1 1-1z M11 19h2',
 satellite:'M8 11l5-5 5 5-5 5z M5 10L1 6l5-5 4 4z M14 19l5-5 4 4-5 5z M8 14l2 2 M2 15q0 7 7 7 M5 15q0 4 4 4',
 gateway:'M4 3l15 15Q1 20 4 3Z M12 10l5-5 M17 3l2 2 M10 18l-2 4h8l-2-4',
 tower:'M8 22l4-16 4 16 M9 17h6 M9 3q-4 4 0 8 M15 3q4 4 0 8 M5 1Q0 7 5 13 M19 1q5 6 0 12',
 core:'M3 4h18v6H3z M3 14h18v6H3z M6 7h1 M6 17h1 M11 7h6 M11 17h6'
};
const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
const titles = {};
for(const a of $$('nav a')){
  titles[a.dataset.page]=a.textContent;
  a.insertAdjacentHTML('afterbegin',icon(a.dataset.page));
}
const routes={dashboard:renderDashboard, catalogue:renderCatalogue, architecture:renderArchitecture,
  method:renderMethod, coverage:renderCoverage, consistency:renderConsistency, sources:renderSources,
  '6g':renderSixG, applications:renderApplications};
function focusTarget(el, scroll=true){
  if(!el)return;
  el.focus({preventScroll:true});
  if(scroll)el.scrollIntoView({block:'nearest',inline:'nearest'});
}
function closeMenu(restore=true){
  if(!document.body.classList.contains('menu-open'))return;
  document.body.classList.remove('menu-open');
  $('#menu-toggle')?.setAttribute('aria-expanded','false');
  if(restore)focusTarget($('#menu-toggle'),false);
}
$('#menu-toggle')?.addEventListener('click',()=>{
  if(document.body.classList.contains('menu-open'))return closeMenu();
  document.body.classList.add('menu-open');
  $('#menu-toggle').setAttribute('aria-expanded','true');
  focusTarget($('nav a[aria-current]')||$('nav a'));
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.body.classList.contains('menu-open')){
    e.preventDefault();closeMenu();
  }
});
document.addEventListener('focusin',e=>{
  if(document.body.classList.contains('menu-open')&&!e.target.closest('#site-nav,#menu-toggle'))closeMenu(false);
});
matchMedia('(max-width: 800px)').addEventListener('change',()=>closeMenu(false));
let moveRouteFocus=false;
let navigation = 0, consistencyRequest=0, consistencyReady=false;
async function navigate() {
  const [page, params]=location.hash.slice(1).split('?');
  const target=new URLSearchParams(params);
  if(page==='main' && $('h1')){ $('#main').focus(); return; }
  const ticket=++navigation;
  state.request++;
  state.page=Object.hasOwn(routes,page)?page:'dashboard';
  if(state.page==='catalogue' && target.has('record')){state.selected=target.get('record');state.filters={};}
  const title=titles[state.page];
  document.title=title+' · S1 Observatory';
  $('#page-name').textContent=title;
  if($('#menu-current'))$('#menu-current').textContent=title;
  $$('nav a').forEach(a=>{
    const active=a.dataset.page===state.page;
    if(active) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const main=$('#main');
  main.setAttribute('aria-busy','true');
  try {
    closeMenu(false);
    await refreshAll();
    if(ticket!==navigation)return;
    await routes[state.page]();
    if(ticket===navigation){
      window.scrollTo(0,0);
      if(target.has('use'))focusTarget(document.getElementById(target.get('use')));
      else if(target.has('record'))focusTarget($('#threat-detail h2'));
      else if(moveRouteFocus)focusTarget($('#main'), false);
      moveRouteFocus=false;
    }
  } catch(error){
    if(ticket===navigation) $('#main').innerHTML=`<div class="loading-error"><h2>Could not load the workspace</h2><p>${esc(error.message)}</p><button class="secondary" data-action="reload">Try again</button></div>`;
  } finally {
    if(ticket===navigation)main.removeAttribute('aria-busy');
  }
}
function metric(page,key,label,value,total,note){
  return `<a class="metric progress-row" ${page==='catalogue'?'data-action="all-records"':''} href="#${page}">
    <span class="metric-title pr-label">${label}</span>
    <strong class="pr-num">${value} <small>/ ${total}</small></strong>
    <span class="pr-bar"><progress aria-label="${label}" max="${total||1}" value="${value}"></progress></span>
    <span>${esc(note)}</span></a>`;
}
async function renderDashboard(){
  const ticket=navigation, v=await api('/api/validation');
  if(ticket!==navigation||state.page!=='dashboard')return;
  const ranked=state.all.filter(t=>t.score!==null);
  const bands=['Critical','High','Medium','Low'];
  const nodes=[['device','Rural device'],['satellite','LEO relay'],['gateway','NTN gateway'],['tower','Ground gNB'],['core','5G Core']];
  $('#main').innerHTML=heading('Assess threats to rural 5G access through a transparent satellite relay.',
    `<a class="button primary" data-action="all-records" href="#catalogue">Open Threat catalogue ${icon('right')}</a>`)+
    `<ol class="service-path path-strip" role="list" aria-label="S1 service path">
       ${nodes.map(([key,label],i)=>`<li><a class="path-node" data-c="C${i+1}" href="#architecture">${icon(key)}<span><small class="record-id">C${i+1}</small> ${label}</span></a></li>`).join('')}
     </ol>
     <section class="panel validation">
       <div class="panel-head"><h2>Validation progress</h2><small class="scope-line">Scope · ${v.scope_completed} of ${v.scope} assets and boundaries reviewed</small></div>
       <div class="metrics progress-rows">
         ${metric('coverage','coverage','STRIDE coverage',v.completed,v.cells,`Human decisions · ${v.documented} model outcomes`)}
         ${metric('catalogue','review','Threat review',v.reviewed,v.total,'Records with a reviewer and date')}
         ${metric('sources','sources','Source verification',v.checked,v.cited,'Cited evidence entries checked')}
         ${metric('consistency','consistency','Independent scoring',v.pairs,v.total,`Paired records · ${v.submissions} of ${2*v.total} ratings submitted`)}
       </div>
     </section>
     <div class="overview-grid dash-split">
       <section class="panel"><div class="panel-head"><h2>Priority overview</h2><small>${ranked.length} of ${state.all.length} scored</small></div>
         <div class="distribution">${bands.map(b=>{
          const n=ranked.filter(t=>t.band===b).length;
          return `<button data-action="filter-band" data-band="${b}" aria-label="View ${n} ${b} priority threats">${badge(b)}<progress class="${b.toLowerCase()}" max="${ranked.length||1}" value="${n}"></progress><b>${n}</b></button>`;
         }).join('')}</div>
         <div class="panel-foot"><a href="#method">How feasibility and impact set priority ${icon('right')}</a></div>
       </section>
       <section class="panel shortlist"><div class="panel-head"><h2>Highest priorities</h2><a data-action="all-records" href="#catalogue">View all ${icon('right')}</a></div>
       ${ranked.slice(0,3).map(t=>`<button class="quick-link" data-action="select-threat" data-id="${esc(t.id)}">
          <span class="record-id">${esc(t.id)}</span><strong>${esc(t.title)}<small>F${t.feasibility} × I${t.impact} · ${esc(t.review_status)}</small></strong>${badge(t.band,t.score)}${icon('right')}</button>`).join('')||'<p class="empty">No records have scores yet.</p>'}
         <div class="panel-foot">Scores set review order. Evidence confidence is separate.</div>
       </section>
     </div>`;
}

async function renderCatalogue() {
  $('#main').innerHTML=heading('Choose a record to see the assumptions, proposed score and evidence.',`<a class="button" id="csv-export" aria-disabled="true" download>↓ Export CSV</a><button class="primary" data-action="new-threat">+ Add threat</button>`)+
    `<form class="filters" id="filters"><div><label for="filter-q">Search records</label><input id="filter-q" name="q" type="search" placeholder="Search a threat or asset…" value="${esc(state.filters.q||'')}"></div>
      <div><label for="filter-component">Component</label><select id="filter-component" name="component">${options(state.model.components,state.filters.component,'All components')}</select></div>
      <div><label for="filter-stride">STRIDE category</label><select id="filter-stride" name="stride">${options(state.model.stride,state.filters.stride,'All categories')}</select></div>
      <div><label for="filter-band">Priority</label><select id="filter-band" name="band">${options(['Low','Medium','High','Critical','Unscored'],state.filters.band,'All priorities')}</select></div>
      <div class="clear-wrap"><button type="button" class="text-button" data-action="clear-filters">Reset</button></div></form>`+
    `<div class="catalogue-grid"><section class="panel" aria-label="Threat records"><div class="panel-head"><h2>Ranked records <small id="result-count" role="status"></small></h2><small>Highest scores first</small></div><div id="threat-table"></div></section><section class="panel detail reading-pane" id="threat-detail" aria-label="Selected threat"></section></div>`;
  let timer;
  const form=$('#filters');
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',e=>{
    if(!e.target.name)return;
    state.filters[e.target.name]=e.target.value;
    invalidateCatalogue();
    clearTimeout(timer);
    timer=setTimeout(()=>{if(form.isConnected)updateCatalogue().catch(e=>toast(e.message));},e.target.type==='search'?180:0);
  });
  await updateCatalogue();
}
function invalidateCatalogue(){
  state.request++;
  $('#csv-export')?.removeAttribute('href');
  $('#csv-export')?.setAttribute('aria-disabled','true');
  $('#threat-table')?.setAttribute('aria-busy','true');
}
async function updateCatalogue() {
  invalidateCatalogue();
  const request=state.request, query=queryString();
  const result=await api('/api/threats?'+query);
  if(request!==state.request||state.page!=='catalogue')return;
  state.filtered=result.items;
  if(!state.filtered.some(t=>t.id===state.selected))state.selected=state.filtered[0]?.id;
  $('#csv-export').href='/api/threats.csv?'+query;
  $('#csv-export').removeAttribute('aria-disabled');
  $('#result-count').textContent=`· ${result.count} shown`;
  $('#threat-table').removeAttribute('aria-busy');
  renderTable();renderDetail();
}
function renderTable() {
  // Detect ties: same score + same band, scored records only.
  const seen={};
  state.filtered.forEach(t=>{if(t.score!==null){const k=t.score+':'+t.band;seen[k]=(seen[k]||0)+1;}});
  $('#threat-table').innerHTML=state.filtered.length?`<div class="table-scroll" tabindex="0" role="region" aria-label="Ranked records table"><table class="register"><thead><tr><th scope="col">Threat / STRIDE</th><th scope="col">Priority</th><th scope="col">Confidence</th></tr></thead><tbody>${state.filtered.map(t=>{const tied=t.score!==null&&seen[t.score+':'+t.band]>1;return `<tr class="threat-row ${t.id===state.selected?'selected':''}"><td><span class="record-id">${esc(t.id)}</span><button class="record-title" data-action="select-threat" data-id="${esc(t.id)}" aria-pressed="${t.id===state.selected}">${esc(t.title)}</button><div class="record-sub">${esc(t.stride)}</div>
      <div class="record-sub">${t.components.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div></td><td>${badge(t.band,t.score)}${tied?'<span class="chip tied" title="Same score. Higher impact comes first, then ID.">Tied</span>':''}<div class="record-sub">${t.score===null?'F / I pending':`F${t.feasibility} × I${t.impact}`}</div></td><td><span class="confidence ${t.confidence.toLowerCase()}">${esc(t.confidence)}</span><div class="record-sub">${esc(t.review_status)}</div></td></tr>`;}).join('')}</tbody></table></div>
      <div class="table-foot">For equal scores, higher impact comes first, then ID. Unscored records appear last.</div>`:`<div class="empty"><h3>No matching records</h3>Try another component or STRIDE category.<br><button class="text-button" data-action="clear-filters">Reset filters</button></div>`;
}
function renderDetail() {
  const t=state.filtered.find(t=>t.id===state.selected);
  const target=$('#threat-detail');
  if(!t){target.innerHTML='<div class="empty">Select a threat to see its assumptions and evidence.</div>';return;}
  target.innerHTML=`<div class="detail-head">
      <div class="actions"><span class="record-id">${esc(t.id)} · ${esc(t.stride)}</span>
      <button class="text-button catalogue-return" data-action="back-to-row">Back to row ↑</button>
      <button class="text-button" data-action="edit-threat" data-id="${esc(t.id)}">Edit record</button></div>
      <h2 tabindex="-1">${esc(t.title)}</h2>
      <div class="score-block score-calc">${badge(t.band,t.score)}<strong>${t.score===null?'No rating':`F${t.feasibility} × I${t.impact} = ${t.score}`}</strong><span>Feasibility × Impact</span></div>
      <dl class="review-line"><div class="kv"><dt>Evidence confidence</dt><dd>${esc(t.confidence)}</dd></div><div class="kv review-state"><dt>Review</dt><dd>${esc(t.review_status)}</dd></div></dl>
    </div>
    <div class="detail-body">
      <p>${esc(t.description)}</p>
      <div class="assumptions"><h3>Assumptions</h3>
        <p><b>Actor</b> ${esc(t.actor)}</p><p><b>Access and conditions</b> ${esc(t.conditions)}</p>
        <p><b>Controls</b> ${esc(t.controls)}</p></div>
      <h3>Why this priority?</h3>
      <p><b>Feasibility F${t.feasibility??'—'}</b> · ${esc(t.feasibility_reason)}</p>
      <p><b>Impact I${t.impact??'—'}</b> · ${esc(t.impact_reason)}</p>
      ${Object.keys(t.impact_dimensions).length?`<div class="impact-dims"><strong>${esc(t.impact_rule)}</strong>
        ${Object.entries(t.impact_dimensions).map(([k,v])=>`<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>`:''}
      <h3>Consequence</h3><p>${esc(t.consequence)}</p>
      <h3>Architecture</h3>${chips([...t.components,...t.assets,...t.flows,...t.boundaries])}
      <h3>Evidence confidence · ${esc(t.confidence)}</h3><p>${esc(t.confidence_reason)}</p>
      ${t.evidence.map((e,i)=>`<div class="evidence-card" id="use-${esc(t.id)}-${i}" tabindex="-1"><div class="meta"><span>${esc(e.basis)}${e.reference_id?' · '+esc(e.reference_id):''}</span>
        <span>${esc(e.supports)}</span><span>${e.checked?'Checked':e.reference_id?'Check pending':''}</span></div>
        <p>${esc(e.note)}</p>${e.locator?`<p>${esc(e.locator)}</p>`:''}${e.checked?`<p>${esc(e.checked_by)} · ${esc(e.checked_date)}</p>`:''}</div>`).join('')}
      <h3>Proposed controls</h3>${t.mitigations.map(m=>`<div class="evidence-card"><div class="meta">${esc(m.reference_id||'Proposal')} · ${esc(m.supports)}</div>
        <p><b>${esc(m.text)}</b></p><p>${esc(m.note)}</p></div>`).join('')}
      ${t.maritime_mapping?`<h3>Maritime comparison</h3><p>${esc(t.maritime_mapping)}</p>`:''}
      <p>${esc(t.limitations)}</p><div class="detail-end">${esc(t.origin)}<br>
      ${t.review_status==='Reviewed'?`Reviewed by ${esc(t.reviewer)} · ${esc(t.review_date)}`:'Review pending'}
      · Revision ${t.revision} · <a href="#sources">Sources</a></div>
    </div>`;
}

function renderArchitecture() {
  const m=state.model;
  const views = {
    service: {
      src:'/architecture/S1-service-overview.png',
      alt:'A rural device connects through a transparent LEO satellite, an NTN gateway and a ground base station to the 5G Core. Operators manage the gateway and base station from a separate workstation.'
    },
    security: {
      src:'/architecture/S1-security-view.png',
      alt:'C1 rural UE connects to C2 transparent LEO relay over F1 across TB1. F2 crosses TB2 to C3 NTN gateway. F3 connects C3 to C4 ground gNB in the same domain. F4 crosses TB3 to C5 core interfaces. Both F5 links from C6 to C3 and C4 cross TB4.'
    }
  };
  $('#main').innerHTML=heading('Six components. Five flow groups. Four trust boundaries.')+
    `<div class="spec-strip" aria-label="Model counts"><span><b>${m.components.length}</b> components</span><span><b>${m.flows.length}</b> flow groups</span><span><b>${m.boundaries.length}</b> trust boundaries</span><span><b>${m.assets.length}</b> protected assets</span></div>
    <section class="panel wide-panel diagram-frame">
      <div class="panel-head diagram-bar"><h2>${esc(m.title)}</h2>
        <div class="diagram-switch" role="group" aria-label="Diagram view">
          <button type="button" data-view="service">Service overview</button>
          <button type="button" data-view="security">Security view</button>
        </div>
        <div class="architecture-actions">
          <a class="button small" id="diagram-download" download>↓ Download PNG</a>
          <a id="diagram-full" target="_blank" rel="noopener">Open full size ↗</a>
        </div>
      </div>
      <a class="diagram-stage" id="diagram-preview" target="_blank" rel="noopener">
        <img class="architecture-img" width="1680" height="945">
      </a>
      <div class="panel-foot diagram-note">The device and gateway radio links (F1 and F2) carry one connection. The model shows one user of a shared service. Each threat must explain any effects on other users. Satellite movement and delay are outside the model.</div>
    </section>
    <section class="panel" aria-labelledby="component-index"><div class="panel-head"><h2 id="component-index">Components</h2></div>
    <div class="asset-matrix entity-grid">${m.components.map(c=>`<div class="asset-cell entity" data-c="${esc(c.id)}"><strong><span class="record-id">${esc(c.id)}</span> · ${esc(c.name)}</strong><p class="asset-domain">${esc(c.domain)} domain</p><div class="asset-assets">${c.assets.map(id=>`<button type="button" class="asset-id text-button" data-asset="${esc(id)}" aria-label="${esc(c.id)} · View protected asset ${esc(id)}">${esc(id)}</button>`).join('')}</div></div>`).join('')}</div></section>
    <section class="panel wide-panel"><div class="panel-head"><h2>Flows and interfaces</h2><small>F5 includes two destinations</small></div>
      <div class="table-scroll" role="region" tabindex="0" aria-label="Flows and interfaces table"><table class="flows-table"><thead><tr><th scope="col">ID / interface</th><th scope="col">Endpoints</th><th scope="col">Data</th><th scope="col">Boundary</th></tr></thead><tbody>${m.flows.map(f=>`<tr><th scope="row"><span class="record-id">${esc(f.id)}</span> · ${esc(f.name)}</th><td class="endpoint">${f.to.map(to=>`<span>${esc(f.from)} ↔ ${esc(to)}</span>`).join('<br>')}</td><td>${esc(f.data)}</td><td>${f.boundary?`<span class="boundary-id">${esc(f.boundary)}</span>`:'Same ground domain'}</td></tr>`).join('')}</tbody></table></div></section>
    <div class="two-col arch-split"><section class="panel content-pad"><h2>Protected assets</h2><table class="assets-table"><thead><tr><th scope="col">ID</th><th scope="col">Protected asset</th></tr></thead><tbody>${m.assets.map(a=>`<tr data-asset="${esc(a.id)}" tabindex="-1"><th scope="row" class="record-id">${esc(a.id)}</th><td>${esc(a.name)}</td></tr>`).join('')}</tbody></table></section><section class="panel content-pad"><h2>Scope and exclusions</h2><p>${esc(m.purpose)}</p><ul>${m.limits.map(l=>`<li>${esc(l)}</li>`).join('')}</ul><p>Transparent relay only. No inter-satellite links. No regenerative payload. No roaming.</p></section></div>`;
  for(const trigger of $$('.asset-id')){
    const row=$$('.assets-table tr[data-asset]').find(r=>r.dataset.asset===trigger.dataset.asset);
    if(!row)continue;
    const sync=()=>row.classList.toggle('is-linked',row===document.activeElement||$$('.asset-id').some(btn=>btn.dataset.asset===row.dataset.asset&&btn.matches(':hover,:focus')));
    trigger.addEventListener('pointerenter',sync);
    trigger.addEventListener('pointerleave',sync);
    trigger.addEventListener('focus',sync);
    trigger.addEventListener('blur',()=>queueMicrotask(sync));
    const jump=()=>{focusTarget(row);sync();};
    trigger.addEventListener('click',jump);
    trigger.addEventListener('keydown',e=>{
      if(e.key==='Enter'){e.preventDefault();if(!e.repeat)jump();}
    });
    row.addEventListener('blur',()=>queueMicrotask(sync));
  }
  const buttons = $$('.diagram-switch button');
  function showDiagram(view) {
    const {src, alt} = views[view];
    const image = $('.architecture-img');
    image.alt = alt;
    image.src = src;
    $('#diagram-full').href = src;
    $('#diagram-preview').href = src;
    $('#diagram-download').href = src;
    for (const button of buttons) button.setAttribute('aria-pressed', button.dataset.view === view);
  }
  for (const button of buttons) button.onclick = () => showDiagram(button.dataset.view);
  showDiagram('service');
}
function renderMethod() {
  const m=state.model;
  const band=(f,i)=>{const score=f*i;return score<=3?'Low':score<=7?'Medium':score<=11?'High':'Critical';};
  $('#main').innerHTML=heading('Multiply end-to-end feasibility by impact to set review priority.')+
    notice('The team adapted the 4 × 4 matrix and bands for S1. Four levels avoid a neutral midpoint. A score gives an order for review, not the probability of an attack.')+
    `<div class="two-col method-grid"><section class="panel content-pad"><h2>Feasibility × impact</h2><p>${esc(m.feasibility_rule)}</p>
      <div class="matrix-wrap table-scroll" tabindex="0" role="region" aria-label="Priority matrix"><div class="matrix-label">IMPACT →</div><table class="matrix" aria-label="Team-adapted 4 by 4 priority matrix"><thead><tr><th>F ↓ / I →</th>${[1,2,3,4].map(i=>`<th scope="col">I${i}</th>`).join('')}</tr></thead><tbody>${[4,3,2,1].map(f=>`<tr><th scope="row">F${f}</th>${[1,2,3,4].map(i=>{const n=state.all.filter(t=>t.feasibility===f&&t.impact===i).length;return `<td class="${band(f,i).toLowerCase()}"><b>${f*i}</b><small>${esc(band(f,i))}${n?' · '+n+' record'+(n===1?'':'s'):''}</small></td>`;}).join('')}</tr>`).join('')}</tbody></table><div class="matrix-label">Low 1–3 · Medium 4–7 · High 8–11 · Critical 12–16</div></div><p>Break ties by higher impact, then ID. Evidence confidence never changes a score or breaks a tie.</p></section>
      <section class="panel content-pad"><h2>Applying the rules</h2><p><b>T-07 · Administration access</b></p>
      <p>Include the effort to obtain a privileged password and reach the restricted interface. Even if sign-in is simple, the full path requires restricted access (F2).</p>
      <p><b>Highest supported consequence</b></p>
      <p>Rate confidentiality, integrity, availability, affected users and recovery. Use the highest supported level. For T-07, unauthorized control over ground configuration sets I4. A prolonged outage is not assumed.</p>
      <p><b>Evidence confidence</b></p>
      <p>Record how well the sources support the case. If the conditions cannot justify a score, leave both ratings blank.</p><a href="#coverage">STRIDE coverage →</a></section></div>`+
    `<div class="two-col method-definitions"><section class="panel content-pad"><h2>End-to-end feasibility</h2>${m.feasibility.map(x=>`<div class="criteria-row"><span class="criteria-level">F${x.level}</span><div><strong>${esc(x.label)}</strong><p>${esc(x.criteria)}</p></div></div>`).join('')}</section>
      <section class="panel content-pad"><h2>Impact</h2>${m.impact.map(x=>`<div class="criteria-row"><span class="criteria-level">I${x.level}</span><div><strong>${esc(x.label)}</strong><p>${esc(x.criteria)}</p></div></div>`).join('')}</section></div>`;
}
async function renderCoverage(){
  const ticket=navigation, result=await api('/api/coverage');
  if(ticket!==navigation||state.page!=='coverage')return;
  state.coverage=result;
  const entities=[...state.model.components,...state.model.flows];
  const ab=[...state.model.assets,...state.model.boundaries];
  function cellButton(c){
    const pending=c.status==='Pending';
    const a=c.assessment;
    const outcome=pending?a.outcome:c.status;
    const ids=pending?a.threat_ids:c.threat_ids;
    const name=outcome==='Linked'?ids.join(' · '):outcome;
    const status=pending?'Pending human review':'Reviewed';
    return `<td><button class="coverage-cell ${pending?'pending':'reviewed'} ${outcome==='N/A'?'na':''}" data-action="coverage-cell"
      data-entity="${esc(c.entity)}" data-stride="${esc(c.stride)}" title="${esc(pending?a.reason:c.reason)}"
      aria-label="${esc([c.entity,c.stride,name,status].join(' · '))}">${esc(name)}<span>${status}</span></button></td>`;
  }
  $('#main').innerHTML=heading('Open any cell to read its rationale and record a human decision.',
    '<a class="button" href="/api/evaluation.json" download>Export evaluation</a>')+
    `<div class="stat-grid">${stat('Documented in model',result.documented+' / '+result.total,'S1 baseline outcomes')}
      ${stat('Human decisions',result.completed+' / '+result.total,'With reason, reviewer and date')}
      ${stat('Pending review',result.total-result.completed,'Includes unconfirmed N/A cells')}
      ${stat('Assets and boundaries',result.scope_completed+' / '+ab.length,'Tracked separately')}</div>`+
    notice('Pending cells show the model’s proposal. Review the current candidates before signing off. Flows carry data. Endpoints check identity, record actions and grant privileges, so those three categories are N/A on flows.')+
    `<section class="panel wide-panel"><div class="panel-head"><h2>Worksheet</h2><small>6 components · 5 flows · 6 categories</small></div>
     <div class="table-scroll" role="region" tabindex="0" aria-label="STRIDE worksheet table"><table class="coverage-table"><thead><tr><th scope="col">Element</th>${state.model.stride.map(s=>`<th scope="col">${esc(s)}</th>`).join('')}</tr></thead>
       <tbody>${entities.map(en=>`<tr><th scope="row"><b class="record-id">${esc(en.id)}</b><br>${esc(en.name)}</th>${state.model.stride.map(s=>cellButton(result.cells.find(c=>c.entity===en.id&&c.stride===s))).join('')}</tr>`).join('')}</tbody></table></div>
     <div class="table-foot">“No separate threat” means the current assumptions give no distinct case. Revisit this if the design changes.</div></section>
    <section class="panel content-pad"><h2>Assets and trust boundaries</h2><p>Record a separate decision for each asset and boundary.</p>
      <div class="scope-grid">${result.scope_reviews.map(s=>`<button class="scope-button" data-action="scope-review" data-entity="${esc(s.entity)}">
       <strong>${esc(s.entity)} · ${esc(ab.find(a=>a.id===s.entity)?.name)}</strong><small>${esc(s.status)}${s.reviewer?' · '+esc(s.reviewer):''}</small></button>`).join('')}</div></section>`;
}
function openCoverage(entity,stride){
  const c=state.coverage.cells.find(c=>c.entity===entity&&c.stride===stride);
  const a=c.assessment;
  const na=a.outcome==='N/A';
  const choices=na?['Pending','N/A']:['Pending','Linked','No applicable threat'];
  const body=notice(`<b>S1 model · ${esc(a.outcome)} ${a.threat_ids.map(esc).join(', ')}</b><br>${esc(a.reason)}`)+
    `<div class="form-grid"><div class="full"><label for="edit-status">Human decision</label>
      <select id="edit-status" name="status">${choices.map(s=>`<option${s===c.status?' selected':''}>${esc(s)}</option>`).join('')}</select></div>
      ${na?'':`<div class="full"><label>Current candidates</label><div class="checkboxes">${c.candidates.map(id=>`<label><input type="checkbox" name="threat_ids" value="${esc(id)}"${c.threat_ids.includes(id)?' checked':''}>${esc(id)} · ${esc(state.all.find(t=>t.id===id)?.title)}</label>`).join('')||'<p>No matching threat. Add one to the catalogue before choosing Linked.</p>'}</div></div>`}
      ${area('reason','Reason for your decision',c.reason,false,true)}
      ${input('reviewer','Reviewed by',c.reviewer,false)}${input('review_date','Review date',c.review_date,false,'date')}</div>`;
  showDialog(entity+' · '+stride,body,'Save outcome',async form=>{
    const data=Object.fromEntries(new FormData(form));
    data.threat_ids=$$('input[name=threat_ids]:checked',form).map(el=>el.value);
    await api('/api/coverage',{method:'POST',body:JSON.stringify({...data,entity,stride,revision:c.revision})});
    await renderCoverage();
    toast('Worksheet decision saved.');
  });
}

async function renderConsistency() {
  consistencyReady=false;
  const ticket=navigation, request=++consistencyRequest, rater=state.rater;
  $$('[data-action=rate],[data-action=consensus]').forEach(button=>button.disabled=true);
  const result=await api('/api/consistency?rater='+encodeURIComponent(rater));
  if(ticket!==navigation||request!==consistencyRequest||state.page!=='consistency')return;
  const restoreRater=document.activeElement===$('#rater');state.consistency=result;consistencyReady=true;
  const pairs=result.pairs;
  $('#main').innerHTML=heading('Lock initial judgments before comparing them.',`<a class="button" href="/api/evaluation.json" download>Export evaluation</a>`)+
    `<div class="stat-grid">${stat('Paired records',pairs+' / '+result.records.length,'Current threat revisions only')}${stat('F agreement',pairs?result.feasibility_percent+'%':'—',pairs?result.feasibility_agreements+' of '+pairs+' pairs':'No paired ratings yet')}${stat('I agreement',pairs?result.impact_percent+'%':'—',pairs?result.impact_agreements+' of '+pairs+' pairs':'No paired ratings yet')}${stat('Agreed / escalated',result.resolved+' / '+result.escalated,'Consensus is separate from initial ratings')}</div>`+
    notice('Submit your own scores before comparing notes. Initial ratings are locked. Export only after both reviewers finish, since the file contains both sets of ratings.',true)+
    `<div class="rating-profile"><label for="rater">I am rating as</label><select id="rater">${['John','Marius'].map(r=>`<option${r===state.rater?' selected':''}>${r}</option>`).join('')}</select><p>Choose your own name. This selector relies on trust. You’ll see the other rating here once both of you submit for the same revision.</p></div>`+
    `<section class="panel">${result.records.map(r=>{const own=r.ratings.find(t=>t.rater===state.rater);return `<article class="rating-card" data-id="${esc(r.id)}" tabindex="-1"><div class="rating-top"><div><span class="record-id">${esc(r.id)} · revision ${r.revision}</span><h3>${esc(r.title)}</h3></div>${own?'<span class="chip">Your rating is locked</span>':`<button class="secondary" data-action="rate" data-id="${esc(r.id)}">Rate independently</button>`}</div>${!r.paired?`<p>${own?'Your initial rating is saved. Waiting for the other student.':'Read the record and submit your own reasons before comparison.'}</p>${own?`<p><b>Your F${own.feasibility} / I${own.impact}</b> · ${esc(own.feasibility_reason)} ${esc(own.impact_reason)}</p>`:''}`:`<div class="rating-comparison">${r.ratings.map(t=>`<div class="rater-result"><strong>${esc(t.rater)} · F${t.feasibility} / I${t.impact}</strong><p><b>F:</b> ${esc(t.feasibility_reason)}</p>
      <p class="no-margin"><b>I:</b> ${esc(t.impact_reason)}</p></div>`).join('')}</div><p>${r.ratings[0].feasibility===r.ratings[1].feasibility?'F agrees.':'F differs.'} ${r.ratings[0].impact===r.ratings[1].impact?'I agrees.':'I differs.'}</p>${r.consensus?`<div class="notice ${r.consensus.outcome==='Escalated'?'warning':''}"><p><b>${esc(r.consensus.outcome)}${r.consensus.outcome==='Agreed'?` · F${r.consensus.feasibility} / I${r.consensus.impact}`:''}</b><br>${esc(r.consensus.reason)}<br>Criterion: ${esc(r.consensus.criterion)}<br>Recorded by ${esc(r.consensus.recorded_by)}</p></div>`:''}<button class="secondary" data-action="consensus" data-id="${esc(r.id)}">${r.consensus?'Update discussion record':'Record discussion outcome'}</button>`}</article>`;}).join('')}</section><p class="tab-note">We compare your first ratings for each record you both scored. The percentages show how often you chose the same feasibility level and how often you agreed on impact. They appear after your first pair. Editing a threat starts a new round for that record. Earlier ratings stay in the export.</p>`;
  if(restoreRater)focusTarget($('#rater'),false);
  $('#rater').addEventListener('change',async e=>{state.rater=e.target.value;localStorage.setItem('ntn-rater',state.rater);try{await renderConsistency();}catch(e){toast(e.message);}});
}
function sourceUrl(ref) { const m=String(ref.note||'').match(/https:\/\/[^\s]+/); return m?m[0]:''; }
function renderSixG(){
  const notes={
    'T-01':['Transformed','If access checks move into orbit, reassess which node decides to trust a signal.'],
    'T-02':['Persistent','A ground gateway still needs to control configuration changes.'],
    'T-03':['Persistent','Radio traffic patterns may still be visible. Recheck each additional link.'],
    'T-04':['Transformed','Distributed core functions could move the capacity limit closer to the user.'],
    'T-05':['Persistent','Operators still need reliable records of who changed what.'],
    'T-06':['Transformed','Adaptive interference protection would change how the service recovers.'],
    'T-07':['Persistent','Privileged accounts still need protection wherever administration runs.'],
    'T-08':['Transformed','Automated controllers could have their own permissions and approval rules.'],
    'T-09':['Persistent','Management channels still carry sensitive data.'],
    'T-10':['Transformed','More transport hops could change where integrity checks begin and end.']
  };
  const rows=state.all.slice().sort((a,b)=>a.id.localeCompare(b.id));
  $('#main').innerHTML=heading('Which S1 risks would change if more decisions moved into orbit?')+
    notice('These are design questions for a possible future network. S1 remains the working 5G model. Reassess scores for each new architecture.')+
    `<section class="panel wide-panel"><div class="panel-head"><h2>From the S1 baseline</h2><small>Persistent = similar concern · Transformed = different conditions</small></div>
      <div class="table-scroll" role="region" tabindex="0" aria-label="6G comparison table"><table><thead><tr><th scope="col">Threat catalogue</th><th scope="col">Outlook</th><th scope="col">What to check</th></tr></thead>
      <tbody>${rows.map(t=>{
        const [type,note]=notes[t.id]||['Open','Review this new case against the proposed architecture.'];
        return `<tr><td><a class="record-title" href="#catalogue?record=${encodeURIComponent(t.id)}"><span class="record-id">${esc(t.id)}</span> · ${esc(t.title)}</a></td>
          <td><span class="chip">${type}</span></td><td>${note}</td></tr>`;
      }).join('')}</tbody></table></div></section>
      <section class="panel content-pad"><h2>New questions beyond S1</h2><ul>
      <li>Can an edge model recognize misleading inputs?</li><li>Who approves automated reconfiguration?</li>
      <li>Which trust boundaries would inter-satellite links cross?</li><li>What data would onboard processing expose?</li>
      <li>Who can change the models used to enforce security policy?</li></ul>
      <a href="#applications">Extensibility &amp; Other NTN Applications ${icon('right')}</a></section>`;
}
function renderApplications(){
  $('#main').innerHTML=heading('S1 is the working scenario. These examples show how to design a separate case.')+
    `<div class="two-col applications-examples">
    <article class="panel content-pad"><h2>Maritime connectivity</h2><p>Replace the rural device with a ship terminal. Assume a transparent relay for comparison. Add a ship router and a local link to the terminal.</p>
    <p>Separate the ship and operator domains. Track the confidentiality of vessel traffic. Reassess exposed metadata with the actual radio profile.</p></article>
    <article class="panel content-pad"><h2>Emergency backhaul</h2><p>Connect a field clinic to a portable satellite terminal and an operations centre. Model the local access point, its link and the handoff to the operator.</p>
    <p>Separate responder and operator permissions. Reassess availability using the number of sites that share the connection and their fallback options.</p></article></div>
    <section class="panel content-pad"><h2>How to extend the model</h2>
      <ol class="steps"><li><b>Define the service.</b> Give it a scenario ID. Draw the data-flow diagram (DFD), including who administers each component.</li>
      <li><b>Name the assets and trust boundaries.</b> Give each component, flow, asset and boundary an ID. Record both endpoints and the boundary each flow crosses.</li>
      <li><b>Map the JSON records.</b> For a hypothetical ship network, a record could reference the router and terminal like this.</li></ol>
      <pre tabindex="0" aria-label="Illustrative maritime JSON"><code>{
  "scenario": "MAR",
  "components": ["router", "terminal"],
  "assets": ["vessel-traffic"],
  "flows": ["ship-uplink"],
  "boundaries": ["ship-operator"],
  "stride": "Information Disclosure"
}</code></pre>
      <p>Illustrative fragment only. The current API accepts S1 identifiers.</p>
      <ol class="steps" start="4"><li><b>Rebuild STRIDE coverage.</b> Adding one component and one flow to the S1 layout gives (7 + 6) × 6 = 78 cells. Review tampering, disclosure and denial of service on each flow. Explain the three endpoint-only exclusions.</li>
      <li><b>Keep evaluations separate.</b> Scope database keys, filters, reviews, exports and rating history by scenario. Start with fresh assumptions, sources and ratings.</li></ol></section>`;
}
function renderSources(){
  const citations=state.all.flatMap(t=>t.evidence.map((e,i)=>({...e,id:t.id,anchor:'use-'+t.id+'-'+i})).filter(e=>e.reference_id&&e.basis!=='Assumption'));
  $('#main').innerHTML=heading('Check each cited passage against the claim it supports.')+
    notice(`<b>${citations.filter(e=>e.checked).length} of ${citations.length} cited evidence entries checked.</b> Each use counts separately. Assumptions, control suggestions and background reading do not add checks. Open a record to log a check.`)+
    `<section class="panel">${state.refs.map(r=>{
      const uses=citations.filter(e=>e.reference_id===r.id);
      const url=sourceUrl(r);
      return `<article class="reference"><span class="ref-id">${esc(r.id)} · ${esc(r.kind)}</span>
        <div class="reference-body"><h3>${esc(r.citation)}</h3><p>${esc(r.note.replace(url,'').trim())}</p>
        ${r.doi?`<small>DOI ${esc(r.doi)}</small>`:''}
        ${url?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Open source ↗ <span>${esc(url)}</span></a>`:''}
        <div class="reference-uses">${uses.map(e=>`<div><a href="#catalogue?record=${encodeURIComponent(e.id)}&amp;use=${encodeURIComponent(e.anchor)}"><span class="record-id">${esc(e.id)}</span> · ${e.checked?'Checked':'Pending'}</a> <span>${esc(e.locator||'Locator not recorded')}</span></div>`).join('')||'<small>No cited evidence entries</small>'}</div></div></article>`;
    }).join('')}</section>`;
}
function supportSelect(entry,fallback){
  return `<div><label>What does this support?
    <select data-field="supports">${['Threat','Score','Mitigation','Method'].map(s=>`<option${s===(entry.supports||fallback)?' selected':''}>${s}</option>`).join('')}</select>
  </label></div>`;
}
function dimensionFields(t){
  return `<div class="full"><label>Impact dimensions · Use the highest supported level</label>
    <div class="dim-inputs">${state.model.impact_dimensions.map(k=>`<label>${esc(k)}<select data-dimension="${k}">${options(state.model.impact_levels,t.impact_dimensions?.[k],'Unrated')}</select></label>`).join('')}</div>
    <p>Rate all five for a scored record. Leave both scores blank if you cannot justify them.</p></div>`;
}

const editor=$('#editor');
let dialogReturn=null, saving=false;
editor.addEventListener('cancel',e=>{if(saving)e.preventDefault();});
editor.addEventListener('close',()=>{
  if(!dialogReturn)return;
  const {node,action,id,entity,stride,page}=dialogReturn;
  dialogReturn=null;
  if(state.page!==page)return;
  const replacement=$$('[data-action]').find(el=>el.dataset.action===action&&el.dataset.id===id&&el.dataset.entity===entity&&el.dataset.stride===stride);
  const ratingFallback=action==='rate'&&$$('.rating-card').find(el=>el.dataset.id===id);
  focusTarget(node?.isConnected?node:replacement||ratingFallback||$('#main'));
});
function showDialog(title,body,submit='Save',onSubmit=null) {
  const node=document.activeElement;
  dialogReturn={node,action:node?.dataset.action,id:node?.dataset.id,entity:node?.dataset.entity,stride:node?.dataset.stride,page:state.page};
  $('#dialog-content').innerHTML=`<form id="modal-form"><div class="modal-head"><h2 id="modal-title" tabindex="-1">${esc(title)}</h2><button class="text-button" type="button" data-action="close-dialog" aria-label="Close dialog">✕</button></div>
      <div class="modal-body"><div class="form-error" id="form-error" role="alert" tabindex="-1"></div>${body}</div>
      <div class="modal-foot"><button class="secondary" type="button" data-action="close-dialog">Cancel</button><button class="primary" type="submit">${esc(submit)}</button></div></form>`;
  $('#modal-form').addEventListener('submit',async e=>{
    e.preventDefault();if(saving)return;
    saving=true;
    const buttons=$$('button[type=submit],[data-action="close-dialog"]',e.target);
    buttons.forEach(el=>el.disabled=true);
    const errorNode=$('#form-error');
    errorNode.classList.remove('visible');
    e.target.setAttribute('aria-busy','true');
    try{await onSubmit(e.target);editor.close();}
    catch(error){errorNode.textContent=error.message;errorNode.classList.add('visible');focusTarget(errorNode);}
    finally{saving=false;buttons.forEach(el=>el.disabled=false);e.target.removeAttribute('aria-busy');}
  });
  if(!editor.open)editor.showModal();
  focusTarget($('#modal-title'),false);
}
function input(name,label,value='',required=true,type='text') {return `<div><label for="edit-${esc(name)}">${esc(label)}</label><input id="edit-${esc(name)}" name="${esc(name)}" type="${type}" value="${esc(value)}" ${required?'required':''}></div>`;}
function area(name,label,value='',required=true,full=false){return `<div class="${full?'full':''}"><label for="edit-${esc(name)}">${esc(label)}</label><textarea id="edit-${esc(name)}" name="${esc(name)}" ${required?'required':''}>${esc(value)}</textarea></div>`;}
function scaleSelect(name,label,current,nullable=true) {return `<div><label for="edit-${esc(name)}">${esc(label)}</label><select id="edit-${esc(name)}" name="${esc(name)}" ${nullable?'':'required'}>${nullable?'<option value="">Unscored</option>':'<option value="">Choose a rating</option>'}${[1,2,3,4].map(n=>`<option value="${n}"${n===current?' selected':''}>${n}</option>`).join('')}</select></div>`;}
function mappings(kind,label,values){return `<div class="full"><label>${esc(label)}</label><div class="checkboxes">${state.model[kind].map(x=>`<label><input type="checkbox" name="map-${esc(kind)}" value="${esc(x.id)}"${values.includes(x.id)?' checked':''}>${esc(x.id)} · ${esc(x.name)}</label>`).join('')}</div></div>`;}
function blankThreat(){return {id:'T-'+String(Math.max(0,...state.all.map(t=>Number(t.id.slice(2))))+1).padStart(2,'0'),title:'',stride:'Spoofing',description:'',actor:'',conditions:'',controls:'',consequence:'',feasibility:null,impact:null,feasibility_reason:'',impact_reason:'',confidence:'Low',confidence_reason:'',components:[],assets:[],flows:[],boundaries:[],review_status:'Draft',reviewer:'',review_date:'',origin:'Student-created S1 candidate. Record the source and your own contribution.',limitations:'No live attack or RF validation. State any additional limitations.',evidence:[{reference_id:null,basis:'Assumption',locator:'',checked:false,note:''}],mitigations:[{text:'',reference_id:null,note:''}]};}
function evidenceRow(e={}) {return `<div class="repeat-row evidence-edit"><div class="row-top"><span>Evidence or assumption</span><button type="button" class="text-button" data-action="remove-row">Remove</button></div>
      <div class="form-grid"><div><label>Reference</label><select data-field="reference_id">${options(state.refs.map(r=>({id:r.id,name:r.citation})),e.reference_id,'No source · Assumption')}</select></div>${supportSelect(e,'Threat')}<div><label>Support basis</label><select data-field="basis">${['Assumption','Context','Direct'].map(b=>`<option${b===(e.basis||'Assumption')?' selected':''}>${b}</option>`).join('')}</select></div>
      <div class="full"><label>What this supports or assumes</label><textarea data-field="note" required>${esc(e.note||'')}</textarea></div>
      <div><label>Page or section</label><input data-field="locator" value="${esc(e.locator||'')}" placeholder="Add after reading the source"></div>
      <div><label class="inline-check"><input data-field="checked" type="checkbox"${e.checked?' checked':''}>I verified this claim</label></div>
      <div><label>Checked by</label><input data-field="checked_by" value="${esc(e.checked_by||'')}"></div>
      <div><label>Checked date</label><input data-field="checked_date" type="date" value="${esc(e.checked_date||'')}"></div></div></div>`;}
function mitigationRow(m={}) {return `<div class="repeat-row mitigation-edit"><div class="row-top"><span>Candidate mitigation</span><button type="button" class="text-button" data-action="remove-row">Remove</button></div>
      <div class="form-grid"><div class="full"><label>Candidate control</label><textarea data-field="text" required>${esc(m.text||'')}</textarea></div>
      <div><label>Source</label><select data-field="reference_id">${options(state.refs.map(r=>({id:r.id,name:r.citation})),m.reference_id,'No source · Assumption')}</select></div>${supportSelect(m,'Mitigation')}<div><label>Support and limitations</label><textarea data-field="note" required>${esc(m.note||'')}</textarea></div></div></div>`;}
function readRows(selector,root){return $$(selector,root).map(row=>Object.fromEntries($$('[data-field]',row).map(el=>[el.dataset.field,el.type==='checkbox'?el.checked:el.value||(['reference_id'].includes(el.dataset.field)?null:'')])));}
function openThreatEditor(t,newRecord=false) {
  const body=`<div class="form-grid">${input('id','Threat ID',t.id)}
      ${input('title','Threat title',t.title)}<div><label for="edit-stride">STRIDE category</label><select id="edit-stride" name="stride">${state.model.stride.map(s=>`<option${s===t.stride?' selected':''}>${esc(s)}</option>`).join('')}</select></div>
      <div><label for="edit-review_status">Review state</label><select id="edit-review_status" name="review_status">${['Draft','Imported','Reviewed'].map(s=>`<option${s===t.review_status?' selected':''}>${s}</option>`).join('')}</select></div>${area('description','Attack mechanism',t.description,true,true)}
      ${area('actor','Threat actor',t.actor)}
      ${area('conditions','Required conditions',t.conditions)}
      ${area('controls','Assumed controls',t.controls)}
      ${area('consequence','Possible consequence',t.consequence)}<h3>Qualitative priority</h3>
      <p class="full">${esc(state.model.feasibility_rule)}</p>${dimensionFields(t)}
      ${scaleSelect('feasibility','Attack feasibility F',t.feasibility)}
      ${scaleSelect('impact','Impact I',t.impact)}
      ${area('feasibility_reason','Why this F rating or why unscored',t.feasibility_reason)}
      ${area('impact_reason','Why this I rating or why unscored',t.impact_reason)}<div><label for="edit-confidence">Evidence confidence</label><select id="edit-confidence" name="confidence">${['Low','Medium','High'].map(s=>`<option${s===t.confidence?' selected':''}>${s}</option>`).join('')}</select></div>${area('confidence_reason','Confidence reason',t.confidence_reason)}<h3>Architecture mappings</h3>${mappings('components','Components',t.components)}
      ${mappings('assets','Protected assets',t.assets)}
      ${mappings('flows','Flows',t.flows)}
      ${mappings('boundaries','Trust boundaries',t.boundaries)}<h3>Origin and review</h3>${area('maritime_mapping','Maritime comparison (optional)',t.maritime_mapping,false,true)}
      ${area('origin','Record origin',t.origin,true,true)}
      ${area('limitations','Limitations and assumptions',t.limitations,true,true)}
      ${input('reviewer','Joint reviewer names · Required for Reviewed',t.reviewer,false)}
      ${input('review_date','Human review date · Required for Reviewed',t.review_date,false,'date')}</div>
      <section class="form-section"><h3>Evidence and assumptions</h3>
      <p>Check the exact passage before recording your name and date. Use standards for architecture or control context only.</p>
      <div id="evidence-rows">${t.evidence.map(evidenceRow).join('')}</div><button class="secondary" type="button" data-action="add-evidence">+ Add evidence entry</button></section>
      <section class="form-section"><h3>Candidate mitigations</h3>
      <p>These are candidates. Record their supporting source or state the evidence gap.</p>
      <div id="mitigation-rows">${t.mitigations.map(mitigationRow).join('')}</div><button class="secondary" type="button" data-action="add-mitigation">+ Add candidate mitigation</button></section>`;
  showDialog(newRecord?'Add an S1 threat':'Edit '+t.id,body,'Save record',async form=>{
    const fields=Object.fromEntries(new FormData(form));
    const item={...t,...fields,feasibility:fields.feasibility?Number(fields.feasibility):null,impact:fields.impact?Number(fields.impact):null,evidence:readRows('.evidence-edit',form),mitigations:readRows('.mitigation-edit',form)};
    ['components','assets','flows','boundaries'].forEach(k=>{item[k]=$$(`input[name="map-${k}"]:checked`,form).map(el=>el.value);delete item['map-'+k];});
    item.impact_rule='Highest supported level';
    item.impact_dimensions=Object.fromEntries($$('[data-dimension]',form).filter(el=>el.value).map(el=>[el.dataset.dimension,el.value]));
    const saved=await api(newRecord?'/api/threats':'/api/threats/'+encodeURIComponent(t.id),{method:newRecord?'POST':'PUT',body:JSON.stringify(item)});
    state.selected=saved.id;await refreshAll();if(state.page==='catalogue')await updateCatalogue();toast('Record saved. Previous ratings are retained under their original revision.');
  });
  if(!newRecord)$('#edit-id').readOnly=true;
  const form=$('#modal-form');
  // Never reuse a previous signature after changing the claim it covered.
  function reopenReview(){
    if($('#edit-review_status').value==='Reviewed'){
      $('#edit-review_status').value='Draft';
      $('#edit-reviewer').value=$('#edit-review_date').value='';
    }
  }
  form.addEventListener('click',event=>{
    if(event.target.closest('[data-action="remove-row"],[data-action="add-evidence"],[data-action="add-mitigation"]')) reopenReview();
  });
  form.addEventListener('input',event=>{
    const row=event.target.closest('.evidence-edit');
    if(row&&['reference_id','basis','supports','note','locator'].includes(event.target.dataset.field)){
      $('[data-field="checked"]',row).checked=false;
      for(const field of ['checked_by','checked_date']) $('[data-field="'+field+'"]',row).value='';
    }
    if(!['review_status','reviewer','review_date'].includes(event.target.name)) reopenReview();
  });
}
function openScopeReview(entity){const s=state.coverage.scope_reviews.find(s=>s.entity===entity);showDialog('Review '+entity,`<div class="form-grid"><div class="full"><label for="edit-status">Review state</label><select id="edit-status" name="status">${['Pending','Reviewed'].map(v=>`<option${v===s.status?' selected':''}>${v}</option>`).join('')}</select></div>${area('reason','How this asset or boundary was considered',s.reason,false,true)}
      ${input('reviewer','Reviewed by',s.reviewer,false)}
      ${input('review_date','Review date',s.review_date,false,'date')}</div>`,'Save scope review',async form=>{await api('/api/scope-reviews',{method:'POST',body:JSON.stringify({...Object.fromEntries(new FormData(form)),entity,revision:s.revision})});await renderCoverage();toast('Scope review saved.');});}
function openRating(id) {
  const t=state.all.find(t=>t.id===id), rater=state.rater;
  showDialog(`${rater} · Rate ${id}`,notice('Your first rating will be locked. Include the effort to obtain access. Use the highest supported impact across confidentiality, integrity, availability, users and recovery.')+`<p class="intro-note"><b>${esc(t.title)}</b><br>${esc(t.description)}<br><b>Actor:</b> ${esc(t.actor)}<br><b>Conditions:</b> ${esc(t.conditions)}<br><b>Controls:</b> ${esc(t.controls)}<br><b>Consequence:</b> ${esc(t.consequence)}</p>
      <div class="form-grid">${scaleSelect('feasibility','Your attack feasibility F',null,false)}
      ${scaleSelect('impact','Your impact I',null,false)}
      ${area('feasibility_reason','Your F reason')} ${area('impact_reason','Your I reason')}</div>
      <section class="form-section"><h3>Shared criteria</h3>${state.model.feasibility.map(f=>`<p class="tab-note"><b>F${f.level}:</b> ${esc(f.criteria)}</p>`).join('')}${state.model.impact.map(i=>`<p class="tab-note"><b>I${i.level}:</b> ${esc(i.criteria)}</p>`).join('')}</section>`,'Lock my initial rating',async form=>{const data=Object.fromEntries(new FormData(form));await api('/api/ratings',{method:'POST',body:JSON.stringify({...data,feasibility:Number(data.feasibility),impact:Number(data.impact),threat_id:id,revision:t.revision,rater})});await renderConsistency();toast('Your initial rating is locked.');});
}
function openConsensus(id) {
  const record=state.consistency.records.find(r=>r.id===id),c=record.consensus||{};
  showDialog('Discussion outcome · '+id,notice('Record what settled the difference or ask the supervisor to decide. This preserves the initial ratings and catalogue scores.')+`<div class="form-grid"><div class="full"><label for="edit-outcome">Outcome</label><select id="edit-outcome" name="outcome">${['Agreed','Escalated'].map(v=>`<option${v===c.outcome?' selected':''}>${v}</option>`).join('')}</select></div>${scaleSelect('feasibility','Agreed F · Empty if escalated',c.feasibility)}
      ${scaleSelect('impact','Agreed I · Empty if escalated',c.impact)}
      ${area('reason','Discussion and reason',c.reason||'',true,true)}
      ${area('criterion','Criterion that decided it or remains unresolved',c.criterion||'',true,true)}
      ${input('recorded_by','Recorded by · Confirm both took part',c.recorded_by||'')}</div>`,'Save discussion',async form=>{const data=Object.fromEntries(new FormData(form));await api('/api/consensus',{method:'POST',body:JSON.stringify({...data,threat_id:id,revision:record.revision,feasibility:data.feasibility?Number(data.feasibility):null,impact:data.impact?Number(data.impact):null})});await renderConsistency();toast('Discussion recorded. Initial ratings remain unchanged.');});
}

document.addEventListener('click',async event=>{
  const link=event.target.closest('a[href^="#"]');
  if(link&&!(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)){
    const href=link.getAttribute('href');
    if(href==='#main'){event.preventDefault();closeMenu(false);return focusTarget($('#main'));}
    if(link.closest('nav'))closeMenu();
    if(href!==location.hash)moveRouteFocus=true;
    else if(link.closest('nav'))event.preventDefault();
  }
  const el=event.target.closest('[data-action]');if(!el)return;
  const action=el.dataset.action;
  try{
    if(action==='reload')return location.reload();
    if(action==='close-dialog'){if(!saving)editor.close();return;}
    if(action==='all-records'){
      state.filters={};
      if(location.hash==='#catalogue'){event.preventDefault();await renderCatalogue();}
    }
    if(action==='filter-band'){state.filters={band:el.dataset.band};moveRouteFocus=true;location.hash='catalogue';return;}
    const selectedButton=()=>$('.threat-row.selected [data-action="select-threat"]');
    if(action==='back-to-row')return focusTarget(selectedButton());
    if(action==='select-threat'){
      state.selected=el.dataset.id;
      if(state.page!=='catalogue'){
        const hash='#catalogue?record='+encodeURIComponent(el.dataset.id);
        location.hash=hash;return;
      }
      if(!state.filtered.some(t=>t.id===state.selected))return;
      for(const row of $$('.threat-row')){
        const btn=$('[data-action="select-threat"]',row), selected=btn.dataset.id===state.selected;
        row.classList.toggle('selected',selected);btn.setAttribute('aria-pressed',selected);
      }
      renderDetail();
      if(matchMedia('(max-width: 1050px)').matches)focusTarget($('#threat-detail h2'));
      return;
    }
    if(action==='clear-filters'){
      state.filters={};$('#filters').reset();
      for(const field of $$('input,select',$('#filters')))field.value='';
      focusTarget($('#filter-q'));await updateCatalogue();return;
    }
    if(action==='new-threat')return openThreatEditor(blankThreat(),true);
    if(action==='edit-threat'){
      const ticket=navigation;
      const item=await api('/api/threats/'+encodeURIComponent(el.dataset.id));
      if(ticket===navigation&&el.isConnected&&!editor.open){el.focus({preventScroll:true});openThreatEditor(item);}
      return;
    }
    if(action==='add-evidence'||action==='add-mitigation'){
      const list=$(action==='add-evidence'?'#evidence-rows':'#mitigation-rows');
      list.insertAdjacentHTML('beforeend',action==='add-evidence'?evidenceRow():mitigationRow());
      return focusTarget($('input:not([type=checkbox]), select, textarea',list.lastElementChild));
    }
    if(action==='remove-row'){
      const row=el.closest('.repeat-row'), sibling=row.nextElementSibling||row.previousElementSibling;
      const next=sibling?$('[data-action="remove-row"]',sibling):row.parentElement.nextElementSibling;
      row.remove();return focusTarget(next);
    }
    if(action==='coverage-cell')return openCoverage(el.dataset.entity,el.dataset.stride);
    if(action==='scope-review')return openScopeReview(el.dataset.entity);
    if(action==='rate'&&consistencyReady)return openRating(el.dataset.id);
    if(action==='consensus'&&consistencyReady)return openConsensus(el.dataset.id);
  }catch(error){toast(error.message);}
});
window.addEventListener('hashchange',navigate);
(async()=>{try{const [model,refs]=await Promise.all([api('/api/model'),api('/api/references')]);state.model=model;state.refs=refs;await navigate();}catch(error){$('#main').innerHTML=`<div class="loading-error"><h2>Start the local server first</h2><p>${esc(error.message)}</p><p>Run <code>python run.py</code> from the project folder. Then open <code>http://127.0.0.1:8000</code>.</p><a href="backup.html">Open the read-only offline backup</a></div>`;}})();
