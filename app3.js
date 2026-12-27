const nid=a=>Math.max(0,...a.map(x=>x.id))+1;
function del(k,id){DB[k]=DB[k].filter(x=>x.id!=id);save();render();toast('Deleted')}
function advanceLead(id){const st=['New','Contacted','Meeting','Proposal','Negotiation','Won'],l=DB.leads.find(x=>x.id==id);l.stage=st[Math.min(5,st.indexOf(l.stage)+1)];save();render();toast(l.name+' → '+l.stage)}
function convertLead(id){const l=DB.leads.find(x=>x.id==id);DB.clients.push({id:nid(DB.clients),name:l.name,industry:'New client',city:'—',services:l.source,retainer:l.value,status:'Onboarding',health:'New',phone:'—'});l.stage='Won';save();render();toast(l.name+' converted to client <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21l3.5-9L17 20.5z"/><path d="M15 4h.01M19 8h.01M11 3v2M20 13h-2"/></svg>')}
function toggleCamp(id){const c=DB.campaigns.find(x=>x.id==id);c.status=c.status=='Live'?'Paused':'Live';save();render();toast(c.name+' '+c.status.toLowerCase()+' (demo)')}
function cyclePost(id){const p=DB.posts.find(x=>x.id==id);p.status=p.status=='Draft'?'Approved':p.status=='Approved'?'Scheduled':'Published (demo)';save();render();toast('Post → '+p.status)}
function cycleTask(id){const t=DB.tasks.find(x=>x.id==id);t.status=t.status=='To do'?'In progress':'Done';save();render();toast('Task → '+t.status)}
function replyEnq(id){const e=DB.enquiries.find(x=>x.id==id);e.status='Replied';save();render();toast('Demo auto-reply sent on '+e.channel)}
function enqToLead(id){const e=DB.enquiries.find(x=>x.id==id);DB.leads.push({id:nid(DB.leads),name:e.name,source:e.channel,value:40000,stage:'New',owner:'Priya',follow:'2026-12-29'});e.status='Replied';save();render();toast(e.name+' added to CRM pipeline')}
function markPaid(id){DB.invoices.find(x=>x.id==id).status='Paid';save();render();toast('Invoice marked paid')}
function clientInvoice(id){const c=DB.clients.find(x=>x.id==id);DB.invoices.unshift({id:nid(DB.invoices),no:'R2G-2026-'+(100+nid(DB.invoices)),client:c.name,amount:c.retainer,status:'Pending',date:new Date().toISOString().slice(0,10),service:'Digital marketing retainer'});save();go('invoices');toast('Invoice created for '+c.name)}
function togglePerm(uid,mod,on){const u=DB.users.find(x=>x.id==uid);u.perms=on?[...new Set([...u.perms,mod,'more'])]:u.perms.filter(p=>p!=mod);save();toast(mod+(on?' enabled':' hidden')+' for '+u.name)}
function allPerms(uid,on){const u=DB.users.find(x=>x.id==uid);u.perms=on?MODS.map(m=>m[0]):['dashboard','more'];save();render()}
function previewUser(uid){user=DB.users.find(x=>x.id==uid);view='dashboard';render();toast('Previewing as '+user.name+' — logout to return')}
function resetDemo(){DB=seed();save();user=DB.users[0];view='dashboard';render();toast('Demo data reset')}

