/* Revenue & Profit + Pending Payments + premium theme layer */
const _v8css=document.createElement('style');_v8css.id='premium-v8-css';_v8css.textContent="\n/* Minimal logo + premium mature theme + revenue/payments */\n:root{--ink:#113334;--bronze:#8f773a;--ivory:#fdfcfa;--line:#f5f1e6}\nbody{background:linear-gradient(180deg,#fdfcfa,#fdfcfa);color:#113334}\n.login{background:radial-gradient(700px 420px at 18% 0%,#f5f1e6,transparent),#fdfcfa}\n.lcard{background:#fdfcfa;border:1px solid #f5f1e6;box-shadow:0 24px 60px #1133341a;border-radius:22px}\n.mark{background:transparent!important;box-shadow:none!important;border:0!important;color:#113334;padding:2px}\n.mark svg{width:100%;height:100%;display:block}\n.side{background:#113334;color:#f5f1e6;border-right:0}\n.side h2{color:#fdfcfa;letter-spacing:.01em}.side small{color:#b8b2a2;letter-spacing:.14em;text-transform:uppercase;font-size:10px}\n.side .mark{color:#fdfcfa}.grp{color:#b8b2a2}\n.nav{color:#e9e3d6}.nav:hover{background:#fdfcfa10;color:#fdfcfa}\n.logo h2,.lcard .logo b{letter-spacing:-.01em}\n.hero{background:linear-gradient(120deg,#fdfcfa,#f5f1e6);border:1px solid #f5f1e6;border-top:3px solid var(--bronze);box-shadow:0 14px 34px #11333412}\n.card{border-color:#f5f1e6;box-shadow:0 1px 2px #11333408,0 12px 30px #1133340a}\n.top{background:#fdfcfae8;border-bottom-color:#f5f1e699}\n.bnav{background:#113334f5;border-color:#113334}.bnav button{color:#e9e3d6}.bnav button.on{background:#f5f1e6;color:#113334;box-shadow:none}\n.role{border-color:#f5f1e6;background:#fdfcfa}.role:after{color:var(--bronze)}\n.pill{background:#f5f1e6;color:#8f773a}\n.statusSel{width:auto;min-width:118px;padding:8px 10px;border-radius:10px;font-weight:700;font-size:13px}\n.pkgList{margin:9px 0 0;padding-left:17px;color:#1e5c60;font-size:13px;line-height:1.65}\n.payMsg{white-space:pre-wrap;background:#fdfcfa;border:1px solid #f5f1e6;border-radius:14px;padding:14px;line-height:1.6;font-size:14px}\n.tplBox{min-height:132px;line-height:1.55}\n.logItem{display:flex;gap:11px;padding:11px 0;border-bottom:1px solid #f5f1e6}.logItem i{width:34px;height:34px;flex:0 0 34px;border-radius:11px;background:#fdfcfa;display:grid;place-items:center;font-style:normal}\n.switchRow{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}\n.switchRow input[type=checkbox]{width:24px;height:24px;accent-color:#8f773a}\n.miniBar{height:9px;background:#f5f1e6;border-radius:99px;overflow:hidden}.miniBar i{display:block;height:100%;background:linear-gradient(90deg,#8f773a,#8f773a);border-radius:99px}\n@media(max-width:640px){.statusSel{min-width:104px}.payMsg{font-size:13.5px}}\n";document.head.append(_v8css);

