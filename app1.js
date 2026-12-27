
"use strict";
const $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const INR=n=>"₹"+Number(n||0).toLocaleString("en-IN");
const today=()=>new Date().toISOString().slice(0,10);
const dstr=d=>d?new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"—";
let uid=1000; const nid=p=>p+(++uid)+Math.floor(Math.random()*99);

function seed(){uid=1000;return{
stores:[
{id:"s1",name:"Silver Lady — Flagship",city:"Chennai · T. Nagar",type:"Retail store",phone:"+91 90000 10001",manager:"Divya R.",hours:"10 AM – 9 PM",status:"Open"},
{id:"s2",name:"Silver Lady — Coimbatore",city:"Coimbatore · RS Puram",type:"Retail store",phone:"+91 90000 10002",manager:"Meera K.",hours:"10 AM – 9 PM",status:"Open"},
{id:"s3",name:"Silver Lady Online",city:"silverlady.in (Shopify)",type:"Online store",phone:"WhatsApp orders",manager:"Divya R.",hours:"24×7",status:"Open"}],
staff:["Divya R. (Manager)","Meera K. (Manager)","Anitha S.","Priya V.","Kavitha M.","Farhana A."],
customers:[
{id:"c1",name:"Aishwarya Menon",phone:"+91 98400 11101",ig:"@aishwarya.m",store:"s1",size:"M",colors:"Pastel pink, Ivory",styles:"Anarkali, Lehenga",occasion:"Wedding",birthday:"1998-01-04",since:"2024-03-12",points:1240,wishlist:["LEHENGA — Blush (M)","Mom & Daughter Combo"],visits:[["2026-12-20","Trial — LEHENGA blush, liked fit"],["2026-11-28","Bought NIKA, alteration taken"]]},
{id:"c2",name:"Deepika Rajan",phone:"+91 98400 11102",ig:"@deepika.r",store:"s1",size:"S",colors:"Maroon, Gold",styles:"Saree drape, Kurti set",occasion:"Festival",birthday:"1995-12-30",since:"2024-07-02",points:860,wishlist:["NIKA — Maroon (S)"],visits:[["2026-12-18","Festival collection trial"]]},
{id:"c3",name:"Nithya Shankar",phone:"+91 98400 11103",ig:"@nithya.s",store:"s2",size:"L",colors:"Teal, Mustard",styles:"Mom & Daughter, Gown",occasion:"Birthday",birthday:"1992-06-15",since:"2025-01-19",points:640,wishlist:["ARNA — Teal (L)"],visits:[["2026-12-10","Daughter birthday outfit trial"]]},
{id:"c4",name:"Farhana Begum",phone:"+91 98400 11104",ig:"@farhana.b",store:"s3",size:"M",colors:"Emerald, Beige",styles:"Anarkali, Abaya-style",occasion:"Festival",birthday:"1999-09-08",since:"2025-04-25",points:430,wishlist:["NIKA — Emerald (M)"],visits:[["2026-12-15","Online order, size confirmed on WhatsApp"]]},
{id:"c5",name:"Keerthana Vijay",phone:"+91 98400 11105",ig:"@keerthana.v",store:"s1",size:"XS",colors:"Lavender, White",styles:"Lehenga, Crop-top set",occasion:"Wedding",birthday:"2001-02-14",since:"2025-08-30",points:310,wishlist:["LEHENGA — Lavender (XS)"],visits:[["2026-12-22","Bridal party trial with friends"]]},
{id:"c6",name:"Revathi Kumar",phone:"+91 98400 11106",ig:"",store:"s2",size:"XL",colors:"Navy, Wine",styles:"Kurti set, Gown",occasion:"Office / Daily",birthday:"1988-11-03",since:"2023-10-05",points:1980,wishlist:[],visits:[["2026-12-05","Repeat purchase, alteration delivered"]]},
{id:"c7",name:"Sneha Pillai",phone:"+91 98400 11107",ig:"@sneha.p",store:"s3",size:"S",colors:"Peach, Mint",styles:"Mom & Daughter",occasion:"Birthday",birthday:"1994-12-28",since:"2025-02-11",points:720,wishlist:["Mom & Daughter Combo — Peach"],visits:[["2026-12-19","Instagram enquiry → online order"]]},
{id:"c8",name:"Ananya Iyer",phone:"+91 98400 11108",ig:"@ananya.i",store:"s1",size:"M",colors:"Red, Royal blue",styles:"Lehenga, Anarkali",occasion:"Wedding",birthday:"1997-05-21",since:"2024-12-01",points:1510,wishlist:["LEHENGA — Red (M)"],visits:[["2026-12-21","Wedding trousseau shortlist"]]},
{id:"c9",name:"Malarvizhi T.",phone:"+91 98400 11109",ig:"",store:"s2",size:"L",colors:"Olive, Rust",styles:"Kurti set",occasion:"Festival",birthday:"1990-08-17",since:"2025-06-14",points:190,wishlist:["NIKA — Olive (L)"],visits:[["2026-11-30","First store visit"]]},
{id:"c10",name:"Divya Lakshmi",phone:"+91 98400 11110",ig:"@divya.l",store:"s3",size:"M",colors:"Black, Silver",styles:"Gown, Party wear",occasion:"Birthday",birthday:"2000-01-19",since:"2025-09-09",points:260,wishlist:["ARNA — Black (M)"],visits:[["2026-12-12","Party gown enquiry on Instagram"]]}],
purchases:[
{id:"p1",cust:"c1",item:"NIKA",detail:"Pastel pink · M",amount:2299,store:"s1",channel:"Store",date:"2026-11-28",staff:"Anitha S."},
{id:"p2",cust:"c1",item:"LEHENGA",detail:"Ivory gold · M",amount:3999,store:"s1",channel:"Store",date:"2026-12-20",staff:"Anitha S."},
{id:"p3",cust:"c2",item:"NIKA",detail:"Maroon · S",amount:2299,store:"s1",channel:"Store",date:"2026-12-18",staff:"Priya V."},
{id:"p4",cust:"c3",item:"Mom & Daughter Combo",detail:"Mustard · L + Kids 6Y",amount:5999,store:"s2",channel:"Store",date:"2026-12-10",staff:"Kavitha M."},
{id:"p5",cust:"c4",item:"NIKA",detail:"Emerald · M",amount:2299,store:"s3",channel:"Website",date:"2026-12-15",staff:"Online"},
{id:"p6",cust:"c5",item:"LEHENGA",detail:"Lavender · XS",amount:3999,store:"s1",channel:"Store",date:"2026-12-22",staff:"Priya V."},
{id:"p7",cust:"c6",item:"NIKA",detail:"Navy · XL",amount:2299,store:"s2",channel:"Store",date:"2026-12-05",staff:"Kavitha M."},
{id:"p8",cust:"c6",item:"LEHENGA",detail:"Wine · XL",amount:3999,store:"s2",channel:"Store",date:"2026-10-14",staff:"Kavitha M."},
{id:"p9",cust:"c6",item:"Mom & Daughter Combo",detail:"Navy · XL + Kids 8Y",amount:5999,store:"s2",channel:"WhatsApp order",date:"2026-08-22",staff:"Meera K."},
{id:"p10",cust:"c7",item:"Mom & Daughter Combo",detail:"Peach · S + Kids 5Y",amount:5999,store:"s3",channel:"Website",date:"2026-12-19",staff:"Online"},
{id:"p11",cust:"c8",item:"LEHENGA",detail:"Red · M",amount:3999,store:"s1",channel:"Store",date:"2026-12-21",staff:"Anitha S."},
{id:"p12",cust:"c8",item:"NIKA",detail:"Royal blue · M",amount:2299,store:"s1",channel:"Store",date:"2026-09-06",staff:"Anitha S."},
{id:"p13",cust:"c8",item:"Mom & Daughter Combo",detail:"Red · M + Kids 7Y",amount:5999,store:"s3",channel:"Website",date:"2026-05-18",staff:"Online"},
{id:"p14",cust:"c9",item:"NIKA",detail:"Olive · L",amount:2299,store:"s2",channel:"Store",date:"2026-11-30",staff:"Farhana A."},
{id:"p15",cust:"c10",item:"NIKA",detail:"Black · M",amount:2299,store:"s3",channel:"Instagram order",date:"2026-12-12",staff:"Farhana A."},
{id:"p16",cust:"c2",item:"LEHENGA",detail:"Maroon gold · S",amount:3999,store:"s1",channel:"Store",date:"2026-07-19",staff:"Priya V."},
{id:"p17",cust:"c3",item:"NIKA",detail:"Teal · L",amount:2299,store:"s2",channel:"Store",date:"2026-06-02",staff:"Kavitha M."},
{id:"p18",cust:"c1",item:"Mom & Daughter Combo",detail:"Pastel pink · M + Kids 6Y",amount:5999,store:"s3",channel:"Website",date:"2026-04-11",staff:"Online"},
{id:"p19",cust:"c2",item:"LEHENGA",detail:"Maroon gold · S",amount:3999,store:"s3",channel:"Website",date:"2026-12-27",staff:"Online"},
{id:"p20",cust:"c9",item:"NIKA",detail:"Olive · L",amount:2299,store:"s3",channel:"Website",date:"2026-12-26",staff:"Online"}],
leads:[
{id:"l1",name:"Harini Prasad",phone:"+91 98400 22201",source:"Instagram",interest:"LEHENGA — wedding, size M",stage:"Trial booked",store:"s1",staff:"Anitha S.",follow:"2026-12-28",value:3999,note:"Wedding on 18 Jan. Wants blush/pastel."},
{id:"l2",name:"Oviya Selvan",phone:"+91 98400 22202",source:"WhatsApp",interest:"Mom & Daughter Combo — birthday",stage:"New",store:"s3",staff:"Farhana A.",follow:"2026-12-27",value:5999,note:"Daughter turns 5 next week."},
{id:"l3",name:"Janani Murugan",phone:"+91 98400 22203",source:"Walk-in",interest:"NIKA — office wear, size L",stage:"Contacted",store:"s2",staff:"Kavitha M.",follow:"2026-12-29",value:2299,note:"Asked for teal restock."},
{id:"l4",name:"Priyanka Das",phone:"+91 98400 22204",source:"Website",interest:"LEHENGA — festival, size S",stage:"Interested",store:"s3",staff:"Priya V.",follow:"2026-12-27",value:3999,note:"Left checkout at payment step."},
{id:"l5",name:"Sharmila R.",phone:"+91 98400 22205",source:"Instagram",interest:"NIKA — size XL, navy",stage:"Contacted",store:"s1",staff:"Priya V.",follow:"2026-12-30",value:2299,note:"Prefers home delivery."},
{id:"l6",name:"Vaishnavi K.",phone:"+91 98400 22206",source:"WhatsApp",interest:"Bridal trousseau — 3 outfits",stage:"Trial booked",store:"s1",staff:"Anitha S.",follow:"2027-01-02",value:11997,note:"Budget shared. Trial with mother."},
{id:"l7",name:"Roshini Ahmed",phone:"+91 98400 22207",source:"Walk-in",interest:"Mom & Daughter Combo",stage:"Won",store:"s2",staff:"Kavitha M.",follow:"",value:5999,note:"Purchased 24 Dec — convert to customer."},
{id:"l8",name:"Kavya Nair",phone:"+91 98400 22208",source:"Instagram",interest:"NIKA — mint, size S",stage:"Lost",store:"s3",staff:"Farhana A.",follow:"",value:2299,note:"Bought elsewhere; keep for new collection."}],
enquiries:[
{id:"e1",channel:"WhatsApp",name:"Oviya Selvan",handle:"+91 98400 22202",store:"s3",status:"New",staff:"Farhana A.",time:"Today 11:42 AM",msgs:[["in","Hi! Mom & Daughter combo peach colour la irukka? En ponnu ku 5 years."],["in","Price and delivery time sollunga please 🙏"]]},
{id:"e2",channel:"Instagram",name:"Harini Prasad",handle:"@harini.p",store:"s1",status:"Replied",staff:"Anitha S.",time:"Today 10:15 AM",msgs:[["in","LEHENGA blush M size available ah? Wedding ku venum"],["out","Hi Harini! Yes, blush M is available at our T. Nagar store. Shall I book a trial for tomorrow?"],["in","Yes please, 5 PM ok 👍"]]},
{id:"e3",channel:"WhatsApp",name:"Aishwarya Menon",handle:"+91 98400 11101",store:"s1",status:"Replied",staff:"Anitha S.",time:"Yesterday 6:03 PM",msgs:[["in","Alteration ready aayiducha? LEHENGA blouse fitting"],["out","Ready Aishwarya! You can collect anytime today till 9 PM."]]},
{id:"e4",channel:"Instagram",name:"Divya Lakshmi",handle:"@divya.l",store:"s3",status:"New",staff:"Farhana A.",time:"Yesterday 9:47 PM",msgs:[["in","ARNA black M restock eppo varum? Wishlist la vechirukken"]]},
{id:"e5",channel:"WhatsApp",name:"Janani Murugan",handle:"+91 98400 22203",store:"s2",status:"New",staff:"Kavitha M.",time:"Yesterday 4:20 PM",msgs:[["in","NIKA teal L size Coimbatore store la stock irukka?"]]},
{id:"e6",channel:"Instagram",name:"Sneha Pillai",handle:"@sneha.p",store:"s3",status:"Closed",staff:"Farhana A.",time:"19 Dec",msgs:[["in","Combo order panniten, delivery eppo?"],["out","Thank you Sneha! Dispatched — delivery in 2–3 days. Tracking shared on WhatsApp."]]}],
alterations:[
{id:"a1",cust:"c1",item:"LEHENGA blouse — fitting",store:"s1",status:"Ready",due:"2026-12-26",charge:0,note:"Free first alteration"},
{id:"a2",cust:"c5",item:"LEHENGA skirt — length reduce 2 inch",store:"s1",status:"In progress",due:"2026-12-29",charge:250,note:"Trial done 22 Dec"},
{id:"a3",cust:"c3",item:"Mom & Daughter — kids sleeve adjust",store:"s2",status:"Received",due:"2027-01-03",charge:150,note:""},
{id:"a4",cust:"c6",item:"NIKA — waist fitting",store:"s2",status:"Delivered",due:"2026-12-08",charge:0,note:"Collected by customer"},
{id:"a5",cust:"c8",item:"LEHENGA — blouse padding + fitting",store:"s1",status:"In progress",due:"2026-12-31",charge:300,note:"Wedding deadline — priority"}],
templates:[
{id:"t1",name:"Order confirmation",trigger:"New website / store order",channel:"WhatsApp",on:true,body:"Hi {name}  Thank you for shopping at Silver Lady! Your {item} order is confirmed. We'll message you when it's ready/dispatch­ed. — Team Silver Lady"},
{id:"t2",name:"Alteration ready",trigger:"Alteration marked Ready",channel:"WhatsApp",on:true,body:"Hi {name}, your alteration ({item}) is ready for collection at {store}. We're open till 9 PM. — Silver Lady"},
{id:"t3",name:"Birthday offer",trigger:"7 days before birthday",channel:"WhatsApp",on:true,body:"Happy birthday week, {name}!  Enjoy a special birthday treat at Silver Lady — show this message in store or use it on silverlady.in."},
{id:"t4",name:"Abandoned checkout / lead follow-up",trigger:"Lead no reply for 2 days",channel:"WhatsApp",on:true,body:"Hi {name}, the {item} you liked is still available in your size. Shall we keep one aside for your trial? — Silver Lady"},
{id:"t5",name:"New collection launch",trigger:"Manual campaign",channel:"Instagram + WhatsApp",on:false,body:"New festive collection is live at Silver Lady ✨ Visit {store} or shop at silverlady.in. Reply STOP to opt out."},
{id:"t7",name:"Festive offer campaign",trigger:"Manual offer campaign",channel:"WhatsApp + Instagram",on:true,body:"Hi {name} ✨ Festive offer at Silver Lady — {offer} on selected styles at {store} & silverlady.in. Visit soon! Reply STOP to opt out."},
{id:"t8",name:"Win-back repeat customer",trigger:"No purchase for 60 days",channel:"WhatsApp",on:true,body:"Hi {name}, we miss you at Silver Lady 💛 New styles in your size are in store. {offer} on your next visit!"},
{id:"t6",name:"Loyalty points update",trigger:"Points earned / redeemed",channel:"WhatsApp",on:true,body:"Hi {name}, you now have {points} Silver Lady loyalty points. 100 points = ₹100 off your next purchase!"}],
msgLog:[
{time:"Today 11:05 AM",to:"Aishwarya Menon",tpl:"Alteration ready",channel:"WhatsApp",status:"Delivered (simulated)"},
{time:"Today 9:00 AM",to:"Deepika Rajan",tpl:"Birthday offer",channel:"WhatsApp",status:"Delivered (simulated)"},
{time:"Yesterday 7:30 PM",to:"Priyanka Das",tpl:"Abandoned checkout / lead follow-up",channel:"WhatsApp",status:"Read (simulated)"},
{time:"Yesterday 12:15 PM",to:"Sneha Pillai",tpl:"Order confirmation",channel:"WhatsApp",status:"Delivered (simulated)"}],
integrations:[
{id:"i1",name:"Shopify Website — silverlady.in",desc:"Products, online orders, customers & wishlist sync",status:"Connected (simulated)",last:"Today 11:58 AM",detail:"18 products · 42 online orders synced"},
{id:"i2",name:"POS / Billing (in-store)",desc:"Store bills, payments & stock from billing counters",status:"Connected (simulated)",last:"Today 11:40 AM",detail:"2 counters · bills sync every 15 min"},
{id:"i3",name:"WhatsApp Business",desc:"Enquiries, order updates & automatic messages",status:"Connected (simulated)",last:"Today 12:02 PM",detail:"1 business number · templates approved"},
{id:"i4",name:"Instagram",desc:"DM enquiries, comments & product tags",status:"Connected (simulated)",last:"Today 10:15 AM",detail:"@silverlady DMs into CRM inbox"}],
syncLog:[
{time:"Today 12:02 PM",src:"WhatsApp Business",msg:"2 new enquiries received → Inbox"},
{time:"Today 11:58 AM",src:"Shopify Website",msg:"1 new online order (NIKA ₹2,299) → customer + purchase created"},
{time:"Today 11:40 AM",src:"POS / Billing",msg:"6 store bills synced from Flagship counter 1"},
{time:"Yesterday 9:47 PM",src:"Instagram",msg:"1 new DM enquiry → Inbox"}],
expenses:[
{id:"x1",store:"s1",cat:"Rent",amount:65000,date:"2026-12-01",note:"T. Nagar store rent (sample)"},
{id:"x2",store:"s1",cat:"Staff salaries",amount:72000,date:"2026-12-05",note:"December salaries (sample)"},
{id:"x3",store:"s1",cat:"Electricity & AC",amount:8400,date:"2026-12-10",note:""},
{id:"x4",store:"s2",cat:"Rent",amount:42000,date:"2026-12-01",note:"RS Puram store rent (sample)"},
{id:"x5",store:"s2",cat:"Staff salaries",amount:48000,date:"2026-12-05",note:""},
{id:"x6",store:"s3",cat:"Website & ads",amount:15000,date:"2026-12-08",note:"Shopify + Instagram ads (sample)"},
{id:"x7",store:"s3",cat:"Courier / shipping",amount:6200,date:"2026-12-15",note:"Online order dispatch"},
{id:"x8",store:"s1",cat:"Packaging",amount:3600,date:"2026-12-12",note:"Bags & boxes"}],
users:[
{id:"u1",name:"Owner",role:"Owner",store:"all",perms:["dashboard","customers","inbox","leads","orders","stores","loyalty","alterations","reports","bills","returns","finance","automations","integrations","users"],status:"Active"},
{id:"u2",name:"Divya R.",role:"Store Manager",store:"s1",perms:["dashboard","customers","inbox","leads","orders","stores","loyalty","alterations","reports","bills","returns","integrations","users"],status:"Active"},
{id:"u3",name:"Meera K.",role:"Store Manager",store:"s2",perms:["dashboard","customers","inbox","leads","orders","stores","loyalty","alterations","reports","bills","returns","integrations","users"],status:"Active"},
{id:"u4",name:"Anitha S.",role:"Sales Staff",store:"s1",perms:["dashboard","customers","inbox","leads","orders","alterations","bills","returns"],status:"Active"},
{id:"u5",name:"Farhana A.",role:"Sales Staff",store:"s3",perms:["dashboard","customers","inbox","leads","orders","alterations","bills","returns"],status:"Active"}],
webSeq:1049,webOrders:[
{id:"w1",no:"SL-1048",cust:"c2",item:"LEHENGA",detail:"Maroon gold · S",qty:1,amount:3999,payment:"Prepaid · UPI",city:"Chennai",status:"New",date:"2026-12-27",purchase:"p19",tracking:""},
{id:"w2",no:"SL-1047",cust:"c9",item:"NIKA",detail:"Olive · L",qty:1,amount:2299,payment:"Cash on delivery",city:"Coimbatore",status:"Packed",date:"2026-12-26",purchase:"p20",tracking:""},
{id:"w3",no:"SL-1046",cust:"c7",item:"Mom & Daughter Combo",detail:"Peach · S + Kids 5Y",qty:1,amount:5999,payment:"Prepaid · Card",city:"Chennai",status:"Shipped",date:"2026-12-19",purchase:"p10",tracking:"SLTRK1046IN"},
{id:"w4",no:"SL-1041",cust:"c4",item:"NIKA",detail:"Emerald · M",qty:1,amount:2299,payment:"Prepaid · UPI",city:"Madurai",status:"Delivered",date:"2026-12-15",purchase:"p5",tracking:"SLTRK1041IN"},
{id:"w5",no:"SL-0987",cust:"c8",item:"Mom & Daughter Combo",detail:"Red · M + Kids 7Y",qty:1,amount:5999,payment:"Prepaid · Card",city:"Chennai",status:"Delivered",date:"2026-05-18",purchase:"p13",tracking:"SLTRK0987IN"},
{id:"w6",no:"SL-0952",cust:"c1",item:"Mom & Daughter Combo",detail:"Pastel pink · M + Kids 6Y",qty:1,amount:5999,payment:"Prepaid · UPI",city:"Chennai",status:"Delivered",date:"2026-04-11",purchase:"p18",tracking:"SLTRK0952IN"}],
invoices:[],returns:[
{id:"r1",cust:"c5",item:"LEHENGA — Lavender (XS)",type:"Exchange",reason:"Size — wants S instead of XS",amount:3999,store:"s1",channel:"Store",status:"Requested",date:"2026-12-24"},
{id:"r2",cust:"c4",item:"NIKA — Emerald (M)",type:"Exchange",reason:"Colour — wants beige",amount:2299,store:"s3",channel:"WhatsApp order",status:"Approved",date:"2026-12-21"},
{id:"r3",cust:"c10",item:"NIKA — Black (M)",type:"Refund",reason:"Fitting not comfortable",amount:2299,store:"s3",channel:"Instagram order",status:"Completed",date:"2026-12-16"},
{id:"r4",cust:"c9",item:"NIKA — Olive (L)",type:"Exchange",reason:"Size — wants XL",amount:2299,store:"s2",channel:"Store",status:"Completed",date:"2026-12-06"}]}}