function cycleItem(k,id,stages){const x=DB[k].find(y=>y.id==id);x.status=stages[(stages.indexOf(x.status)+1)%stages.length];save();render();toast('Status → '+x.status)}
function setItem(k,id,st){DB[k].find(y=>y.id==id).status=st;save();render();toast(st+' (demo)')}
function bumpOnboard(id){const x=DB.onboarding.find(y=>y.id==id);x.pct=Math.min(100,x.pct+20);if(x.pct>=100)x.step='Onboarding complete <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21l3.5-9L17 20.5z"/><path d="M15 4h.01M19 8h.01M11 3v2M20 13h-2"/></svg>';save();render();toast(x.client+' '+x.pct+'%')}
function socialToLead(id){const x=DB.social.find(y=>y.id==id);DB.leads.unshift({id:nid(DB.leads),name:x.client+' enquiry',source:x.channel,value:30000,stage:'New',owner:'Priya',follow:'2026-12-29'});x.status='Replied';save();render();toast('Added to CRM pipeline')}
function logHours(id,h){const x=DB.timesheet.find(y=>y.id==id);x.hours=Math.min(x.capacity+8,x.hours+h);save();render();toast(x.name+' '+x.hours+'h logged')}
function quickAdd(){const map={clients:'client',leads:'lead',campaigns:'campaign',content:'post',invoices:'invoice',finance:'expense',tasks:'task',team:'user',proposals:'proposal',approvals:'approval',seo:'seo',growth:'broadcast'};addForm(map[view]||'lead')}
const FORMS={
client:[['name','Client name','text'],['industry','Industry','text'],['city','City','text'],['services','Services','text'],['retainer','Monthly retainer ₹','number']],
lead:[['name','Business name','text'],['source','Source','text'],['value','Expected value ₹/mo','number'],['owner','Owner','text']],
campaign:[['client','Client','text'],['channel','Channel (Meta Ads/Google Ads/WhatsApp/Instagram)','text'],['name','Campaign name','text'],['budget','Budget ₹','number']],
post:[['client','Client','text'],['platform','Platform','text'],['title','Content title','text'],['when','When (YYYY-MM-DD HH:MM)','text']],
invoice:[['client','Client','text'],['service','Service','text'],['amount','Amount ₹ (GST incl.)','number']],
expense:[['name','Expense','text'],['cat','Category','text'],['amount','Amount ₹','number']],
task:[['title','Task','text'],['owner','Owner','text'],['due','Due date','date']],
user:[['name','User name','text'],['role','Role (Manager/Staff)','text']],
proposal:[['client','Client','text'],['pkg','Package','text'],['value','Value ₹/mo','number'],['valid','Valid till','date']],
approval:[['kind','Type (Budget/Creative)','text'],['client','Client','text'],['title','Request','text'],['amount','Amount ₹ (0 for creative)','number']],
seo:[['client','Client','text'],['keyword','Keyword','text'],['task','Task','text']],
leadform:[['client','Client','text'],['kind','Type (Meta Lead Form/Website Form/Landing Page)','text'],['name','Form name','text']],
broadcast:[['client','Client','text'],['title','Campaign','text'],['audience','Audience size','number']]};
function addForm(kind){const f=FORMS[kind];$('#ov').innerHTML=`<div class="modal" onclick="if(event.target==this)this.remove()"><form class="mbox" onsubmit="submitForm(event,'${kind}')">
<h3 style="font-size:21px">Add ${kind}</h3>${f.map(x=>`<label>${x[1]}</label><input name="${x[0]}" type="${x[2]}" required>`).join('')}
<div class="row" style="margin-top:20px"><button class="btn" type="submit">Save</button><button class="btn2" type="button" onclick="document.querySelector('.modal').remove()">Cancel</button></div></form></div>`}
function submitForm(e,kind){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));['retainer','value','budget','amount','audience'].forEach(k=>{if(d[k])d[k]=+d[k]});
if(kind=='client')DB.clients.unshift({id:nid(DB.clients),status:'Onboarding',health:'New',phone:'—',...d});
if(kind=='lead')DB.leads.unshift({id:nid(DB.leads),stage:'New',follow:'2026-12-29',...d});
if(kind=='campaign')DB.campaigns.unshift({id:nid(DB.campaigns),spend:0,impr:0,clicks:0,conv:0,revenue:0,status:'Learning',...d});
if(kind=='post')DB.posts.unshift({id:nid(DB.posts),status:'Draft',...d});
if(kind=='invoice')DB.invoices.unshift({id:nid(DB.invoices),no:'R2G-2026-'+(100+nid(DB.invoices)),status:'Pending',date:new Date().toISOString().slice(0,10),...d});
if(kind=='expense')DB.expenses.unshift({id:nid(DB.expenses),...d});
if(kind=='task')DB.tasks.unshift({id:nid(DB.tasks),status:'To do',priority:'Medium',...d});
if(kind=='user')DB.users.push({id:nid(DB.users),perms:['dashboard','tasks','more'],...d});
if(kind=='proposal')DB.proposals.unshift({id:nid(DB.proposals),status:'Draft',...d});
if(kind=='approval')DB.approvals.unshift({id:nid(DB.approvals),status:'Pending',...d});
if(kind=='seo')DB.seo.unshift({id:nid(DB.seo),rank:20,prev:20,status:'In progress',...d});
if(kind=='leadform')DB.leadforms.unshift({id:nid(DB.leadforms),leads:0,status:'Live',...d});
if(kind=='broadcast')DB.broadcasts.unshift({id:nid(DB.broadcasts),replies:0,status:'Draft',...d});
save();document.querySelector('.modal').remove();render();toast('Saved <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>')}
function exportCSV(){const rows=[['Client','Channel','Spend','Revenue','ROAS'],...DB.campaigns.map(c=>[c.client,c.channel,c.spend,c.revenue,(c.revenue/c.spend).toFixed(2)])];
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'}));a.download='ready2grow-report.csv';a.click();toast('CSV exported')}
const inv=id=>DB.invoices.find(x=>x.id==id);
function invText(i){const base=i.amount/1.18,g=i.amount-base;return `*READY2GROW*\nTax Invoice ${i.no} · ${i.date}\nGSTIN: 33XXXXX0000X1Z5 (demo)\n------------------------------\nClient: ${i.client}\nService: ${i.service}\nTaxable value: ${fmt(base)}\nCGST 9%: ${fmt(g/2)} · SGST 9%: ${fmt(g/2)}\n*TOTAL: ${fmt(i.amount)}*\nStatus: ${i.status}\n------------------------------\nThank you for growing with Ready2Grow!`}
function invoiceWA(id){const t=invText(inv(id));navigator.clipboard?.writeText(t);window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');toast('WhatsApp text bill opened + copied')}
function invoiceThermal(id){const i=inv(id),base=i.amount/1.18,g=i.amount-base,w=window.open('','_blank');
w.document.write(`<html><head><title>${i.no}</title><style>@page{size:80mm auto;margin:4mm}body{font-family:monospace;width:72mm;margin:auto;text-align:center;font-size:13px}hr{border:0;border-top:1px dashed #26231f}.l{text-align:left}h2{margin:4px}</style></head><body>
<h2>READY2GROW</h2><div>Agency OS · Chennai (demo)<br>GSTIN 33XXXXX0000X1Z5</div><hr><div class="l">Invoice: ${i.no}<br>Date: ${i.date}<br>Client: ${esc(i.client)}<br>Service: ${esc(i.service)}</div><hr>
<div class="l">Taxable: ${fmt(base)}<br>CGST 9%: ${fmt(g/2)}<br>SGST 9%: ${fmt(g/2)}</div><hr><h2>TOTAL ${fmt(i.amount)}</h2><div>Status: ${i.status}<br><br>[ QR placeholder ]<br>Thank you for growing with Ready2Grow!</div>
<script>onload=()=>print()<\/script>
</body></html>`);w.document.close()}
function invoicePDF(id){const i=inv(id),base=i.amount/1.18,g=i.amount-base;
const lines=['READY2GROW','TAX INVOICE  '+i.no+'   '+i.date,'GSTIN: 33XXXXX0000X1Z5 (demo)  |  Chennai','','Billed to: '+i.client,'Service: '+i.service,'','Taxable value: '+fmt(base),'CGST 9%: '+fmt(g/2),'SGST 9%: '+fmt(g/2),'TOTAL (GST included): '+fmt(i.amount),'Status: '+i.status,'','Thank you for growing with Ready2Grow!'];
const escP=s=>s.replace(/[()\\]/g,'').replace(/₹/g,'Rs.');
let content='BT /F1 20 Tf 50 790 Td ('+escP(lines[0])+') Tj ET\n'+lines.slice(1).map((l,n)=>`BT /F1 ${n==9?15:12} Tf 50 ${752-n*24} Td (${escP(l)}) Tj ET`).join('\n');
content+='\n0.43 0.16 0.85 rg 0 800 595 42 re f';
const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',`<< /Length ${content.length} >>\nstream\n${content}\nendstream`,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
let pdf='%PDF-1.4\n',off=[];objs.forEach((o,n)=>{off[n]=pdf.length;pdf+=`${n+1} 0 obj\n${o}\nendobj\n`});
const x=pdf.length;pdf+=`xref\n0 6\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,'0')+' 00000 n ').join('\n')+`\ntrailer << /Size 6 /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));a.download=i.no+'.pdf';a.click();toast('Branded PDF invoice downloaded')}
const TOUR=[['dashboard','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg> Dashboard','Revenue, expenses and profit separately, plus ad spend and ROAS at a glance.'],
['clients','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5S13.9 16 14.5 19"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.3.2 3.9 1.6 4.4 4"/></svg> Clients','Every client with retainer, services and health. Create an invoice in one tap.'],
['leads','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> Leads / CRM','WhatsApp, Instagram and Meta leads in a pipeline — move, convert to client.'],
['campaigns','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v3l11 4V6L4 11z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.5"/><path d="M18.5 9.5a4 4 0 0 1 0 6"/></svg> Campaigns','Meta, Google, WhatsApp and Instagram ads with spend pacing, CPL and ROAS.'],
['content','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg> Content Calendar','Plan and schedule posts per client (demo scheduling).'],
['enquiries','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg> Enquiries','WhatsApp + Instagram automation demo — auto-reply and convert to lead.'],
['invoices','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/></svg> Invoices','GST invoice PDF, WhatsApp text bill and 80mm thermal print.'],
['proposals','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg> Proposals','Quotations with packages, validity and demo e-accept.'],['approvals','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg> Approvals','Client budget + creative approvals in one queue.'],['portal','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.2" r="1.3" fill="currentColor"/></svg> Client Portal','White-label report sharing and retainer renewals.'],['team','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h9M18 7h1M5 17h3M12 17h7"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg> Permissions','Owner ticks what each user can see — applies immediately.']];
function startTour(){tourStep=0;showTour()}
function showTour(){const steps=TOUR.filter(t=>can(t[0]));if(tourStep>=steps.length)return endTour();
const s=steps[tourStep];view=s[0];render();
const d=document.createElement('div');d.className='tour';d.innerHTML=`<small style="color:#c8ad82;font-weight:800">GUIDED TOUR · ${tourStep+1}/${steps.length}</small><h3 style="margin-top:6px">${s[1]}</h3><p>${s[2]}</p>
<div class="bar" style="background:#6e5630;margin-bottom:14px"><i style="width:${(tourStep+1)/steps.length*100}%"></i></div>
<div class="row"><button class="btn2" onclick="endTour()">Skip</button>${tourStep?'<button class="btn2" onclick="tourStep--;showTour()">Back</button>':''}<button class="btn" onclick="tourStep++;showTour()">${tourStep==steps.length-1?'Finish':'Next →'}</button></div>`;
document.body.append(d)}
function endTour(){tourStep=-1;document.querySelector('.tour')?.remove()}

