const $=s=>document.querySelector(s),fmt=n=>'₹'+Math.round(n).toLocaleString('en-IN'),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MODS=[
['dashboard','Dashboard','Main','🏠','#6e5630','Revenue, profit, campaigns at a glance'],
['clients','Clients','Sales','🤝','#8a6d3f','Retainers, services and client health'],
['leads','Leads / CRM','Sales','🎯','#8a6d3f','Pipeline from enquiry to won'],
['campaigns','Campaigns','Marketing','📣','#c8ad82','Meta, Google, WhatsApp, Instagram ads'],
['content','Content Calendar','Marketing','🗓️','#8a6d3f','Posts planned and scheduled (demo)'],
['enquiries','Enquiries','Marketing','💬','#6e5630','WhatsApp + Instagram automation demo'],
['invoices','Invoices & Bills','Business','🧾','#8a6d3f','GST invoices, PDF, WhatsApp, thermal'],
['finance','Profit & Expenses','Business','📈','#8a6d3f','Revenue, expenses and profit separately'],
['tasks','Team & Tasks','Team','✅','#8a6d3f','Assign work and track deadlines'],
['reports','Reports','Business','📊','#8a6d3f','Channel, client and ROAS reports'],
['team','Team & Permissions','Team','🎛️','#6e5630','Owner checkbox control board'],
['proposals','Proposals','Sales','📄','#6e5630','Quotations, packages and e-accept (demo)'],
['onboarding','Client Onboarding','Sales','🚀','#6e5630','Checklist: access, brand kit, kickoff'],
['approvals','Approvals','Marketing','✔️','#6e5630','Ad budget + creative approvals'],
['social','Social Inbox & Reviews','Marketing','⭐','#6e5630','Comments, DMs, Google reviews (demo)'],
['seo','SEO & Website','Marketing','🔎','#6e5630','Keywords, GBP, website tasks'],
['growth','Lead Forms & Broadcast','Marketing','📩','#6e5630','Lead forms + WhatsApp broadcast (demo)'],
['portal','Client Portal & Renewals','Business','🔐','#6e5630','Report sharing + retainer renewals'],
['workload','Workload & Timesheet','Team','⏱️','#6e5630','Team capacity and hours logged'],
['more','More','Main','☰','#6e5630','All modules grouped']];
const seed=()=>({
clients:[['Urban Time Co.','Watches / E-commerce','Chennai','Meta + Instagram',45000,'Active','Good'],['Aura Boutique','Boutique Retail','Coimbatore','Instagram + Website',60000,'Active','Good'],['Spice Route Kitchen','Restaurant','Madurai','Google + WhatsApp',35000,'Active','Watch'],['Verdant Farms','Poultry / B2B','Namakkal','Google Search',30000,'Active','Good'],['Harbor Stay Hotel','Hotel & Restaurant','Nagercoil','Meta + Google',40000,'Onboarding','New'],['Nova HR Solutions','SaaS','Bengaluru','LinkedIn + Google',75000,'Active','Good']].map((a,i)=>({id:i+1,name:a[0],industry:a[1],city:a[2],services:a[3],retainer:a[4],status:a[5],health:a[6],phone:'+91 98'+(400+i*137)+' '+(10000+i*111)})),
leads:[['Meera Jewels','Instagram DM',50000,'New','Priya'],['FitFuel Gyms','Meta Lead Ad',40000,'Contacted','Arun'],['Casa Interiors','WhatsApp',65000,'Proposal','Priya'],['BrightSmile Dental','Google Search',35000,'Meeting','Karthik'],['UrbanNest Realty','Referral',90000,'Negotiation','Arun'],['Spice Route Foods','Instagram DM',45000,'Won','Priya'],['EduSpark Academy','Meta Lead Ad',30000,'Contacted','Karthik']].map((a,i)=>({id:i+1,name:a[0],source:a[1],value:a[2],stage:a[3],owner:a[4],follow:'2026-12-'+(28+i)})),
campaigns:[['Aura Boutique','Meta Ads','Festive Lehenga Sale',60000,48200,214000,6420,318,196000],['Urban Time Co.','Instagram','Watch Collector Reels',40000,36400,168000,5980,402,154000],['Nova HR Solutions','Google Ads','HRMS Search — India',90000,71300,38200,2140,96,286000],['Spice Route Kitchen','WhatsApp','Weekend Family Offer',15000,11200,9800,1260,188,68400],['Verdant Farms','Google Ads','Broiler B2B Leads',25000,19800,12600,640,57,72000],['Harbor Stay Hotel','Meta Ads','Multi-cuisine Launch',50000,22100,94000,3120,143,88000]].map((a,i)=>({id:i+1,client:a[0],channel:a[1],name:a[2],budget:a[3],spend:a[4],impr:a[5],clicks:a[6],conv:a[7],revenue:a[8],status:i==5?'Learning':'Live'})),
posts:[['Aura Boutique','Instagram Reel','Lehenga styling — 3 looks','2026-12-28 19:00','Scheduled'],['Urban Time Co.','Instagram Reel','Normal people vs watch people','2026-12-28 19:00','Scheduled'],['Spice Route Kitchen','WhatsApp Broadcast','Weekend family combo','2026-12-29 11:00','Draft'],['Nova HR Solutions','LinkedIn','PF/ESIC payroll tips','2026-12-29 10:00','Approved'],['Harbor Stay Hotel','Instagram Post','Chinese + Arabian platter','2026-12-30 13:00','Scheduled'],['Verdant Farms','Google Post','Farm-fresh supply update','2026-12-30 09:00','Draft']].map((a,i)=>({id:i+1,client:a[0],platform:a[1],title:a[2],when:a[3],status:a[4]})),
enquiries:[['WhatsApp','Meera Jewels','Hi, monthly Instagram + ads package price?','New','Price enquiry — owner alert (demo)'],['Instagram','FitFuel Gyms','Need leads for new branch opening','Replied','Auto greeting + qualify (demo)'],['WhatsApp','Casa Interiors','Share portfolio and past results','New','Portfolio auto-send (demo)'],['Instagram','BrightSmile Dental','Google ads for implants possible?','Replied','Booked discovery call (demo)']].map((a,i)=>({id:i+1,channel:a[0],name:a[1],msg:a[2],status:a[3],auto:a[4]})),
invoices:[['Aura Boutique',60000,'Paid','2026-12-05'],['Nova HR Solutions',75000,'Paid','2026-12-08'],['Urban Time Co.',45000,'Paid','2026-12-10'],['Spice Route Kitchen',35000,'Pending','2026-12-18'],['Verdant Farms',30000,'Paid','2026-12-12'],['Harbor Stay Hotel',40000,'Pending','2026-12-22']].map((a,i)=>({id:i+1,no:'R2G-2026-'+String(101+i),client:a[0],amount:a[1],status:a[2],date:a[3],service:'Digital marketing retainer'})),
expenses:[['Team salaries',118000,'People'],['Ad tools & software',18400,'Tools'],['Office rent',25000,'Office'],['Freelance designers',32000,'Creative'],['Travel & client meetings',9600,'Operations'],['Internet & phones',5400,'Office']].map((a,i)=>({id:i+1,name:a[0],amount:a[1],cat:a[2]})),
tasks:[['Aura Boutique festive creative set','Designer — Divya','2026-12-28','In progress','High'],['Nova HR Google Ads keywords review','Ads — Arun','2026-12-28','To do','High'],['Urban Time Co. reel captions','Content — Priya','2026-12-29','In progress','Medium'],['Harbor Stay launch content calendar','Manager — Karthik','2026-12-30','To do','Medium'],['Monthly client reports','Manager — Karthik','2027-01-02','To do','High']].map((a,i)=>({id:i+1,title:a[0],owner:a[1],due:a[2],status:a[3],priority:a[4]})),
proposals:[['Casa Interiors','Growth Package — Meta + Google + Content',65000,'Sent','2026-01-05'],['UrbanNest Realty','Lead Engine — Meta + Landing Page',90000,'Viewed','2026-01-08'],['Meera Jewels','Starter — Instagram + Ads',50000,'Draft','2026-01-10'],['Spice Route Foods','Full Funnel — Ads + WhatsApp',45000,'Accepted','2026-01-02']].map((a,i)=>({id:i+1,client:a[0],pkg:a[1],value:a[2],status:a[3],valid:a[4]})),
onboarding:[['Harbor Stay Hotel','Ad account + Page access',60],['Spice Route Foods','Brand kit + menu photos',85],['Casa Interiors','Kickoff call + goals',30]].map((a,i)=>({id:i+1,client:a[0],step:a[1],pct:a[2]})),
approvals:[['Budget','Aura Boutique','Festive budget +₹20,000',20000,'Pending'],['Creative','Urban Time Co.','Reel creative v3 — watch people',0,'Pending'],['Budget','Nova HR Solutions','Google Ads daily cap raise',15000,'Approved'],['Creative','Harbor Stay Hotel','Launch poster set',0,'Changes requested']].map((a,i)=>({id:i+1,kind:a[0],client:a[1],title:a[2],amount:a[3],status:a[4]})),
social:[['Instagram comment','Aura Boutique','Price for lehenga? Size M available?','New'],['Google review','Spice Route Kitchen','★★★★★ Best veg meals in Madurai','Replied'],['Facebook comment','Urban Time Co.','COD available in Kerala?','New'],['Google review','Harbor Stay Hotel','★★★★☆ Good food, parking tight','New']].map((a,i)=>({id:i+1,channel:a[0],client:a[1],msg:a[2],status:a[3]})),
seo:[['Aura Boutique','lehenga online india',8,3,'Blog + product schema'],['Nova HR Solutions','hrms software india',14,6,'Landing page + backlinks'],['Spice Route Kitchen','best veg restaurant madurai',5,2,'Google Business Profile posts'],['Verdant Farms','broiler supplier tamil nadu',11,4,'Location pages']].map((a,i)=>({id:i+1,client:a[0],keyword:a[1],rank:a[2],prev:a[3],task:a[4],status:'In progress'})),
leadforms:[['FitFuel Gyms','Meta Lead Form','Free trial — new branch',86,'Live'],['BrightSmile Dental','Website Form','Implant consultation',34,'Live'],['UrbanNest Realty','Landing Page','Site visit booking',57,'Paused']].map((a,i)=>({id:i+1,client:a[0],kind:a[1],name:a[2],leads:a[3],status:a[4]})),
broadcasts:[['Spice Route Kitchen','Weekend combo offer',4200,68,'Sent (demo)'],['Aura Boutique','New festive collection',6800,0,'Scheduled'],['Urban Time Co.','New watch drop',5100,0,'Draft']].map((a,i)=>({id:i+1,client:a[0],title:a[1],audience:a[2],replies:a[3],status:a[4]})),
renewals:[['Spice Route Kitchen',35000,'2027-01-15','At risk'],['Urban Time Co.',45000,'2027-02-01','On track'],['Aura Boutique',60000,'2027-03-01','On track'],['Nova HR Solutions',75000,'2027-01-20','Renewal sent']].map((a,i)=>({id:i+1,client:a[0],retainer:a[1],date:a[2],status:a[3]})),
timesheet:[['Priya','Content',32,40],['Arun','Ads',38,40],['Divya','Design',29,40],['Karthik','Manager',35,40]].map((a,i)=>({id:i+1,name:a[0],role:a[1],hours:a[2],capacity:a[3]})),
users:[
{id:1,name:'Owner',role:'Owner',perms:MODS.map(m=>m[0])},
{id:2,name:'Karthik',role:'Manager',perms:['dashboard','clients','leads','proposals','onboarding','campaigns','approvals','content','enquiries','social','seo','growth','invoices','portal','tasks','workload','reports','more']},
{id:3,name:'Priya',role:'Staff',perms:['dashboard','leads','content','enquiries','social','seo','tasks','workload','more']},
{id:4,name:'Arun',role:'Staff',perms:['dashboard','campaigns','approvals','growth','reports','tasks','workload','more']}]
});
let DB;try{DB=JSON.parse(localStorage.getItem('ready2grow_v1'))||seed()}catch(e){DB=seed()}
const save=()=>localStorage.setItem('ready2grow_v1',JSON.stringify(DB));
if(!DB.v2){const f=seed();['proposals','onboarding','approvals','social','seo','leadforms','broadcasts','renewals','timesheet'].forEach(k=>{if(!DB[k])DB[k]=f[k]});
DB.users.forEach(u=>{const d=f.users.find(x=>x.role==u.role);if(d)u.perms=[...new Set([...u.perms,...d.perms])]});DB.v2=1;save()}
let user=null,view='dashboard',filter='All',query='',tourStep=-1;
const can=id=>user&&(user.role=='Owner'||user.perms.includes(id));
const toast=m=>{let t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2800)};
const rev=()=>DB.invoices.filter(i=>i.status=='Paid').reduce((s,i)=>s+i.amount,0);
const exp=()=>DB.expenses.reduce((s,i)=>s+i.amount,0);
const spend=()=>DB.campaigns.reduce((s,c)=>s+c.spend,0),campRev=()=>DB.campaigns.reduce((s,c)=>s+c.revenue,0);
function login(u){user=DB.users.find(x=>x.id==u);view='dashboard';render();if(!localStorage.getItem('ready2grow_toured')){localStorage.setItem('ready2grow_toured','1');setTimeout(startTour,400)}}
function logout(){user=null;render()}
function go(v){if(!can(v)){toast('This module is not enabled for your role');return}view=v;filter='All';query='';render();scrollTo(0,0)}