let DB; try{DB=JSON.parse(localStorage.getItem("silverLadyCRM"))||seed()}catch(e){DB=seed()}
(function(){const d=seed();["expenses","users","invoices","returns","webOrders"].forEach(k=>{if(!DB[k])DB[k]=d[k]});
 if(DB.v!==4){DB.v=4;if(!DB.webSeq)DB.webSeq=1049;["p19","p20"].forEach(id=>{if(!DB.purchases.some(x=>x.id===id))DB.purchases.push(d.purchases.find(x=>x.id===id))});DB.users.forEach(u=>{const du=d.users.find(x=>x.role===u.role);if(du&&!u.perms.includes("dashboard"))u.perms=[...new Set([...du.perms,...u.perms])]})}["t7","t8"].forEach(id=>{if(!DB.templates.some(t=>t.id===id))DB.templates.push(d.templates.find(t=>t.id===id))})})();
const save=()=>localStorage.setItem("silverLadyCRM",JSON.stringify(DB));
let role=sessionStorage.getItem("slRole")||"", view="dashboard", selCust=null, selEnq=null, custTab="purchases";
let F={q:"",store:"all",chan:"all",stage:"all",period:"all",repStore:"all",shop:"all",finTab:"profit",finShop:"all",ordChan:"all",webStatus:"all",boardUser:"u4"};
const storeName=id=>(DB.stores.find(s=>s.id===id)||{}).name||id;
const custName=id=>(DB.customers.find(c=>c.id===id)||{}).name||"—";
const custPurchases=id=>DB.purchases.filter(p=>p.cust===id);
const custSpend=id=>custPurchases(id).reduce((a,p)=>a+p.amount,0);
const tier=pts=>pts>=1500?"Platinum":pts>=800?"Gold":pts>=300?"Silver":"Member";
const MODULES=[["dashboard","","Dashboard","Home & summary"],["customers","","Customers","List + purchase history"],["inbox","","Enquiries","WhatsApp + Instagram"],["leads","","Leads & Follow-ups","Trials & due alerts"],["orders","","Orders","Store / WA / IG / website"],["stores","","Stores","Branches"],["loyalty","","Loyalty","Points & repeat"],["alterations","","Alterations","Fitting status"],["reports","","Reports","Sales & customer"],["bills","","Invoices & Bills","PDF / WhatsApp / text"],["returns","","Returns & Exchanges","Refund / exchange"],["finance","","Profit & Expenses","Owner money view"],["automations","","Auto Messages","Offers & templates"],["integrations","","Integrations","Website / POS / WA / IG"],["users","","Team & Users","Users & permissions"]];
const curUser=()=>DB.users.find(u=>u.id===sessionStorage.getItem("slUserId"))||DB.users.find(u=>u.role===role)||DB.users[0];
const canView=v=>role==="Owner"||(curUser()&&curUser().perms.includes(v));
const can={reports:()=>canView("reports"),stores:()=>canView("stores"),auto:()=>canView("automations"),integ:()=>canView("integrations"),loyalty:()=>canView("loyalty"),finance:()=>canView("finance"),users:()=>canView("users")};
const shopPurchases=(shop)=>DB.purchases.filter(p=>shop==="all"||p.store===shop);
const shopExpenses=(shop)=>DB.expenses.filter(x=>shop==="all"||x.store===shop);
const shopSales=shop=>shopPurchases(shop).reduce((a,p)=>a+p.amount,0);
const shopExpTotal=shop=>shopExpenses(shop).reduce((a,x)=>a+x.amount,0);
const shopProfit=shop=>Math.round(shopSales(shop)*0.45)-shopExpTotal(shop); // sample gross margin 45% minus expenses
const shopSeg=(cur,fn)=>`<div class="seg" style="margin-bottom:14px"><button class="${cur==="all"?"on":""}" onclick="${fn}('all')">All shops combined</button>${DB.stores.map(s=>`<button class="${cur===s.id?"on":""}" onclick="${fn}('${s.id}')">${esc(s.name.replace("Silver Lady — ",""))}</button>`).join("")}</div>`;