/* ===== Real-time interactive layer (demo simulation, cross-module sync) ===== */
if(!DB.v3){DB.activity=[{icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v3l11 4V6L4 11z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.5"/><path d="M18.5 9.5a4 4 0 0 1 0 6"/></svg>',text:'Aura Boutique campaign crossed 4.0x ROAS',when:'Just now'},{icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',text:'Casa Interiors moved to Proposal',when:'12 min ago'},{icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/></svg>',text:'Aura Boutique invoice paid',when:'1 hr ago'}];
DB.notifs=[{icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>',text:'2 approvals waiting for client decision',view:'approvals',read:false},{icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>',text:'New WhatsApp enquiry from Meera Jewels',view:'enquiries',read:false},{icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3.5L20.5 7 17 10.5"/><path d="M20.5 7H8a4.5 4.5 0 0 0-4.5 4.5"/><path d="M7 20.5L3.5 17 7 13.5"/><path d="M3.5 17H16a4.5 4.5 0 0 0 4.5-4.5"/></svg>',text:'Spice Route Kitchen retainer at risk',view:'portal',read:false}];
DB.enquiries.forEach(e=>e.thread=e.thread||[{who:'them',text:e.msg}]);DB.tasks.forEach(t=>{t.elapsed=t.elapsed||0;t.runningSince=null});
DB.v3=1;save()}
let liveOn=true,liveTick=0;
function act(icon,text,viewName){DB.activity.unshift({icon,text,when:'Just now'});DB.activity=DB.activity.slice(0,30);
DB.notifs.unshift({icon,text,view:viewName||view,read:false});DB.notifs=DB.notifs.slice(0,30);save()}
function renderKeep(){const y=scrollY;render();scrollTo(0,y)}
function unread(){return DB.notifs.filter(n=>!n.read).length}
function openNotifs(){const d=document.createElement('div');d.id='ndrawer';
d.innerHTML=`<div class="scrim" onclick="closeNotifs()"></div><aside class="drawer"><div class="sec"><h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg> Notifications</h3><button class="btnS" onclick="closeNotifs()">Close</button></div>
<button class="btn2" onclick="DB.notifs.forEach(n=>n.read=true);save();closeNotifs();renderKeep()">Mark all read</button>
${DB.notifs.map((n,i)=>`<div class="note" style="${n.read?'opacity:.55':''}"><b>${n.icon} ${esc(n.text)}</b><br><button class="btnS" onclick="openNotif(${i})">Open →</button></div>`).join('')||'<p class="mut">No notifications.</p>'}</aside>`;
document.body.append(d)}
function closeNotifs(){document.getElementById('ndrawer')?.remove()}
function openNotif(i){DB.notifs[i].read=true;save();const v=DB.notifs[i].view;closeNotifs();can(v)?go(v):renderKeep()}
function gSearch(q){const box=document.getElementById('gres');if(!box)return;query=q;
if(q.trim().length<2){box.innerHTML='';return}
const hits=[];
DB.clients.filter(match).forEach(c=>hits.push(['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5S13.9 16 14.5 19"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.3.2 3.9 1.6 4.4 4"/></svg> Client',c.name+' · '+fmt(c.retainer)+'/mo','clients']));
DB.leads.filter(match).forEach(l=>hits.push(['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> Lead',l.name+' · '+l.stage,'leads']));
DB.campaigns.filter(match).forEach(c=>hits.push(['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v3l11 4V6L4 11z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.5"/><path d="M18.5 9.5a4 4 0 0 1 0 6"/></svg> Campaign',c.client+' · '+c.name,'campaigns']));
DB.invoices.filter(match).forEach(i=>hits.push(['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/></svg> Invoice',i.no+' · '+i.client+' · '+i.status,'invoices']));
DB.tasks.filter(match).forEach(t=>hits.push(['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg> Task',t.title+' · '+t.status,'tasks']));
box.innerHTML=`<div class="gres">${hits.slice(0,9).map(h=>`<button onclick="query='';go('${h[2]}')"><span><b>${h[0]}</b><br><span class="mut">${esc(h[1])}</span></span><span>→</span></button>`).join('')||'<p class="mut" style="padding:11px">No matches. Try a client, lead or campaign.</p>'}</div>`}
function shell(inner){const m=MODS.find(x=>x[0]==view);
$('#root').innerHTML=`<div class="app"><aside class="side"><div class="logo"><div class="mark">R</div><div><h2>Ready2Grow</h2><small>Agency OS · Demo</small></div></div>${navHTML()}
<div class="grp">Session</div><button class="nav" onclick="startTour()"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></span>Guided tour</button>
<button class="nav" onclick="logout()"><span class="ic">↩</span>Logout (${esc(user.name)})</button></aside>
<main class="main"><div class="top"><div><h1>${m[1]}</h1><div class="sub">${m[5]} · <span class="tag a">Demo · sample data</span></div></div>
<div class="gsearch"><input placeholder="<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg> Search clients, leads, campaigns, invoices…" oninput="gSearch(this.value)" aria-label="Global search"><div id="gres"></div></div>
<div class="row"><span class="livePill"><span class="liveDot"></span>${liveOn?'Live demo':'Paused'} <button class="btnS" onclick="liveOn=!liveOn;renderKeep()">${liveOn?'Pause':'Resume'}</button></span>
<button class="bell" onclick="openNotifs()" aria-label="Notifications"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg>${unread()?`<em>${unread()}</em>`:''}</button>
<button class="btn2" onclick="startTour()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg> Tour</button><button class="btn" onclick="quickAdd()">+ Add</button></div></div>${inner}</main></div>
<nav class="bnav">${[['dashboard','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>','Home'],['clients','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5S13.9 16 14.5 19"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.3.2 3.9 1.6 4.4 4"/></svg>','Clients'],['campaigns','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v3l11 4V6L4 11z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.5"/><path d="M18.5 9.5a4 4 0 0 1 0 6"/></svg>','Ads'],['leads','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>','Leads'],['more','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>','More']].filter(x=>can(x[0])).map(x=>`<button class="${view==x[0]?'on':''}" onclick="go('${x[0]}')"><i>${x[1]}</i>${x[2]}</button>`).join('')}</nav><div id="ov"></div>`}
function channelChart(){const chs=[...new Set(DB.campaigns.map(c=>c.channel))],mx=Math.max(...chs.map(ch=>DB.campaigns.filter(c=>c.channel==ch).reduce((a,c)=>a+c.revenue,0)),1);
return chs.map(ch=>{const cs=DB.campaigns.filter(c=>c.channel==ch),r=cs.reduce((a,c)=>a+c.revenue,0),sp=cs.reduce((a,c)=>a+c.spend,0);
return `<div class="chartRow"><b>${ch}</b><div class="chartBar"><i style="width:${r/mx*100}%"></i></div><span class="tag g">${(r/sp).toFixed(1)}x ROAS</span></div>`}).join('')}
function vDashboard2(){const stages=['New','Contacted','Meeting','Proposal','Negotiation','Won'];
return vDashboard()+`<div class="grid2"><div class="card"><div class="sec"><h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/></svg> Revenue by channel — live</h3><button class="btnS" onclick="go('reports')">Reports</button></div>${channelChart()}
<p class="mut">Updates instantly when budgets, approvals or campaign status change. ${liveOn?'Live simulation is ON.':'Live simulation paused.'}</p></div>
<div class="card"><div class="sec"><h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> Pipeline funnel</h3><button class="btnS" onclick="go('leads')">Drag pipeline</button></div><div class="funnel">
${stages.map(st=>{const ls=DB.leads.filter(l=>l.stage==st);return `<div><span><b>${st}</b> · ${ls.length} leads</span><b>${fmt(ls.reduce((a,l)=>a+l.value,0))}/mo</b></div>`}).join('')}</div></div></div>
<div class="card"><div class="sec"><h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L5 13h5l-1 9 8-11h-5z"/></svg> Live activity</h3><span class="livePill"><span class="liveDot"></span>Cross-module sync</span></div>
${DB.activity.slice(0,7).map(a=>`<div class="act"><i>${a.icon}</i><div><b>${esc(a.text)}</b><div class="mut">${esc(a.when)}</div></div></div>`).join('')}</div>`}
VIEWS.dashboard=vDashboard2;
function vLeads2(){const stages=['New','Contacted','Meeting','Proposal','Negotiation','Won'];
return tools('Search leads, source, owner…')+`<div class="sec"><h3>CRM pipeline · ${fmt(DB.leads.reduce((s,l)=>s+l.value,0))}/mo total</h3><span class="mut">Drag cards between stages (or use Move →)</span><button class="btn" onclick="addForm('lead')">+ Add lead</button></div>
<div class="pipe">${stages.map(st=>`<div class="col" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="dropLead(event,'${st}')">
<h4>${st} <span class="tag">${DB.leads.filter(l=>l.stage==st).length}</span></h4>
${DB.leads.filter(l=>l.stage==st&&match(l)).map(l=>`<div class="deal" draggable="true" ondragstart="dragLead(event,${l.id})" ondragend="this.classList.remove('dragging')"><b>${esc(l.name)}</b><span class="tag p">${esc(l.source)}</span>
<p class="mut" style="margin:7px 0">${fmt(l.value)}/mo · ${esc(l.owner)}<br>Follow-up ${l.follow}</p>
${st!='Won'?`<button class="btnS grn" onclick="advanceLead(${l.id})">Move →</button>`:''} <button class="btnS" onclick="convertLead(${l.id})">Convert</button></div>`).join('')||'<p class="mut">Drop leads here</p>'}</div>`).join('')}</div>`}
VIEWS.leads=vLeads2;
let dragId=null;
function dragLead(e,id){dragId=id;e.dataTransfer.setData('text/plain',id);e.target.classList.add('dragging')}
function dropLead(e,st){e.preventDefault();const l=DB.leads.find(x=>x.id==(dragId||e.dataTransfer.getData('text/plain')));if(!l)return;
l.stage=st;act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',l.name+' moved to '+st,'leads');save();renderKeep();toast(l.name+' → '+st+' · dashboard funnel updated')}
function advanceLead(id){const st=['New','Contacted','Meeting','Proposal','Negotiation','Won'],l=DB.leads.find(x=>x.id==id);
l.stage=st[Math.min(5,st.indexOf(l.stage)+1)];act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',l.name+' moved to '+l.stage,'leads');save();renderKeep();toast(l.name+' → '+l.stage)}
function convertLead(id){const l=DB.leads.find(x=>x.id==id);
if(!DB.clients.some(c=>c.name==l.name))DB.clients.push({id:nid(DB.clients),name:l.name,industry:'New client',city:'—',services:l.source,retainer:l.value,status:'Onboarding',health:'New',phone:'—'});
l.stage='Won';act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5S13.9 16 14.5 19"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.3.2 3.9 1.6 4.4 4"/></svg>',l.name+' converted to client','clients');save();renderKeep();toast(l.name+' converted — now in Clients + Onboarding')}
function projCamp(id,val){const c=DB.campaigns.find(x=>x.id==id),b=+val,ratio=c.spend?c.revenue/c.spend:0;
const set=(k,v)=>{const el=document.getElementById(k+id);if(el)el.textContent=v};
set('bud',fmt(b));set('proj',fmt(b*ratio));set('proas',ratio.toFixed(1)+'x');set('pconv',Math.round(c.conv*(b/Math.max(c.budget,1))))}
function applyBudget(id,val){const c=DB.campaigns.find(x=>x.id==id);c.budget=+val;
act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v3l11 4V6L4 11z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.5"/><path d="M18.5 9.5a4 4 0 0 1 0 6"/></svg>',c.client+' budget set to '+fmt(c.budget)+' · projected ROAS '+(c.revenue/c.spend).toFixed(1)+'x','campaigns');save();renderKeep();toast('Budget updated — dashboard + reports synced')}
function vCampaigns2(){const ch=['All','Meta Ads','Google Ads','WhatsApp','Instagram'];
const list=DB.campaigns.filter(c=>(filter=='All'||c.channel==filter)&&match(c));
return tools('Search campaign, client, channel…')+`<div class="chips" style="margin-bottom:13px">${ch.map(c=>`<button class="chip ${filter==c?'on':''}" onclick="filter='${c}';renderKeep()">${c}</button>`).join('')}<button class="btn" style="margin-left:auto" onclick="addForm('campaign')">+ Campaign</button></div>
<div class="grid keep2">${kpi('Total ad spend',fmt(spend()),liveOn?'Live simulation updating':'Paused','#c8ad82')}${kpi('Revenue attributed',fmt(campRev()),'Sample attribution','#6e5630')}${kpi('Blended ROAS',(campRev()/spend()).toFixed(2)+'x','Revenue ÷ spend','#6e5630')}${kpi('Conversions',DB.campaigns.reduce((s,c)=>s+c.conv,0).toLocaleString('en-IN'),'Leads + orders','#8a6d3f')}</div>
<div class="card"><h3 style="margin-bottom:6px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h9M18 7h1M5 17h3M12 17h7"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg> Budget simulator — drag a slider</h3><p class="mut" style="margin-bottom:10px">Projected revenue, conversions and ROAS recalculate instantly. Release to apply everywhere.</p>
${list.map(c=>`<div style="padding:14px 0;border-bottom:1px solid #fffdf8"><div class="row" style="justify-content:space-between"><div><b>${esc(c.client)}</b> <span class="tag">${esc(c.channel)}</span><div class="mut">${esc(c.name)} · spent ${fmt(c.spend)} · ${c.conv} conv. · CTR ${(c.clicks/c.impr*100).toFixed(1)}%</div></div>
<span class="tag ${c.status=='Live'?'g':'a'}">${c.status}</span></div>
<input type="range" min="5000" max="200000" step="5000" value="${c.budget}" oninput="projCamp(${c.id},this.value)" onchange="applyBudget(${c.id},this.value)" aria-label="Budget for ${esc(c.client)}">
<div class="row" style="justify-content:space-between"><span class="mut">Budget <b id="bud${c.id}">${fmt(c.budget)}</b></span><span class="mut">Projected revenue <b id="proj${c.id}">${fmt(c.budget*c.revenue/c.spend)}</b></span>
<span class="mut">Projected conv. <b id="pconv${c.id}">${Math.round(c.conv)}</b></span><span class="tag g" id="proas${c.id}">${(c.revenue/c.spend).toFixed(1)}x ROAS</span>
<button class="btnS" onclick="toggleCamp(${c.id})">${c.status=='Live'?'⏸ Pause':'▶ Resume'}</button></div>
<div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,c.spend/c.budget*100)}%"></i></div></div>`).join('')||'<p class="mut">No campaigns match.</p>'}</div>`}
VIEWS.campaigns=vCampaigns2;
function toggleCamp(id){const c=DB.campaigns.find(x=>x.id==id);c.status=c.status=='Live'?'Paused':'Live';
act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v3l11 4V6L4 11z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.5"/><path d="M18.5 9.5a4 4 0 0 1 0 6"/></svg>',c.client+' campaign '+c.status.toLowerCase(),'campaigns');save();renderKeep();toast(c.name+' '+c.status.toLowerCase()+' (demo)')}
function setPost(id,st){const p=DB.posts.find(x=>x.id==id);p.status=st;
act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',p.client+' post '+st.toLowerCase()+': '+p.title,'content');save();renderKeep();toast('Post → '+st)}
function cyclePost(id){const p=DB.posts.find(x=>x.id==id);setPost(id,p.status=='Draft'?'Approved':p.status=='Approved'?'Scheduled':'Published (demo)')}
function vContent2(){return tools('Search content, client, platform…')+vContent().replace(/DB\.posts\.map/g,'DB.posts.filter(match).map')}
VIEWS.content=vContent2;
function sendReply(id){const inp=document.getElementById('rep'+id),e=DB.enquiries.find(x=>x.id==id),t=inp.value.trim();if(!t)return;
e.thread=e.thread||[{who:'them',text:e.msg}];e.thread.push({who:'me',text:t});e.status='Replied';
setTimeout(()=>{e.thread.push({who:'them',text:'Thanks! Please share the details.'});act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>',e.name+' replied on '+e.channel+' (demo)','enquiries');save();if(view=='enquiries')renderKeep()},1400);
act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>','Reply sent to '+e.name+' on '+e.channel+' (demo)','enquiries');save();renderKeep();toast('Demo reply sent — watch the thread')}
function replyEnq(id){const e=DB.enquiries.find(x=>x.id==id);e.thread=e.thread||[{who:'them',text:e.msg}];
e.thread.push({who:'me',text:'Hi '+e.name+'! Thanks for reaching out. Our team will share packages and past results shortly. (demo auto-reply)'});
e.status='Replied';act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/></svg>','Auto-reply sent to '+e.name,'enquiries');save();renderKeep();toast('Demo auto-reply sent on '+e.channel)}
function vEnquiries2(){return tools('Search enquiries…')+`<div class="hero"><h2>WhatsApp + Instagram enquiry automation</h2><p>Demo model only — type a reply and watch the thread update. No real messages are sent.</p></div>
<div class="grid2">${DB.enquiries.filter(match).map(e=>`<div class="card"><div class="row" style="justify-content:space-between"><b>${esc(e.name)}</b><span class="tag ${e.channel=='WhatsApp'?'g':'p'}">${e.channel}</span></div>
<div class="thread">${(e.thread||[{who:'them',text:e.msg}]).map(m=>`<div class="bubble ${m.who}">${esc(m.text)}</div>`).join('')}</div>
<p class="mut"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/></svg> ${esc(e.auto)}</p><div class="replyRow" style="margin-top:11px"><input id="rep${e.id}" placeholder="Type a reply…" onkeydown="if(event.key=='Enter')sendReply(${e.id})"><button class="btn" onclick="sendReply(${e.id})">Send</button></div>
<div class="row" style="margin-top:11px"><span class="tag ${e.status=='New'?'a':'g'}">${e.status}</span><button class="btnS" onclick="replyEnq(${e.id})">Auto-reply (demo)</button><button class="btnS grn" onclick="enqToLead(${e.id})">Convert to lead</button></div></div>`).join('')||'<div class="card">No enquiries match.</div>'}</div>`}
VIEWS.enquiries=vEnquiries2;
function enqToLead(id){const e=DB.enquiries.find(x=>x.id==id);
if(!DB.leads.some(l=>l.name==e.name))DB.leads.push({id:nid(DB.leads),name:e.name,source:e.channel,value:40000,stage:'New',owner:'Priya',follow:'2026-12-29'});
e.status='Replied';act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',e.name+' enquiry converted to lead','leads');save();renderKeep();toast(e.name+' added to CRM pipeline')}
function setItem(k,id,st){const x=DB[k].find(y=>y.id==id);x.status=st;
if(k=='approvals'&&st=='Approved'){if(x.kind=='Budget'&&x.amount){const c=DB.campaigns.find(c=>c.client==x.client);if(c)c.budget+=x.amount}
if(x.kind=='Creative'){const p=DB.posts.find(p=>p.client==x.client&&p.status=='Draft');if(p)p.status='Approved'}}
act(k=='approvals'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2L4.5 9.5l5.2-.7z"/></svg>',(x.client||'')+' '+(x.title||x.msg||k)+' → '+st,k);save();renderKeep();toast('Updated → '+st+' · synced across modules')}
function markPaid(id){const i=DB.invoices.find(x=>x.id==id);i.status='Paid';
act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/></svg>',i.client+' invoice '+i.no+' paid · '+fmt(i.amount),'invoices');save();renderKeep();toast('Invoice paid — revenue, profit + reports updated')}
function fmtTimer(sec){sec=Math.max(0,Math.floor(sec));return String(Math.floor(sec/3600)).padStart(2,'0')+':'+String(Math.floor(sec%3600/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
function taskSecs(t){return (t.elapsed||0)+(t.runningSince?(Date.now()-t.runningSince)/1000:0)}
function toggleTimer(id){const t=DB.tasks.find(x=>x.id==id);
if(t.runningSince){t.elapsed=taskSecs(t);t.runningSince=null;const hrs=t.elapsed/3600;
const person=DB.timesheet.find(p=>t.owner.includes(p.name));if(person)person.hours=Math.round((person.hours+hrs)*10)/10;
act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 3h5"/></svg>','Timer stopped: '+t.title+' · '+fmtTimer(t.elapsed),'workload');toast('Logged '+fmtTimer(t.elapsed)+' to timesheet')}
else{t.runningSince=Date.now();t.status='In progress';act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 3h5"/></svg>','Timer started: '+t.title,'tasks');toast('Timer running <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 3h5"/></svg>')}
save();renderKeep()}
function cycleTask(id){const t=DB.tasks.find(x=>x.id==id);t.status=t.status=='To do'?'In progress':'Done';
if(t.status=='Done'&&t.runningSince){t.elapsed=taskSecs(t);t.runningSince=null}
act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>','Task '+t.status.toLowerCase()+': '+t.title,'tasks');save();renderKeep();toast('Task → '+t.status)}
function vTasks2(){return tools('Search tasks, owner, priority…')+`<div class="card"><div class="sec"><h3>Team tasks · live timers</h3><button class="btn" onclick="addForm('task')">+ Add task</button></div>
${table(['Task','Owner','Due','Priority','Status','Timer',''],DB.tasks.filter(match).map(t=>`<tr><td><b>${esc(t.title)}</b></td><td>${esc(t.owner)}</td><td>${t.due}</td>
<td><span class="tag ${t.priority=='High'?'r':'a'}">${t.priority}</span></td><td><span class="tag ${t.status=='Done'?'g':t.status=='In progress'?'c':'a'}">${t.status}</span></td>
<td><span class="timer" data-timer="${t.id}">${fmtTimer(taskSecs(t))}</span><br><button class="btnS ${t.runningSince?'red':'grn'}" onclick="toggleTimer(${t.id})">${t.runningSince?'⏸ Stop + log':'▶ Start'}</button></td>
<td><button class="btnS grn" onclick="cycleTask(${t.id})">Advance</button> <button class="btnS red" onclick="del('tasks',${t.id})">Delete</button></td></tr>`).join(''))}
<p class="mut">Stopping a timer logs hours into Workload &amp; Timesheet automatically.</p></div>`}
VIEWS.tasks=vTasks2;
setInterval(()=>{document.querySelectorAll('[data-timer]').forEach(el=>{const t=DB.tasks.find(x=>x.id==el.dataset.timer);if(t)el.textContent=fmtTimer(taskSecs(t))})},1000);
setInterval(()=>{if(!liveOn||!user||document.hidden||document.querySelector('.modal,.tour,#ndrawer'))return;
const live=DB.campaigns.filter(c=>c.status=='Live');if(!live.length)return;liveTick++;
const c=live[liveTick%live.length],add=Math.round(180+Math.random()*520);
c.spend=Math.min(c.budget,Math.round(c.spend+add));c.revenue=Math.round(c.revenue+add*(c.revenue/Math.max(c.spend,1))*(0.9+Math.random()*0.35));
c.clicks+=Math.round(add/28);c.impr+=Math.round(add*3.4);if(liveTick%3==0)c.conv+=1;save();
if(view=='dashboard'||view=='campaigns'||view=='reports')renderKeep()},9000);

render();
