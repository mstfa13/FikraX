import React,{useState} from 'react';

const examples=[
 ['business-intelligence','Business Intelligence System','Dashboard','Compare branch margins and see where stock is running low.'],
 ['workflow-automation','Workflow Automation System','Automation','Follow an invoice from the inbox to the accounting ledger.'],
 ['business-software','Custom Business Software','Business Software','Check stock and move an order from packing to dispatch.'],
 ['ai-knowledge-assistant','AI Knowledge Assistant','AI Assistant','Ask a policy question and check the original document.']
];
export const demoPath=(i:number)=>'/demos/'+examples[i][0];
export const demoIndex=examples.findIndex(([slug])=>location.pathname.replace(/\/$/,'')==='/demos/'+slug);
const panel='bg-white rounded-xl border border-stone-200 p-4 min-w-0';
const row='flex items-center justify-between gap-3 flex-wrap';
const field='rounded-lg bg-white text-sm border border-stone-300 p-2 max-w-full min-w-0';
const action='rounded-lg cursor-pointer bg-stone-900 hover:bg-stone-700 px-4 py-3 text-white text-sm';
const money=(v:number)=>'$'+v.toLocaleString('en-US');
function Stats({values}:{values:Record<string,string|number>}){
 return <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{Object.entries(values).map(([name,value])=><div className={panel} key={name}><div className="text-stone-600 text-xs">{name}</div><strong className="block mt-1 text-base sm:text-lg tabular-nums">{value}</strong></div>)}</div>
}
// Fictional monthly branch records. Substitute a reporting adapter here.
const branches=['Central','Harbor','West'];
const months=['Jan','Feb','Mar','Apr','May','Jun'];
const sales=months.flatMap((month,m)=>branches.flatMap((branch,b)=>['Lighting','Furniture'].map((category,c)=>{
 const revenue=([42,51,39,62,58,74][m]+[6,-8,2][b]+c*14+((m+b+c)%3)*7)*100;
 return {month,m,branch,category,revenue,cost:Math.round(revenue*(.61+.06*b+.04*c+.02*(m%3))),stock:125-b*31-m*8+c*12};
})));
function Intelligence(){
 const [period,setPeriod]=useState('Jan – Jun'),[category,setCategory]=useState('All products'),[metric,setMetric]=useState('Revenue'),[focus,setFocus]=useState('');
 const records=sales.filter(x=>(category==='All products'||category===x.category)&&(period==='Jan – Jun'||(period==='Q1'?x.m<3:x.m>=3)));
 function totals(data:typeof sales){
  const sum=(key:'revenue'|'cost'|'stock',items=data)=>items.reduce((n,x)=>n+x[key],0);
  const Revenue=sum('revenue'),Costs=sum('cost'),Profit=Revenue-Costs;
  return {Revenue,Costs,Profit,Margin:(100*Profit/Revenue).toFixed(1)+'%',Stock:sum('stock',data.filter(x=>x.m===data[data.length-1].m))};
 }
 const series=months.filter(m=>records.some(x=>x.month===m)).map(month=>({month,...totals(records.filter(x=>x.month===month))}));
 const key=metric as 'Revenue'|'Profit'|'Costs';
 const visible=records.filter(x=>!focus||x.month===focus),t=totals(visible);
 return <><div className={row}><b>Trading report · 2026</b><div className="flex flex-wrap gap-2"><select aria-label="Period" className={field} value={period} onChange={e=>{setPeriod(e.target.value);setFocus('')}}><option>Jan – Jun</option><option>Q1</option><option>Q2</option></select><select aria-label="Product category" className={field} value={category} onChange={e=>setCategory(e.target.value)}><option>All products</option><option>Furniture</option><option>Lighting</option></select></div></div>
 <Stats values={{Revenue:money(t.Revenue),Costs:money(t.Costs),Profit:money(t.Profit),Margin:t.Margin}}/>
 <div className={panel}><div className={row}><b>Monthly trend</b><select className={field} aria-label="Chart metric" value={metric} onChange={e=>setMetric(e.target.value)}><option>Revenue</option><option>Costs</option><option>Profit</option></select></div>
 <div className="flex gap-1 sm:gap-4 items-end my-4 border-b border-stone-200 bg-[repeating-linear-gradient(0deg,#eee_0px,transparent_1px,transparent_36px)]">{series.map(x=><button key={x.month} className="cursor-pointer flex-1 text-[10px] sm:text-xs" aria-pressed={focus===x.month} aria-label={x.month+' '+money(x[key])} onClick={()=>setFocus(focus===x.month?'':x.month)}>{(x[key]/1000).toFixed(1)}k<span className="block mx-auto w-3/4 rounded-t-md my-1" style={{height:120*x[key]/Math.max(...series.map(s=>s[key])),background:focus===x.month?'#966918':'linear-gradient(#63aa9c,#17594e)'}}/>{x.month}</button>)}</div><p className="text-xs text-stone-600">{focus?focus+' selected · Select again to clear':'Select a month to update the totals and branch comparison.'}</p></div>
 <div className={panel}><b>Branch comparison · {focus||period}</b>{branches.map(b=>{const x=totals(visible.filter(r=>r.branch===b));return <div key={b} className="grid grid-cols-2 sm:grid-cols-5 gap-2 border-t border-stone-100 py-3 mt-2"><strong>{b}</strong><span>{money(x.Revenue)} sales</span><span>{money(x.Costs)} costs</span><span>{x.Margin} margin</span><span>{x.Stock} in stock</span></div>})}</div></>
}
const invoices=[['INV-1048','Vale Paper',1240,1120],['INV-1049','Atlas Glass',780,780]] as const;
function Workflow(){
 const [ix,setIx]=useState(0),[stage,setStage]=useState(0);
 const [id,vendor,billed,expected]=invoices[ix];
 const steps=['Invoice received','Amount mismatch','Awaiting finance approval','Approved','Posted to ledger'];
 const buttons=['Process invoice','Apply supplier credit of '+money(billed-expected),'Approve invoice','Post to ledger','Reset workflow'];
 return <><div className={row}><b>Accounts payable · Inbox</b><select aria-label="Invoice" className={field} value={ix} onChange={e=>{setIx(+e.target.value);setStage(0)}}>{invoices.map(([id,name],i)=><option key={id} value={i}>{id} · {name}</option>)}</select></div>
 <div className={panel}><div className={row}><b>{vendor} / {id}</b><span role="status" className="rounded-full bg-amber-100 px-3 py-1 text-amber-950">{steps[stage]}</span></div><div className="font-serif text-3xl my-4">{money(stage>=2?expected:billed)}</div>Purchase order · {money(expected)} {stage>=2&&billed!==expected&&' · Credit applied'}</div>
 <ol className={panel}>{['Email · Read invoice fields','Purchasing · Match order total','Finance · Manager review','Accounting · Post payable'].map((s,i)=><li key={s} className="flex gap-3 items-center py-3 border-b border-stone-100"><span className="rounded-full w-7 h-7 shrink-0 text-center leading-7 bg-stone-900 text-white">{stage>i?'✓':i+1}</span>{s}<span className="ml-auto text-xs text-teal-900">{stage>i?'Done':stage===i?stage===1?'On hold':'Next':'Queued'}</span></li>)}</ol>
 <p>{['Run the document check against the purchase order.','The freight charge was billed twice. The supplier has issued a credit.','The amount matches the order. Finance can now sign off.','Approval recorded. Send the payable to accounting.','Ledger updated in this simulation. No payment was made.'][stage]}</p><button className={action} onClick={()=>setStage(stage===0&&expected===billed?2:(stage+1)%5)}>{buttons[stage]}</button></>
}
const orders=[['1042','North Hotel','Desk lamp','Salma',8],['1043','Palm Studio','Oak desk','Omar',3],['1044','Cove Office','Felt chair','Maya',12],['1045','Delta Books','Wall light','Omar',6]] as const;
const states=['Packing','Ready','Shipped'];
function Operations(){
 const [tab,setTab]=useState('Orders'),[q,setQ]=useState(''),[filter,setFilter]=useState('All'),[progress,setProgress]=useState([0,1,2,0]);
 const rows=orders.map(([id,name,item,owner,qty],i)=>({id,name,item,owner,qty,i,status:states[progress[i]],available:[46,22,38,19][i]-qty})).filter(x=>(filter==='All'||filter===x.status)&&[x.name,x.id,x.item,x.owner].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
 return <><Stats values={{Orders:orders.length,Packing:progress.filter(x=>!x).length,Ready:progress.filter(x=>x===1).length,Shipped:progress.filter(x=>x===2).length}}/>
 <div className="flex flex-wrap gap-1">{['Orders','Customers','Inventory'].map(t=><button key={t} aria-pressed={t===tab} className={tab===t?action:'p-2 cursor-pointer'} onClick={()=>setTab(t)}>{t}</button>)}</div>
 <div className="flex gap-2"><input type="search" className={field+' flex-1'} aria-label="Search records" placeholder="Find customer, item or order" value={q} onChange={e=>setQ(e.target.value)}/><select aria-label="Order status" className={field} value={filter} onChange={e=>setFilter(e.target.value)}>{['All',...states].map(s=><option key={s}>{s}</option>)}</select></div>
 <div className={panel} aria-live="polite">{rows.length===0&&'No matches. Clear the search or change the status.'}{rows.map(x=><div key={x.id} className={row+' border-b border-stone-100 py-3'}><div><b>{tab==='Inventory'?x.item:tab==='Customers'?x.name:'#'+x.id+' · '+x.name}</b><div className="text-stone-600 mt-1">{tab==='Inventory'?x.available+' available · '+(x.status==='Shipped'?0:x.qty)+' reserved':tab==='Customers'?'Account owner · '+x.owner+' · Order #'+x.id:x.qty+' × '+x.item+' · '+x.owner}</div></div><span className="text-teal-900 bg-teal-50 px-3 py-1 rounded-full">{x.status}</span>{tab==='Orders'&&x.status!=='Shipped'&&<button className={action} onClick={()=>setProgress(progress.map((s,i)=>i===x.i?s+1:s))}>Mark #{x.id} {states[progress[x.i]+1]}</button>}</div>)}</div></>
}
const library=[
 ['Who approves equipment purchases?','Purchasing guide · § 3','For equipment up to $2,000, obtain department lead approval. For larger purchases, also obtain a finance signature before ordering.','Ask your department lead. For equipment over $2,000 you also need finance approval.'],
 ['When should I file expenses?','Travel policy · § 5','Employees must submit itemized receipts through the expense portal within ten days of returning from business travel.','Upload itemized receipts to the expense portal within 10 days of your return.'],
 ['How do I request access?','IT handbook · § 2','System access requests must be filed in the service desk with the system name, required role and manager’s authorization.','Open a service desk ticket. Include the system, the role you need and your manager’s approval.']
];
function Assistant(){
 const [index,ask]=useState(0),[q,search]=useState('');const [question,source,,answer]=library[index];
 return <><div className={row}><b>Staff knowledge desk</b><span className="text-amber-900">Simulated · Prewritten answers · No live AI</span></div>
 <div className={panel} aria-live="polite"><div className="ml-auto w-fit rounded-2xl bg-stone-900 text-white px-4 py-3">{question}</div><div className="mt-4 max-w-md rounded-2xl bg-teal-50 p-4"><b>Assistant</b><p className="my-2">{answer}</p><a className="underline" href={'#doc'+index} onClick={()=>search('')}>[1] {source} ↓</a></div></div>
 <p>Ask a sample question</p><div className="flex flex-wrap gap-2">{library.map(([title],i)=><button key={title} aria-pressed={index===i} className={field+' cursor-pointer hover:border-stone-900'} onClick={()=>{ask(i);search('')}}>{title}</button>)}</div>
 <input className={field+' w-full'} type="search" aria-label="Search documents" placeholder="Search the three source documents" value={q} onChange={e=>search(e.target.value)}/>
 {library.map(([,name,text],i)=><article key={name} id={'doc'+i} className={panel+(index===i?' border-l-4 border-l-teal-700':'')} hidden={!(name+' '+text).toLowerCase().includes(q.trim().toLowerCase())}><b>{name}</b><p className="mt-2">{text}</p></article>)}{!library.some(([,n,t])=>(n+' '+t).toLowerCase().includes(q.trim().toLowerCase()))&&<p>No documents match your search.</p>}</>
}
function Workspace({i}:{i:number}){
 const View=[Intelligence,Workflow,Operations,Assistant][i];
 return <div className="rounded-2xl bg-[#f0f2f1] shadow-xl overflow-hidden text-stone-900 text-sm border border-stone-200"><div className="flex justify-between gap-4 items-center bg-[#122b2b] text-white px-5 py-4"><span className="tracking-widest font-semibold">◈ &nbsp; MERIDIAN</span><span className="text-xs text-teal-100">Sample workspace / 0{i+1}</span></div><div className="p-3 sm:p-6 space-y-4"><View/></div></div>
}
export function Showcase(){return <section id="demos" className="bg-white py-24"><div className="container mx-auto px-6"><p className="text-xs tracking-[.25em] uppercase mb-5">Interactive prototypes · Fictional data</p><h2 className="font-serif text-5xl md:text-6xl">See What’s <i className="text-nobel-gold">Possible</i></h2><p className="max-w-xl text-stone-600 text-lg mt-5 mb-12">Try four example systems built around everyday decisions. Each uses fictional records, separate from our client work.</p>
 <div className="grid lg:grid-cols-2 gap-8">{examples.map(([slug,name,short,desc],i)=><article key={slug} className="rounded-3xl border border-stone-200 overflow-hidden flex flex-col"><div aria-hidden="true" ref={el=>{if(el)el.inert=true}} className="bg-[#ebe9e2] pt-6 px-4 sm:px-8 overflow-hidden pointer-events-none" style={{containerType:'inline-size'}}><div style={{height:'55cqw'}}><div style={{width:'156.25%',transform:'scale(.64)',transformOrigin:'top left'}}><Workspace i={i}/></div></div></div><div className="p-6 sm:p-8 flex-1 flex flex-col"><h3 className="font-serif text-3xl">{name}</h3><p className="mt-3 mb-6 text-stone-600">{desc}</p><a className="mt-auto font-medium underline decoration-nobel-gold underline-offset-4" href={demoPath(i)}>Explore {short} Demo →</a></div></article>)}</div></div></section>}
export function Demo({i,solution}:{i:number,solution:string}){return <main className="mx-auto max-w-5xl px-5 py-16"><a href="/#demos" className="text-sm">← All demonstrations</a><h1 className="mt-8 mb-4 font-serif text-4xl md:text-6xl">{examples[i][1]}</h1><p className="text-lg">{examples[i][3]}</p><p className="text-sm my-6 text-stone-600">Interactive prototype · Fictional data · Changes reset on reload.</p><Workspace i={i}/><h2 className="font-serif text-3xl mt-14 mb-6">Want this built around your business?</h2><div className="flex gap-6 flex-wrap items-center"><a className={action} href="/#contact">Discuss your project →</a><a href={solution} className="underline underline-offset-4">Explore the solution</a></div></main>}
