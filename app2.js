
function vDash(m){
 const rev=shopSales(F.shop), dec=shopPurchases(F.shop).filter(p=>p.date>="2026-12-01").reduce((a,p)=>a+p.amount,0);
 const repeat=DB.customers.filter(c=>custPurchases(c.id).length>=2).length;
 const due=DB.leads.filter(l=>l.follow&&l.follow<=today()&&!["Won","Lost"].includes(l.stage));
 const bdays=DB.customers.filter(c=>{const b=new Date(c.birthday),n=new Date();b.setFullYear(n.getFullYear());const d=(b-n)/864e5;return d>=-1&&d<=14});
 const byStore=DB.stores.map(s=>({s,rev:DB.purchases.filter(p=>p.store===s.id).reduce((a,p)=>a+p.amount,0),n:DB.customers.filter(c=>c.store===s.id).length}));
 const max=Math.max(...byStore.map(x=>x.rev),1);
 const waOrd=DB.purchases.filter(x=>x.channel==="WhatsApp order"),igOrd=DB.purchases.filter(x=>x.channel==="Instagram order"),webOrd=DB.webOrders,webOpen=webOrd.filter(o=>o.status!=="Delivered");
 const pendRet=DB.returns.filter(r=>r.status!=="Completed");
 m.innerHTML=head("Dashboard",`<button class="btn sm soft" onclick="startTour()"> Guided tour</button> <button class="btn sm" onclick="openCustomer()">+ Add customer</button>`)+
 `<div class="hero"><img src="logo-transparent.png" alt="Silver Lady"><div class="grow"><h3>Welcome${role==="Owner"?" back":""}, ${esc(curUser()?curUser().name:role)} </h3>
 <p class="muted" style="margin:0;font-size:14px">${role==="Owner"?"Every shop, profit, expenses, website, WhatsApp & Instagram orders, bills and returns — all in one place.":role==="Store Manager"?"Your store's customers, enquiries, orders and team — in one place.":"Customers, enquiries and follow-ups for today — in one place."}</p></div>
 ${canView("inbox")?`<button class="btn wa" onclick="go('inbox')"> Enquiries (${DB.enquiries.filter(e=>e.status==="New").length} new)</button>`:""}</div>`+
 (role==="Owner"?`<p class="muted" style="margin:0 0 8px">Owner view — see each shop separately, or all shops combined:</p>`+shopSeg(F.shop,"setShop"):"")+`
 <div class="grid g4">
  <div class="card kpi"><span>Total sales (sample)</span><b>${INR(rev)}</b><span class="muted">${DB.purchases.length} purchases · Dec: ${INR(dec)}</span></div>
  <div class="card kpi"><span>Customers</span><b>${DB.customers.length}</b><span class="muted">${repeat} repeat customers</span></div>
  <div class="card kpi"><span>New enquiries</span><b>${DB.enquiries.filter(e=>e.status==="New").length}</b><span class="muted">WhatsApp + Instagram</span></div>
  <div class="card kpi"><span>Follow-ups due</span><b>${due.length}</b><span class="muted">Leads needing a call/message</span></div></div>
 ${role==="Owner"?`<div class="grid g2" style="margin-top:14px">
  <div class="card kpi" style="cursor:pointer" onclick="F.finTab='profit';F.finShop=F.shop;go('finance')"><span> Profit (separate view)</span><b>${INR(shopProfit(F.shop))}</b><span class="muted">Tap to see profit shop-by-shop →</span></div>
  <div class="card kpi" style="cursor:pointer" onclick="F.finTab='expenses';F.finShop=F.shop;go('finance')"><span> Expenses (separate view)</span><b>${INR(shopExpTotal(F.shop))}</b><span class="muted">Tap to see expenses shop-by-shop →</span></div></div>`:""}
 <div class="grid g3" style="margin-top:14px">
  ${canView("orders")?`<div class="card kpi brown" style="cursor:pointer" onclick="F.ordChan='Website';go('orders')"><span>Website orders — silverlady.in</span><b>${webOrd.length}</b><span class="muted">${webOpen.length} to fulfil (new → packed → shipped) · ${INR(webOrd.reduce((a,o)=>a+o.amount,0))} →</span></div>`:""}
  ${canView("orders")?`<div class="card kpi" style="cursor:pointer" onclick="go('orders')"><span> Orders — WhatsApp & Instagram</span><b>${waOrd.length+igOrd.length}</b><span class="muted">WhatsApp ${waOrd.length} · Instagram ${igOrd.length} · ${INR([...waOrd,...igOrd].reduce((a,x)=>a+x.amount,0))} →</span></div>`:""}
  ${canView("bills")?`<div class="card kpi brown" style="cursor:pointer" onclick="go('bills')"><span> Bills</span><b>${DB.purchases.length}</b><span class="muted">Latest: ${esc([...DB.purchases].sort((a,b)=>b.date.localeCompare(a.date))[0].item)} · send PDF/text →</span></div>`:""}
  ${canView("returns")?`<div class="card kpi" style="cursor:pointer" onclick="go('returns')"><span> Returns & exchanges</span><b>${pendRet.length} pending</b><span class="muted">${DB.returns.length} total · tap to manage →</span></div>`:""}
 </div>
 <div class="grid g2" style="margin-top:14px">
  <div class="card"><h3> Sales by store</h3>${byStore.map(x=>`<div class="row" style="margin:10px 0"><span class="grow"><b>${esc(x.s.name)}</b><br><span class="muted">${x.n} customers · ${esc(x.s.city)}</span></span><b>${INR(x.rev)}</b></div><div class="bar"><i style="width:${Math.round(x.rev/max*100)}%"></i></div>`).join("")}
  <button class="btn sm alt" style="margin-top:12px" onclick="go('stores')">Manage stores →</button></div>
  <div class="card"><h3> Follow-ups due today / overdue</h3>${due.length?due.map(l=>`<div class="row" style="padding:8px 0;border-bottom:1px solid #ece5da"><span class="grow"><b>${esc(l.name)}</b> — ${esc(l.interest)}<br><span class="muted">${esc(l.staff)} · due ${dstr(l.follow)}</span></span><span class="pill warn">${esc(l.stage)}</span><button class="btn sm soft" onclick="go('leads')">Open</button></div>`).join(""):'<p class="muted">Nothing due. </p>'}
  <h3 style="margin-top:18px"> Birthdays in next 14 days</h3>${bdays.length?bdays.map(c=>`<div class="row" style="padding:6px 0"><span class="av">${esc(c.name[0])}</span><span class="grow"><b>${esc(c.name)}</b> · ${dstr(c.birthday.slice(5)===""?"":new Date().getFullYear()+"-"+c.birthday.slice(5))}</span><button class="btn sm wa" onclick="sendTemplate('t3','${c.id}')">Send birthday offer</button></div>`).join(""):'<p class="muted">No upcoming birthdays.</p>'}</div></div>
 <div class="grid g2" style="margin-top:14px">
  <div class="card"><h3> Recent purchases</h3>${[...DB.purchases].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(p=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #ece5da"><span class="grow"><b>${esc(p.item)}</b> — ${esc(custName(p.cust))}<br><span class="muted">${esc(p.detail)} · ${esc(storeName(p.store))} · ${dstr(p.date)}</span></span><b>${INR(p.amount)}</b></div>`).join("")}</div>
  <div class="card"><h3> Alterations needing attention</h3>${DB.alterations.filter(a=>a.status!=="Delivered").map(a=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #ece5da"><span class="grow"><b>${esc(custName(a.cust))}</b> — ${esc(a.item)}<br><span class="muted">Due ${dstr(a.due)} · ${esc(storeName(a.store))}</span></span><span class="pill ${a.status==="Ready"?"ok":"warn"}">${esc(a.status)}</span></div>`).join("")}
  <button class="btn sm alt" style="margin-top:10px" onclick="go('alterations')">Open alterations →</button></div></div>
 ${canView("orders")||canView("returns")?`<div class="grid g2" style="margin-top:14px">
  ${canView("orders")?`<div class="card"><h3> Latest website / WhatsApp / Instagram orders</h3>${DB.purchases.filter(x=>["Website","WhatsApp order","Instagram order"].includes(x.channel)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4).map(x=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #e6ede1"><span class="pill ${x.channel.startsWith("WhatsApp")?"wa":x.channel.startsWith("Instagram")?"ig":"dark"}">${x.channel.replace(" order","")}</span><span class="grow"><b>${esc(x.item)}</b> — ${esc(custName(x.cust))}<br><span class="muted">${dstr(x.date)} · ${esc(storeName(x.store))}</span></span><b>${INR(x.amount)}</b></div>`).join("")||'<p class="muted">No WA/IG orders yet.</p>'}
  <button class="btn sm alt" style="margin-top:10px" onclick="go('orders')">All orders →</button></div>`:""}
  ${canView("returns")?`<div class="card"><h3> Returns & exchanges needing action</h3>${pendRet.map(r=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #e6ede1"><span class="grow"><b>${esc(custName(r.cust))}</b> — ${esc(r.item)}<br><span class="muted">${esc(r.type)} · ${esc(r.reason)}</span></span><span class="pill warn">${esc(r.status)}</span></div>`).join("")||'<p class="muted">Nothing pending. </p>'}
  <button class="btn sm alt" style="margin-top:10px" onclick="go('returns')">Manage returns →</button></div>`:""}
 </div>`:""}`;
}

/* ORDERS + WEBSITE ORDERS (silverlady.in) */
const WEB_FLOW=["New","Packed","Shipped","Delivered"];
function ordStatus(x){if(x.channel==="Website"){const w=DB.webOrders.find(o=>o.purchase===x.id);if(w)return w.status}return x.date>="2026-12-20"?"Processing":x.date>="2026-12-10"?"Dispatched / Ready":"Delivered"}
const webPill=st=>st==="Delivered"?"ok":st==="New"?"bad":"warn";
function vOrders(m){
 const chans=["all","Website","WhatsApp order","Instagram order","Store"];
 const list=[...DB.purchases].sort((a,b)=>b.date.localeCompare(a.date)).filter(x=>F.ordChan==="all"||x.channel===F.ordChan);
 const cnt=c=>DB.purchases.filter(x=>x.channel===c);
 const web=[...DB.webOrders].sort((a,b)=>b.date.localeCompare(a.date)).filter(o=>F.webStatus==="all"||o.status===F.webStatus);
 const webOpen=DB.webOrders.filter(o=>o.status!=="Delivered");
 const chanCard=(c,label)=>`<div class="card kpi ${c==="Website"?"brown":""}" style="cursor:pointer" onclick="F.ordChan='${c}';render()"><span>${label} orders</span><b>${cnt(c).length}</b><span class="muted">${INR(cnt(c).reduce((a,x)=>a+x.amount,0))} · tap to filter →</span></div>`;
 m.innerHTML=head("Orders",`<button class="btn sm" onclick="syncWebsiteOrders()">↻ Sync website orders</button>`)+
 `<p class="muted" style="margin-top:-6px">Store, <b>website (silverlady.in)</b>, <b>WhatsApp</b> and <b>Instagram</b> orders in one place. Website sync is <b>simulated in this demo</b> — live sync needs the store's Shopify access.</p>
 <div class="grid g4" style="margin-bottom:14px">${chanCard("Website","Website")}${chanCard("WhatsApp order","WhatsApp")}${chanCard("Instagram order","Instagram")}${chanCard("Store","Store")}</div>
 <div class="card" style="margin-bottom:14px"><div class="row"><h3 style="margin:0">Website orders — silverlady.in</h3><span class="pill ${webOpen.length?"warn":"ok"}">${webOpen.length} to fulfil</span><span class="pill ok">Connected (simulated)</span><span class="grow"></span>
 <button class="btn sm soft" onclick="syncWebsiteOrders()">↻ Sync now</button></div>
 <p class="muted" style="margin:8px 0 12px">New website order → customer auto-created/linked → purchase + loyalty recorded → pack, ship, deliver. Bill and return are one tap from each order.</p>
 <div class="tabs">${["all",...WEB_FLOW].map(st=>`<button class="tab ${F.webStatus===st?"on":""}" onclick="F.webStatus='${st}';render()">${st==="all"?"All":st} (${st==="all"?DB.webOrders.length:DB.webOrders.filter(o=>o.status===st).length})</button>`).join("")}</div>
 <div style="overflow-x:auto"><table><tr><th>Order</th><th>Customer</th><th>Item</th><th>Payment / City</th><th>Amount</th><th>Status</th><th>Actions</th></tr>
 ${web.map(o=>`<tr><td><b>${esc(o.no)}</b><br><span class="muted">${dstr(o.date)}${o.tracking?"<br>"+esc(o.tracking):""}</span></td>
 <td><b style="cursor:pointer;text-decoration:underline" onclick="selCust='${o.cust}';custTab='purchases';go('customers')">${esc(custName(o.cust))}</b><br><span class="muted">${esc((DB.customers.find(c=>c.id===o.cust)||{}).phone||"")}</span></td>
 <td>${esc(o.item)}<br><span class="muted">${esc(o.detail)} × ${o.qty}</span></td><td>${esc(o.payment)}<br><span class="muted">${esc(o.city)}</span></td>
 <td><b>${INR(o.amount)}</b></td><td><span class="pill ${webPill(o.status)}">${esc(o.status)}</span><br><span class="muted">${WEB_FLOW.map(s=>s===o.status?"●":"○").join(" ")}</span></td>
 <td><div class="row" style="gap:6px;flex-wrap:nowrap">${o.status!=="Delivered"?`<button class="btn sm" onclick="advanceWeb('${o.id}')">${o.status==="New"?"Pack":o.status==="Packed"?"Ship":"Deliver"} →</button>`:""}
 <button class="btn sm alt" onclick="openWebOrder('${o.id}')">View</button>${canView("bills")?`<button class="btn sm soft" onclick="openInvoice('${o.purchase}')">Bill</button>`:""}${canView("returns")?`<button class="btn sm alt" onclick="webReturn('${o.id}')">Return</button>`:""}</div></td></tr>`).join("")||'<tr><td colspan="7" class="empty">No website orders in this status.</td></tr>'}</table></div></div>
 <div class="tabs">${chans.map(c=>`<button class="tab ${F.ordChan===c?"on":""}" onclick="F.ordChan='${c}';render()">${c==="all"?"All orders":c.replace(" order","")}</button>`).join("")}</div>
 <div class="card" style="padding:6px 14px"><div style="overflow-x:auto"><table><tr><th>Date</th><th>Customer</th><th>Item</th><th>Channel</th><th>Store</th><th>Amount</th><th>Status</th><th></th></tr>
 ${list.map(x=>`<tr><td>${dstr(x.date)}</td><td><b>${esc(custName(x.cust))}</b></td><td>${esc(x.item)}<br><span class="muted">${esc(x.detail)}</span></td>
 <td><span class="pill ${x.channel.startsWith("WhatsApp")?"wa":x.channel.startsWith("Instagram")?"ig":x.channel==="Website"?"dark":""}">${esc(x.channel)}</span></td><td>${esc(storeName(x.store))}</td><td><b>${INR(x.amount)}</b></td>
 <td><span class="pill ${ordStatus(x)==="Delivered"?"ok":"warn"}">${ordStatus(x)}</span></td>
 <td>${canView("bills")?`<button class="btn sm soft" onclick="openInvoice('${x.id}')">Bill</button>`:""}</td></tr>`).join("")||'<tr><td colspan="8" class="empty">No orders in this channel yet.</td></tr>'}</table></div></div>`;
}
function advanceWeb(id){const o=DB.webOrders.find(x=>x.id===id);const i=WEB_FLOW.indexOf(o.status);if(i<0||i>=3)return;
 o.status=WEB_FLOW[i+1];if(o.status==="Shipped"&&!o.tracking)o.tracking="SLTRK"+o.no.replace(/\D/g,"")+"IN";
 DB.msgLog.unshift({time:"Just now",to:custName(o.cust),tpl:"Website order "+o.no+" — "+o.status+(o.tracking?" · "+o.tracking:""),channel:"WhatsApp",status:"Auto-sent (simulated)"});
 DB.syncLog.unshift({time:"Just now",src:"Shopify Website",msg:"Order "+o.no+" marked "+o.status+" → status pushed to silverlady.in (simulated)"});
 save();render();toast(o.no+" → "+o.status+" · customer updated on WhatsApp (simulated)")}
function openWebOrder(id){const o=DB.webOrders.find(x=>x.id===id);const c=DB.customers.find(x=>x.id===o.cust)||{};
 openModal(modalHead("Website order "+esc(o.no))+`<div class="kv">
 <b>Customer</b><span>${esc(c.name||"")} · ${esc(c.phone||"")}</span><b>Item</b><span>${esc(o.item)} — ${esc(o.detail)} × ${o.qty}</span>
 <b>Amount</b><span>${INR(o.amount)} · ${esc(o.payment)}</span><b>Deliver to</b><span>${esc(o.city)} (full address stays in Shopify)</span>
 <b>Ordered</b><span>${dstr(o.date)} via silverlady.in</span><b>Status</b><span>${WEB_FLOW.map(s=>s===o.status?"<b>"+s+"</b>":s).join(" → ")}</span>
 <b>Tracking</b><span>${esc(o.tracking||"Added when shipped")}</span><b>Loyalty</b><span>${tier(c.points||0)} · ${c.points||0} pts</span></div>
 <div class="row" style="margin-top:16px">${o.status!=="Delivered"?`<button class="btn sm" onclick="closeModal();advanceWeb('${o.id}')">${o.status==="New"?"Mark packed":o.status==="Packed"?"Mark shipped":"Mark delivered"} →</button>`:""}
 <button class="btn sm soft" onclick="openInvoice('${o.purchase}')">Bill (PDF / WhatsApp / text)</button>
 <button class="btn sm alt" onclick="closeModal();selCust='${o.cust}';custTab='purchases';go('customers')">Customer profile</button>
 <button class="btn sm alt" onclick="webReturn('${o.id}')">Start return / exchange</button></div>
 <p class="muted">Demo: status changes are simulated and logged — live version pushes them back to silverlady.in automatically.</p>`)}
function webReturn(id){const o=DB.webOrders.find(x=>x.id===id);
 if(DB.returns.some(r=>r.orderNo===o.no&&r.status!=="Completed")){closeModal();go("returns");return toast("Return already open for "+o.no)}
 DB.returns.unshift({id:nid("r"),cust:o.cust,item:o.item+" — "+o.detail,type:"Exchange",reason:"Website order "+o.no+" — size/colour check",amount:o.amount,store:"s3",channel:"Website",status:"Requested",date:today(),orderNo:o.no});
 save();closeModal();go("returns");toast("Return started for "+o.no+" — approve it here")}
const WEB_INCOMING=[
{name:"Meenakshi Rao",phone:"+91 98400 33301",item:"NIKA",detail:"Mint · M",amount:2299,payment:"Prepaid · UPI",city:"Bengaluru",size:"M"},
{name:"Deepika Rajan",phone:"+91 98400 11102",item:"Mom & Daughter Combo",detail:"Maroon · S + Kids 6Y",amount:5999,payment:"Prepaid · Card",city:"Chennai",size:"S"},
{name:"Priyanka Das",phone:"+91 98400 22204",item:"LEHENGA",detail:"Festival gold · S",amount:3999,payment:"Cash on delivery",city:"Kolkata",size:"S"},
{name:"Ananya Iyer",phone:"+91 98400 11108",item:"NIKA",detail:"Royal blue · M",amount:2299,payment:"Prepaid · UPI",city:"Chennai",size:"M"}];
function syncWebsiteOrders(){
 const inc=WEB_INCOMING[(DB.webSeq-1049)%WEB_INCOMING.length];
 let c=DB.customers.find(x=>x.phone===inc.phone);let created=false;
 if(!c){c={id:nid("c"),name:inc.name,phone:inc.phone,ig:"",store:"s3",size:inc.size,colors:"",styles:"",occasion:"Festival",birthday:"",since:today(),points:0,wishlist:[],visits:[[today(),"Auto-created from silverlady.in order"]]};DB.customers.unshift(c);created=true}
 const pid=nid("p"),no="SL-"+(DB.webSeq++);
 DB.purchases.unshift({id:pid,cust:c.id,item:inc.item,detail:inc.detail,amount:inc.amount,store:"s3",channel:"Website",date:today(),staff:"Online"});
 DB.webOrders.unshift({id:nid("w"),no,cust:c.id,item:inc.item,detail:inc.detail,qty:1,amount:inc.amount,payment:inc.payment,city:inc.city,status:"New",date:today(),purchase:pid,tracking:""});
 const pts=Math.floor(inc.amount/100)*10;c.points+=pts;
 const integ=DB.integrations.find(i=>i.id==="i1");if(integ){integ.last="Just now";integ.detail="18 products · "+DB.webOrders.length+" website orders in CRM"}
 DB.syncLog.unshift({time:"Just now",src:"Shopify Website",msg:"New order "+no+" ("+inc.item+" "+INR(inc.amount)+") → "+(created?"customer auto-created":"linked to existing customer "+c.name)+" + purchase + "+pts+" loyalty pts"});
 DB.msgLog.unshift({time:"Just now",to:c.name,tpl:"Order confirmation — "+no,channel:"WhatsApp",status:"Auto-sent (simulated)"});
 F.webStatus="all";F.ordChan="Website";save();
 if(view!=="orders")go("orders");else render();
 toast("Website sync: order "+no+" received · "+(created?"new customer created":"customer linked")+" (simulated)")}

/* RETURNS */
function vReturns(m){
 const pend=DB.returns.filter(r=>r.status!=="Completed");
 m.innerHTML=head("Returns & Exchanges",`<button class="btn sm" onclick="openReturn()">+ New return / exchange</button>`)+
 `<p class="muted" style="margin-top:-6px">Size, colour or fitting issues — record it, approve it, and message the customer. Nothing gets lost.</p>
 <div class="grid g3" style="margin-bottom:14px">
  <div class="card kpi"><span>Pending action</span><b>${pend.length}</b></div>
  <div class="card kpi"><span>Exchanges</span><b>${DB.returns.filter(r=>r.type==="Exchange").length}</b></div>
  <div class="card kpi brown"><span>Refunds</span><b>${DB.returns.filter(r=>r.type==="Refund").length}</b><span class="muted">${INR(DB.returns.filter(r=>r.type==="Refund").reduce((a,r)=>a+r.amount,0))} refunded (sample)</span></div></div>
 <div class="card" style="padding:6px 14px"><div style="overflow-x:auto"><table><tr><th>Date</th><th>Customer</th><th>Item</th><th>Type</th><th>Reason</th><th>Channel</th><th>Amount</th><th>Status</th><th></th></tr>
 ${[...DB.returns].sort((a,b)=>b.date.localeCompare(a.date)).map(r=>`<tr><td>${dstr(r.date)}</td><td><b>${esc(custName(r.cust))}</b><br><span class="muted">${esc(storeName(r.store))}</span></td>
 <td>${esc(r.item)}</td><td><span class="pill">${esc(r.type)}</span></td><td>${esc(r.reason)}</td><td>${esc(r.channel)}</td><td><b>${INR(r.amount)}</b></td>
 <td><select style="width:auto;padding:6px 8px" onchange="setReturn('${r.id}',this.value)">${["Requested","Approved","Completed"].map(x=>`<option ${r.status===x?"selected":""}>${x}</option>`).join("")}</select></td>
 <td><button class="btn sm wa" onclick="returnMsg('${r.id}')">WhatsApp</button></td></tr>`).join("")}</table></div></div>`;
}
function setReturn(id,v){const r=DB.returns.find(x=>x.id===id);r.status=v;save();render();toast("Return "+v.toLowerCase()+" ")}
function returnMsg(id){const r=DB.returns.find(x=>x.id===id);DB.msgLog.unshift({time:"Just now",to:custName(r.cust),tpl:"Return / exchange update — "+r.status,channel:"WhatsApp",status:"Sent (simulated)"});save();toast("WhatsApp update sent to "+custName(r.cust)+" (simulated) ")}
function openReturn(){openModal(modalHead("New return / exchange")+`<div class="f2">
 ${sel("Customer","f_cust",DB.customers.map(c=>[c.id,c.name]),DB.customers[0].id)}${fld("Item *","f_item")}
 ${sel("Type","f_type",[["Exchange","Exchange"],["Refund","Refund"]],"Exchange")}${fld("Reason","f_reason")}
 ${fld("Amount ₹","f_amt","","number")}${sel("Store","f_store",DB.stores.map(x=>[x.id,x.name]),"s1")}
 ${sel("Channel","f_chan",["Store","WhatsApp order","Instagram order","Website"].map(c=>[c,c]),"Store")}</div>
 <button class="btn" style="width:100%;margin-top:16px" onclick="saveReturn()">Save return</button>`)}
function saveReturn(){if(!val("f_item"))return toast("Enter the item");
 DB.returns.unshift({id:nid("r"),cust:val("f_cust"),item:val("f_item"),type:val("f_type"),reason:val("f_reason")||"—",amount:+val("f_amt")||0,store:val("f_store"),channel:val("f_chan"),status:"Requested",date:today()});
 save();closeModal();render();toast("Return recorded ")}

function vCustomers(m){
 if(selCust)return vCustDetail(m,DB.customers.find(c=>c.id===selCust));
 let list=DB.customers.filter(c=>(F.store==="all"||c.store===F.store)&&(c.name+c.phone+c.ig+c.occasion).toLowerCase().includes(F.q.toLowerCase()));
 m.innerHTML=head("Customers",`<button class="btn sm" onclick="openCustomer()">+ Add customer</button>`)+`
 <div class="toolbar"><input placeholder="🔍 Search name, phone, Instagram, occasion…" value="${esc(F.q)}" oninput="F.q=this.value;render();restoreFocus(this)">
 <select onchange="F.store=this.value;render()"><option value="all">All stores</option>${DB.stores.map(s=>`<option value="${s.id}" ${F.store===s.id?"selected":""}>${esc(s.name)}</option>`).join("")}</select></div>
 <div class="card" style="padding:6px 14px"><div style="overflow-x:auto"><table><tr><th>Customer</th><th class="hideS">Size / Preferences</th><th>Store</th><th>Purchases</th><th>Total spend</th><th>Loyalty</th></tr>
 ${list.map(c=>`<tr class="click" onclick="selCust='${c.id}';custTab='purchases';render()"><td><span class="row" style="flex-wrap:nowrap"><span class="av">${esc(c.name[0])}</span><span><b>${esc(c.name)}</b><br><span class="muted">${esc(c.phone)}${c.ig?" · "+esc(c.ig):""}</span></span></span></td>
 <td class="hideS">Size <b>${esc(c.size)}</b> · ${esc(c.colors)}<br><span class="muted">${esc(c.styles)} · ${esc(c.occasion)}</span></td>
 <td>${esc(storeName(c.store))}</td><td>${custPurchases(c.id).length}${custPurchases(c.id).length>=2?' <span class="pill ok">Repeat</span>':""}</td>
 <td><b>${INR(custSpend(c.id))}</b></td><td><span class="pill">${tier(c.points)} · ${c.points} pts</span></td></tr>`).join("")||'<tr><td colspan="6" class="empty">No customers match.</td></tr>'}</table></div></div>`;
}
function restoreFocus(el){const i=document.querySelector(".toolbar input");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
function vCustDetail(m,c){if(!c){selCust=null;return vCustomers(m)}
 const ps=[...custPurchases(c.id)].sort((a,b)=>b.date.localeCompare(a.date));
 const tabs=[["purchases"," Purchase history"],["wishlist","💛 Wishlist"],["visits","🪞 Trials & visits"],["profile","👤 Profile"]];
 let body="";
 if(custTab==="purchases")body=ps.length?ps.map(p=>`<div class="row" style="padding:9px 0;border-bottom:1px solid #ece5da"><span class="grow"><b>${esc(p.item)}</b> · ${esc(p.detail)}<br><span class="muted">${dstr(p.date)} · ${esc(storeName(p.store))} · ${esc(p.channel)} · ${esc(p.staff)}</span></span><b>${INR(p.amount)}</b><button class="btn sm alt" onclick="openInvoice('${p.id}')"> Bill</button></div>`).join(""):'<p class="empty">No purchases yet.</p>';
 if(custTab==="wishlist")body=(c.wishlist.length?c.wishlist.map((w,i)=>`<div class="row" style="padding:9px 0;border-bottom:1px solid #ece5da"><span class="grow">💛 ${esc(w)}</span><button class="btn sm soft" onclick="wishToPurchase('${c.id}',${i})">Mark purchased</button><button class="btn sm alt" onclick="DB.customers.find(x=>x.id==='${c.id}').wishlist.splice(${i},1);save();render();toast('Removed from wishlist')">Remove</button></div>`).join(""):'<p class="empty">Wishlist is empty.</p>')+`<div class="row" style="margin-top:12px"><input id="wishIn" class="grow" placeholder="Add wishlist item e.g. LEHENGA — Red (M)"><button class="btn sm" onclick="addWish('${c.id}')">Add</button></div>`;
 if(custTab==="visits")body=c.visits.map(v=>`<div style="padding:9px 0;border-bottom:1px solid #ece5da"><b>${dstr(v[0])}</b><br><span class="muted">${esc(v[1])}</span></div>`).join("")+`<div class="row" style="margin-top:12px"><input id="visitIn" class="grow" placeholder="Log a trial / visit note…"><button class="btn sm" onclick="addVisit('${c.id}')">Log visit</button></div>`;
 if(custTab==="profile")body=`<div class="kv"><b>Phone</b><span>${esc(c.phone)}</span><b>Instagram</b><span>${esc(c.ig||"—")}</span><b>Home store</b><span>${esc(storeName(c.store))}</span><b>Size</b><span>${esc(c.size)}</span><b>Favourite colours</b><span>${esc(c.colors)}</span><b>Styles</b><span>${esc(c.styles)}</span><b>Occasion</b><span>${esc(c.occasion)}</span><b>Birthday</b><span>${dstr(c.birthday)}</span><b>Customer since</b><span>${dstr(c.since)}</span><b>Loyalty</b><span>${tier(c.points)} · ${c.points} points (= ${INR(Math.floor(c.points/100)*100)} off)</span></div>`;
 m.innerHTML=`<div class="top"><button class="btn sm alt" onclick="selCust=null;render()">← Customers</button><span class="av" style="width:44px;height:44px;font-size:17px">${esc(c.name[0])}</span><h2>${esc(c.name)}</h2><span class="pill">${tier(c.points)} · ${c.points} pts</span><span class="grow"></span>
 <button class="btn sm wa" onclick="sendTemplate('t6','${c.id}')">WhatsApp</button><button class="btn sm soft" onclick="openPurchase('${c.id}')">+ Purchase</button>${ps[0]?`<button class="btn sm alt" onclick="repeatPurchase('${c.id}')">↻ Repeat last</button>`:""}<button class="btn sm alt" onclick="openCustomer('${c.id}')">Edit</button></div>
 <div class="grid g4" style="margin-bottom:14px">
 <div class="card kpi"><span>Total spend</span><b>${INR(custSpend(c.id))}</b></div><div class="card kpi"><span>Purchases</span><b>${ps.length}</b></div>
 <div class="card kpi"><span>Size / Occasion</span><b style="font-size:20px">${esc(c.size)} · ${esc(c.occasion)}</b></div><div class="card kpi"><span>Last purchase</span><b style="font-size:20px">${ps[0]?dstr(ps[0].date):"—"}</b></div></div>
 <div class="tabs">${tabs.map(([t,l])=>`<button class="tab ${custTab===t?"on":""}" onclick="custTab='${t}';render()">${l}</button>`).join("")}</div>
 <div class="card">${body}</div>`;
}
function addWish(id){const v=$("#wishIn").value.trim();if(!v)return toast("Type a wishlist item first");DB.customers.find(c=>c.id===id).wishlist.push(v);save();render();toast("Added to wishlist 💛")}
function addVisit(id){const v=$("#visitIn").value.trim();if(!v)return toast("Type a visit note first");DB.customers.find(c=>c.id===id).visits.unshift([today(),v]);save();render();toast("Visit logged 🪞")}
function wishToPurchase(id,i){const c=DB.customers.find(x=>x.id===id);openPurchase(id,c.wishlist[i])}

function vInbox(m){
 let list=DB.enquiries.filter(e=>F.chan==="all"||e.channel===F.chan);
 const sel=DB.enquiries.find(e=>e.id===selEnq)||list[0];
 m.innerHTML=head("Enquiries Inbox")+`<div class="tabs">${["all","WhatsApp","Instagram"].map(ch=>`<button class="tab ${F.chan===ch?"on":""}" onclick="F.chan='${ch}';selEnq=null;render()">${ch==="all"?"All channels":ch==="WhatsApp"?"🟢 WhatsApp":" Instagram"} (${ch==="all"?DB.enquiries.length:DB.enquiries.filter(e=>e.channel===ch).length})</button>`).join("")}</div>
 <div class="grid g2"><div class="card" style="padding:8px 14px">${list.map(e=>`<div class="row" style="padding:11px 4px;border-bottom:1px solid #ece5da;cursor:pointer;${sel&&sel.id===e.id?"background:#e3d6c2;border-radius:10px":""}" onclick="selEnq='${e.id}';render()">
  <span class="av">${esc(e.name[0])}</span><span class="grow"><b>${esc(e.name)}</b> <span class="pill ${e.channel==="WhatsApp"?"wa":"ig"}">${esc(e.channel)}</span><br><span class="muted">${esc(e.msgs[e.msgs.length-1][1].slice(0,52))}…</span><br><span class="muted">${esc(e.time)} · ${esc(e.staff)}</span></span>
  <span class="pill ${e.status==="New"?"bad":e.status==="Closed"?"dark":"ok"}">${esc(e.status)}</span></div>`).join("")||'<p class="empty">No enquiries here.</p>'}</div>
 <div class="card">${sel?`<div class="row"><span class="av">${esc(sel.name[0])}</span><span class="grow"><b>${esc(sel.name)}</b><br><span class="muted">${esc(sel.handle)} · ${esc(storeName(sel.store))} · assigned ${esc(sel.staff)}</span></span><span class="pill ${sel.channel==="WhatsApp"?"wa":"ig"}">${esc(sel.channel)}</span></div>
  <div style="margin:12px 0">${sel.msgs.map(x=>`<div class="msg ${x[0]}">${esc(x[1])}</div>`).join("")}</div>
  <div class="row"><input id="replyIn" class="grow" placeholder="Reply on ${esc(sel.channel)}… (simulated send)"><button class="btn sm ${sel.channel==="WhatsApp"?"wa":""}" onclick="replyEnq('${sel.id}')">Send</button></div>
  <div class="row" style="margin-top:12px"><button class="btn sm soft" onclick="enqToLead('${sel.id}')"> Convert to lead</button>
  <button class="btn sm alt" onclick="enqToCustomer('${sel.id}')"> Save as customer</button>
  <button class="btn sm alt" onclick="closeEnq('${sel.id}')">${sel.status==="Closed"?"Reopen":"Close enquiry"}</button></div>`:'<p class="empty">Select an enquiry.</p>'}</div></div>
 <p class="muted" style="margin-top:12px">Demo: replies are simulated and logged in Auto Messages. In the live version this connects to WhatsApp Business + Instagram DMs (see Integrations).</p>`;
}
function replyEnq(id){const v=$("#replyIn").value.trim();if(!v)return toast("Type a reply first");const e=DB.enquiries.find(x=>x.id===id);e.msgs.push(["out",v]);e.status="Replied";DB.msgLog.unshift({time:"Just now",to:e.name,tpl:"Manual reply",channel:e.channel,status:"Sent (simulated)"});save();render();toast("Reply sent on "+e.channel+" (simulated) ✅")}
function closeEnq(id){const e=DB.enquiries.find(x=>x.id===id);e.status=e.status==="Closed"?"Replied":"Closed";save();render();toast("Enquiry "+e.status.toLowerCase())}
function enqToLead(id){const e=DB.enquiries.find(x=>x.id===id);DB.leads.unshift({id:nid("l"),name:e.name,phone:e.channel==="WhatsApp"?e.handle:"",source:e.channel,interest:e.msgs[0][1].slice(0,60),stage:"New",store:e.store,staff:e.staff,follow:today(),value:2299,note:"From "+e.channel+" enquiry"});e.status="Replied";save();go("leads");toast("Lead created from enquiry ")}
function enqToCustomer(id){const e=DB.enquiries.find(x=>x.id===id);if(DB.customers.some(c=>c.name===e.name))return toast(e.name+" is already a customer");DB.customers.unshift({id:nid("c"),name:e.name,phone:e.channel==="WhatsApp"?e.handle:"",ig:e.channel==="Instagram"?e.handle:"",store:e.store,size:"M",colors:"",styles:"",occasion:"Festival",birthday:"",since:today(),points:0,wishlist:[],visits:[[today(),"Saved from "+e.channel+" enquiry"]]});save();go("customers");toast("Customer saved ")}

function vLeads(m){
 let list=DB.leads.filter(l=>F.stage==="all"||l.stage===F.stage);
 const stages=["New","Contacted","Interested","Trial booked","Won","Lost"];
 m.innerHTML=head("Leads & Follow-ups",`<button class="btn sm" onclick="openLead()">+ Add lead</button>`)+`
 <div class="grid g4" style="margin-bottom:14px">${[["Open leads",DB.leads.filter(l=>!["Won","Lost"].includes(l.stage)).length],["Pipeline value",INR(DB.leads.filter(l=>!["Won","Lost"].includes(l.stage)).reduce((a,l)=>a+l.value,0))],["Trials booked",DB.leads.filter(l=>l.stage==="Trial booked").length],["Won",DB.leads.filter(l=>l.stage==="Won").length]].map(x=>`<div class="card kpi"><span>${x[0]}</span><b>${x[1]}</b></div>`).join("")}</div>
 <div class="tabs"><button class="tab ${F.stage==="all"?"on":""}" onclick="F.stage='all';render()">All</button>${stages.map(s=>`<button class="tab ${F.stage===s?"on":""}" onclick="F.stage='${s}';render()">${s} (${DB.leads.filter(l=>l.stage===s).length})</button>`).join("")}</div>
 <div class="grid g2">${list.map(l=>`<div class="card"><div class="row"><span class="av">${esc(l.name[0])}</span><span class="grow"><b>${esc(l.name)}</b><br><span class="muted">${esc(l.phone||"")} · via ${esc(l.source)} · ${esc(storeName(l.store))}</span></span><b>${INR(l.value)}</b></div>
 <p style="margin:10px 0 4px"><b>${esc(l.interest)}</b></p><p class="muted" style="margin:0">${esc(l.note)}</p>
 <div class="f2"><div><label>Stage</label><select onchange="setLead('${l.id}','stage',this.value)">${stages.map(s=>`<option ${l.stage===s?"selected":""}>${s}</option>`).join("")}</select></div>
 <div><label>Assigned staff</label><select onchange="setLead('${l.id}','staff',this.value)">${DB.staff.map(s=>`<option ${l.staff===s?"selected":""}>${esc(s)}</option>`).join("")}</select></div>
 <div><label>Next follow-up</label><input type="date" value="${esc(l.follow)}" onchange="setLead('${l.id}','follow',this.value)"></div>
 <div><label>Action</label><button class="btn sm wa" style="width:100%" onclick="leadMsg('${l.id}')">WhatsApp follow-up</button></div></div>
 ${l.follow&&l.follow<=today()&&!["Won","Lost"].includes(l.stage)?'<p><span class="pill bad">Follow-up due</span></p>':""}</div>`).join("")||'<div class="card empty">No leads in this stage.</div>'}</div>`;
}
function setLead(id,k,v){const l=DB.leads.find(x=>x.id===id);l[k]=v;save();render();toast(k==="stage"?"Stage updated: "+v:"Saved ✅")}
function leadMsg(id){const l=DB.leads.find(x=>x.id===id);DB.msgLog.unshift({time:"Just now",to:l.name,tpl:"Abandoned checkout / lead follow-up",channel:"WhatsApp",status:"Sent (simulated)"});save();toast("WhatsApp follow-up sent to "+l.name+" (simulated) ")}

function vStores(m){
 m.innerHTML=head("Stores — store-by-store",can.stores()?`<button class="btn sm" onclick="openStore()">+ Add branch / store</button>`:`<span class="pill warn">Only Owner can add stores</span>`)+
 `<div class="grid g3">${DB.stores.map(s=>{const cs=DB.customers.filter(c=>c.store===s.id),ps=DB.purchases.filter(p=>p.store===s.id);
 return `<div class="card"><div class="row"><span class="grow"><h3 style="margin:0">${esc(s.name)}</h3><span class="muted">${esc(s.city)} · ${esc(s.type)}</span></span><span class="pill ok">${esc(s.status)}</span></div>
 <div class="kv" style="margin:12px 0"><b>Manager</b><span>${esc(s.manager)}</span><b>Phone</b><span>${esc(s.phone)}</span><b>Hours</b><span>${esc(s.hours)}</span>
 <b>Customers</b><span>${cs.length}</span><b>Sales (sample)</b><span><b>${INR(ps.reduce((a,p)=>a+p.amount,0))}</b> · ${ps.length} purchases</span>
 <b>Open leads</b><span>${DB.leads.filter(l=>l.store===s.id&&!["Won","Lost"].includes(l.stage)).length}</span></div>
 <div class="row"><button class="btn sm soft" onclick="F.store='${s.id}';go('customers')">View customers</button>
 ${can.stores()?`<button class="btn sm alt" onclick="openStore('${s.id}')">Edit</button><button class="btn sm alt" onclick="delStore('${s.id}')">Delete</button>`:""}</div></div>`}).join("")}</div>
 <div class="card" style="margin-top:14px"><h3> Customers store-by-store</h3><div style="overflow-x:auto"><table><tr><th>Customer</th><th>Store</th><th>Size</th><th>Occasion</th><th>Spend</th></tr>
 ${DB.customers.map(c=>`<tr class="click" onclick="selCust='${c.id}';go('customers')"><td><b>${esc(c.name)}</b></td><td>${esc(storeName(c.store))}</td><td>${esc(c.size)}</td><td>${esc(c.occasion)}</td><td>${INR(custSpend(c.id))}</td></tr>`).join("")}</table></div></div>`;
}

function vLoyalty(m){
 const sorted=[...DB.customers].sort((a,b)=>b.points-a.points);
 const repeat=DB.customers.filter(c=>custPurchases(c.id).length>=2);
 m.innerHTML=head("Loyalty & Repeat Customers")+`
 <div class="grid g4" style="margin-bottom:14px">
 <div class="card kpi"><span>Repeat customers</span><b>${repeat.length} / ${DB.customers.length}</b></div>
 <div class="card kpi"><span>Points issued</span><b>${DB.customers.reduce((a,c)=>a+c.points,0).toLocaleString("en-IN")}</b></div>
 <div class="card kpi"><span>Gold + Platinum</span><b>${DB.customers.filter(c=>c.points>=800).length}</b></div>
 <div class="card kpi"><span>Rule</span><b style="font-size:19px">₹100 spend = 10 pts<br>100 pts = ₹100 off</b></div></div>
 <div class="card" style="padding:6px 14px"><div style="overflow-x:auto"><table><tr><th>Customer</th><th>Tier</th><th>Points</th><th>Purchases</th><th>Spend</th><th>Action</th></tr>
 ${sorted.map(c=>`<tr><td><b>${esc(c.name)}</b><br><span class="muted">${esc(storeName(c.store))}</span></td><td><span class="pill ${c.points>=800?"dark":""}">${tier(c.points)}</span></td>
 <td><b>${c.points}</b> pts<div class="bar" style="width:110px;margin-top:5px"><i style="width:${Math.min(100,c.points/15)}%"></i></div></td>
 <td>${custPurchases(c.id).length}</td><td>${INR(custSpend(c.id))}</td>
 <td><button class="btn sm soft" onclick="redeem('${c.id}')" ${c.points<100?"disabled":""}>Redeem 100 pts</button> <button class="btn sm alt" onclick="sendTemplate('t6','${c.id}')">Send points</button></td></tr>`).join("")}</table></div></div>
 <p class="muted" style="margin-top:10px">Tiers: Member &lt;300 · Silver 300+ · Gold 800+ · Platinum 1500+. Points auto-add on every purchase recorded in the CRM.</p>`;
}
function redeem(id){const c=DB.customers.find(x=>x.id===id);if(c.points<100)return;c.points-=100;DB.msgLog.unshift({time:"Just now",to:c.name,tpl:"Loyalty points update",channel:"WhatsApp",status:"Sent (simulated)"});save();render();toast("100 points redeemed = ₹100 off for "+c.name+" ")}

function vAlt(m){
 m.innerHTML=head("Alterations",`<button class="btn sm" onclick="openAlt()">+ New alteration</button>`)+
 `<div class="grid g2">${DB.alterations.map(a=>`<div class="card"><div class="row"><span class="grow"><b>${esc(custName(a.cust))}</b> — ${esc(a.item)}<br><span class="muted">${esc(storeName(a.store))} · due ${dstr(a.due)} · charge ${a.charge?INR(a.charge):"Free"}${a.note?" · "+esc(a.note):""}</span></span>
 <span class="pill ${a.status==="Ready"?"ok":a.status==="Delivered"?"dark":"warn"}">${esc(a.status)}</span></div>
 <div class="row" style="margin-top:11px"><select style="width:auto;flex:1" onchange="setAlt('${a.id}',this.value)">${["Received","In progress","Ready","Delivered"].map(s=>`<option ${a.status===s?"selected":""}>${s}</option>`).join("")}</select>
 <button class="btn sm wa" onclick="altMsg('${a.id}')">WhatsApp customer</button></div></div>`).join("")}</div>
 <p class="muted" style="margin-top:12px">Marking an alteration <b>Ready</b> auto-sends the “Alteration ready” WhatsApp template (simulated in demo, logged under Auto Messages).</p>`;
}
function setAlt(id,v){const a=DB.alterations.find(x=>x.id===id);a.status=v;save();if(v==="Ready"){DB.msgLog.unshift({time:"Just now",to:custName(a.cust),tpl:"Alteration ready",channel:"WhatsApp",status:"Auto-sent (simulated)"});save();toast("Alteration ready — WhatsApp auto-sent to "+custName(a.cust)+" ")}else{render();toast("Status: "+v)}render()}
function altMsg(id){const a=DB.alterations.find(x=>x.id===id);DB.msgLog.unshift({time:"Just now",to:custName(a.cust),tpl:"Alteration ready",channel:"WhatsApp",status:"Sent (simulated)"});save();toast("WhatsApp sent to "+custName(a.cust)+" (simulated)")}

function vReports(m){
 let ps=DB.purchases.filter(p=>(F.repStore==="all"||p.store===F.repStore)&&(F.period==="all"||(F.period==="dec"&&p.date>="2026-12-01")||(F.period==="q"&&p.date>="2026-10-01")));
 const rev=ps.reduce((a,p)=>a+p.amount,0);
 const byItem={},byChan={},byStaff={};
 ps.forEach(p=>{byItem[p.item]=(byItem[p.item]||0)+p.amount;byChan[p.channel]=(byChan[p.channel]||0)+p.amount;byStaff[p.staff]=(byStaff[p.staff]||0)+p.amount});
 const block=(t,obj)=>`<div class="card"><h3>${t}</h3>${Object.entries(obj).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="row" style="margin:9px 0"><span class="grow">${esc(k)}</span><b>${INR(v)}${rev?" · "+Math.round(v/rev*100)+"%":""}</b></div><div class="bar"><i style="width:${rev?Math.round(v/rev*100):0}%"></i></div>`).join("")||'<p class="muted">No sales in this filter.</p>'}</div>`;
 const top=[...DB.customers].sort((a,b)=>custSpend(b.id)-custSpend(a.id)).slice(0,5);
 m.innerHTML=head("Sales & Customer Reports",`<button class="btn sm soft" onclick="exportCSV()">⬇ Export CSV</button>`)+`
 <div class="toolbar"><select onchange="F.period=this.value;render()"><option value="all" ${F.period==="all"?"selected":""}>All time (sample)</option><option value="dec" ${F.period==="dec"?"selected":""}>December 2026</option><option value="q" ${F.period==="q"?"selected":""}>Oct–Dec 2026</option></select>
 <select onchange="F.repStore=this.value;render()"><option value="all">All stores</option>${DB.stores.map(s=>`<option value="${s.id}" ${F.repStore===s.id?"selected":""}>${esc(s.name)}</option>`).join("")}</select></div>
 <div class="grid g4" style="margin-bottom:14px">
 <div class="card kpi"><span>Revenue</span><b>${INR(rev)}</b></div><div class="card kpi"><span>Purchases</span><b>${ps.length}</b></div>
 <div class="card kpi"><span>Avg bill</span><b>${ps.length?INR(Math.round(rev/ps.length)):"₹0"}</b></div>
 <div class="card kpi"><span>Repeat rate</span><b>${Math.round(DB.customers.filter(c=>custPurchases(c.id).length>=2).length/DB.customers.length*100)}%</b></div></div>
 <div class="grid g3">${block("👗 Sales by product",byItem)}${block("🛒 Sales by channel — website vs WhatsApp / Instagram / store",byChan)}${block("🧑‍🤝‍🧑 Sales by staff",byStaff)}</div>
 <div class="card" style="margin-top:14px"><h3>🏆 Top customers</h3>${top.map((c,i)=>`<div class="row" style="padding:8px 0;border-bottom:1px solid #ece5da"><b>${i+1}.</b><span class="av">${esc(c.name[0])}</span><span class="grow"><b>${esc(c.name)}</b> · ${esc(storeName(c.store))}<br><span class="muted">${custPurchases(c.id).length} purchases · ${tier(c.points)} loyalty</span></span><b>${INR(custSpend(c.id))}</b></div>`).join("")}
 <h3 style="margin-top:18px"> Lead funnel</h3>${["New","Contacted","Interested","Trial booked","Won","Lost"].map(s=>`<div class="row" style="margin:7px 0"><span class="grow">${s}</span><b>${DB.leads.filter(l=>l.stage===s).length}</b></div><div class="bar"><i style="width:${DB.leads.length?DB.leads.filter(l=>l.stage===s).length/DB.leads.length*100:0}%"></i></div>`).join("")}</div>`;
}
function exportCSV(){const rows=[["Date","Customer","Item","Detail","Amount","Store","Channel","Staff"],...DB.purchases.map(p=>[p.date,custName(p.cust),p.item,p.detail,p.amount,storeName(p.store),p.channel,p.staff])];
 const csv=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="silver-lady-sales-report.csv";a.click();toast("CSV report downloaded ⬇")}

function vAuto(m){
 m.innerHTML=head("Automatic Messages")+`<div class="card" style="margin-bottom:14px"><h3>🎁 Send an offer campaign (enquiry demo — simulated, nothing really sends)</h3>
 <div class="f2"><div><label>Send offer to</label><select id="of_seg"><option value="all">All customers</option><option value="repeat">Repeat customers</option><option value="gold">Gold + Platinum loyalty</option><option value="birthday">Birthday this month</option>${DB.stores.map(s=>`<option value="${s.id}">${esc(s.name)} customers</option>`).join("")}</select></div>
 <div><label>Offer</label><input id="of_offer" value="Flat 15% OFF"></div>
 <div><label>Channel</label><select id="of_chan"><option>WhatsApp</option><option>Instagram</option><option>WhatsApp + Instagram</option></select></div>
 <div><label>Action</label><button class="btn wa" style="width:100%" onclick="sendOffer()">▶ Simulate offer send</button></div></div>
 <p class="muted">WhatsApp / Instagram automation is shown as an <b>enquiry demo only</b> — messages are simulated and logged, no real message is sent. Live sending needs WhatsApp Business API + Instagram connection.</p></div>
 <p class="muted" style="margin-top:-6px">Templates + triggers. In this demo sends are <b>simulated</b> and logged below — live version sends via WhatsApp Business / Instagram.</p>
 <div class="grid g2">${DB.templates.map(t=>`<div class="card"><div class="row"><span class="grow"><b>${esc(t.name)}</b><br><span class="muted">Trigger: ${esc(t.trigger)} · ${esc(t.channel)}</span></span>
 <span class="pill ${t.on?"ok":"bad"}">${t.on?"ON":"OFF"}</span></div>
 <p style="background:#fff;border:1px solid var(--line);border-radius:12px;padding:11px;font-size:13.5px">${esc(t.body)}</p>
 <div class="row">${can.auto()?`<button class="btn sm alt" onclick="toggleTpl('${t.id}')">${t.on?"Turn off":"Turn on"}</button><button class="btn sm alt" onclick="openTpl('${t.id}')">Edit template</button>`:`<span class="pill warn">Owner can edit</span>`}
 <button class="btn sm wa" onclick="testTpl('${t.id}')">▶ Simulate send</button></div></div>`).join("")}</div>
 <div class="card" style="margin-top:14px"><h3>📨 Message log</h3><div style="overflow-x:auto"><table><tr><th>Time</th><th>To</th><th>Template</th><th>Channel</th><th>Status</th></tr>
 ${DB.msgLog.map(x=>`<tr><td>${esc(x.time)}</td><td><b>${esc(x.to)}</b></td><td>${esc(x.tpl)}</td><td>${esc(x.channel)}</td><td><span class="pill ok">${esc(x.status)}</span></td></tr>`).join("")}</table></div></div>`;
}
function toggleTpl(id){const t=DB.templates.find(x=>x.id===id);t.on=!t.on;save();render();toast(t.name+" is now "+(t.on?"ON":"OFF"))}
function testTpl(id){const t=DB.templates.find(x=>x.id===id);if(!t.on)return toast("Template is OFF — turn it on first");DB.msgLog.unshift({time:"Just now",to:DB.customers[0].name+" (test)",tpl:t.name,channel:t.channel,status:"Delivered (simulated)"});save();render();toast("Simulated send logged 📨")}
function sendTemplate(tid,custId){const t=DB.templates.find(x=>x.id===tid),c=DB.customers.find(x=>x.id===custId);
 DB.msgLog.unshift({time:"Just now",to:c.name,tpl:t.name,channel:"WhatsApp",status:"Sent (simulated)"});save();
 toast("“"+t.name+"” sent to "+c.name+" on WhatsApp (simulated) ");if(view==="automations")render()}

function vInteg(m){
 m.innerHTML=head("Integrations — present systems")+`<p class="muted" style="margin-top:-6px">How the CRM connects to Silver Lady's existing retail + website systems. <b>Simulated in this demo</b> — live connection needs the store's Shopify / POS / WhatsApp Business / Instagram access.</p>
 <div class="grid g2">${DB.integrations.map(i=>`<div class="card"><div class="row"><span class="grow"><h3 style="margin:0">${esc(i.name)}</h3><span class="muted">${esc(i.desc)}</span></span><span class="pill ok">${esc(i.status)}</span></div>
 <div class="kv" style="margin:12px 0"><b>Last sync</b><span>${esc(i.last)}</span><b>Details</b><span>${esc(i.detail)}</span></div>
 <button class="btn sm soft" onclick="syncNow('${i.id}')">↻ Sync now (simulated)</button></div>`).join("")}</div>
 <div class="card" style="margin-top:14px"><h3>🔄 Sync log</h3>${DB.syncLog.map(x=>`<div class="row" style="padding:8px 0;border-bottom:1px solid #ece5da"><span class="pill">${esc(x.src)}</span><span class="grow">${esc(x.msg)}</span><span class="muted">${esc(x.time)}</span></div>`).join("")}</div>
 <div class="card" style="margin-top:14px"><h3> What connects where</h3><p class="muted" style="line-height:1.7">
 <b>silverlady.in (Shopify)</b> → website orders land in Orders with New → Packed → Shipped → Delivered, customer auto-created/linked, bill + return linked, status pushed back to the website.<br>
 <b>POS / billing counters</b> → every store bill updates purchase history + loyalty points automatically.<br>
 <b>WhatsApp Business</b> → enquiries land in the Inbox; order/alteration/birthday templates send automatically.<br>
 <b>Instagram</b> → DMs land in the same Inbox; staff reply from one place, leads created in one tap.</p></div>`;
}
function syncNow(id){if(id==="i1")return syncWebsiteOrders();const i=DB.integrations.find(x=>x.id===id);i.last="Just now";DB.syncLog.unshift({time:"Just now",src:i.name.split("—")[0].trim(),msg:"Manual sync completed — no errors (simulated)"});save();render();toast(i.name+" synced (simulated) 🔄")}

function vMore(m){
 const repeat=DB.customers.filter(c=>custPurchases(c.id).length>=2).length;
 const badges={
  orders:[DB.webOrders.filter(o=>o.status!=="Delivered").length+" to fulfil",DB.webOrders.some(o=>o.status==="New")],
  bills:[DB.purchases.length+" bills",false],
  returns:[DB.returns.filter(r=>r.status!=="Completed").length+" pending",DB.returns.some(r=>r.status==="Requested")],
  loyalty:[repeat+" repeat buyers",false],
  alterations:[DB.alterations.filter(a=>a.status==="Ready").length+" ready",DB.alterations.some(a=>a.status==="Ready")],
  stores:[DB.stores.length+" shops",false],
  reports:[INR(shopSales("all"))+" sales",false],
  finance:[INR(shopProfit("all"))+" profit",false],
  automations:[DB.templates.filter(t=>t.on).length+" active",false],
  integrations:[DB.integrations.length+" connected",false],
  users:[DB.users.filter(u=>u.status==="Active").length+" users",false]};
 const groups=MOD_GROUPS.slice(1).map(([g,vs])=>[g,vs.filter(v=>canView(v))]).filter(([,vs])=>vs.length);
 m.innerHTML=head("More options")+`
 <div class="more-intro"><h3>Everything else, grouped for you</h3><p>Sales, customers, business and automation — each option has its own colour and icon so staff can find it in one glance.</p></div>`+
 groups.map(([g,vs])=>`<section class="more-sec"><div class="more-sec-head"><h3>${g}</h3><span class="rule"></span><span class="cnt">${vs.length} option${vs.length>1?"s":""}</span></div>
  <div class="more-grid">${vs.map(v=>{const l=(NAV.find(x=>x[0]===v)||[])[2]||v;const b=badges[v];
   return `<button class="mod" onclick="go('${v}')">${modTile(v)}<span class="mt"><b>${l}</b><small>${MOD_DESC[v]||""}</small></span>${b?`<span class="bdg2 ${b[1]?"hot":""}">${b[0]}</span>`:""}<span class="chev">›</span></button>`}).join("")}</div></section>`).join("")+`
 <section class="more-sec"><div class="more-sec-head"><h3>Quick actions</h3><span class="rule"></span></div>
  <div class="quick-grid">
   <button class="quick" onclick="startTour()">${modTile("tour")}<span>Guided tour<small>Walk through every feature</small></span></button>
   <button class="quick" onclick="resetData()">${modTile("reset")}<span>Reset demo data<small>Back to fresh sample data</small></span></button>
   <button class="quick" onclick="logout()">${modTile("logout")}<span>Logout<small>Signed in as ${esc(role)}</small></span></button>
  </div></section>`;
}


function setShop(v){F.shop=v;render()}
function delStore(id){if(DB.customers.some(c=>c.store===id)||DB.purchases.some(p=>p.store===id))return toast("Cannot delete — this branch has customers/purchases. Edit it instead.");if(!confirm("Delete this branch?"))return;DB.stores=DB.stores.filter(s=>s.id!==id);save();render();toast("Branch deleted")}
function repeatPurchase(custId){const last=[...custPurchases(custId)].sort((a,b)=>b.date.localeCompare(a.date))[0];if(!last)return;
 DB.purchases.unshift({id:nid("p"),cust:custId,item:last.item,detail:last.detail,amount:last.amount,store:last.store,channel:last.channel,date:today(),staff:last.staff});
 const c=DB.customers.find(x=>x.id===custId);c.points+=Math.floor(last.amount/100)*10;save();render();toast("Repeat purchase recorded · loyalty points added ↻")}

/* INVOICES */
function invNo(p){return "SL-"+p.date.replace(/-/g,"")+"-"+p.id.replace(/\D/g,"").padStart(4,"0")}
const STORE_ADDR={s1:"14, G.N. Chetty Road, T. Nagar, Chennai — 600017",s2:"22, D.B. Road, RS Puram, Coimbatore — 641002",s3:"silverlady.in · Online orders, shipped across India"};
const GSTIN="33XXXXX0000X1Z5 (demo)";
function invCalc(p){const base=Math.round(p.amount/1.05),gst=p.amount-base;return{base,cgst:Math.round(gst/2),sgst:gst-Math.round(gst/2),total:p.amount}}
function invoiceText(p){const c=DB.customers.find(x=>x.id===p.cust)||{};const k=invCalc(p);const s=DB.stores.find(x=>x.id===p.store)||{};
 return `🌸 *SILVER LADY* 🌸\n_Be Comfortably Beautiful_\n${storeName(p.store)}\n${STORE_ADDR[p.store]||""}\nGSTIN: ${GSTIN}\n━━━━━━━━━━━━━━━\n🧾 *Tax Invoice* · ${invNo(p)}\n📅 ${dstr(p.date)} · ${p.channel}\n👤 ${c.name||""} ${c.phone||""}\n━━━━━━━━━━━━━━━\n👗 *${p.item}*\n     ${p.detail}  × 1\n     Taxable value : ${INR(k.base)}\n     CGST 2.5%     : ${INR(k.cgst)}\n     SGST 2.5%     : ${INR(k.sgst)}\n━━━━━━━━━━━━━━━\n💰 *TOTAL (GST included): ${INR(k.total)}*\n━━━━━━━━━━━━━━━\nThank you for shopping at Silver Lady! 💛\nShop online: silverlady.in\nExchange within 7 days with bill.`}
function vBills(m){
 const ps=[...DB.purchases].sort((a,b)=>b.date.localeCompare(a.date));
 m.innerHTML=head("Invoices & Bills")+`<p class="muted" style="margin-top:-6px">Every purchase gets a proper branded bill — <b>PDF with logo</b> for WhatsApp, a nicely formatted <b>text bill</b>, or <b>80mm thermal print</b> at the counter. Demo: generated on this device, no real WhatsApp send.</p>
 <div class="card" style="padding:6px 14px"><div style="overflow-x:auto"><table><tr><th>Invoice</th><th>Customer</th><th>Item</th><th>Store</th><th>Amount</th><th>Send / print bill</th></tr>
 ${ps.map(p=>`<tr><td><b>${invNo(p)}</b><br><span class="muted">${dstr(p.date)}</span></td><td><b>${esc(custName(p.cust))}</b></td><td>${esc(p.item)}<br><span class="muted">${esc(p.detail)}</span></td><td>${esc(storeName(p.store))}</td><td><b>${INR(p.amount)}</b></td>
 <td><div class="row" style="gap:6px"><button class="btn sm soft" onclick="openInvoice('${p.id}')">View</button><button class="btn sm" onclick="downloadInvoicePDF('${p.id}')">⬇ PDF</button><button class="btn sm wa" onclick="shareInvoice('${p.id}')">WhatsApp PDF</button><button class="btn sm alt" onclick="textInvoice('${p.id}')">Text bill</button><button class="btn sm alt" onclick="printThermal('${p.id}')">🖨 Thermal</button></div></td></tr>`).join("")}</table></div></div>`;
}
function openInvoice(pid){const p=DB.purchases.find(x=>x.id===pid);const c=DB.customers.find(x=>x.id===p.cust)||{};const k=invCalc(p);
 openModal(modalHead("Tax Invoice (Demo)")+`<div class="inv">
 <div class="invhead"><img src="logo-transparent.png" alt="Silver Lady"><span class="grow"></span><span style="text-align:right"><span class="pill dark">TAX INVOICE</span><br><b>${invNo(p)}</b><br><span class="muted">${dstr(p.date)} · ${esc(p.channel)}</span></span></div>
 <p style="margin:10px 0 2px"><b>${esc(storeName(p.store))}</b><br><span class="muted">${esc(STORE_ADDR[p.store]||"")}<br>GSTIN: ${GSTIN} · silverlady.in</span></p>
 <p style="margin:8px 0">Billed to: <b>${esc(c.name||"")}</b> ${esc(c.phone||"")}</p>
 <table><tr><th>Item</th><th>Detail</th><th>Qty</th><th style="text-align:right">Amount</th></tr>
 <tr><td><b>${esc(p.item)}</b></td><td>${esc(p.detail)}</td><td>1</td><td style="text-align:right">${INR(k.base)}</td></tr>
 <tr><td colspan="3">CGST 2.5%</td><td style="text-align:right">${INR(k.cgst)}</td></tr>
 <tr><td colspan="3">SGST 2.5%</td><td style="text-align:right">${INR(k.sgst)}</td></tr>
 <tr class="invtotal"><td colspan="3"><b>TOTAL (GST included)</b></td><td style="text-align:right"><b>${INR(k.total)}</b></td></tr></table>
 <p class="muted">Paid via ${esc(p.channel)} · Served by ${esc(p.staff)} · Loyalty points added. Thank you for shopping at Silver Lady! Exchange within 7 days with bill.</p></div>
 <div class="row" style="margin-top:14px"><button class="btn sm" onclick="downloadInvoicePDF('${p.id}')">⬇ Download PDF</button>
 <button class="btn sm wa" onclick="shareInvoice('${p.id}')">Send PDF on WhatsApp</button>
 <button class="btn sm alt" onclick="textInvoice('${p.id}')">Send text bill</button>
 <button class="btn sm alt" onclick="printThermal('${p.id}')">🖨 Print thermal (80mm)</button></div>
 <p class="muted">Demo only — branded PDF is generated on this device; WhatsApp opens with the bill ready. No automatic real send.</p>`)}
/* Branded PDF invoice — real layout, colours, table + embedded logo image */
async function logoJpeg(){try{const img=new Image();img.src="logo-transparent.png";await img.decode();
 const cv=document.createElement("canvas");cv.width=520;cv.height=Math.round(520*img.naturalHeight/img.naturalWidth);
 const x=cv.getContext("2d");x.fillStyle="#ffffff";x.fillRect(0,0,cv.width,cv.height);x.drawImage(img,0,0,cv.width,cv.height);
 const b64=cv.toDataURL("image/jpeg",0.92).split(",")[1];const bin=atob(b64);const bytes=new Uint8Array(bin.length);
 for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return{bytes,w:cv.width,h:cv.height}}catch(e){return null}}
async function makeInvoicePDF(p){const c=DB.customers.find(x=>x.id===p.cust)||{};const k=invCalc(p);const logo=await logoJpeg();
 const escT=s=>String(s).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)").replace(/[^\x20-\x7E]/g,"");
 const money=n=>"Rs. "+Number(n).toLocaleString("en-IN");
 let s="";
 const rect=(x,y,w,h,r,g,b)=>{s+=`${r} ${g} ${b} rg ${x} ${y} ${w} ${h} re f\n`};
 const line=(x1,y1,x2,y2,r,g,b,w)=>{s+=`${r} ${g} ${b} RG ${w||1} w ${x1} ${y1} m ${x2} ${y2} l S\n`};
 const txt=(t,x,y,size,bold,r,g,b,align)=>{const w=String(t).length*size*(bold?0.58:0.52);if(align==="r")x-=w;if(align==="c")x-=w/2;
  s+=`BT /${bold?"F2":"F1"} ${size} Tf ${r} ${g} ${b} rg ${x.toFixed(1)} ${y} Td (${escT(t)}) Tj ET\n`};
 rect(0,842-118,595,118,0.93,0.96,0.90);            // header band light green
 rect(0,842-124,595,6,0.65,0.49,0.32);              // brown rule
 if(logo)s+=`q 190 ${Math.round(190*logo.h/logo.w)} 0 0 42 ${842-104} cm /Im1 Do Q\n`;
 txt("TAX INVOICE",553,782,17,true,0.18,0.29,0.23,"r");
 txt(invNo(p),553,762,11,true,0.40,0.32,0.24,"r");
 txt(dstr(p.date)+"  |  "+p.channel,553,747,10,false,0.45,0.40,0.34,"r");
 txt(storeName(p.store),42,700,13,true,0.18,0.29,0.23);
 txt(STORE_ADDR[p.store]||"",42,684,10,false,0.35,0.32,0.28);
 txt("GSTIN: "+GSTIN+"   |   silverlady.in",42,669,10,false,0.35,0.32,0.28);
 rect(42,618,511,34,0.97,0.94,0.88);
 txt("BILLED TO",54,638,8,true,0.65,0.49,0.32);
 txt((c.name||"")+"   "+(c.phone||""),54,625,11,true,0.16,0.20,0.17);
 rect(42,578,511,26,0.20,0.32,0.25);                // table header deep green
 txt("ITEM",54,587,10,true,1,1,1);txt("DETAIL",220,587,10,true,1,1,1);
 txt("QTY",430,587,10,true,1,1,1,"r");txt("AMOUNT",541,587,10,true,1,1,1,"r");
 txt(p.item,54,552,12,true,0.16,0.20,0.17);txt(p.detail,220,552,11,false,0.35,0.32,0.28);
 txt("1",430,552,11,false,0.16,0.20,0.17,"r");txt(money(k.base),541,552,11,false,0.16,0.20,0.17,"r");
 line(42,540,553,540,0.85,0.88,0.80,1);
 txt("Taxable value",430,522,11,false,0.35,0.32,0.28,"r");txt(money(k.base),541,522,11,false,0.16,0.20,0.17,"r");
 txt("CGST 2.5%",430,505,11,false,0.35,0.32,0.28,"r");txt(money(k.cgst),541,505,11,false,0.16,0.20,0.17,"r");
 txt("SGST 2.5%",430,488,11,false,0.35,0.32,0.28,"r");txt(money(k.sgst),541,488,11,false,0.16,0.20,0.17,"r");
 rect(330,438,223,36,0.20,0.32,0.25);
 txt("TOTAL (GST incl.)",344,451,11,true,1,1,1);txt(money(k.total),541,449,14,true,1,1,1,"r");
 txt("Paid via "+p.channel+"  |  Served by "+p.staff+"  |  Loyalty points added",42,412,10,false,0.45,0.40,0.34);
 line(42,392,553,392,0.75,0.63,0.49,1.5);
 txt("Thank you for shopping at Silver Lady!",297,368,14,true,0.18,0.29,0.23,"c");
 txt("Be Comfortably Beautiful  |  Shop online at silverlady.in",297,350,10,false,0.45,0.40,0.34,"c");
 txt("Exchange within 7 days with this bill. This is a demo invoice with sample data.",297,334,9,false,0.55,0.52,0.48,"c");
 rect(0,0,595,26,0.20,0.32,0.25);
 txt("Silver Lady  |  "+storeName(p.store)+"  |  silverlady.in",297,10,9,false,1,1,1,"c");
 const enc=new TextEncoder();const chunks=[];let len=0;const push=b=>{chunks.push(b);len+=b.length};
 const objs=[];
 objs[1]="<< /Type /Catalog /Pages 2 0 R >>";
 objs[2]="<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
 objs[3]="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >>"+(logo?" /XObject << /Im1 7 0 R >>":"")+" >> >>";
 objs[5]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
 objs[6]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
 push(enc.encode("%PDF-1.4\n"));const off={};
 const writeObj=(n,head,body)=>{off[n]=len;push(enc.encode(n+" 0 obj\n"+head+"\n"));if(body)push(body);push(enc.encode("\nendobj\n"))};
 writeObj(1,objs[1]);writeObj(2,objs[2]);writeObj(3,objs[3]);
 const content=enc.encode(s);
 off[4]=len;push(enc.encode("4 0 obj\n<< /Length "+content.length+" >>\nstream\n"));push(content);push(enc.encode("\nendstream\nendobj\n"));
 writeObj(5,objs[5]);writeObj(6,objs[6]);
 let maxObj=6;
 if(logo){maxObj=7;off[7]=len;push(enc.encode("7 0 obj\n<< /Type /XObject /Subtype /Image /Width "+logo.w+" /Height "+logo.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+logo.bytes.length+" >>\nstream\n"));push(logo.bytes);push(enc.encode("\nendstream\nendobj\n"))}
 const xref=len;let x="xref\n0 "+(maxObj+1)+"\n0000000000 65535 f \n";
 for(let i=1;i<=maxObj;i++)x+=String(off[i]).padStart(10,"0")+" 00000 n \n";
 push(enc.encode(x+"trailer\n<< /Size "+(maxObj+1)+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF"));
 return new Blob(chunks,{type:"application/pdf"})}
async function downloadInvoicePDF(pid){const p=DB.purchases.find(x=>x.id===pid);
 const a=document.createElement("a");a.href=URL.createObjectURL(await makeInvoicePDF(p));a.download=invNo(p)+".pdf";a.click();
 DB.msgLog.unshift({time:"Just now",to:custName(p.cust),tpl:"Invoice PDF "+invNo(p),channel:"WhatsApp",status:"PDF generated (demo)"});save();toast("Branded invoice PDF downloaded ⬇")}
async function shareInvoice(pid){const p=DB.purchases.find(x=>x.id===pid);const c=DB.customers.find(x=>x.id===p.cust)||{};
 const file=new File([await makeInvoicePDF(p)],invNo(p)+".pdf",{type:"application/pdf"});
 DB.msgLog.unshift({time:"Just now",to:c.name,tpl:"Invoice PDF "+invNo(p),channel:"WhatsApp",status:"Shared (demo)"});save();
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:"Silver Lady Invoice "+invNo(p),text:"Your Silver Lady bill "+invNo(p)+" — thank you for shopping with us!"});toast("Share sheet opened — pick WhatsApp 📲");return}catch(e){}}
 await downloadInvoicePDF(pid);window.open("https://wa.me/?text="+encodeURIComponent(invoiceText(p)),"_blank");toast("PDF downloaded + WhatsApp opened with bill (demo)")}
function textInvoice(pid){const p=DB.purchases.find(x=>x.id===pid);
 DB.msgLog.unshift({time:"Just now",to:custName(p.cust),tpl:"Invoice text "+invNo(p),channel:"WhatsApp",status:"Sent (simulated)"});save();
 if(navigator.clipboard)navigator.clipboard.writeText(invoiceText(p));
 window.open("https://wa.me/?text="+encodeURIComponent(invoiceText(p)),"_blank");toast("Formatted bill text copied + WhatsApp opened (demo) ")}
/* 80mm thermal receipt print */
function qrSVG(){let cells="";let seed=7;const rnd=()=>{seed=(seed*37+11)%97;return seed/97};
 for(let y=0;y<21;y++)for(let x=0;x<21;x++){const corner=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);
  const on=corner?((x%6===0||y%6===0||(x>1&&x<5&&y>1&&y<5)||(x>15&&x<19&&y>1&&y<5)||(x>1&&x<5&&y>15&&y<19))):rnd()>0.52;
  if(on)cells+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 return `<svg viewBox="0 0 21 21" width="92" height="92" fill="#000" aria-label="QR placeholder">${cells}</svg>`}
function printThermal(pid){const p=DB.purchases.find(x=>x.id===pid);const c=DB.customers.find(x=>x.id===p.cust)||{};const k=invCalc(p);
 const store=DB.stores.find(x=>x.id===p.store)||{};
 $("#printArea").innerHTML=`<div class="receipt">
 <img src="logo-transparent.png" alt="Silver Lady">
 <div class="rc-name">SILVER LADY</div><div class="rc-sub">Be Comfortably Beautiful</div>
 <div>${esc(storeName(p.store))}</div><div>${esc(STORE_ADDR[p.store]||"")}</div>
 <div>${esc(store.phone||"")} · silverlady.in</div><div>GSTIN: ${GSTIN}</div>
 <div class="rc-dash"></div>
 <div class="rc-row"><span>Invoice</span><b>${invNo(p)}</b></div>
 <div class="rc-row"><span>Date</span><span>${dstr(p.date)}</span></div>
 <div class="rc-row"><span>Customer</span><span>${esc(c.name||"")}</span></div>
 <div class="rc-row"><span>Channel</span><span>${esc(p.channel)}</span></div>
 <div class="rc-dash"></div>
 <div class="rc-row rc-head"><span>ITEM</span><span>QTY</span><span>AMOUNT</span></div>
 <div class="rc-row"><span><b>${esc(p.item)}</b><br>${esc(p.detail)}</span><span>1</span><span>${INR(k.base)}</span></div>
 <div class="rc-dash"></div>
 <div class="rc-row"><span>Taxable value</span><span>${INR(k.base)}</span></div>
 <div class="rc-row"><span>CGST 2.5%</span><span>${INR(k.cgst)}</span></div>
 <div class="rc-row"><span>SGST 2.5%</span><span>${INR(k.sgst)}</span></div>
 <div class="rc-dash"></div>
 <div class="rc-row rc-total"><span>TOTAL</span><span>${INR(k.total)}</span></div>
 <div class="rc-row"><span>Paid via</span><span>${esc(p.channel)}</span></div>
 <div class="rc-row"><span>Served by</span><span>${esc(p.staff)}</span></div>
 <div class="rc-dash"></div>
 <div class="rc-qr">${qrSVG()}<div>Scan for silverlady.in<br>(QR placeholder — demo)</div></div>
 <div class="rc-thanks">Thank you for shopping<br>at Silver Lady!</div>
 <div>Exchange within 7 days with bill</div><div>Demo bill · sample data</div>
 </div>`;
 DB.msgLog.unshift({time:"Just now",to:custName(p.cust),tpl:"Thermal bill "+invNo(p),channel:"Print",status:"Printed (demo)"});save();
 setTimeout(()=>window.print(),60);toast("Thermal bill ready — pick your 80mm printer 🖨")}

/* FINANCE — profit and expenses separate */
function vFinance(m){
 const shop=F.finShop,sales=shopSales(shop),exp=shopExpTotal(shop),gross=Math.round(sales*0.45),profit=gross-exp;
 let body="";
 if(F.finTab==="profit"){
  body=`<div class="grid g4" style="margin-bottom:14px">
   <div class="card kpi"><span>Sales</span><b>${INR(sales)}</b></div>
   <div class="card kpi"><span>Gross margin (45% sample)</span><b>${INR(gross)}</b></div>
   <div class="card kpi"><span>Less: expenses</span><b>${INR(exp)}</b></div>
   <div class="card kpi"><span>Net profit (sample)</span><b style="color:${profit>=0?"var(--ok)":"var(--bad)"}">${INR(profit)}</b></div></div>
  <div class="card"><h3> Profit shop-by-shop</h3><div style="overflow-x:auto"><table><tr><th>Shop</th><th>Sales</th><th>Gross margin</th><th>Expenses</th><th>Net profit</th></tr>
  ${DB.stores.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${INR(shopSales(s.id))}</td><td>${INR(Math.round(shopSales(s.id)*0.45))}</td><td>${INR(shopExpTotal(s.id))}</td><td><b>${INR(shopProfit(s.id))}</b></td></tr>`).join("")}
  <tr><td><b>All shops combined</b></td><td><b>${INR(shopSales("all"))}</b></td><td><b>${INR(Math.round(shopSales("all")*0.45))}</b></td><td><b>${INR(shopExpTotal("all"))}</b></td><td><b>${INR(shopProfit("all"))}</b></td></tr></table></div>
  <p class="muted">Sample figures for demo. Live version takes real cost price, GST and expenses from billing/accounts.</p></div>`;
 }else{
  const list=shopExpenses(shop);
  body=`<div class="grid g3" style="margin-bottom:14px"><div class="card kpi"><span>Total expenses</span><b>${INR(exp)}</b></div>
   <div class="card kpi"><span>Entries</span><b>${list.length}</b></div>
   <div class="card"><button class="btn" style="width:100%" onclick="openExpense()">+ Add expense</button></div></div>
  <div class="card" style="padding:6px 14px"><div style="overflow-x:auto"><table><tr><th>Date</th><th>Shop</th><th>Category</th><th>Note</th><th>Amount</th><th></th></tr>
  ${list.map(x=>`<tr><td>${dstr(x.date)}</td><td>${esc(storeName(x.store))}</td><td><b>${esc(x.cat)}</b></td><td>${esc(x.note||"")}</td><td><b>${INR(x.amount)}</b></td>
  <td><button class="btn sm alt" onclick="DB.expenses=DB.expenses.filter(e=>e.id!=='${x.id}');save();render();toast('Expense deleted')">Delete</button></td></tr>`).join("")||'<tr><td colspan="6" class="empty">No expenses for this shop.</td></tr>'}</table></div></div>`;
 }
 m.innerHTML=head("Profit & Expenses")+`<p class="muted" style="margin-top:-6px">Owner view. Profit and expenses are <b>separate</b> — open only what you need. Each shop separately, or combined.</p>`
 +shopSeg(shop,"setFinShop")
 +`<div class="tabs"><button class="tab ${F.finTab==="profit"?"on":""}" onclick="F.finTab='profit';render()"> Profit</button>
 <button class="tab ${F.finTab==="expenses"?"on":""}" onclick="F.finTab='expenses';render()"> Expenses</button></div>`+body;
}
function setFinShop(v){F.finShop=v;render()}
function openExpense(){openModal(modalHead("Add expense")+`<div class="f2">
 ${sel("Shop","f_store",DB.stores.map(s=>[s.id,s.name]),F.finShop==="all"?"s1":F.finShop)}
 ${sel("Category","f_cat",["Rent","Staff salaries","Electricity & AC","Website & ads","Courier / shipping","Packaging","Alteration tailor","Other"].map(c=>[c,c]),"Rent")}
 ${fld("Amount ₹","f_amt","","number")}${fld("Date","f_date",today(),"date")}${fld("Note","f_note")}</div>
 <button class="btn" style="width:100%;margin-top:16px" onclick="saveExpense()">Save expense</button>`)}
function saveExpense(){const amt=+val("f_amt")||0;if(amt<=0)return toast("Enter a valid amount");
 DB.expenses.unshift({id:nid("x"),store:val("f_store"),cat:val("f_cat"),amount:amt,date:val("f_date")||today(),note:val("f_note")});
 save();closeModal();render();toast("Expense saved ")}

/* USERS */
function vUsers(m){
 const bu=DB.users.find(u=>u.id===F.boardUser)||DB.users.find(u=>u.role!=="Owner")||DB.users[0];
 const board=role==="Owner"?`<div class="card" style="margin-bottom:14px;border:1.5px solid var(--green)">
  <h3> Permission control board</h3>
  <p class="muted" style="margin-top:-6px">Owner picks exactly what each worker can see. <b>Tick / untick — it applies immediately.</b> Unticked options disappear from that user's app. Owner always sees everything.</p>
  <div class="row">${DB.users.filter(u=>u.role!=="Owner").map(u=>`<button class="userchip ${bu.id===u.id?"on":""}" onclick="F.boardUser='${u.id}';render()">${esc(u.name)} · ${esc(u.role)}</button>`).join("")}</div>
  <div class="chkgrid">${MODULES.map(([v,ic,l,d])=>`<label class="chkbox ${bu.perms.includes(v)?"on":""}"><input type="checkbox" ${bu.perms.includes(v)?"checked":""} onchange="togglePerm('${bu.id}','${v}',this.checked)">${modTile(v)}<span>${l}<small>${d}</small></span></label>`).join("")}</div>
  <div class="row" style="margin-top:14px"><span class="muted grow">${esc(bu.name)} can see <b>${bu.perms.length} of ${MODULES.length}</b> options.</span>
  <button class="btn sm soft" onclick="setAllPerms('${bu.id}',true)">Tick all</button>
  <button class="btn sm alt" onclick="setAllPerms('${bu.id}',false)">Untick all</button>
  <button class="btn sm" onclick="previewUser('${bu.id}')"> Preview as ${esc(bu.name.split(" ")[0])}</button></div></div>`:"";
 m.innerHTML=head("Team & Users",role==="Owner"?`<button class="btn sm" onclick="openUser()">+ Add user</button>`:`<span class="pill warn">Owner manages users</span>`)+
 `<p class="muted" style="margin-top:-6px">Create multiple users for multiple branches. Each user gets a role, one branch (or all), and only the options the Owner ticks for them.</p>`+board+
 `<div class="grid g2">${DB.users.map(u=>`<div class="card"><div class="row"><span class="av">${esc(u.name[0])}</span><span class="grow"><b>${esc(u.name)}</b><br><span class="muted">${esc(u.role)} · ${u.store==="all"?"All branches":esc(storeName(u.store))}</span></span>
 <span class="pill ${u.status==="Active"?"ok":"bad"}">${esc(u.status)}</span></div>
 <p style="margin:10px 0">${u.role==="Owner"?'<span class="pill ok">Sees everything</span>':u.perms.length?u.perms.map(x=>{const mm=MODULES.find(m=>m[0]===x);return `<span class="pill">${mm?mm[2]:esc(x)}</span>`}).join(" "):'<span class="muted">No options ticked yet</span>'}</p>
 ${role==="Owner"?`<div class="row"><button class="btn sm alt" onclick="openUser('${u.id}')">Edit user</button>
 <button class="btn sm alt" onclick="toggleUser('${u.id}')">${u.status==="Active"?"Deactivate":"Activate"}</button>
 ${u.role!=="Owner"?`<button class="btn sm soft" onclick="F.boardUser='${u.id}';render();window.scrollTo(0,0)"> Control board</button>`:""}</div>`:""}</div>`).join("")}</div>`;
}
function togglePerm(uid,v,on){const u=DB.users.find(x=>x.id===uid);if(!u)return;
 u.perms=on?[...new Set([...u.perms,v])]:u.perms.filter(x=>x!==v);save();render();
 const mm=MODULES.find(m=>m[0]===v);toast((on?"✅ ":"🚫 ")+u.name+(on?" can now see ":" can no longer see ")+(mm?mm[2]:v)+" — applied immediately")}
function setAllPerms(uid,on){const u=DB.users.find(x=>x.id===uid);u.perms=on?MODULES.map(m=>m[0]):["dashboard"];save();render();toast(u.name+" permissions updated — applied immediately ")}
function previewUser(uid){const u=DB.users.find(x=>x.id===uid);role=u.role;sessionStorage.setItem("slRole",role);sessionStorage.setItem("slUserId",u.id);view="dashboard";render();window.scrollTo(0,0);toast("Previewing as "+u.name+" ("+u.role+") — logout to return to Owner ")}
function toggleUser(id){const u=DB.users.find(x=>x.id===id);u.status=u.status==="Active"?"Inactive":"Active";save();render();toast(u.name+" is now "+u.status)}
function openUser(id){const u=DB.users.find(x=>x.id===id)||{name:"",role:"Sales Staff",store:"s1",perms:["dashboard","customers","inbox","leads","orders","alterations","bills","returns"],status:"Active"};
 openModal(modalHead(id?"Edit user":"Add user")+`<div class="f2">${fld("Name *","f_name",u.name)}
 ${sel("Role","f_role",["Owner","Store Manager","Sales Staff"].map(r=>[r,r]),u.role)}
 ${sel("Branch","f_store",[["all","All branches"],...DB.stores.map(s=>[s.id,s.name])],u.store)}</div>
 <label>Options this user can see (tick / untick)</label><div class="chkgrid">${MODULES.map(([v,ic,l])=>`<label class="chkbox ${u.perms.includes(v)?"on":""}"><input type="checkbox" id="perm_${v}" ${u.perms.includes(v)?"checked":""}>${modTile(v)}<span>${l}</span></label>`).join("")}</div>
 <button class="btn" style="width:100%;margin-top:16px" onclick="saveUser('${id||""}')">Save user</button>`)}
function saveUser(id){if(!val("f_name"))return toast("Name is required");
 const perms=MODULES.map(m=>m[0]).filter(x=>document.getElementById("perm_"+x).checked);
 const d={name:val("f_name"),role:val("f_role"),store:val("f_store"),perms};
 if(id)Object.assign(DB.users.find(u=>u.id===id),d);else DB.users.push({id:nid("u"),...d,status:"Active"});
 if(!DB.staff.includes(d.name))DB.staff.push(d.name);
 save();closeModal();render();toast("User saved ")}

/* OFFER CAMPAIGN */
function sendOffer(){const seg=document.getElementById("of_seg").value,offer=document.getElementById("of_offer").value.trim()||"Special offer",chan=document.getElementById("of_chan").value;
 let list=DB.customers;
 if(seg==="repeat")list=list.filter(c=>custPurchases(c.id).length>=2);
 else if(seg==="gold")list=list.filter(c=>c.points>=800);
 else if(seg==="birthday")list=list.filter(c=>c.birthday&&+c.birthday.slice(5,7)===new Date().getMonth()+1);
 else if(seg!=="all")list=list.filter(c=>c.store===seg);
 if(!list.length)return toast("No customers in this segment");
 list.forEach(c=>DB.msgLog.unshift({time:"Just now",to:c.name,tpl:"Festive offer — "+offer,channel:chan,status:"Delivered (simulated)"}));
 save();render();toast("Offer simulated to "+list.length+" customers on "+chan+" 🎁 (demo — nothing really sent)")}

/* GUIDED TOUR */
const TOUR=[
["dashboard"," Welcome to Silver Lady CRM","Owner sees every shop separately or all combined. Profit and Expenses are separate cards — tap only what you need."],
["customers"," Customers & purchase history","Every customer's size, colours, occasion, wishlist, trials and full purchase history. Repeat purchases record in one tap."],
["inbox"," WhatsApp + Instagram enquiries","Both inboxes in one place (enquiry demo — simulated). Reply, convert to lead, or save as customer."],
["leads"," Leads & follow-ups","Trial bookings, staff assignment and follow-up due alerts so no enquiry is lost."],
["stores"," Multi-store / branches","Store-by-store customers and sales. Owner can add new branches anytime."],
["bills"," Invoices & bills","Send any bill as a PDF on WhatsApp, or as a simple text message — customer's choice."],
["finance"," Profit & expenses (separate)","Profit shop-by-shop and expenses shop-by-shop, kept separate. Owner only."],
["automations"," Offer & auto messages","Birthday, alteration-ready, loyalty and festive offer campaigns — simulated in this demo."],
["orders"," Orders","Website orders from silverlady.in sync in (simulated) with New → Packed → Shipped → Delivered, plus WhatsApp, Instagram and store orders — bill and return one tap away."],
["returns"," Returns & exchanges","Size/colour/fitting returns recorded, approved and messaged to the customer."],
["users"," Team & permission board","Owner ticks exactly what each worker can see — unticked options disappear instantly. Preview as any user."],
["integrations"," Present systems connection","Website (silverlady.in), POS billing, WhatsApp and Instagram connection status and sync log."]];
let tourStep=0,tourList=TOUR;
function startTour(){tourList=TOUR.filter(([v])=>canView(v));tourStep=0;showTour()}
function showTour(){const [v,t,d]=tourList[tourStep];go(v);
 const el=$("#tour");el.style.display="flex";
 el.innerHTML=`<div class="tourcard"><div class="row"><span class="pill">Guided tour ${tourStep+1} / ${tourList.length}</span><span class="grow"></span><button class="btn sm alt" onclick="endTour()">Skip ✕</button></div>
 <div class="bar" style="margin:12px 0"><i style="width:${(tourStep+1)/tourList.length*100}%"></i></div>
 <h3 style="font-size:20px;margin:0 0 8px">${t}</h3><p class="muted" style="font-size:14.5px;line-height:1.6">${d}</p>
 <div class="row" style="margin-top:16px"><button class="btn sm alt" onclick="tourStep=Math.max(0,tourStep-1);showTour()" ${tourStep===0?"disabled":""}>← Back</button><span class="grow"></span>
 ${tourStep<tourList.length-1?`<button class="btn sm" onclick="tourStep++;showTour()">Next →</button>`:`<button class="btn sm" onclick="endTour()">Finish ✓</button>`}</div></div>`}
function endTour(){$("#tour").style.display="none";localStorage.setItem("slTourSeen","1");toast("Tour finished — explore freely ")}

/* MODALS */
function openModal(html){$("#sheet").innerHTML=html;$("#modal").style.display="flex"}
function closeModal(){$("#modal").style.display="none"}
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
const fld=(l,id,v="",type="text",ph="")=>`<div><label>${l}</label><input id="${id}" type="${type}" value="${esc(v)}" placeholder="${ph}"></div>`;
const sel=(l,id,opts,v)=>`<div><label>${l}</label><select id="${id}">${opts.map(o=>`<option value="${esc(o[0])}" ${o[0]===v?"selected":""}>${esc(o[1])}</option>`).join("")}</select></div>`;
const val=id=>document.getElementById(id).value.trim();
function modalHead(t){return `<div class="row"><h3 style="margin:0;font-size:20px" class="grow">${t}</h3><button class="btn sm alt" onclick="closeModal()">✕</button></div>`}

function openCustomer(id){const c=DB.customers.find(x=>x.id===id)||{name:"",phone:"",ig:"",store:"s1",size:"M",colors:"",styles:"",occasion:"Wedding",birthday:""};
 openModal(modalHead(id?"Edit customer":"Add customer")+`<div class="f2">${fld("Name *","f_name",c.name)}${fld("Phone / WhatsApp","f_phone",c.phone)}${fld("Instagram handle","f_ig",c.ig)}
 ${sel("Home store","f_store",DB.stores.map(s=>[s.id,s.name]),c.store)}${sel("Size","f_size",["XS","S","M","L","XL","XXL"].map(s=>[s,s]),c.size)}
 ${sel("Main occasion","f_occ",["Wedding","Festival","Birthday","Office / Daily","Party"].map(s=>[s,s]),c.occasion)}
 ${fld("Favourite colours","f_colors",c.colors)}${fld("Preferred styles","f_styles",c.styles)}${fld("Birthday","f_bday",c.birthday,"date")}</div>
 <button class="btn" style="width:100%;margin-top:18px" onclick="saveCustomer('${id||""}')">Save customer</button>`)}
function saveCustomer(id){if(!val("f_name"))return toast("Name is required");
 const data={name:val("f_name"),phone:val("f_phone"),ig:val("f_ig"),store:val("f_store"),size:val("f_size"),occasion:val("f_occ"),colors:val("f_colors"),styles:val("f_styles"),birthday:val("f_bday")};
 if(id)Object.assign(DB.customers.find(c=>c.id===id),data);
 else DB.customers.unshift({id:nid("c"),...data,since:today(),points:0,wishlist:[],visits:[[today(),"Customer added in CRM"]]});
 save();closeModal();render();toast("Customer saved ")}

function openPurchase(custId,wishItem){const c=DB.customers.find(x=>x.id===custId);
 const items=[["NIKA — ₹2,299",2299],["LEHENGA — ₹3,999",3999],["Mom & Daughter Combo — ₹5,999",5999]];
 openModal(modalHead("Record purchase — "+esc(c.name))+`<div class="f2">
 ${sel("Product","f_item",items.map(i=>[i[0].split(" —")[0],i[0]]),"NIKA")}
 ${fld("Colour / size detail","f_detail",wishItem||"","text","e.g. Blush pink · M")}
 ${fld("Amount ₹","f_amt",2299,"number")}
 ${sel("Store","f_store",DB.stores.map(s=>[s.id,s.name]),c.store)}
 ${sel("Channel","f_chan",["Store","Website","WhatsApp order","Instagram order"].map(s=>[s,s]),"Store")}
 ${sel("Staff","f_staff",DB.staff.map(s=>[s,s]),DB.staff[2])}</div>
 <p class="muted">Loyalty points add automatically (₹100 = 10 pts). Amount auto-fills when you pick a product — edit if discounted.</p>
 <button class="btn" style="width:100%" onclick="savePurchase('${custId}')">Save purchase</button>`);
 document.getElementById("f_item").onchange=e=>{document.getElementById("f_amt").value={NIKA:2299,LEHENGA:3999,"Mom & Daughter Combo":5999}[e.target.value]}}
function savePurchase(custId){const amt=+val("f_amt")||0;if(amt<=0)return toast("Enter a valid amount");
 DB.purchases.unshift({id:nid("p"),cust:custId,item:val("f_item"),detail:val("f_detail"),amount:amt,store:val("f_store"),channel:val("f_chan"),date:today(),staff:val("f_staff")});
 const c=DB.customers.find(x=>x.id===custId);const pts=Math.floor(amt/100)*10;c.points+=pts;
 c.wishlist=c.wishlist.filter(w=>!w.toLowerCase().includes(val("f_item").toLowerCase().split(" ")[0]));
 DB.msgLog.unshift({time:"Just now",to:c.name,tpl:"Order confirmation",channel:"WhatsApp",status:"Auto-sent (simulated)"});
 save();closeModal();render();toast("Purchase saved · +"+pts+" loyalty pts · WhatsApp confirmation sent (simulated) ")}

function openLead(){openModal(modalHead("Add lead")+`<div class="f2">${fld("Name *","f_name")}${fld("Phone / WhatsApp","f_phone")}
 ${sel("Source","f_src",["WhatsApp","Instagram","Walk-in","Website","Referral"].map(s=>[s,s]),"WhatsApp")}
 ${sel("Store","f_store",DB.stores.map(s=>[s.id,s.name]),"s1")}
 ${fld("Interested in","f_int","","text","e.g. LEHENGA — wedding, size M")}
 ${fld("Expected value ₹","f_val",3999,"number")}
 ${sel("Assigned staff","f_staff",DB.staff.map(s=>[s,s]),DB.staff[2])}
 ${fld("Follow-up date","f_follow",today(),"date")}</div>
 <button class="btn" style="width:100%;margin-top:18px" onclick="saveLead()">Save lead</button>`)}
function saveLead(){if(!val("f_name"))return toast("Name is required");
 DB.leads.unshift({id:nid("l"),name:val("f_name"),phone:val("f_phone"),source:val("f_src"),interest:val("f_int"),stage:"New",store:val("f_store"),staff:val("f_staff"),follow:val("f_follow"),value:+val("f_val")||0,note:"Added in CRM"});
 save();closeModal();go("leads");toast("Lead saved ")}

function openStore(id){const s=DB.stores.find(x=>x.id===id)||{name:"",city:"",type:"Retail store",phone:"",manager:DB.staff[0],hours:"10 AM – 9 PM",status:"Open"};
 openModal(modalHead(id?"Edit store":"Add store")+`<div class="f2">${fld("Store name *","f_name",s.name)}${fld("City / area","f_city",s.city)}
 ${sel("Type","f_type",["Retail store","Online store","Pop-up"].map(t=>[t,t]),s.type)}${fld("Phone","f_phone",s.phone)}
 ${sel("Manager","f_mgr",DB.staff.map(x=>[x,x]),s.manager)}${fld("Hours","f_hours",s.hours)}
 ${sel("Status","f_status",["Open","Closed","Coming soon"].map(t=>[t,t]),s.status)}</div>
 <button class="btn" style="width:100%;margin-top:18px" onclick="saveStore('${id||""}')">Save store</button>`)}
function saveStore(id){if(!val("f_name"))return toast("Store name is required");
 const d={name:val("f_name"),city:val("f_city"),type:val("f_type"),phone:val("f_phone"),manager:val("f_mgr"),hours:val("f_hours"),status:val("f_status")};
 if(id)Object.assign(DB.stores.find(s=>s.id===id),d);else DB.stores.push({id:nid("s"),...d});
 save();closeModal();render();toast("Store saved ")}

function openAlt(){openModal(modalHead("New alteration")+`<div class="f2">
 ${sel("Customer","f_cust",DB.customers.map(c=>[c.id,c.name]),DB.customers[0].id)}
 ${fld("Item / work *","f_item","","text","e.g. LEHENGA blouse fitting")}
 ${sel("Store","f_store",DB.stores.filter(s=>s.type!=="Online store").map(s=>[s.id,s.name]),"s1")}
 ${fld("Due date","f_due",today(),"date")}${fld("Charge ₹ (0 = free)","f_charge",0,"number")}${fld("Note","f_note")}</div>
 <button class="btn" style="width:100%;margin-top:18px" onclick="saveAlt()">Save alteration</button>`)}
function saveAlt(){if(!val("f_item"))return toast("Describe the alteration");
 DB.alterations.unshift({id:nid("a"),cust:val("f_cust"),item:val("f_item"),store:val("f_store"),status:"Received",due:val("f_due"),charge:+val("f_charge")||0,note:val("f_note")});
 save();closeModal();render();toast("Alteration saved ")}

function openTpl(id){const t=DB.templates.find(x=>x.id===id);
 openModal(modalHead("Edit template — "+esc(t.name))+`<label>Message body</label><textarea id="f_body">${esc(t.body)}</textarea>
 <p class="muted">Placeholders: {name} {item} {store} {points}</p>
 <button class="btn" style="width:100%" onclick="DB.templates.find(x=>x.id==='${id}').body=document.getElementById('f_body').value;save();closeModal();render();toast('Template saved ')">Save template</button>`)}

/* AUTH — demo: tap role, enter directly (no password) */
function enterAs(r){role=r;const u=DB.users.find(x=>x.role===r&&x.status==="Active")||DB.users.find(x=>x.role===r);
 sessionStorage.setItem("slRole",role);if(u)sessionStorage.setItem("slUserId",u.id);
 view="dashboard";showApp();toast("Welcome, "+(u?u.name:r))}
function showApp(){$("#login").style.display="none";$("#app").style.display="block";render();if(!localStorage.getItem("slTourSeen"))setTimeout(startTour,600)}
function logout(){role="";sessionStorage.removeItem("slRole");sessionStorage.removeItem("slUserId");$("#app").style.display="none";$("#login").style.display="flex"}
function resetData(){if(!confirm("Reset all demo data to the original sample?"))return;DB=seed();DB.v=3;save();selCust=null;selEnq=null;view="dashboard";render();toast("Demo data reset ↺")}
if(role)showApp();