/* ===== Revenue & Profit + Client Status/Packages + Pending Payments + WhatsApp payment reminders (demo) ===== */
const LOGO_SVG='<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="2"/><path d="M24 44V20h11a8 8 0 0 1 0 16H24m11 0 9 8" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 18l7-5m0 0h-5m5 0v5" stroke="#8f773a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function pkgFor(c){const t=c.retainer>=70000?['Premium Growth',['Meta + Google Ads management','12 creatives / month','Landing page + CRO','Weekly report + strategy call']]
:c.retainer>=50000?['Growth',['Meta + Instagram Ads','12 posts / reels a month','WhatsApp enquiry setup','Monthly report']]
:c.retainer>=35000?['Standard',['Google + WhatsApp campaigns','8 posts a month','Google Business Profile','Monthly report']]
:['Starter',['1 ad channel management','8 posts a month','Basic monthly report']];
return{name:t[0],includes:t[1],cycle:'Monthly',start:'2026-11-01',renewal:'2027-02-01',billingDay:5}}
function migrateV8(){
 DB.clients.forEach(c=>{if(!c.pkg)c.pkg=pkgFor(c);if(!c.since)c.since='Nov 2026'});
 DB.invoices.forEach(i=>{if(!i.due){const d=new Date(i.date+'T00:00:00');d.setDate(d.getDate()+7);i.due=d.toISOString().slice(0,10)}
   if(i.reminders==null)i.reminders=i.status=='Paid'?1:0;if(!i.lastReminder)i.lastReminder=i.status=='Paid'?'2026-12-04':'—';if(!i.nextReminder)i.nextReminder=''});
 if(!DB.paySettings)DB.paySettings={enabled:true,time:'10:00 AM',schedule:'3 days before · on due date · 3 days after',
  template:'Hello {client}, gentle reminder from Ready2Grow. Invoice {invoice} for {package} package ({amount}) is due on {due}. Please complete the payment at your convenience. Reply here if you need the invoice again. Thank you!'};
 if(!DB.payLog)DB.payLog=[
  {id:1,icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>',client:'Spice Route Kitchen',text:'WhatsApp reminder sent (demo) · Invoice R2G-2026-104 · ₹35,000',when:'26 Dec, 10:00 AM',status:'Sent (demo)'},
  {id:2,icon:'⏰',client:'Harbor Stay Hotel',text:'Reminder scheduled · Invoice R2G-2026-106 · ₹40,000',when:'29 Dec, 10:00 AM',status:'Scheduled'}];
 DB.users.forEach(u=>{if(u.role=='Manager')u.perms=[...new Set([...u.perms,'revenue','payments'])]});
}
if(!DB.v8){migrateV8();DB.v8=1;save()}else migrateV8();
if(!MODS.some(m=>m[0]=='revenue')){
 const at=MODS.findIndex(m=>m[0]=='finance')+1;
 MODS.splice(at,0,
  ['revenue','Revenue & Profit','Business','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M15 9.2c-.7-1-4.6-1.2-4.6.9 0 2.6 5.2 1.4 5.2 3.9 0 2.1-3.9 1.9-4.6.8"/></svg>','#8f773a','Revenue, profit, margin and client-wise earnings'],
  ['payments','Pending Payments','Business','⏳','#8f773a','Pending dues + WhatsApp payment reminders (demo)']);
}
MC.revenue=['#8f773a','#f5f1e6','#705d2e'];MC.payments=['#8f773a','#f5f1e6','#705d2e'];
MODS.forEach(m=>{if(MC[m[0]])m[4]=MC[m[0]][0]});
const pendingInv=()=>DB.invoices.filter(i=>i.status!='Paid');
const pendingAmt=()=>pendingInv().reduce((s,i)=>s+i.amount,0);
const daysTo=ds=>Math.round((new Date(ds+'T00:00:00')-new Date(new Date().toISOString().slice(0,10)+'T00:00:00'))/864e5);
const dueTag=i=>{const d=daysTo(i.due);return d<0?`<span class="tag r">${-d} day${d==-1?'':'s'} overdue</span>`:d==0?'<span class="tag a">Due today</span>':`<span class="tag c">Due in ${d} day${d==1?'':'s'}</span>`};
const clientPkg=name=>{const c=DB.clients.find(x=>x.name==name);return c&&c.pkg?c.pkg.name:'Digital marketing'};
const clientCollected=name=>DB.invoices.filter(i=>i.client==name&&i.status=='Paid').reduce((s,i)=>s+i.amount,0);
const clientPending=name=>DB.invoices.filter(i=>i.client==name&&i.status!='Paid').reduce((s,i)=>s+i.amount,0);

function vRevenue(){const r=rev(),e=exp(),p=r-e,margin=r?Math.round(p/r*100):0;
 const months=[['Oct 2026',168000,142000],['Nov 2026',196000,158000],['Dec 2026',r,e]];
 const mx=Math.max(...months.map(m=>m[1]),1);
 return `<div class="grid keep2">${kpi('Revenue collected',fmt(r),DB.invoices.filter(i=>i.status=='Paid').length+' paid invoices','#8f773a')}
 ${kpi('Pending payments',fmt(pendingAmt()),pendingInv().length+' invoice(s) to collect','#8f773a')}
 ${kpi('Expenses',fmt(e),'Shown separately from profit','#8f773a')}
 ${kpi('Profit',fmt(p),margin+'% margin on collected revenue','#8f773a')}</div>
 <div class="grid2"><div class="card"><div class="sec"><h3>Monthly revenue vs expenses</h3><button class="btnS" onclick="exportRevenueCSV()">Export CSV</button></div>
 ${months.map(m=>`<div style="margin-bottom:16px"><div class="row" style="justify-content:space-between"><b>${m[0]}</b><span class="tag ${m[1]-m[2]>=0?'g':'r'}">Profit ${fmt(m[1]-m[2])}</span></div>
 <p class="mut" style="margin:7px 0 3px">Revenue ${fmt(m[1])}</p><div class="miniBar"><i style="width:${m[1]/mx*100}%"></i></div>
 <p class="mut" style="margin:7px 0 3px">Expenses ${fmt(m[2])}</p><div class="bar"><i style="width:${m[2]/mx*100}%;background:#cbb57f"></i></div></div>`).join('')}
 <p class="mut">Oct/Nov are sample history; Dec updates live when invoices are marked paid or expenses change.</p></div>
 <div class="card"><div class="sec"><h3>Expense breakdown</h3><button class="btn" onclick="addForm('expense')">+ Expense</button></div>
 ${DB.expenses.map(x=>`<div style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><b>${esc(x.name)}</b><span>${fmt(x.amount)}</span></div>
 <div class="bar" style="margin-top:5px"><i style="width:${e?x.amount/e*100:0}%"></i></div><span class="mut">${esc(x.cat)} · ${e?Math.round(x.amount/e*100):0}% of expenses</span></div>`).join('')}</div></div>
 <div class="card"><div class="sec"><h3>Client-wise revenue, package & status</h3><button class="btnS" onclick="go('payments')">Pending payments →</button></div>
 ${table(['Client','Status','Package','Retainer/mo','Collected','Pending',''],DB.clients.map(c=>`<tr><td><b>${esc(c.name)}</b><div class="mut">${esc(c.industry)} · ${esc(c.city)}</div></td>
 <td><span class="tag ${c.status=='Active'?'g':c.status=='Onboarding'?'a':'r'}">${esc(c.status)}</span></td>
 <td><b>${esc(c.pkg.name)}</b><div class="mut">${esc(c.services)}</div></td><td>${fmt(c.retainer)}</td>
 <td><b>${fmt(clientCollected(c.name))}</b></td><td>${clientPending(c.name)?`<span class="tag a">${fmt(clientPending(c.name))}</span>`:'<span class="tag g">Clear</span>'}</td>
 <td><button class="btnS" onclick="go('clients')">Package</button></td></tr>`).join(''))}
 <p class="mut">Monthly recurring retainers total <b>${fmt(DB.clients.filter(c=>c.status=='Active').reduce((s,c)=>s+c.retainer,0))}</b> from active clients.</p></div>`}
VIEWS.revenue=vRevenue;
function exportRevenueCSV(){const rows=[['Client','Status','Package','Retainer','Collected','Pending'],...DB.clients.map(c=>[c.name,c.status,c.pkg.name,c.retainer,clientCollected(c.name),clientPending(c.name)])];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'}));a.download='ready2grow-revenue-profit.csv';a.click();toast('Revenue CSV exported')}

function payMessage(i){return DB.paySettings.template.replaceAll('{client}',i.client).replaceAll('{invoice}',i.no)
 .replaceAll('{package}',clientPkg(i.client)).replaceAll('{amount}',fmt(i.amount)).replaceAll('{due}',i.due)}
function logPay(icon,client,text,status,when){DB.payLog.unshift({id:nid(DB.payLog),icon,client,text,status,when:when||'Just now'});DB.payLog=DB.payLog.slice(0,40)}
function sendReminder(id){const i=DB.invoices.find(x=>x.id==id);if(!i||i.status=='Paid')return;
 i.reminders=(i.reminders||0)+1;i.lastReminder='Today, '+DB.paySettings.time;i.nextReminder='';
 logPay('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>',i.client,'WhatsApp reminder sent (demo) · Invoice '+i.no+' · '+fmt(i.amount),'Sent (demo)');
 act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>','Payment reminder sent to '+i.client+' (demo) · '+fmt(i.amount),'payments');save();renderKeep();
 toast('WhatsApp reminder sent to '+i.client+' (demo — no real message)')}
function runPayAutomation(){if(!DB.paySettings.enabled){toast('Automation is OFF — turn it on first');return}
 const due=pendingInv().filter(i=>daysTo(i.due)<=3);
 if(!due.length){toast('No payments due within 3 days');return}
 due.forEach(i=>{i.reminders=(i.reminders||0)+1;i.lastReminder='Today, '+DB.paySettings.time;
  logPay('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/></svg>',i.client,'Auto WhatsApp reminder (demo) · Invoice '+i.no+' · '+fmt(i.amount),'Sent (demo)')});
 act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/></svg>','Payment automation sent '+due.length+' reminder(s) (demo)','payments');save();renderKeep();
 toast('Automation sent '+due.length+' WhatsApp reminder(s) (demo)')}
function previewReminder(id){const i=DB.invoices.find(x=>x.id==id);
 $('#ov').innerHTML=`<div class="modal" onclick="if(event.target==this)this.remove()"><div class="mbox">
 <h3 style="font-size:20px;margin-bottom:6px">WhatsApp payment reminder</h3>
 <p class="mut" style="margin-bottom:12px">To ${esc(i.client)} · demo preview — no real message is sent.</p>
 <div class="payMsg">${esc(payMessage(i))}</div>
 <div class="row" style="margin-top:18px"><button class="btn" onclick="document.querySelector('.modal').remove();sendReminder(${i.id})">Send reminder (demo)</button>
 <button class="btn2" onclick="document.querySelector('.modal').remove()">Close</button></div></div></div>`}
function scheduleReminder(id){const i=DB.invoices.find(x=>x.id==id);
 $('#ov').innerHTML=`<div class="modal" onclick="if(event.target==this)this.remove()"><form class="mbox" onsubmit="saveSchedule(event,${i.id})">
 <h3 style="font-size:20px">Schedule reminder</h3><p class="mut" style="margin-top:6px">${esc(i.client)} · Invoice ${i.no} · ${fmt(i.amount)}</p>
 <label>Reminder date</label><input name="date" type="date" required value="${i.due}">
 <label>Time</label><input name="time" type="time" required value="10:00">
 <div class="row" style="margin-top:20px"><button class="btn" type="submit">Schedule (demo)</button>
 <button class="btn2" type="button" onclick="document.querySelector('.modal').remove()">Cancel</button></div></form></div>`}
function saveSchedule(e,id){e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),i=DB.invoices.find(x=>x.id==id);
 i.nextReminder=d.date+' '+d.time;logPay('⏰',i.client,'Reminder scheduled · Invoice '+i.no+' · '+fmt(i.amount),'Scheduled',d.date+', '+d.time);
 act('⏰','Payment reminder scheduled for '+i.client,'payments');save();document.querySelector('.modal').remove();renderKeep();toast('Reminder scheduled for '+i.client+' (demo)')}
function savePaySettings(){DB.paySettings.template=document.getElementById('payTpl').value;
 DB.paySettings.schedule=document.getElementById('paySched').value;DB.paySettings.time=document.getElementById('payTime').value;
 save();toast('Reminder template + schedule saved')}
function togglePayAuto(on){DB.paySettings.enabled=on;save();renderKeep();toast('WhatsApp payment automation '+(on?'ON (demo)':'OFF'))}

function vPayments(){const list=[...pendingInv()].sort((a,b)=>a.due.localeCompare(b.due));
 const overdue=list.filter(i=>daysTo(i.due)<0),s=DB.paySettings;
 return `<div class="grid keep2">${kpi('Pending payments',fmt(pendingAmt()),list.length+' unpaid invoice(s)','#8f773a')}
 ${kpi('Overdue',fmt(overdue.reduce((a,i)=>a+i.amount,0)),overdue.length+' invoice(s) past due date','#8f773a')}
 ${kpi('Collected',fmt(rev()),'Paid invoices','#8f773a')}
 ${kpi('Reminders sent',DB.payLog.filter(l=>l.status=='Sent (demo)').length,'WhatsApp demo log below','#705d2e')}</div>
 <div class="card"><div class="sec"><h3>Pending payments list</h3><button class="btn" onclick="addForm('invoice')">+ New invoice</button></div>
 ${list.length?table(['Client / Package','Invoice','Amount','Due date','Reminders','Actions'],list.map(i=>`<tr>
 <td><b>${esc(i.client)}</b><div class="mut">${esc(clientPkg(i.client))} package</div></td>
 <td><b>${i.no}</b><div class="mut">${esc(i.service)}</div></td><td><b>${fmt(i.amount)}</b></td>
 <td>${i.due}<div style="margin-top:5px">${dueTag(i)}</div>${i.nextReminder?`<div class="mut">Next: ${esc(i.nextReminder)}</div>`:''}</td>
 <td>${i.reminders||0} sent<div class="mut">Last: ${esc(i.lastReminder||'—')}</div></td>
 <td><div class="row"><button class="btnS grn" onclick="previewReminder(${i.id})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg> WhatsApp reminder</button>
 <button class="btnS" onclick="scheduleReminder(${i.id})">Schedule</button>
 <button class="btnS grn" onclick="markPaid(${i.id})">Mark paid</button></div></td></tr>`).join(''))
 :'<p class="mut"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21l3.5-9L17 20.5z"/><path d="M15 4h.01M19 8h.01M11 3v2M20 13h-2"/></svg> No pending payments. All invoices are paid.</p>'}</div>
 <div class="grid2"><div class="card"><div class="sec"><h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/></svg> WhatsApp automation — pending payment</h3>
 <span class="tag ${s.enabled?'g':'r'}">${s.enabled?'ON · demo':'OFF'}</span></div>
 <div class="switchRow"><div><b>Automatic reminders</b><p class="mut">Demo simulation only. Live needs WhatsApp Business API + approved template.</p></div>
 <input type="checkbox" ${s.enabled?'checked':''} onchange="togglePayAuto(this.checked)" aria-label="Toggle payment automation"></div>
 <label>Reminder schedule</label><select id="paySched">
 ${['3 days before · on due date · 3 days after','On due date only','Every 3 days until paid','Weekly until paid'].map(o=>`<option ${s.schedule==o?'selected':''}>${o}</option>`).join('')}</select>
 <label>Send time</label><select id="payTime">${['9:00 AM','10:00 AM','11:00 AM','4:00 PM','6:00 PM'].map(o=>`<option ${s.time==o?'selected':''}>${o}</option>`).join('')}</select>
 <label>Message template — use {client} {invoice} {package} {amount} {due}</label>
 <textarea id="payTpl" class="tplBox">${esc(s.template)}</textarea>
 <div class="row" style="margin-top:14px"><button class="btn2" onclick="savePaySettings()">Save template</button>
 <button class="btn" onclick="savePaySettings();runPayAutomation()">▶ Run automation now (demo)</button></div></div>
 <div class="card"><h3 style="margin-bottom:8px">Reminder log</h3>
 ${DB.payLog.map(l=>`<div class="logItem"><i>${l.icon}</i><div><b>${esc(l.client)}</b> <span class="tag ${l.status=='Scheduled'?'a':'g'}">${esc(l.status)}</span>
 <div class="mut">${esc(l.text)}</div><div class="mut">${esc(l.when)}</div></div></div>`).join('')||'<p class="mut">No reminders yet.</p>'}</div></div>`}
VIEWS.payments=vPayments;

/* Clients: status + package details */
let clientFilter='All';
function setClientStatus(id,st){const c=DB.clients.find(x=>x.id==id);c.status=st;
 act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5S13.9 16 14.5 19"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.3.2 3.9 1.6 4.4 4"/></svg>',c.name+' status → '+st,'clients');save();renderKeep();toast(c.name+' → '+st)}
function editPackage(id){const c=DB.clients.find(x=>x.id==id);
 $('#ov').innerHTML=`<div class="modal" onclick="if(event.target==this)this.remove()"><form class="mbox" onsubmit="savePackage(event,${id})">
 <h3 style="font-size:20px">Package — ${esc(c.name)}</h3>
 <label>Package name</label><input name="name" required value="${esc(c.pkg.name)}">
 <label>Monthly retainer ₹</label><input name="retainer" type="number" required value="${c.retainer}">
 <label>Services</label><input name="services" required value="${esc(c.services)}">
 <label>Included (one per line)</label><textarea name="includes" class="tplBox">${esc(c.pkg.includes.join('\n'))}</textarea>
 <label>Renewal date</label><input name="renewal" type="date" value="${c.pkg.renewal}">
 <div class="row" style="margin-top:20px"><button class="btn" type="submit">Save package</button>
 <button class="btn2" type="button" onclick="document.querySelector('.modal').remove()">Cancel</button></div></form></div>`}
function savePackage(e,id){e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),c=DB.clients.find(x=>x.id==id);
 c.pkg.name=d.name;c.retainer=+d.retainer;c.services=d.services;c.pkg.includes=d.includes.split('\n').map(s=>s.trim()).filter(Boolean);c.pkg.renewal=d.renewal;
 act('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4v10l-8 4-8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/></svg>',c.name+' package updated: '+d.name+' · '+fmt(c.retainer)+'/mo','clients');save();
 document.querySelector('.modal').remove();renderKeep();toast('Package saved for '+c.name)}
function vClients2(){const sts=['All','Active','Onboarding','Paused','At risk'];
 const list=DB.clients.filter(c=>(clientFilter=='All'||c.status==clientFilter)&&match(c));
 return `<div class="grid keep2">${kpi('Active clients',DB.clients.filter(c=>c.status=='Active').length,'of '+DB.clients.length+' total clients','#8f773a')}
 ${kpi('Monthly retainers',fmt(DB.clients.filter(c=>c.status=='Active').reduce((s,c)=>s+c.retainer,0)),'Active packages / month','#8f773a')}
 ${kpi('Onboarding',DB.clients.filter(c=>c.status=='Onboarding').length,'New clients being set up','#8f773a')}
 ${kpi('Pending from clients',fmt(pendingAmt()),pendingInv().length+' unpaid invoice(s)','#8f773a')}</div>
 <div class="card"><div class="sec"><h3>Client status & packages</h3><button class="btn" onclick="addForm('client')">+ Add client</button></div>
 ${tools('Search client, package, industry, city…')}
 <div class="chips" style="margin-bottom:13px">${sts.map(s=>`<button class="chip ${clientFilter==s?'on':''}" onclick="clientFilter='${s}';renderKeep()">${s} (${s=='All'?DB.clients.length:DB.clients.filter(c=>c.status==s).length})</button>`).join('')}</div>
 ${table(['Client','Status','Package details','Payment','Actions'],list.map(c=>`<tr>
 <td><b>${esc(c.name)}</b><div class="mut">${esc(c.industry)} · ${esc(c.city)}<br>${esc(c.phone)} · since ${esc(c.since||'—')}</div></td>
 <td><select class="statusSel" onchange="setClientStatus(${c.id},this.value)" aria-label="Status for ${esc(c.name)}">
 ${['Active','Onboarding','Paused','At risk'].map(s=>`<option ${c.status==s?'selected':''}>${s}</option>`).join('')}</select>
 <div style="margin-top:6px"><span class="tag ${c.health=='Good'?'g':c.health=='Watch'?'a':'c'}">Health: ${esc(c.health)}</span></div></td>
 <td><b>${esc(c.pkg.name)}</b> · ${fmt(c.retainer)}/mo<div class="mut">${esc(c.services)} · ${esc(c.pkg.cycle)} · renews ${esc(c.pkg.renewal)}</div>
 <ul class="pkgList">${c.pkg.includes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></td>
 <td>${clientPending(c.name)?`<span class="tag a">Pending ${fmt(clientPending(c.name))}</span>`:'<span class="tag g">Paid / clear</span>'}
 <div class="mut" style="margin-top:6px">Collected ${fmt(clientCollected(c.name))}</div></td>
 <td><div class="row"><button class="btnS" onclick="editPackage(${c.id})">Edit package</button>
 <button class="btnS" onclick="clientInvoice(${c.id})">Invoice</button>
 ${clientPending(c.name)?`<button class="btnS grn" onclick="go('payments')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.5-4.4A7.5 7.5 0 1 1 20 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg> Remind</button>`:''}
 <button class="btnS red" onclick="del('clients',${c.id})">Delete</button></div></td></tr>`).join(''))||'<p class="mut">No clients in this status.</p>'}</div>`}
VIEWS.clients=vClients2;

/* Dashboard pending strip + markPaid sync */
const _dashV8=VIEWS.dashboard;
VIEWS.dashboard=function(){const list=pendingInv();
 const strip=list.length?`<div class="card" style="border-left:5px solid #8f773a"><div class="sec" style="margin:0">
 <div><h3>⏳ Pending payments · ${fmt(pendingAmt())}</h3><p class="mut">${list.length} unpaid invoice(s) · ${list.filter(i=>daysTo(i.due)<0).length} overdue · WhatsApp reminder automation ${DB.paySettings.enabled?'ON (demo)':'OFF'}</p></div>
 <div class="row"><button class="btnS grn" onclick="go('payments')">View + remind</button><button class="btnS" onclick="go('revenue')">Revenue & profit</button></div></div></div>`:'';
 return strip+_dashV8()};
const _markPaidV8=markPaid;
markPaid=function(id){const i=DB.invoices.find(x=>x.id==id);_markPaidV8(id);
 if(i)logPay('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>',i.client,'Payment received · Invoice '+i.no+' · '+fmt(i.amount),'Paid');save();if(view=='payments'||view=='revenue')renderKeep()};
const _quickAddV8=quickAdd;
quickAdd=function(){if(view=='revenue')return addForm('expense');if(view=='payments')return addForm('invoice');_quickAddV8()};
const _submitV8=submitForm;
submitForm=function(e,kind){_submitV8(e,kind);migrateV8();save();renderKeep()};

/* Guided tour: add revenue + payments steps, refresh clients step */
const ci=TOUR7.findIndex(t=>t[0]=='clients');
if(ci>=0)TOUR7[ci]=['clients','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.5 5.5-4.5S13.9 16 14.5 19"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.3.2 3.9 1.6 4.4 4"/></svg> Clients','Client status (Active / Onboarding / Paused / At risk) and full package details — retainer, inclusions, renewal and payment state.','.card'];
const fi=TOUR7.findIndex(t=>t[0]=='finance');
TOUR7.splice(fi+1,0,
 ['revenue','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M15 9.2c-.7-1-4.6-1.2-4.6.9 0 2.6 5.2 1.4 5.2 3.9 0 2.1-3.9 1.9-4.6.8"/></svg> Revenue & Profit','Revenue collected, pending, expenses and profit with margin — monthly trend and client-wise earnings.','.grid'],
 ['payments','⏳ Pending Payments','Every pending due with due date and overdue days. WhatsApp reminder automation: template, schedule and log (demo).','.grid']);

/* Minimal logo injection + render hook */
const _renderV8=render;
render=function(keep){_renderV8(keep);document.querySelectorAll('.mark').forEach(m=>{if(!m.querySelector('svg'))m.innerHTML=LOGO_SVG})};
render();
