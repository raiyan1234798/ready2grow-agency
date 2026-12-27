/* Per-module professional colours (not one pattern everywhere) */
const MC={dashboard:['#8a6d3f','#e9e0cd','#6e5630'],clients:['#8a6d3f','#e9e0cd','#6e5630'],leads:['#6e5630','#e9e0cd','#6e5630'],campaigns:['#8a6d3f','#f5f0e6','#6e5630'],content:['#8a6d3f','#f5f0e6','#6e5630'],enquiries:['#6e5630','#f5f0e6','#6e5630'],invoices:['#8a6d3f','#f5f0e6','#6e5630'],finance:['#8a6d3f','#f5f0e6','#6e5630'],tasks:['#8a6d3f','#e9e0cd','#6e5630'],reports:['#8a6d3f','#f5f0e6','#6e5630'],team:['#6e5630','#fffdf8','#6e5630'],proposals:['#6e5630','#f5f0e6','#6e5630'],onboarding:['#8a6d3f','#f5f0e6','#6e5630'],approvals:['#8a6d3f','#e9e0cd','#6e5630'],social:['#8a6d3f','#e9e0cd','#6e5630'],seo:['#6e5630','#f5f0e6','#26231f'],growth:['#8a6d3f','#e9e0cd','#6e5630'],portal:['#6e5630','#e9e0cd','#6e5630'],workload:['#6e5630','#f5f0e6','#6e5630'],more:['#8a6d3f','#fffdf8','#6e5630']};
MODS.forEach(m=>{if(MC[m[0]])m[4]=MC[m[0]][0]});
function decorate(){
  const c=MC[view]||MC.dashboard,r=document.documentElement.style;
  r.setProperty('--accent',c[0]);r.setProperty('--accent-soft',c[1]);r.setProperty('--accent-dark',c[2]);
  document.body.dataset.view=view;
  document.querySelectorAll('.nav,.tile,.bnav button,.chk').forEach(el=>{
    const oc=el.getAttribute('onclick')||el.querySelector('input')?.getAttribute('onchange')||'';
    const mm=oc.match(/go\('([a-z]+)'\)/)||oc.match(/setPerm\(\d+,'([a-z]+)'/);
    const id=mm?mm[1]:(el.classList.contains('chk')?null:null);
    if(id&&MC[id]){el.style.setProperty('--mc',MC[id][0]);el.style.setProperty('--mcsoft',MC[id][1]);el.style.setProperty('--mcdark',MC[id][2])}
  });
}
const _renderV7=render;
render=function(keep){_renderV7(keep);decorate()};

/* Guided tour v7: spotlight on the real module content, card clamped in viewport */
const TOUR7=[
['dashboard','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg> Dashboard','Revenue, expenses and profit separately, ad spend, ROAS and live activity — the whole agency at a glance.','.hero'],
['clients','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5S13.9 16 14.5 19"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.3.2 3.9 1.6 4.4 4"/></svg> Clients','Every client with retainer, services and health. One tap creates their invoice.','.card'],
['leads','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> Leads / CRM','WhatsApp, Instagram and Meta leads in a pipeline — drag cards, move stages, convert to client.','.pipe'],
['proposals','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg> Proposals','Quotations with packages and validity, sent and e-accepted (demo).','.card'],
['onboarding','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15c-1.5 1.2-2 4-2 6 2 0 4.8-.5 6-2"/><path d="M14 4c3-1 6 0 6 0s1 3 0 6c-1.6 4.8-7 8-11 8l-4-4c0-4 3.2-8.4 9-10z"/><circle cx="14.5" cy="9.5" r="1.8"/></svg> Client Onboarding','Access, brand kit, pixel and kickoff checklist with progress per client.','.grid3'],
['campaigns','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v3l11 4V6L4 11z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.5"/><path d="M18.5 9.5a4 4 0 0 1 0 6"/></svg> Campaigns','Meta, Google, WhatsApp and Instagram ads. Drag a budget slider — projected ROAS updates instantly.','.card'],
['approvals','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg> Approvals','Client budget and creative approvals in one queue. Approving syncs campaign budgets and content.','.card'],
['content','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg> Content Calendar','Posts planned, approved and scheduled per client (demo scheduling).','.cal'],
['enquiries','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg> Enquiries','WhatsApp + Instagram automation demo — reply in the thread, auto-reply, convert to lead.','.hero'],
['social','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2L4.5 9.5l5.2-.7z"/></svg> Social Inbox & Reviews','Comments, DMs and Google reviews in one inbox (demo).','.grid2'],
['seo','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg> SEO & Website','Keyword ranks, Google Business Profile and website tasks.','.card'],
['growth','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg> Lead Forms & Broadcast','Lead forms plus WhatsApp broadcast campaigns (demo send).','.grid2'],
['invoices','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/></svg> Invoices & Bills','GST invoices with branded PDF, WhatsApp text bill and 80mm thermal print. Mark paid syncs profit.','.card'],
['finance','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16"/><path d="M7 15l4-4 3 2.5L19 8"/><path d="M15 8h4v4"/></svg> Profit & Expenses','Revenue, expenses and profit shown separately — never merged into one number.','.grid'],
['portal','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.2" r="1.3" fill="currentColor"/></svg> Client Portal & Renewals','White-label report sharing and retainer renewal tracking.','.grid2'],
['reports','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/></svg> Reports','Channel ROAS, client summary and CSV export — always in sync with live campaigns.','.card'],
['tasks','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg> Team & Tasks','Assign work, run live timers — stopping a timer logs hours to the timesheet.','.card'],
['workload','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 3h5"/></svg> Workload & Timesheet','Team capacity and utilisation, so nobody is overloaded silently.','.grid2'],
['team','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h9M18 7h1M5 17h3M12 17h7"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg> Team & Permissions','Owner ticks what each user can see. Unticked modules disappear immediately — preview as that user.','.hero']];
let tourSteps7=[];
function tourCleanup(){document.querySelectorAll('.tour,.tour-dim').forEach(e=>e.remove());
  document.querySelectorAll('.tour-target').forEach(e=>e.classList.remove('tour-target'))}
function startTour(){if(!user)return;tourSteps7=TOUR7.filter(t=>can(t[0]));tourStep=0;showTour()}
function endTour(){tourStep=-1;tourCleanup()}
function tourNav(d){tourStep+=d;if(tourStep<0)tourStep=0;showTour()}
function placeTour(card,target){
  const vw=innerWidth,vh=innerHeight,pad=12;
  const bnav=document.querySelector('.bnav');
  const reserve=(bnav&&getComputedStyle(bnav).display!='none')?96:pad;
  const cw=card.offsetWidth,ch=card.offsetHeight;
  let x,y;
  if(target){const r=target.getBoundingClientRect();
    x=Math.min(Math.max(pad,r.left),Math.max(pad,vw-cw-pad));
    const below=r.bottom+14,above=r.top-ch-14;
    if(below+ch<=vh-reserve)y=below;
    else if(above>=pad)y=above;
    else y=Math.max(pad,vh-reserve-ch);
  }else{x=Math.max(pad,vw-cw-pad);y=Math.max(pad,vh-reserve-ch)}
  x=Math.min(Math.max(pad,x),Math.max(pad,vw-cw-pad));
  y=Math.min(Math.max(pad,y),Math.max(pad,vh-reserve-ch));
  card.style.left=x+'px';card.style.top=y+'px';card.style.right='auto';card.style.bottom='auto';
  card.dataset.placed=JSON.stringify({x:Math.round(x),y:Math.round(y),w:cw,h:ch,vw,vh,reserve});
}
function showTour(){
  tourCleanup();
  if(tourStep<0||tourStep>=tourSteps7.length)return endTour();
  const s=tourSteps7[tourStep],c=MC[s[0]]||MC.dashboard;
  view=s[0];filter='All';query='';render();
  requestAnimationFrame(()=>{
    let target=document.querySelector('.main '+s[3])||document.querySelector('.main .card')||document.querySelector('.main .top');
    if(target){target.scrollIntoView({block:'center',behavior:'auto'});target.classList.add('tour-target');
      target.style.setProperty('--tour-c',c[0])}
    const dim=document.createElement('div');dim.className='tour-dim';document.body.append(dim);
    const d=document.createElement('div');d.className='tour';d.setAttribute('role','dialog');d.setAttribute('aria-label','Guided tour');
    d.style.setProperty('--tour-c',c[0]);d.style.setProperty('--tour-soft',c[1]);d.style.setProperty('--tour-dark',c[2]);
    d.innerHTML=`<button class="t-close" onclick="endTour()" aria-label="Close tour">✕</button>
    <div class="t-head"><span class="t-ic">${s[1].split(' ')[0]}</span><div><small>GUIDED TOUR · STEP ${tourStep+1} OF ${tourSteps7.length}</small><h3>${s[1].slice(s[1].indexOf(' ')+1)}</h3></div></div>
    <p>${s[2]}</p>
    <div class="bar"><i style="width:${(tourStep+1)/tourSteps7.length*100}%"></i></div>
    <div class="t-btns"><button class="btn2" onclick="endTour()">Skip</button><span class="sp"></span>
    ${tourStep?'<button class="btn2" onclick="tourNav(-1)">← Back</button>':''}
    <button class="btn" id="tourNext" onclick="tourNav(1)">${tourStep==tourSteps7.length-1?'Finish ✓':'Next →'}</button></div>`;
    document.body.append(d);
    placeTour(d,target);
    requestAnimationFrame(()=>placeTour(d,target));
    document.getElementById('tourNext')?.focus({preventScroll:true});
  });
}
let tourRsz;addEventListener('resize',()=>{if(tourStep<0)return;clearTimeout(tourRsz);
  tourRsz=setTimeout(()=>{const d=document.querySelector('.tour'),t=document.querySelector('.tour-target');if(d)placeTour(d,t)},120)});
addEventListener('keydown',e=>{if(tourStep<0)return;
  if(e.key=='Escape')endTour();
  else if(e.key=='ArrowRight')tourNav(1);
  else if(e.key=='ArrowLeft')tourNav(-1)});
decorate();
