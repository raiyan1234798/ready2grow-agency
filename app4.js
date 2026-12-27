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
['dashboard','🏠 Dashboard','Revenue, expenses and profit separately, ad spend, ROAS and live activity — the whole agency at a glance.','.hero'],
['clients','🤝 Clients','Every client with retainer, services and health. One tap creates their invoice.','.card'],
['leads','🎯 Leads / CRM','WhatsApp, Instagram and Meta leads in a pipeline — drag cards, move stages, convert to client.','.pipe'],
['proposals','📄 Proposals','Quotations with packages and validity, sent and e-accepted (demo).','.card'],
['onboarding','🚀 Client Onboarding','Access, brand kit, pixel and kickoff checklist with progress per client.','.grid3'],
['campaigns','📣 Campaigns','Meta, Google, WhatsApp and Instagram ads. Drag a budget slider — projected ROAS updates instantly.','.card'],
['approvals','✔️ Approvals','Client budget and creative approvals in one queue. Approving syncs campaign budgets and content.','.card'],
['content','🗓️ Content Calendar','Posts planned, approved and scheduled per client (demo scheduling).','.cal'],
['enquiries','💬 Enquiries','WhatsApp + Instagram automation demo — reply in the thread, auto-reply, convert to lead.','.hero'],
['social','⭐ Social Inbox & Reviews','Comments, DMs and Google reviews in one inbox (demo).','.grid2'],
['seo','🔎 SEO & Website','Keyword ranks, Google Business Profile and website tasks.','.card'],
['growth','📩 Lead Forms & Broadcast','Lead forms plus WhatsApp broadcast campaigns (demo send).','.grid2'],
['invoices','🧾 Invoices & Bills','GST invoices with branded PDF, WhatsApp text bill and 80mm thermal print. Mark paid syncs profit.','.card'],
['finance','📈 Profit & Expenses','Revenue, expenses and profit shown separately — never merged into one number.','.grid'],
['portal','🔐 Client Portal & Renewals','White-label report sharing and retainer renewal tracking.','.grid2'],
['reports','📊 Reports','Channel ROAS, client summary and CSV export — always in sync with live campaigns.','.card'],
['tasks','✅ Team & Tasks','Assign work, run live timers — stopping a timer logs hours to the timesheet.','.card'],
['workload','⏱️ Workload & Timesheet','Team capacity and utilisation, so nobody is overloaded silently.','.grid2'],
['team','🎛️ Team & Permissions','Owner ticks what each user can see. Unticked modules disappear immediately — preview as that user.','.hero']];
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