/* MODULE ICONS + COLOURS v7 */
const ICON_PATHS={
dashboard:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
customers:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6M18.5 14.9c1.6.8 2.5 2.4 2.5 5.1"/>',
inbox:'<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
leads:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
orders:'<path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>',
stores:'<path d="M4 10v10h16V10"/><path d="M3 6l1.5-3h15L21 6c0 2-1.6 3.2-3.5 3.2S14 8 14 6c0 2-1.6 3.2-3.5 3.2S7 8 7 6c0 2-1.6 3.2-3.5 3.2S3 8 3 6z"/><path d="M9.5 20v-5h5v5"/>',
loyalty:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
alterations:'<circle cx="6" cy="7" r="2.6"/><circle cx="6" cy="17" r="2.6"/><path d="M8.2 8.8L20 19M8.2 15.2L20 5"/>',
reports:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
bills:'<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6"/>',
returns:'<path d="M4 5v6h6"/><path d="M4.5 11a8 8 0 1 1-1 5"/>',
finance:'<path d="M3 17l6-6 4 4 7-8"/><path d="M15 7h5v5"/>',
automations:'<path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5z"/>',
integrations:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
users:'<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4.5"/>',
tour:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
reset:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v5h-5"/>',
logout:'<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="M16 17l5-5-5-5M21 12H9"/>',
more:'<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>'};
const MOD_STYLE={dashboard:["#e4eee1","#41604c"],customers:["#e5c6d1","#9a506f"],inbox:["#e4f0e9","#326c4d"],leads:["#e3d7bb","#7f6033"],orders:["#c2cee3","#485f89"],stores:["#dbcdb7","#876a4c"],loyalty:["#e5c3cd","#964464"],alterations:["#cbc3e3","#635495"],reports:["#e3efef","#235650"],bills:["#e2d4bb","#7a623a"],returns:["#e5c7c5","#8e4743"],finance:["#e4f0e8","#3b7051"],automations:["#e1d7b5","#766430"],integrations:["#c1d3e2","#426893"],users:["#eaecf4","#4e5896"],tour:["#e4eee1","#41604c"],reset:["#f1ede6","#7a6a5c"],logout:["#e5c7c5","#8e4743"]};
const MOD_DESC={dashboard:"Today at a glance",customers:"List, sizes & purchase history",inbox:"WhatsApp + Instagram chats",leads:"Trials & follow-ups due",orders:"Store, website, WA & IG orders",stores:"Branches & store settings",loyalty:"Points, tiers & repeat buyers",alterations:"Fitting jobs & ready alerts",reports:"Sales & customer insights",bills:"PDF, WhatsApp & thermal bills",returns:"Exchanges & refunds",finance:"Profit & expenses, shop-wise",automations:"Offers & automatic messages",integrations:"Website, POS, WA & IG sync",users:"Staff logins & permissions"};
const MOD_GROUPS=[["Main",["dashboard","customers","inbox","leads"]],["Sales",["orders","bills","returns"]],["Customers",["loyalty","alterations"]],["Business",["stores","reports","finance"]],["Automation",["automations","integrations"]],["Team",["users"]]];
const svgIcon=(v,cls="icn")=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[v]||ICON_PATHS.more}</svg>`;
const modTile=(v,sm="")=>{const s=MOD_STYLE[v]||["#edf2e6","#41604c"];return `<span class="tile ${sm}" style="background:${s[0]};color:${s[1]}">${svgIcon(v)}</span>`};

const NAV=[["dashboard","","Dashboard"],["customers","○","Customers"],["inbox","","Enquiries"],["leads","","Leads & Follow-ups"],["orders","","Orders"],["stores","","Stores"],["loyalty","","Loyalty"],["alterations","","Alterations"],["reports","","Reports"],["bills","","Invoices & Bills"],["returns","","Returns & Exchanges"],["finance","","Profit & Expenses"],["automations","","Auto Messages"],["integrations","","Integrations"],["users","","Team & Users"]];
const navVisible=()=>NAV.filter(([v])=>canView(v));
function renderNav(){
 const newEnq=DB.enquiries.filter(e=>e.status==="New").length;
 const vis=new Set(navVisible().map(x=>x[0]));
 $("#sidenav").innerHTML=MOD_GROUPS.map(([g,vs])=>{const items=vs.filter(v=>vis.has(v));if(!items.length)return"";
  return `<div class="nav-group">${g}</div>`+items.map(v=>{const l=(NAV.find(x=>x[0]===v)||[])[2]||v;
   return `<button class="nav ${view===v?"on":""}" onclick="go('${v}')">${modTile(v)}<span class="nl">${l}</span>${v==="inbox"&&newEnq?`<span class="bdg">${newEnq}</span>`:""}</button>`}).join("")}).join("");
 $("#who").innerHTML=`Logged in as<br><b style="color:#fff">${esc(curUser()?curUser().name:role)}</b> · ${esc(role)}<br><span class="pill" style="margin-top:5px">DEMO · sample data</span>`;
 const main5=[["dashboard","Home"],["customers","Customers"],["inbox","Inbox"],["leads","Leads"],["more","More"]].filter(([v])=>v==="more"||canView(v));
 $("#bottomnav").innerHTML=main5.map(([v,l])=>`<button class="${view===v||(v==="more"&&!["dashboard","customers","inbox","leads"].includes(view))?"on":""}" onclick="go('${v}')"><span class="ic">${svgIcon(v)}</span>${l}${v==="inbox"&&newEnq?`<span class="bdg">${newEnq}</span>`:""}</button>`).join("");
}
function go(v){view=v;if(v!=="customers")selCust=null;render();window.scrollTo(0,0)}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}
function head(t,extra=""){return `<div class="top"><h2>${t}</h2><span class="pill">Demo · fictional sample data</span><span class="grow"></span>${extra}</div>`}

function render(){if(view!=="more"&&!canView(view))view=canView("dashboard")?"dashboard":(navVisible()[0]||["dashboard"])[0];
 renderNav();const m=$("#main");
 ({dashboard:vDash,customers:vCustomers,inbox:vInbox,leads:vLeads,orders:vOrders,stores:vStores,loyalty:vLoyalty,alterations:vAlt,reports:vReports,bills:vBills,returns:vReturns,finance:vFinance,users:vUsers,automations:vAuto,integrations:vInteg,more:vMore}[view]||vDash)(m)}
